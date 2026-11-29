<template>
  <!-- Second navbar row: every SectionCard on the current page (read from the page itself),
       current one underlined. One line; when it's wider than the screen it scrolls sideways
       (swipe, or the mouse wheel over the row) instead of wrapping. -->
  <nav
    ref="row"
    aria-label="On this page"
    class="relative overflow-x-auto no-scrollbar scroll-auto border-t border-purple-100"
    @wheel="onWheel"
  >
    <!-- min-h: the links only exist once the page has loaded in the browser, so the row
         keeps its height from the start and nothing below it jumps -->
    <div class="flex w-max mx-auto gap-1 px-2 py-1 min-h-8">
      <NuxtLink
        v-for="s in sections"
        :key="s.id"
        :to="`${base}#${s.id}`"
        :data-id="s.id"
        :aria-current="active === s.id ? 'location' : undefined"
        active-class=""
        exact-active-class=""
        class="
          flex items-center gap-1 px-2 py-0.5 rounded whitespace-nowrap
          decoration-pink-400 decoration-2 underline-offset-4
          pink-hover transition-colors
        "
        :class="active === s.id ? 'underline bg-white/30' : ''"
        @click="active = s.id"
      >
        <Icon v-if="s.icon" :name="s.icon" /> {{ s.title }}
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup>
  const route = useRoute();
  const row = ref(null);
  const sections = ref([]);     // [{ id, title, icon }] in page order
  const base = ref(route.path); // page the sections belong to
  const active = ref(null);

  // Card headers use bold Phosphor icons; the row uses the regular weight
  const rowIcon = (name) => name?.replace(/^(ph:.+)-bold$/, "$1");

  // Read the sections from the page: every SectionCard that has an id
  const scan = () => {
    sections.value = [...document.querySelectorAll("[data-section-title][id]")].map((el) => ({
      id: el.id,
      title: el.dataset.sectionTitle,
      icon: rowIcon(el.dataset.sectionIcon),
    }));
    base.value = route.path;
    const fromHash = route.hash.slice(1);
    active.value = sections.value.some((s) => s.id === fromHash) ? fromHash : sections.value[0]?.id;
    observe();
  };

  // Scroll spy. A section counts as current while it crosses a band just below the
  // navbar; when no section crosses it (in a gap between cards) the last one stays.
  // At the very bottom the last section wins, since it may be too short to reach the band.
  let observer = null;
  const inBand = new Set();

  const atBottom = () =>
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

  const pick = () => {
    if (atBottom()) {
      active.value = sections.value[sections.value.length - 1]?.id;
      return;
    }
    const first = sections.value.find((s) => inBand.has(s.id));
    if (first) active.value = first.id;
  };

  const observe = () => {
    observer?.disconnect();
    inBand.clear();
    observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inBand.add(e.target.id);
        else inBand.delete(e.target.id);
      }
      pick();
    }, { rootMargin: "-96px 0px -55% 0px" });
    for (const s of sections.value) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
  };

  // Leaving the bottom doesn't always change what's in the band, so re-pick on scroll
  // too; it only reads scroll positions.
  let wasAtBottom = false;
  const onScroll = () => {
    const now = atBottom();
    if (now !== wasAtBottom) pick();
    wasAtBottom = now;
  };

  // Mouse wheel over a row that overflows scrolls it sideways; at either end the page
  // scrolls as usual
  const onWheel = (e) => {
    const r = row.value;
    if (!r || r.scrollWidth <= r.clientWidth || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY; // Firefox reports lines
    const max = r.scrollWidth - r.clientWidth;
    if ((dy < 0 && r.scrollLeft <= 0) || (dy > 0 && r.scrollLeft >= max - 1)) return;
    r.scrollLeft += dy;
    e.preventDefault();
  };

  // Keep the current item in view when the row is wider than the screen
  watch(active, async (id) => {
    await nextTick();
    const r = row.value;
    const el = r?.querySelector(`[data-id="${id}"]`);
    if (!r || !el || r.scrollWidth <= r.clientWidth) return;
    r.scrollTo({ left: el.offsetLeft - (r.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  });

  // The navbar stays mounted across pages: read the sections again once each page has rendered
  const nuxtApp = useNuxtApp();
  let offPageFinish = null;
  onMounted(() => {
    scan();
    window.addEventListener("scroll", onScroll, { passive: true });
    offPageFinish = nuxtApp.hook("page:finish", () => nextTick(scan));
  });
  onBeforeUnmount(() => {
    observer?.disconnect();
    window.removeEventListener("scroll", onScroll);
    offPageFinish?.();
  });
</script>
