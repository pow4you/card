<template>
  <div
    class="
      flex flex-col items-center

      pt-24 pb-16 gap-8
    "
  >


    <slot />

    <!-- Austrian law wants the imprint reachable from every page, at all times -->
    <footer class="flex flex-wrap justify-center gap-2">
      <AppMoreLink to="/imprint/" icon="ph:identification-card">Imprint</AppMoreLink>
      <AppMoreLink to="/privacy/" icon="ph:shield-check">Privacy</AppMoreLink>
    </footer>

  </div>
</template>

<script lang="ts" setup>

</script>



<style>

</style>
