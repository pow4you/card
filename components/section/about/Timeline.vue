<template>
  <ol class="flex flex-col gap-3">
    <li
      v-for="(item, i) in items"
      :key="i"
      class="
        flex items-stretch max-sm:flex-col

        drop-shadow-md frosted-glass rounded-lg
        border-white border-solid border-2
        overflow-hidden
      "
    >
      <div
        class="
          min-w-40 w-40 max-sm:w-full
          px-3 py-2 max-sm:py-1
          bg-periwinkle
          border-r max-sm:border-r-0 max-sm:border-b border-white border-solid
          text-sm font-bold tracking-wide
        "
      >
        {{ item.when }}
      </div>

      <div class="flex-grow min-w-0 flex flex-col gap-1.5 px-4 py-2 max-sm:px-3">
        <header>
          <h3 class="text-left text-base font-bold pb-0">{{ item.title }}</h3>
          <p class="text-left text-sm">{{ item.org }}</p>
          <p v-if="item.note" class="text-left text-xs italic">{{ item.note }}</p>
        </header>

        <ul v-if="item.bullets?.length" class="list-disc pl-5 flex flex-col gap-1 text-xs tracking-normal">
          <li v-for="(b, j) in item.bullets" :key="j">{{ b }}</li>
        </ul>

        <div v-if="item.tags?.length || item.links?.length" class="flex flex-wrap gap-1.5 pt-0.5">
          <NuxtLink
            v-for="l in item.links ?? []"
            :key="l.url"
            :to="l.url"
            class="rounded pink-hover transition-colors"
          >
            <AppTag icon="ph:arrow-right">{{ l.label }}</AppTag>
          </NuxtLink>
          <AppTag v-for="t in item.tags ?? []" :key="t">{{ t }}</AppTag>
        </div>
      </div>
    </li>
  </ol>
</template>

<script lang="ts" setup>
  defineProps<{
    items: {
      when: string;
      title: string;
      org?: string;
      note?: string;
      bullets?: string[];
      tags?: string[];
      links?: { label: string; url: string }[];
    }[];
  }>();
</script>
