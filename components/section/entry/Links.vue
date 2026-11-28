<template>
  <nav
    v-if="items.length || $slots.default"
    ref="nav"
    :class="[
      'relative flex border-white border-solid text-sm',
      // clip (not hidden): a clipped row can't be scrolled sideways by focus or scrollIntoView
      collapse ? 'flex-nowrap overflow-clip' : 'flex-wrap entry-links-grow',
    ]"
  >
    <NuxtLink
      v-for="l in shown"
      :key="l.url"
      :to="l.url"
      :external="l.external"
      :class="[BUTTON, 'shrink-0 whitespace-nowrap']"
    >
      <Icon :name="l.icon" /> {{ l.label }}
    </NuxtLink>

    <template v-if="collapse">
      <!-- Trailing slot (e.g. "Read") is always the last link on the line -->
      <div ref="trailing" class="flex shrink-0">
        <slot />
      </div>

      <!-- Links that don't fit go behind "⋯": it fills the rest of the row,
           with the dots in a square at the right end -->
      <button
        v-if="hidden.length"
        ref="moreButton"
        type="button"
        :class="MORE"
        aria-haspopup="menu"
        :aria-expanded="open"
        :aria-label="`${hidden.length} more link${hidden.length > 1 ? 's' : ''}`"
        :title="hidden.map(l => l.label).join(', ')"
        @click="toggle"
      >
        <span class="grid place-items-center h-full aspect-square">
          <Icon name="ph:dots-three-bold" />
        </span>
      </button>

      <!-- Invisible copy of every link button, used to measure what fits -->
      <div
        ref="measure"
        aria-hidden="true"
        class="absolute left-0 top-0 flex whitespace-nowrap invisible pointer-events-none"
      >
        <span v-for="l in items" :key="l.url" :class="BUTTON"><Icon :name="l.icon" /> {{ l.label }}</span>
      </div>

      <ClientOnly>
        <Teleport to="body">
          <ul
            v-if="open && hidden.length"
            ref="menu"
            role="menu"
            :style="menuStyle"
            class="
              fixed z-50 min-w-40 py-1
              bg-sandy-brown text-deep-purple text-sm
              rounded-lg border-white border-solid border-2
              drop-shadow-md overflow-hidden
            "
          >
            <li v-for="l in hidden" :key="l.url" role="none">
              <NuxtLink
                :to="l.url"
                :external="l.external"
                role="menuitem"
                class="flex items-center gap-1.5 px-4 py-1.5 whitespace-nowrap pink-hover transition-colors"
                @click="close()"
              >
                <Icon :name="l.icon" /> {{ l.label }}
              </NuxtLink>
            </li>
          </ul>
        </Teleport>
      </ClientOnly>
    </template>

    <slot v-else />
  </nav>
</template>

