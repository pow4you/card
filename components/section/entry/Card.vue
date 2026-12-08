<template>
  <li
    class="
      flex items-stretch
      w-full h-full

      shadow-card surface rounded-lg
      border-white border-solid border-2
      overflow-hidden
    ">
    <div
      class='
        grid place-content-center
        min-w-20 w-20
        p-2
        max-sm:hidden

        border-r border-white border-solid '>
      <nuxt-img
        v-if="doc.cover"
        :src="doc.cover"
        :alt="doc.title"
        class="overflow-hidden aspect-square object-cover surface rounded-full border-2 border-white"
      />
      <Icon
        v-else
        class="overflow-visible h-full w-full p-3 aspect-square surface rounded-full border-2 border-white"
        size="4rem"
        :name="doc.icon || 'ph:cube'"
      />
    </div>

    <div class="flex-grow flex flex-col items-stretch min-w-0">
      <NuxtLink
        :to="target"
        class="
          flex-grow
          px-4 py-1.5 max-sm:px-3
          cursor-pointer transition duration-300 ease-in-out pink-hover
          flex flex-col gap-1
        "
      >
        <header class="font-bold tracking-wide flex flex-wrap items-center gap-x-2 gap-y-1 text-left">
          <Icon class="-mt-0.5 sm:hidden" :name="doc.icon || 'ph:cube'" />
          <span>{{ doc.card_title || doc.title }}</span>
          <Icon v-if="doc.spotlight" class="text-pink-500" name="ph:star-fill" title="Featured" />
          <AppDraftBadge v-if="doc._draft" />
        </header>
        <p class="text-xs tracking-normal text-left">
          {{ doc.summary }}
        </p>
        <div class="flex flex-wrap gap-1.5 pt-1">
          <AppTag v-if="doc.kind" icon="ph:bookmark-simple">{{ doc.kind }}</AppTag>
          <AppTag v-if="status" :icon="status.icon">{{ status.label }}</AppTag>
          <AppTag v-if="doc.year" icon="ph:calendar-blank">{{ doc.year }}</AppTag>
          <AppTag v-if="updated.exact" icon="ph:clock-counter-clockwise" title="Last updated">{{ updated.date }}</AppTag>
        </div>
      </NuxtLink>

      <SectionEntryLinks
        class="border-t"
        :links="doc.links"
        :only="['repo', 'dist', 'showcase', 'pdf']"
        collapse
      >
        <NuxtLink
          :to="target"
          class="flex items-center gap-1.5 px-4 py-1.5 max-sm:px-3 border-r border-white border-solid transition duration-300 ease-in-out pink-hover"
        >
          <Icon :name="base ? 'ph:arrow-right' : 'ph:arrow-down'" /> Read
        </NuxtLink>
      </SectionEntryLinks>
    </div>
  </li>
</template>

<script lang="ts" setup>
  // `base`: page the window lives on, when the card is shown somewhere else (e.g. "/projects/")
  const props = defineProps<{ doc: Record<string, any>; anchor: string; base?: string }>();

  const status = computed(() => useEntryStatus(props.doc.status));
  // Only shown when it's a real day (front matter or diary), so the build year doesn't matter here
  const updated = computed(() => useEntryUpdated(props.doc, 0));
  const target = computed(() => `${props.base ?? ""}#${props.anchor}`);
</script>
