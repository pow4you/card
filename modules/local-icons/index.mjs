// <Icon name="…">, with the icons bundled into the site itself.
//
// This replaces nuxt-icon 0.5, which looked up every icon it hadn't seen yet on the public
// Iconify API (api.iconify.design) from the visitor's browser and cached the answer in
// localStorage. That handed each visitor's IP address to a third party and stored data on
// their device without consent (GDPR / § 165 TKG). Keep icons local.
//
// At build time this module scans the source for icon names ("ph:house", "fa6-brands:github")
// and copies just those icons out of the installed @iconify-json/* packages. runtime/Icon.vue
// renders them with Iconify's offline build: no network, no browser storage. An icon that isn't
// found shows its name as text. If the build warns about a missing icon set, add it with
// `pnpm add -D @iconify-json/<prefix>`.
//
// Nuxt picks this module up from modules/ by itself; it doesn't need to be in nuxt.config.ts.
// Plain .mjs on purpose: a .ts module makes Node print a module-type warning on every dev start.
import { readFile, readdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { isAbsolute, join, relative } from "node:path";
import { addComponent, addTemplate, createResolver, defineNuxtModule, updateTemplates, useLogger } from "@nuxt/kit";

/** @typedef {import("@iconify/types").IconifyJSON} IconifyJSON */

// Where icon names can appear: templates, conf/*.js, app.config.ts, Markdown front matter
const SCAN = ["app.vue", "app.config.ts", "components", "composables", "conf", "content", "layouts", "pages"];
const SOURCE_FILE = /\.(vue|ts|js|md|ya?ml|json)$/;
const ICON_NAME = /\b([a-z0-9]+(?:-[a-z0-9]+)*):([a-z0-9]+(?:-[a-z0-9]+)*)\b/g;
// Values that are clearly meant as icons (name="…", icon: "…", CardIcon="…"), used to spot icon sets
// that aren't installed. Plain ICON_NAME matches also catch things like "mailto:…", so those are
// only kept when their prefix has an installed set.
const ICON_VALUE = /(?:[iI]con|name)["']?\s*[:=]\s*["'`]?([a-z0-9]+(?:-[a-z0-9]+)*):[a-z0-9]/g;
// Names the code derives at runtime, so they never appear in the source.
// components/app/SectionNav.vue shows each card's "ph:…-bold" icon in the regular weight.
/** @param {string} prefix @param {string} name */
const derived = (prefix, name) =>
  prefix === "ph" && name.endsWith("-bold") ? [name, name.slice(0, -"-bold".length)] : [name];

const DATA = "local-icons.mjs";

export default defineNuxtModule({
  meta: { name: "local-icons" },
  setup(_options, nuxt) {
    const logger = useLogger("local-icons");
    const { resolve } = createResolver(import.meta.url);
    const rootDir = nuxt.options.rootDir;
    const requireFromRoot = createRequire(join(rootDir, "package.json"));

    addTemplate({
      filename: DATA,
      async getContents() {
        const { collections, warnings, count } = await collectIcons(rootDir, requireFromRoot);
        warnings.forEach((w) => logger.warn(w));
        logger.info(`Bundled ${count} icons from ${collections.length} sets`);
        return `export default ${JSON.stringify(collections)};\n`;
      },
    });

    // Types for `import collections from "#build/local-icons.mjs"` in runtime/Icon.vue
    const types = addTemplate({
      filename: "types/local-icons.d.ts",
      getContents: () =>
        `declare module "#build/${DATA}" {\n` +
        `  const collections: import("@iconify/types").IconifyJSON[];\n` +
        `  export default collections;\n` +
        `}\n`,
    });
    nuxt.hook("prepare:types", ({ references }) => {
      references.push({ path: types.dst });
    });

    addComponent({ name: "Icon", filePath: resolve("./runtime/Icon.vue") });

    // In dev, pick up icons added while the server is running
    nuxt.hook("builder:watch", async (_event, path) => {
      const rel = (isAbsolute(path) ? relative(rootDir, path) : path).replaceAll("\\", "/");
      if (SCAN.some((entry) => rel === entry || rel.startsWith(entry + "/"))) {
        await updateTemplates({ filter: (t) => t.filename === DATA });
      }
    });
  },
});

/**
 * @param {string} rootDir
 * @param {NodeRequire} requireFromRoot
 */
async function collectIcons(rootDir, requireFromRoot) {
  const files = await sourceFiles(rootDir);
  /** @type {Map<string, Set<string>>} prefix → icon names */
  const wanted = new Map();
  /** @type {Set<string>} */
  const unknownPrefixes = new Set();
  /** @type {Map<string, IconifyJSON | null>} */
  const sets = new Map();

  /** @param {string} prefix */
  const loadSet = async (prefix) => {
    if (!sets.has(prefix)) {
      let set = null;
      try {
        const path = requireFromRoot.resolve(`@iconify-json/${prefix}/icons.json`);
        set = JSON.parse(await readFile(path, "utf8"));
      } catch {
        // not installed
      }
      sets.set(prefix, set);
    }
    return sets.get(prefix);
  };

  for (const file of files) {
    const text = await readFile(file, "utf8");
    for (const [, prefix, name] of text.matchAll(ICON_NAME)) {
      if (!(await loadSet(prefix))) continue;
      if (!wanted.has(prefix)) wanted.set(prefix, new Set());
      derived(prefix, name).forEach((n) => wanted.get(prefix).add(n));
    }
    for (const [, prefix] of text.matchAll(ICON_VALUE)) {
      if (!(await loadSet(prefix))) unknownPrefixes.add(`${prefix} (${relative(rootDir, file)})`);
    }
  }

  const warnings = [...unknownPrefixes].map(
    (p) => `No icon set installed for "${p}". Run: pnpm add -D @iconify-json/${p.split(" ")[0]}`,
  );
  /** @type {IconifyJSON[]} */
  const collections = [];
  let count = 0;

  for (const [prefix, names] of wanted) {
    const set = await loadSet(prefix);
    /** @type {IconifyJSON} */
    const subset = { prefix, icons: {}, aliases: {} };
    for (const key of ["width", "height", "left", "top"]) {
      if (set[key] !== undefined) subset[key] = set[key];
    }
    for (const name of [...names].sort()) {
      // Aliases point at another icon, possibly through several steps
      let current = name;
      while (!set.icons[current] && set.aliases?.[current]) {
        subset.aliases[current] = set.aliases[current];
        current = set.aliases[current].parent;
      }
      if (set.icons[current]) {
        subset.icons[current] = set.icons[current];
        count++;
      } else {
        warnings.push(`Icon "${prefix}:${name}" is not in @iconify-json/${prefix}`);
      }
    }
    collections.push(subset);
  }

  return { collections, warnings, count };
}

/** @param {string} rootDir */
async function sourceFiles(rootDir) {
  /** @type {string[]} */
  const files = [];
  for (const entry of SCAN) {
    const path = join(rootDir, entry);
    if (SOURCE_FILE.test(entry)) {
      files.push(path);
      continue;
    }
    const children = await readdir(path, { recursive: true, withFileTypes: true }).catch(() => []);
    for (const child of children) {
      if (child.isFile() && SOURCE_FILE.test(child.name)) {
        files.push(join(child.parentPath ?? child.path, child.name));
      }
    }
  }
  return files;
}
