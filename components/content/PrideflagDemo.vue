<template>
  <!-- In Markdown: ::prideflag-demo then :: on the next line. A small version of the
       library's demo page: pick a flag, click it to copy its code, or copy the quickstart. -->
  <div class="shadow-card surface rounded-lg border-white border-solid border-2 overflow-hidden">
    <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-3 py-2 bg-periwinkle border-b border-white">
      <label class="flex items-center gap-1.5">
        Flag
        <select v-model="flag" class="prideflag-select">
          <option v-for="name in baseFlags" :key="name" :value="name">{{ name }}</option>
        </select>
      </label>
      <label class="flex items-center gap-1.5">
        Orientation
        <select v-model="orientation" class="prideflag-select">
          <option value="vertical">flag (vertical)</option>
          <option value="horizontal">bar (horizontal)</option>
        </select>
      </label>
    </div>

    <div class="p-3 flex flex-col items-center gap-2">
      <button
        type="button"
        :class="[
          'block rounded-md overflow-hidden border-2 border-white shadow-card cursor-copy transition-transform hover:scale-[1.03] active:scale-[0.96]',
          orientation === 'vertical' ? 'w-full max-w-[16rem]' : 'w-full',
        ]"
        :aria-label="`Copy the ${current.name} code for the ${flag} flag`"
        @click="copyTag"
      >
        <Prideflag
          :flag="flag"
          :orientation="orientation"
          :class="orientation === 'vertical' ? 'aspect-[5/3]' : 'h-5'"
        />
      </button>
      <p class="text-xs text-center" aria-live="polite">
        <template v-if="copied">Copied <code>{{ tag }}</code></template>
        <template v-else-if="fallback">Copying is blocked here; select the code below instead.</template>
        <template v-else>Click the flag to copy <code>{{ tag }}</code></template>
      </p>
    </div>

    <div class="border-t border-white">
      <div role="tablist" aria-label="Framework" class="flex flex-wrap border-b border-white bg-periwinkle text-sm">
        <button
          v-for="v in versions"
          :key="v.id"
          type="button"
          role="tab"
          :aria-selected="v.id === version"
          :class="[
            'px-3 py-1.5 border-r border-white transition-colors pink-hover',
            v.id === version ? 'font-bold underline decoration-2 decoration-pink-400 underline-offset-2' : '',
          ]"
          @click="version = v.id"
        >
          {{ v.name }}
        </button>
      </div>

      <div role="tabpanel" class="p-3 flex flex-col gap-3">
        <div v-for="s in snippets" :key="s.title" class="flex flex-col gap-1">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold">{{ s.title }}</span>
            <div class="flex rounded border border-white overflow-hidden text-xs [&>button]:border-r-0">
              <AppCopyButton :text="s.code" />
            </div>
          </div>
          <pre><code>{{ s.code }}</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { Prideflag, baseFlags, type BaseFlagName, type Orientation } from "@prideflag/vue";

  type Version = "vue" | "react" | "preact" | "solid" | "svelte" | "angular" | "element" | "css";

  const versions: { id: Version; name: string; pkg: string }[] = [
    { id: "vue", name: "Vue", pkg: "@prideflag/vue" },
    { id: "react", name: "React", pkg: "@prideflag/react" },
    { id: "preact", name: "Preact", pkg: "@prideflag/preact" },
    { id: "solid", name: "Solid", pkg: "@prideflag/solid" },
    { id: "svelte", name: "Svelte", pkg: "@prideflag/svelte" },
    { id: "angular", name: "Angular", pkg: "@prideflag/angular" },
    { id: "element", name: "Web component", pkg: "@prideflag/element" },
    { id: "css", name: "CSS only", pkg: "@prideflag/core" },
  ];

  const flag = ref<BaseFlagName>("mogai");
  const orientation = ref<Orientation>("vertical");
  const version = ref<Version>("vue");
  const current = computed(() => versions.find(v => v.id === version.value)!);

  // The element in the chosen framework's syntax, as on the library's demo page.
  const tag = computed(() => {
    const vertical = orientation.value === "vertical";
    const attrs = ` flag="${flag.value}"` + (vertical ? ' orientation="vertical"' : "");
    switch (version.value) {
      case "angular":
        return `<prideflag${attrs}></prideflag>`;
      case "element":
        return `<pride-flag${attrs}></pride-flag>`;
      case "css":
        return `<div class="prideflag" data-flag="${flag.value}"${vertical ? ' data-orientation="vertical"' : ""} aria-hidden="true"></div>`;
      default:
        return `<Prideflag${attrs} />`;
    }
  });

  const snippets = computed(() => {
    const { pkg } = current.value;
    const use = tag.value;
    switch (version.value) {
      case "vue":
        return [{ title: "App.vue", code: `<script setup lang="ts">\nimport { Prideflag } from '${pkg}'\n</` + `script>\n\n<template>\n  ${use}\n</template>` }];
      case "react":
      case "preact":
      case "solid":
        return [{ title: "App.tsx", code: `import { Prideflag } from '${pkg}'\n\nexport function App() {\n  return ${use}\n}` }];
      case "svelte":
        return [{ title: "App.svelte", code: `<script lang="ts">\n  import { Prideflag } from '${pkg}'\n</` + `script>\n\n${use}` }];
      case "angular":
        return [{
          title: "pronouns.ts",
          code: `import { Component } from '@angular/core'\nimport { Prideflag } from '${pkg}'\n\n@Component({\n  selector: 'app-pronouns',\n  imports: [Prideflag],\n  template: \`${use}\`,\n})\nexport class Pronouns {}`,
        }];
      case "element":
        return [
          { title: "main.ts", code: `import '${pkg}/define' // registers <pride-flag>` },
          { title: "index.html", code: use },
        ];
      case "css":
        return [{ title: "index.html", code: `<link rel="stylesheet" href="node_modules/${pkg}/dist/prideflag.css" />\n\n${use}` }];
    }
  });

  const copied = ref(false);
  const fallback = ref(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const copyTag = async () => {
    try {
      await navigator.clipboard.writeText(tag.value);
    } catch {
      fallback.value = true;
      return;
    }
    fallback.value = false;
    copied.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied.value = false), 1800);
  };

  // A new flag or framework means new code: drop the "Copied" note.
  watch([flag, orientation, version], () => {
    copied.value = false;
    fallback.value = false;
  });
</script>

<style scoped>
  .prideflag-select {
    @apply rounded px-1.5 py-0.5 border border-white text-sm;
    font-family: 'Argon', mono;
    background-color: var(--surface-2);
  }
</style>
