<template>
  <SectionCard :CardIcon="doc.icon || 'ph:cube'" :CardTitle="doc.card_title || doc.title" :id="anchor">
    <article class="p-4 max-sm:p-3 flex flex-col gap-3">
      <header class="flex flex-col gap-2">
        <h2 v-if="doc.card_title" class="pb-0">{{ doc.title }}</h2>
        <p v-if="doc.summary" class="text-center text-lg max-sm:text-base">
          {{ doc.summary }}
        </p>

        <p v-if="authors.length" class="text-center text-sm tracking-normal">
          <template v-for="(a, i) in authors" :key="i">
            <span :class="a.me ? 'font-bold underline decoration-2 decoration-pink-400 underline-offset-2' : ''">{{ a.name }}</span>
            <span v-if="a.role" class="text-xs"> ({{ a.role }})</span><template v-if="i < authors.length - 1">, </template>
          </template>
        </p>

        <div class="flex flex-wrap justify-center gap-1.5">
          <AppDraftBadge v-if="doc._draft" />
          <AppTag v-if="doc.kind" icon="ph:bookmark-simple">{{ doc.kind }}</AppTag>
          <AppTag v-if="status" :icon="status.icon">{{ status.label }}</AppTag>
          <AppTag v-if="doc.year" icon="ph:calendar-blank">{{ doc.year }}</AppTag>
          <AppTag v-if="doc.role" icon="ph:user">{{ doc.role }}</AppTag>
          <AppTag v-if="doc.venue" icon="ph:map-pin">{{ doc.venue }}</AppTag>
          <AppTag v-if="doc.grade" icon="ph:medal">{{ doc.grade }}</AppTag>
          <AppTag v-if="doc.language" icon="ph:translate">{{ doc.language }}</AppTag>
          <AppTag v-if="doc.license" icon="ph:scales">{{ doc.license }}</AppTag>
        </div>

        <ul v-if="doc.tags?.length" class="flex flex-wrap justify-center gap-1.5" aria-label="Technologies and topics">
          <li v-for="tag in doc.tags" :key="tag"><AppTag>{{ tag }}</AppTag></li>
        </ul>
      </header>

      <div
        v-if="hasLinks"
        class="drop-shadow-md frosted-glass rounded-lg border-white border-solid border-2 overflow-hidden"
      >
        <SectionEntryLinks :links="doc.links">
          <AppCopyButton v-if="doc.bibtex" :text="doc.bibtex" label="Copy BibTeX" icon="ph:quotes" />
        </SectionEntryLinks>
      </div>

      <section v-if="doc.abstract" class="drop-shadow-md frosted-glass rounded-lg border-white border-solid border-2">
        <h3 class="px-3 py-1.5 bg-periwinkle border-b border-white text-left text-base font-bold">Abstract</h3>
        <p class="p-3 text-sm">{{ doc.abstract }}</p>
      </section>

      <details
        v-if="pdf"
        class="drop-shadow-md frosted-glass rounded-lg border-white border-solid border-2 overflow-hidden"
      >
        <summary class="px-3 py-1.5 cursor-pointer select-none font-bold pink-hover transition-colors">
          <Icon class="-mt-0.5" name="ph:file-pdf" /> Read the PDF here
        </summary>
        <object :data="pdf" type="application/pdf" class="w-full h-[80vh] border-t border-white">
          <p class="p-3 text-center">
            Your browser can't show PDFs inline –
            <a :href="pdf" class="underline decoration-pink-400">open it directly</a>.
          </p>
        </object>
      </details>

      <ContentRenderer :value="doc" class="entry-prose" />
    </article>
  </SectionCard>
</template>

<script lang="ts" setup>
  const props = defineProps<{ doc: Record<string, any>; anchor: string }>();

  const status = computed(() => useEntryStatus(props.doc.status));

  const authors = computed(() =>
    (props.doc.authors ?? []).map((a: string | { name: string; me?: boolean; role?: string }) =>
      typeof a === "string" ? { name: a } : a
    )
  );

  const hasLinks = computed(() =>
    Object.values(props.doc.links ?? {}).some(v => (Array.isArray(v) ? v.length : v)) || props.doc.bibtex
  );

  const pdf = computed(() => {
    const p = props.doc.links?.pdf;
    return typeof p === "string" ? p : p?.url;
  });
</script>
