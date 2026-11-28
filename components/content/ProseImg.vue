<template>
  <!-- Markdown images: ![alt text](/assets/images/… "Optional caption")
       Spans instead of <figure>, because Markdown puts images inside a <p>. -->
  <span class="entry-figure">
    <img :src="src" :alt="alt" :width="width" :height="height" loading="lazy" />
    <span v-if="title" class="entry-caption">{{ title }}</span>
  </span>
</template>

<script lang="ts" setup>
  defineProps<{
    src: string;
    alt?: string;
    title?: string;
    width?: string | number;
    height?: string | number;
  }>();
</script>
