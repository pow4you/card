<template>
  <!-- Small "go further" link at the bottom of a window, e.g. "All projects →" -->
  <NuxtLink :to="to" class="self-center rounded-lg pink-hover transition-colors">
    <AppTag :icon="icon">
      <slot />
    </AppTag>
  </NuxtLink>
</template>

<script lang="ts" setup>
  withDefaults(defineProps<{ to: string; icon?: string }>(), { icon: "ph:arrow-right" });
</script>
