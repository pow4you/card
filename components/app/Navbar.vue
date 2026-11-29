<template>
  <div
    class="
      fixed top-0 left-0 z-10
      w-full

      text-sm

      frosted-glass backdrop-blur-lg shadow-lg
    "
  >
    <div
      class="
        p-2
        flex gap-4 place-content-center
        max-sm:gap-2
      "
    >
      <NuxtLink
        v-for="(link, index) of navigation"
        :key="link.path"
        :to="link.path"
        :active-class="isActive(link) ? 'font-bold' : '' "
        :title="link.title"
        :aria-label="link.title"
        class="
          row-start-1 row-span-1
          col-start-auto col-span-1

          flex gap-1 vertical-align-middle

          px-3 max-sm:px-2 py-1 frosted-glass rounded shadow-sm

          border-purple-100 border

          transition-all duration-300 ease-in-out
          hover:bg-opacity-50 hover:shadow-lg hover:border-purple-300 hover:border-opacity-70
        "
      >

        <Icon class="aspect-square vertical-align-middle h-full"
          :name="isActive(link) ? link.active_icon : link.icon"
        />
        <!-- On phones only the current page keeps its label, so all tabs fit in one row -->
        <span :class="(isActive(link) || index == 0) ? '' : 'max-sm:hidden'">{{ link.title }}</span>
      </NuxtLink>
    </div>

    <AppSectionNav />
  </div>
</template>

<script setup>

  const appConfig = useAppConfig();
  const navigation = appConfig.navigation;
  const route = useRoute();

  // A tab is active anywhere on its page, whatever #section is in the URL
  // ("/about/" and "/about" are the same page). Sections have their own row below.
  const norm = (p) => p.replace(/\/+$/, "") || "/";
  const isActive = (link) => norm(link.path) === norm(route.path);

</script>



<style>

</style>
