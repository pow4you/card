<template>
  <div class="flex flex-col gap-4">
    <!-- Headline numbers -->
    <!-- Tiles wrap and grow, so every row is filled edge to edge -->
    <ul class="flex flex-wrap gap-2.5 max-sm:gap-1.5">
      <li
        v-for="tile in tiles"
        :key="tile.label"
        class="
          flex-[1_1_7rem]
          flex flex-col items-center gap-0.5
          px-2 py-3 max-sm:py-2
          drop-shadow-md frosted-glass rounded-lg
          border-white border-solid border-2
        "
      >
        <Icon :name="tile.icon" class="text-lg" />
        <span class="text-3xl max-sm:text-2xl font-bold leading-none">{{ tile.value }}</span>
        <span class="text-xs tracking-normal text-center">{{ tile.label }}</span>
      </li>
    </ul>

    <div class="grid gap-3 lg:grid-cols-2">
      <!-- Languages: one series, so one colour; values written next to the bars -->
      <section class="drop-shadow-md frosted-glass rounded-lg border-white border-solid border-2 overflow-hidden">
        <h3 class="px-3 py-1.5 bg-periwinkle border-b border-white text-left text-base font-bold pb-1.5">
          <Icon class="-mt-0.5" name="ph:code" /> Languages, by repository
        </h3>
        <ul class="flex flex-col gap-2 p-3 text-sm">
          <li
            v-for="l in languages"
            :key="l.name"
            class="grid grid-cols-[7rem_1fr_2rem] max-sm:grid-cols-[5.5rem_1fr_2rem] items-center gap-2"
            :title="`${l.name}: ${l.repos} ${l.repos === 1 ? 'repository' : 'repositories'}`"
          >
            <span class="truncate">{{ l.name }}</span>
            <span class="h-2 rounded bg-white/40">
              <span
                class="block h-full rounded bg-thulian-pink"
                :style="{ width: `${(l.repos / maxRepos) * 100}%` }"
              />
            </span>
            <span class="text-right tabular-nums">{{ l.repos }}</span>
          </li>
        </ul>
      </section>

      <!-- Recently pushed repositories -->
      <section class="drop-shadow-md frosted-glass rounded-lg border-white border-solid border-2 overflow-hidden">
        <h3 class="px-3 py-1.5 bg-periwinkle border-b border-white text-left text-base font-bold pb-1.5">
          <Icon class="-mt-0.5" name="ph:clock-counter-clockwise" /> Recently pushed
        </h3>
        <ul class="flex flex-col">
          <li v-for="r in stats.recent" :key="r.name" class="border-b border-white last:border-b-0">
            <NuxtLink :to="r.url" external class="flex flex-col gap-0.5 px-3 py-1.5 pink-hover transition-colors">
              <span class="flex items-center justify-between gap-2">
                <span class="font-bold truncate"><Icon class="-mt-0.5" name="fa6-brands:github" /> {{ r.name }}</span>
                <span class="text-xs whitespace-nowrap">{{ formatDate(r.pushedAt) }}</span>
              </span>
              <span v-if="r.description" class="text-xs tracking-normal text-left line-clamp-1">{{ r.description }}</span>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </div>

    <p class="text-xs text-center">
      From the public GitHub API, as of {{ formatDate(stats.fetchedAt) }}. Forks are not counted.
    </p>
  </div>
</template>

<script lang="ts" setup>
  type Stats = {
    url: string;
    since: string;
    followers: number;
    repos: number;
    stars: number;
    languages: { name: string; repos: number }[];
    recent: { name: string; url: string; description: string | null; language: string | null; pushedAt: string }[];
    fetchedAt: string;
  };

  const props = defineProps<{ stats: Stats; pypiPackages?: number }>();

  const tiles = computed(() => [
    { label: "Repositories", value: props.stats.repos, icon: "ph:git-branch" },
    { label: "Stars", value: props.stats.stars, icon: "ph:star" },
    { label: "PyPI packages", value: props.pypiPackages ?? 0, icon: "ph:package" },
    { label: "Followers", value: props.stats.followers, icon: "ph:users" },
    { label: "On GitHub since", value: new Date(props.stats.since).getUTCFullYear(), icon: "ph:calendar-check" },
  ]);

  // Top 6 languages, the rest folded into "Other"
  const languages = computed(() => {
    const all = props.stats.languages;
    const top = all.slice(0, 6);
    const rest = all.slice(6).reduce((sum, l) => sum + l.repos, 0);
    return rest ? [...top, { name: "Other", repos: rest }] : top;
  });
  const maxRepos = computed(() => Math.max(1, ...languages.value.map(l => l.repos)));

  // UTC, so the server-rendered date and the browser's date always agree
  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
</script>
