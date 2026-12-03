<template>
  <!-- Required for every Austrian website: § 25 Mediengesetz. A personal site like this one counts
       as a "kleine Website" (§ 25 Abs 5), so name and place of residence are enough; no street
       address. If the site ever offers paid services, § 5 ECG asks for a full postal address and
       more. Keep it to the required fields. -->
  <SectionCard CardIcon="ph:identification-card-bold" CardTitle="Imprint" id="Imprint">
    <div class="p-4 max-sm:p-3 flex flex-col gap-4">
      <section>
        <h1 class="text-center pb-2">
          <Icon class="mx-.5" name="ph:sparkle"></Icon>
          Imprint
          <Icon class="mx-.5" name="ph:sparkle"></Icon>
        </h1>
        <p class="text-center">
          Disclosure under § 25 of the Austrian Media Act (Offenlegung gemäß § 25 Mediengesetz)
        </p>
      </section>

      <dl class="grid grid-cols-[max-content_1fr] max-sm:grid-cols-1 gap-x-4 gap-y-1 max-w-xl mx-auto text-sm">
        <dt class="font-bold">Media owner (Medieninhaberin)</dt>
        <dd class="max-sm:pb-1">Lea Zeilinger</dd>
        <dt class="font-bold">Place of residence</dt>
        <dd class="max-sm:pb-1">Vienna, Austria</dd>
        <dt class="font-bold">Contact</dt>
        <dd class="entry-prose"><a :href="email.link">{{ email.user }}</a></dd>
      </dl>
    </div>
  </SectionCard>
</template>

<script lang="ts" setup>
  const { about } = useAppConfig();
  // Same address as "Get in touch" on the About page (conf/about.js)
  const email = about.contact.find((c) => c.platform === "email")!;

  useHead({ title: "Imprint · Lea" });
</script>