<script lang="ts" setup>
  // Renders the "links:" block of a content entry as a row of buttons.
  //
  //   links:
  //     repo: https://github.com/…            → Source
  //     dist: https://pypi.org/project/…      → PyPI / npm / Releases / App Store / Download (picked from the URL)
  //     dist: [url, url]                      → several distributions
  //     dist: { url: …, label: "Wheels" }     → custom label (works for every key)
  //     showcase: https://…                   → Showcase (live demo, video, gallery)
  //     docs: https://…                       → Docs
  //     pdf: /papers/thesis.pdf               → PDF
  //     doi: 10.1234/…  /  arxiv: 2501.01234  → DOI / arXiv
  //     url: https://…                        → Link
  //
  // With `collapse`, the row stays on one line: links that don't fit move into a "⋯" menu
  // at the right end, and the default slot is always the last link before it.

  type LinkValue = string | { url: string; label?: string; icon?: string };

  const props = defineProps<{
    links?: Record<string, LinkValue | LinkValue[] | null | undefined>;
    only?: string[];
    collapse?: boolean;
  }>();

  const BUTTON = `
    flex items-center gap-1.5
    px-4 py-1.5 max-sm:px-3
    border-r border-white border-solid
    transition duration-300 ease-in-out
    pink-hover
  `;

  // "⋯": grows into the free space at the end of the row, no border, dots right-aligned
  const MORE = `
    flex flex-grow justify-end items-stretch shrink-0
    transition duration-300 ease-in-out
    pink-hover
  `;

  const KEYS: Record<string, { label: string; icon: string; href?: (v: string) => string }> = {
    repo:     { label: "Source",   icon: "ph:git-branch" },
    dist:     { label: "Download", icon: "ph:download-simple" },
    showcase: { label: "Showcase", icon: "ph:play-circle" },
    docs:     { label: "Docs",     icon: "ph:book-open" },
    pdf:      { label: "PDF",      icon: "ph:file-pdf" },
    doi:      { label: "DOI",      icon: "ph:link",             href: v => v.startsWith("http") ? v : `https://doi.org/${v}` },
    arxiv:    { label: "arXiv",    icon: "simple-icons:arxiv",  href: v => v.startsWith("http") ? v : `https://arxiv.org/abs/${v}` },
    url:      { label: "Link",     icon: "ph:arrow-square-out" },
  };

  // Nicer labels for well-known hosts
  const byHost = (key: string, url: string) => {
    if (key === "repo" && url.includes("github.com")) return { icon: "fa6-brands:github" };
    if (key !== "dist") return {};
    if (url.includes("pypi.org"))        return { label: "PyPI",      icon: "simple-icons:pypi" };
    if (url.includes("npmjs.com"))       return { label: "npm",       icon: "simple-icons:npm" };
    if (url.includes("/releases"))       return { label: "Releases",  icon: "ph:package" };
    if (url.includes("apps.apple.com"))  return { label: "App Store", icon: "simple-icons:appstore" };
    return {};
  };

  const items = computed(() => {
    const out: { url: string; label: string; icon: string; external: boolean }[] = [];
    for (const [key, def] of Object.entries(KEYS)) {
      if (props.only && !props.only.includes(key)) continue;
      const raw = props.links?.[key];
      if (!raw) continue;

      const values = (Array.isArray(raw) ? raw : [raw]).filter(Boolean) as LinkValue[];
      for (const v of values) {
        const entry = typeof v === "string" ? { url: v } : v;
        const url = def.href ? def.href(entry.url) : entry.url;
        const auto = byHost(key, url);
        // Several links of one kind: tell them apart by the last URL segment
        // (package name on PyPI/npm, repo name on GitHub), unless a label is given
        const segment = url.replace(/\/$/, "").split("/").pop();
        const multiLabel = values.length > 1 && !entry.label && segment !== "releases" ? segment : undefined;
        out.push({
          url,
          label: entry.label ?? (multiLabel ? `${auto.label ?? def.label}: ${multiLabel}` : auto.label ?? def.label),
          icon: entry.icon ?? auto.icon ?? def.icon,
          external: url.startsWith("http") || url.endsWith(".pdf"),
        });
      }
    }
    return out;
  });

  // ── Collapsing into "⋯" ───────────────────────────────────────────────
  const nav = ref<HTMLElement | null>(null);
  const measure = ref<HTMLElement | null>(null);
  const trailing = ref<HTMLElement | null>(null);
  const moreButton = ref<HTMLElement | null>(null);
  const menu = ref<HTMLElement | null>(null);

  // Before the first measurement (and on the server) every link is rendered;
  // the row just clips until it knows what fits.
  const visibleCount = ref(Number.POSITIVE_INFINITY);
  const shown = computed(() => (props.collapse ? items.value.slice(0, visibleCount.value) : items.value));
  const hidden = computed(() => (props.collapse ? items.value.slice(visibleCount.value) : []));

  const layout = () => {
    if (!props.collapse || !nav.value || !measure.value) return;
    const spans = [...measure.value.children] as HTMLElement[];
    const widths = spans.map(el => el.getBoundingClientRect().width);
    // "⋯" needs at least a square as tall as the row
    const moreWidth = nav.value.clientHeight;
    const available = nav.value.clientWidth - (trailing.value?.getBoundingClientRect().width ?? 0);

    const total = widths.reduce((sum, w) => sum + w, 0);
    if (total <= available + 0.5) {
      visibleCount.value = items.value.length;
      return;
    }
    let used = 0;
    let count = 0;
    for (const w of widths) {
      if (used + w > available - moreWidth + 0.5) break;
      used += w;
      count++;
    }
    visibleCount.value = count;
  };

  let observer: ResizeObserver | undefined;
  onMounted(() => {
    if (!props.collapse) return;
    layout();
    observer = new ResizeObserver(() => layout());
    if (nav.value) observer.observe(nav.value);
    if (measure.value) observer.observe(measure.value); // icons load late and change widths
    document.fonts?.ready.then(layout);
  });
  onBeforeUnmount(() => {
    observer?.disconnect();
    removeListeners();
  });
  watch(items, () => nextTick(layout));

  // ── The dropdown ──────────────────────────────────────────────────────
  const open = ref(false);
  const menuStyle = ref<Record<string, string>>({});

  // The menu hangs below "⋯" and opens towards the left, right edge aligned with the button.
  // "⋯" sits at the right end of the row, so this keeps the menu on screen without measuring it.
  const place = () => {
    const button = moreButton.value?.getBoundingClientRect();
    if (!button) return;
    const viewport = document.documentElement.clientWidth;
    menuStyle.value = { top: `${button.bottom + 4}px`, right: `${Math.max(8, viewport - button.right)}px` };
  };

  const toggle = () => {
    if (open.value) return close();
    place();
    open.value = true;
    addListeners();
  };

  const close = (refocus = false) => {
    if (!open.value) return;
    open.value = false;
    removeListeners();
    if (refocus) moreButton.value?.focus();
  };

  const onPointerDown = (e: PointerEvent) => {
    const t = e.target as Node;
    if (menu.value?.contains(t) || moreButton.value?.contains(t)) return;
    close();
  };
  const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && close(true);
  const onScrollOrResize = () => close();

  const addListeners = () => {
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScrollOrResize, { capture: true, passive: true });
    window.addEventListener("resize", onScrollOrResize);
  };
  function removeListeners() {
    if (typeof document === "undefined") return;
    document.removeEventListener("pointerdown", onPointerDown, true);
    document.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("scroll", onScrollOrResize, { capture: true } as EventListenerOptions);
    window.removeEventListener("resize", onScrollOrResize);
  }

  // Close if a resize made everything fit again
  watch(hidden, list => { if (!list.length) close(); });
</script>
