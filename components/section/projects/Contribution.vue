<template>
  <li
    class="
      flex items-stretch

      drop-shadow-md frosted-glass rounded-lg
      border-white border-solid border-2
      overflow-hidden
    ">
    <div
      class='
        p-1
        grid place-content-center

        min-w-16 w-16
        min-h-full

        border-r border-white border-solid '>
      <Icon
        class="overflow-visible h-full w-full p-1.5 aspect-square frosted-glass self-center rounded-full border-2 border-white"
        size="5rem"
        :name="kind.icon"
      />
    </div>

    <component
      :is="item.link ? NuxtLink : 'div'"
      :to="item.link"
      :class="[
        'flex-grow min-w-0 py-2 flex flex-col gap-1',
        item.link ? 'cursor-pointer transition duration-300 ease-in-out pink-hover' : ''
      ]"
    >
      <header class="px-3 text-md font-bold tracking-wide flex flex-wrap items-center gap-x-2 gap-y-1">
        {{ item.title }}
        <AppDraftBadge v-if="item.draft" />
      </header>
      <p class="px-3 text-xs tracking-wide text-left">
        <Icon class="-mt-0.5" name="fa6-brands:github" v-if="item.repo?.includes('github.com')" />
        {{ item.project }}
        <template v-if="item.year"> · {{ item.year }}</template>
      </p>
      <p v-if="item.description" class="px-3 text-xs tracking-normal text-left">
        {{ item.description }}
      </p>
      <div class="px-3 flex flex-wrap gap-1.5">
        <AppTag :icon="kind.icon">{{ kind.label }}</AppTag>
        <AppTag v-if="status" :icon="status.icon">{{ status.label }}</AppTag>
      </div>
    </component>
  </li>
</template>

<script lang="ts" setup>
  import { NuxtLink } from '#components';

  const props = defineProps<{ item: Record<string, any> }>();

  const KIND: Record<string, { label: string; icon: string }> = {
    pr:         { label: "Pull request", icon: "ph:git-pull-request" },
    issue:      { label: "Issue",        icon: "ph:bug" },
    maintainer: { label: "Maintainer",   icon: "ph:wrench" },
    docs:       { label: "Docs",         icon: "ph:book-open" },
    review:     { label: "Review",       icon: "ph:eye" },
  };

  const STATUS: Record<string, { label: string; icon: string }> = {
    merged: { label: "Merged", icon: "ph:git-merge" },
    open:   { label: "Open",   icon: "ph:circle-dashed" },
    closed: { label: "Closed", icon: "ph:x-circle" },
  };

  const kind = computed(() => KIND[props.item.kind] ?? KIND.pr);
  const status = computed(() => STATUS[props.item.status]);
</script>
