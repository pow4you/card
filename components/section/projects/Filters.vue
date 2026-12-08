<template>
  <!-- Search, filters and sorting for the project cards (logic: composables/useProjectSearch.ts) -->
  <section class="flex flex-col gap-2" aria-label="Search and filter projects">
    <div class="flex flex-wrap gap-2">
      <label class="surface shadow-card rounded-lg border-2 border-solid border-white focus-within:border-pink-300 transition-colors flex-grow basis-64 flex items-center gap-2 px-3">
        <Icon name="ph:magnifying-glass" class="shrink-0" />
        <input
          v-model="search.query"
          type="search"
          placeholder="Search projects, tools, notes…"
          aria-label="Search projects"
          class="w-full py-1.5 max-sm:text-[16px] bg-transparent outline-none placeholder:text-deep-purple/60"
        />
      </label>

      <div class="flex gap-2 max-sm:w-full">
        <label class="surface shadow-card rounded-lg border-2 border-solid border-white focus-within:border-pink-300 transition-colors flex items-center gap-1.5 pl-3 max-sm:flex-1">
          <Icon name="ph:calendar-blank" class="shrink-0" />
          <span class="sr-only">Active in</span>
          <select v-model="search.year" class="py-1.5 pr-2 bg-transparent outline-none cursor-pointer max-sm:w-full">
            <option :value="null">Any year</option>
            <option v-for="y in search.activeYears" :key="y" :value="y">{{ y }}</option>
          </select>
        </label>

        <label class="surface shadow-card rounded-lg border-2 border-solid border-white focus-within:border-pink-300 transition-colors flex items-center gap-1.5 pl-3 max-sm:flex-1">
          <Icon name="ph:sort-ascending" class="shrink-0" />
          <span class="sr-only">Sort by</span>
          <select v-model="search.sort" class="py-1.5 pr-2 bg-transparent outline-none cursor-pointer max-sm:w-full">
            <option v-for="s in PROJECT_SORTS" :key="s.value" :value="s.value">
              {{ s.value === "auto" && search.query.trim() ? "Best match" : s.label }}
            </option>
          </select>
        </label>
      </div>
    </div>

    <div class="flex flex-wrap gap-1.5" role="group" aria-label="Category">
      <button type="button" class="chip surface" :aria-pressed="!search.category" @click="search.category = null">
        All
      </button>
      <button
        v-for="(c, key) in ENTRY_CATEGORIES"
        :key="key"
        type="button"
        class="chip surface"
        :aria-pressed="search.category === key"
        :disabled="!search.categoryCounts[key] && search.category !== key"
        @click="search.category = search.category === key ? null : key"
      >
        <Icon :name="c.icon" class="-mt-px" />
        {{ c.label }}
        <span class="opacity-60">{{ search.categoryCounts[key] ?? 0 }}</span>
      </button>
    </div>

    <ul class="flex flex-wrap gap-1.5" aria-label="Tags">
      <li v-for="t in shownTags" :key="t.tag">
        <button type="button" class="chip surface" :aria-pressed="search.tags.includes(t.tag)" @click="search.toggleTag(t.tag)">
          {{ t.tag }}
          <span class="opacity-60">{{ search.tagCounts[t.tag] ?? 0 }}</span>
        </button>
      </li>
      <li v-if="hiddenTagCount || allTagsOpen">
        <button type="button" class="chip surface" :aria-expanded="allTagsOpen" @click="allTagsOpen = !allTagsOpen">
          <Icon :name="allTagsOpen ? 'ph:caret-up' : 'ph:caret-down'" class="-mt-px" />
          {{ allTagsOpen ? "Fewer tags" : `${hiddenTagCount} more` }}
        </button>
      </li>
    </ul>

    <p class="flex flex-wrap items-center justify-center gap-x-3 text-sm tracking-normal" aria-live="polite">
      <span v-if="search.isFiltered">{{ search.results.length }} of {{ total }} projects</span>
      <button
        v-if="search.isFiltered"
        type="button"
        class="inline-flex items-center gap-1 underline decoration-pink-400 underline-offset-2"
        @click="search.reset()"
      >
        <Icon name="ph:x" class="-mt-px" /> Clear filters
      </button>
    </p>
  </section>
</template>

<script lang="ts" setup>
  const props = defineProps<{ search: Record<string, any>; total: number }>();

  // Collapsed: tags used by two or more projects, plus any that are selected.
  // Tags with nothing left to match are hidden, except selected ones.
  const allTagsOpen = ref(false);
  const availableTags = computed(() =>
    props.search.allTags.filter(
      (t: { tag: string }) => props.search.tags.includes(t.tag) || props.search.tagCounts[t.tag]
    )
  );
  const shownTags = computed(() =>
    allTagsOpen.value
      ? availableTags.value
      : availableTags.value.filter((t: { tag: string; total: number }) => t.total > 1 || props.search.tags.includes(t.tag))
  );
  const hiddenTagCount = computed(() => availableTags.value.length - shownTags.value.length);
</script>

<style scoped>
  .chip {
    @apply inline-flex items-center gap-1 px-2 py-0.5
      text-xs tracking-normal whitespace-nowrap
      rounded border border-solid border-white
      transition-colors duration-200;
  }
  @media (hover: hover) and (pointer: fine) {
    .chip:not(:disabled):hover { background-color: rgb(249 168 212 / 0.35); }
  }
  /* Selected: the thulian pink of the site's buttons (#e592b5, .bg-light-thulian-pink) */
  .chip[aria-pressed="true"] {
    background-color: #e592b5;
  }
  .chip:disabled {
    @apply opacity-50 cursor-default;
    background-color: transparent;
  }
</style>
