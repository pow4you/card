<template>
  <AppBonusbar class="mt-3" :links='[
    {name: "Introduction", icon:"ph:shooting-star", url: "/about/"},
    {name: "How I work", icon:"ph:compass-tool", url: "/about/#Workstyle"},
    {name: "Experience", icon:"ph:briefcase", url: "/about/#Experience"},
    {name: "Education", icon:"ph:graduation-cap", url: "/about/#Education"},
    {name: "Skills", icon:"ph:planet", url: "/about/#Skills"},
    {name: "Contact", icon:"ph:seal-check", url: "/about/#Contact"},
  ]' />

  <SectionCard CardIcon="ph:shooting-star-bold" CardTitle="Introduction" id="Introduction">
    <div class="p-4 max-sm:p-3 flex flex-col gap-3">
      <section>
        <h1 class="text-center pb-1">
          <Icon class="mx-.5" name="ph:sparkle"></Icon>
          Lea Zeilinger
          <Icon class="mx-.5" name="ph:sparkle"></Icon>
        </h1>
        <p class="text-center text-lg max-sm:text-base">
          Software engineer for embedded, full-stack and scientific software
        </p>
      </section>

      <div class="flex flex-wrap justify-center gap-1.5">
        <AppTag icon="ph:map-pin">Vienna, Austria</AppTag>
        <AppTag icon="ph:tag">she/her</AppTag>
        <AppTag icon="ph:translate">German (native) · English (fluent)</AppTag>
        <AppTag icon="ph:briefcase">Open to new roles</AppTag>
      </div>

      <section class="flex flex-col gap-2 max-w-3xl mx-auto">
        <p>
          I write software that has to hold up against real measurements. At qtlabs I worked on the
          pointing, acquisition and tracking system for ESA's QKDSat and on ground-station software for
          NASA's Psyche mission. My bachelor thesis keeps a 14 km free-space quantum link aligned at
          thousands of frames per second.
        </p>
        <p>
          In my own time I build open-source Python libraries, like a broker-less messaging layer and clean
          APIs around research code, plus web apps such as this site. I studied Computer Science at
          FH Technikum Wien (BSc with distinction, specialising in quantum security), after the IT HTL at
          TGM with a focus on cybersecurity.
        </p>
        <p>
          The things that interest me most right now are quantum communication and cryptography,
          distributed systems without a central broker, computer vision, and making research code usable
          for everyone else. I'm looking for a team where software meets hardware, measurements or
          research, and where reliability matters.
        </p>
        <p class="text-sm">
          Away from the keyboard: cosplay and making music.
        </p>
      </section>

      <nav class="flex flex-wrap justify-center gap-2 pt-1">
        <NuxtLink to="/projects/" class="rounded-lg pink-hover transition-colors">
          <AppTag icon="ph:rocket-launch">Projects</AppTag>
        </NuxtLink>
        <NuxtLink to="/research/" class="rounded-lg pink-hover transition-colors">
          <AppTag icon="ph:flask">Research</AppTag>
        </NuxtLink>
        <NuxtLink to="/about/#Contact" class="rounded-lg pink-hover transition-colors">
          <AppTag icon="ph:envelope-simple">Get in touch</AppTag>
        </NuxtLink>
      </nav>
    </div>
  </SectionCard>

  <SectionCard CardIcon="ph:compass-tool-bold" CardTitle="How I work" id="Workstyle">
    <div class="p-4 max-sm:p-3">
      <ul class="grid gap-3 md:grid-cols-2">
        <SectionAboutPoint v-for="point in about.workstyle" :key="point.title" :point="point" />
      </ul>
    </div>
  </SectionCard>

  <SectionCard CardIcon="ph:briefcase-bold" CardTitle="Experience" id="Experience">
    <div class="p-4 max-sm:p-3">
      <SectionAboutTimeline :items="about.experience" />
    </div>
  </SectionCard>

  <SectionCard CardIcon="ph:graduation-cap-bold" CardTitle="Education" id="Education">
    <div class="p-4 max-sm:p-3">
      <SectionAboutTimeline :items="about.education" />
    </div>
  </SectionCard>

  <SectionCard CardIcon="ph:planet-bold" CardTitle="Skills" id="Skills">
    <div class="p-4 max-sm:p-3">
      <ul class="grid grid-cols-4 max-xl:grid-cols-3 max-lg:grid-cols-2 gap-2.5 max-sm:gap-1.5 text-sm max-sm:text-xs">
        <SectionPronounsListblock
          v-for="(items, heading) in about.skills"
          :key="heading"
          :heading="heading"
          :items="items"
        />
      </ul>
    </div>
  </SectionCard>

  <SectionCard CardIcon="ph:seal-check-bold" CardTitle="Get in touch" id="Contact">
    <div class="p-4 max-sm:p-3 flex flex-col gap-3">
      <p class="text-center">
        Email is the quickest way to reach me. I'm happy to send my CV or more of my work on request.
      </p>
      <ul class="grid gap-2 md:grid-cols-3">
        <SectionSocialSmall
          v-for="c in about.contact"
          :key="c.platform"
          :link="c.link"
          :user="c.user"
          :name="c.name"
          :platform="c.platform"
          :icon="c.icon"
        />
      </ul>
    </div>
  </SectionCard>
</template>

<script lang="ts" setup>
  const { about } = useAppConfig();

  useHead({ title: "About · Lea" });
</script>

<style scoped lang="postcss">
*{
    @apply scroll-smooth scroll-mt-24
}
</style>
