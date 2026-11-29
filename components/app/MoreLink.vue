<template>
  <!-- "Go further" link at the bottom of a window, e.g. "All projects →".
       Same size, border and hover as the navbar tabs (colours: .more-link in tailwind.css) -->
  <NuxtLink
    :to="to"
    class="
      more-link self-center
      flex items-center gap-1
      px-3 max-sm:px-2 py-1 text-sm
      rounded shadow-sm
      border-purple-100 border

      transition-all duration-300 ease-in-out
      hover:shadow-lg hover:border-purple-300 hover:border-opacity-70
    "
  >
    <Icon class="aspect-square" :name="icon" />
    <slot />
  </NuxtLink>
</template>

<script lang="ts" setup>
  withDefaults(defineProps<{ to: string; icon?: string }>(), { icon: "ph:arrow-right" });
</script>
