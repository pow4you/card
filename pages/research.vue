<template>
  <SectionCard CardIcon="ph:flask-bold" CardTitle="Research" id="Research">
    <div class="p-4 max-sm:p-3 flex flex-col gap-4">
      <section>
        <h1 class="text-center pb-2">
          <Icon class="mx-.5" name="ph:sparkle"></Icon>
          Research
          <Icon class="mx-.5" name="ph:sparkle"></Icon>
        </h1>
        <p class="text-center text-lg max-sm:text-base">
          Theses and papers. Each one has its own window below with a summary,
          what I was responsible for, and the PDF where it's available.
        </p>
      </section>

      <ul v-if="entries?.length" class="grid gap-3">
        <SectionEntryCard
          v-for="doc in entries"
          :key="doc._path"
          :doc="doc"
          :anchor="useEntryAnchor(doc)"
        />
      </ul>

      <p v-else class="text-center">Nothing listed here yet – check back soon.</p>
    </div>
  </SectionCard>

  <SectionEntryWindow
    v-for="doc in entries"
    :key="doc._path"
    :doc="doc"
    :anchor="useEntryAnchor(doc)"
  />
</template>

<script lang="ts" setup>
  // One Markdown file per thesis / paper in content/research/. Files with "draft: true"
  // only show up while running `pnpm dev` (Nuxt Content leaves them out of the build).
  const { data: entries } = await useAsyncData("research", () =>
    queryContent("research").sort({ order: 1, $numeric: true }).find()
  );

  useHead({ title: "Research · Lea" });
</script>

<style scoped lang="postcss">
*{
    @apply scroll-smooth scroll-mt-16
}
</style>
