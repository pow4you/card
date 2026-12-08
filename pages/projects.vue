<template>
  <SectionCard CardIcon="ph:rocket-launch-bold" CardTitle="Projects" id="Projects">
    <div class="p-4 max-sm:p-3 flex flex-col gap-4">
      <section>
        <h1 class="text-center pb-2">
          <Icon class="mx-.5" name="ph:sparkle"></Icon>
          Things I've built
          <Icon class="mx-.5" name="ph:sparkle"></Icon>
        </h1>
        <p class="text-center text-lg max-sm:text-base">
          What I'm working on, what I've shipped, and where the source lives.
          Every project has its own window below, with notes from along the way.
        </p>
      </section>

      <SectionProjectsFilters v-if="projects?.length" :search="search" :total="projects.length" />

      <ul v-if="search.results.length" class="grid gap-3 lg:grid-cols-2">
        <SectionEntryCard
          v-for="doc in search.results"
          :key="doc._path"
          :doc="doc"
          :anchor="useEntryAnchor(doc)"
        />
        <SectionEntryCard
          v-if="contributions.length && !search.isFiltered"
          :doc="contributionsCard"
          anchor="Contributions"
        />
      </ul>

      <p v-else-if="projects?.length" class="text-center">
        Nothing matches.
        <button type="button" class="underline decoration-pink-400 underline-offset-2" @click="search.reset()">
          Clear filters
        </button>
      </p>

      <p v-else class="text-center">Nothing listed here yet – check back soon.</p>
    </div>
  </SectionCard>

  <SectionEntryWindow
    v-for="doc in projects"
    :key="doc._path"
    :doc="doc"
    :anchor="useEntryAnchor(doc)"
  />

  <SectionCard
    v-if="contributions.length"
    CardIcon="ph:git-pull-request-bold"
    CardTitle="Open Source Contributions"
    id="Contributions"
  >
    <div class="p-4 max-sm:p-3 flex flex-col gap-3">
      <p class="text-center">
        Fixes and features I've contributed to projects maintained by other people.
      </p>
      <ul class="grid gap-3 lg:grid-cols-2">
        <SectionProjectsContribution
          v-for="(c, i) in contributions"
          :key="i"
          :item="c"
        />
      </ul>
    </div>
  </SectionCard>
</template>

<script lang="ts" setup>
  // One Markdown file per project in content/projects/. Files with "draft: true"
  // only show up while running `pnpm dev` (Nuxt Content leaves them out of the build).
  const { data: projects } = await useAsyncData("projects", () =>
    queryContent("projects").sort({ order: 1, $numeric: true }).find()
  );

  // Search, filters and sorting for the cards. The windows below keep their own order.
  // "now" in a project's years is the year the page was built, so the server and the browser agree.
  const buildYear = useState("build-year", () => new Date().getFullYear());
  const search = reactive(useProjectSearch(projects, buildYear.value));

  const appConfig = useAppConfig();
  const contributions = appConfig.contributions.filter(item => import.meta.dev || !item.draft);

  const contributionsCard = {
    title: "Open source contributions",
    summary: "Fixes I've sent upstream to projects maintained by other people.",
    icon: "ph:git-pull-request",
  };

  useHead({ title: "Projects · Lea" });
</script>
