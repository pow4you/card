<template>
  <span
    class="
      inline-flex items-center gap-1
      px-2 py-0.5
      text-xs tracking-normal whitespace-nowrap

      frosted-glass rounded
      border-white border-solid border
    "
  >
    <Icon v-if="icon" class="-mt-px" :name="icon" />
    <slot />
  </span>
</template>

<script lang="ts" setup>
  defineProps<{ icon?: string }>();
</script>
