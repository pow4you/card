<!-- eslint-disable vue/multi-word-component-names -->
<!-- <Icon name="ph:house" />: an icon from the sets bundled by modules/local-icons.
     Same markup as nuxt-icon, which this replaces: an inline <svg class="icon"> sized 1em.
     Uses Iconify's offline build, which never contacts an API and never touches browser storage. -->
<script lang="ts">
import { Icon as Iconify, addCollection } from "@iconify/vue/dist/offline";
import collections from "#build/local-icons.mjs";

// Runs once per bundle, not per <Icon>
const known = new Set<string>();
for (const collection of collections) {
  addCollection(collection);
  for (const name of [...Object.keys(collection.icons), ...Object.keys(collection.aliases ?? {})]) {
    known.add(`${collection.prefix}:${name}`);
  }
}
</script>

<script setup lang="ts">
defineProps<{ name: string }>();
</script>

<template>
  <Iconify v-if="known.has(name)" :icon="name" class="icon" width="1em" height="1em" />
  <!-- Not bundled: show the name, so it's easy to spot (the build log says why) -->
  <span v-else class="icon">{{ name }}</span>
</template>

<style scoped>
.icon {
  display: inline-block;
  vertical-align: middle;
}
</style>
