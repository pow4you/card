<template>
  <li
    class="
      flex flex-col
      drop-shadow-md frosted-glass rounded-lg
      border-white border-solid border-2
      overflow-hidden
    "
  >
    <div class="px-3 py-1.5 bg-periwinkle border-b border-white border-solid font-bold flex items-center gap-1.5">
      <Icon :name="point.icon" /> {{ point.title }}
    </div>
    <p class="flex-grow px-3 py-2 text-xs tracking-normal text-left">
      {{ point.text }}
    </p>
    <NuxtLink
      v-if="point.link"
      :to="point.link.url"
      class="px-3 py-1 text-xs border-t border-white border-solid pink-hover transition-colors flex items-center gap-1"
    >
      <Icon name="ph:arrow-right" /> {{ point.link.label }}
    </NuxtLink>
  </li>
</template>

<script lang="ts" setup>
  defineProps<{
    point: { title: string; icon: string; text: string; link?: { label: string; url: string } };
  }>();
</script>
