<template>

  <SectionCard CardIcon="ph:house-bold" CardTitle="Home" id="Home">
    <div class="p-4 max-sm:p-3 gap-4 grid grid-cols-12 auto-rows-auto">

      <section class="flex flex-col col-span-4 gap-1 max-sm:hidden">
        <nuxt-img src="/assets/images/tis_a_pow.webp" alt="this ia a pow" />

        <Prideflag class="h-5" flag="lesbian" />

        <Prideflag class="h-5" flag="trans" />

        <!-- The real flag: upright stripes and 5:3, so the rings are drawn at their real size -->
        <Prideflag class="aspect-[5/3]" flag="mogai" orientation="vertical" />

        <AppMoreLink to="/projects/#prideflag" class="mt-2">Make your own</AppMoreLink>
      </section>

      <section class="col-span-8 max-sm:col-span-12 flex flex-col gap-2">
        <div>
          <h1 class="text-center pb-3">
            <Icon class="mx-.5" name="ph:sparkle"></Icon>
            Hi_ I'm Lea
            <Icon class="mx-.5" name="ph:sparkle"></Icon>
          </h1>
          <p class="text-center text-lg max-sm:text-base"><Icon name="ph:caret-double-right-bold"></Icon> Software engineer for embedded, full-stack and scientific software</p>
          <p class="text-center text-lg max-sm:text-base"><Icon name="ph:caret-double-right-bold"></Icon> C++ <Icon name="simple-icons:cplusplus"></Icon>, Python <Icon name="simple-icons:python"></Icon>, Java <Icon name="simple-icons:openjdk"></Icon>, Vue <Icon name="simple-icons:vuedotjs"></Icon>, Qt <Icon name="simple-icons:qt"></Icon></p>
        </div>

        <div
          v-for="(section, i) in pronouns"
          :key="i"
          class="flex flex-col gap-2 max-sm:gap-1 pt-2"
        >
          <h2 class="text-center">
            <Icon class="-mt-1 mr-1" :name="section.icon"></Icon>{{ useCapitalize(section.name) }}
          </h2>
          <ul class="flex flex-wrap justify-center
            justify-evenly gap-2.5 max-sm:gap-1.5
            [&>*]:max-lg:w-[calc((100%-0.625rem)/2)]
            [&>*]:lg:w-[calc((100%-2*0.625rem)/3)]
            text-sm max-sm:text-xs px-1.5">
              <SectionPronounsListblock
                v-for="(items, heading) in section.items"
                :key="heading"
                :heading="heading"
                :items="items"
              ></SectionPronounsListblock>
          </ul>
        </div>

        <AppMoreLink to="/about/" class="mt-2">More about me</AppMoreLink>
      </section>
    </div>
  </SectionCard>

  <SectionCard CardIcon="ph:heart-bold" CardTitle="Socials" id="Socials">
    <div class="p-4 max-sm:p-3 gap-4 max-sm:gap-3 grid grid-cols-12">
      <section class="col-span-4 max-md:col-span-12 flex flex-col gap-3">
        <h1 class="text-center">Socials</h1>
        <p class="text-justify sm:pr-2">
          Code goes to GitHub, 3D-printable models to MakerWorld, cosplay to Instagram, and the art I made at TGM lives on YouTube.
          That's everywhere I post. Projects and research have their own pages.
        </p>
        <AppLinkCard
          class="max-md:hidden"
          CardLink="https://instagram.com/powcosplay"
          CardTitle="Cosplay"
          CardIcon="game-icons:crystal-growth"
        >
          <NuxtImg src="/assets/images/cosplay/Reki_1.jpg" alt="One of my cosplays"></NuxtImg>
        </AppLinkCard>
      </section>

      <div class="col-span-8 max-md:col-span-12 flex flex-col gap-3">
        <ul class="flex flex-col gap-2">
          <SectionSocialLarge
            v-for="account in accounts"
            :key="account.link"
            :link="account.link"
            :img="account.img"
            :user="account.user"
            :name="account.name"
            :platform="account.platform"
            :icon="account.icon"
            :description="account.description"
          />
        </ul>
        <AppMoreLink to="/about/#Contact" icon="ph:envelope-simple">Get in touch</AppMoreLink>
      </div>
    </div>
  </SectionCard>

  <SectionCard v-if="github" CardIcon="fa6-brands:github" CardTitle="GitHub" id="GitHub">
    <div class="p-4 max-sm:p-3 flex flex-col gap-3">
      <SectionGithubStats :stats="github" :pypi-packages="pypiPackages ?? 0" />
      <!-- One link per account (current first) -->
      <nav class="flex flex-wrap justify-center gap-2">
        <AppMoreLink
          v-for="a in github.accounts ?? [{ user: github.user, url: github.url }]"
          :key="a.user"
          :to="`${a.url}?tab=repositories`"
          icon="fa6-brands:github"
        >{{ a.user }} repositories</AppMoreLink>
      </nav>
    </div>
  </SectionCard>

  <SectionCard CardIcon="ph:fire-bold" CardTitle="Hotlist" id="Hotlist">
    <div class="p-4 max-sm:p-3 flex flex-col gap-3">
      <p class="text-center text-lg max-sm:text-base">
        What I'm working on right now.
      </p>
      <ul class="grid gap-3 lg:grid-cols-2">
        <SectionEntryCard
          v-for="doc in hotlist"
          :key="doc._path"
          :doc="doc"
          :anchor="useEntryAnchor(doc)"
          base="/projects/"
        />
      </ul>
      <AppMoreLink to="/projects/">All projects</AppMoreLink>
    </div>
  </SectionCard>

</template>

<script lang="ts" setup>
  import { Prideflag } from "@prideflag/vue";

  const appConfig = useAppConfig();
  const { links, pronouns } = appConfig;

  const accounts = links.flatMap(section => section.items);

  // Projects with a "hot:" number in their frontmatter, in that order
  const { data: hotlist } = await useAsyncData("hotlist", () =>
    queryContent("projects").where({ hot: { $exists: true } }).sort({ hot: 1, $numeric: true }).find()
  );

  // Distinct PyPI packages linked from project entries
  const { data: pypiPackages } = await useAsyncData("pypi-packages", async () => {
    const docs = await queryContent("projects").only(["links"]).find();
    const urls = docs
      .flatMap(d => [d.links?.dist].flat())
      .filter(Boolean)
      .map(v => (typeof v === "string" ? v : v.url))
      .filter(url => url.includes("pypi.org"));
    return new Set(urls).size;
  });

  // Numbers from the GitHub API (server/api/github.json.get.ts). The ".json" matters: the
  // prerendered copy is a static file, and without the extension Vercel serves it as
  // application/octet-stream, so the stats vanished after navigating back to this page.
  const { data: github } = await useFetch("/api/github.json");
</script>
