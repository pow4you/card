<template>
  <!-- Privacy notice under Art. 13 GDPR, kept to what the law requires: controller, purposes,
       legal bases, recipients, transfers, retention, rights. No extra promises, so nothing here
       goes stale when the site changes. Update it when a new service starts receiving visitors'
       data (an embed, external font or script, another analytics tool). -->
  <SectionCard CardIcon="ph:shield-check-bold" CardTitle="Privacy" id="Privacy">
    <div class="p-4 max-sm:p-3 flex flex-col gap-4">
      <h1 class="text-center pb-2">
        <Icon class="mx-.5" name="ph:sparkle"></Icon>
        Privacy
        <Icon class="mx-.5" name="ph:sparkle"></Icon>
      </h1>

      <div class="entry-prose max-w-3xl mx-auto">
        <h3>Controller</h3>
        <p>Lea Zeilinger, Vienna, Austria, <a :href="email.link">{{ email.user }}</a></p>

        <h3>Hosting</h3>
        <p>
          This site is hosted by Vercel Inc., USA. To deliver a page, Vercel processes your IP address and
          request details (page, time, referrer, browser) and keeps them in server logs for the minimum
          period necessary. Legal basis: my legitimate interest in delivering the site securely
          (Art. 6(1)(f) GDPR). Without this data the site can't be delivered.
        </p>

        <h3>Page view statistics</h3>
        <p>
          I use Vercel Web Analytics to count page views. It processes the page address, referrer, time,
          approximate location and device information. Vercel tells visitors apart by a hash of the request
          and discards visitor sessions after 24 hours. Legal basis: my legitimate interest in knowing
          which pages are read (Art. 6(1)(f) GDPR).
        </p>

        <h3>Email</h3>
        <p>
          If you email me, I process your address and message to reply. My mailbox is hosted by Google
          (Gmail). Emails are deleted once they're no longer needed. Legal basis: answering your request
          (Art. 6(1)(b) and (f) GDPR).
        </p>

        <h3>Transfers to the USA</h3>
        <p>
          Vercel and Google may process data in the USA. These transfers are based on the EU-US Data
          Privacy Framework (Art. 45 GDPR).
        </p>

        <h3>Your rights</h3>
        <p>
          You have the right to access, rectification, erasure, restriction of processing and data
          portability (Art. 15–20 GDPR). Write to <a :href="email.link">{{ email.user }}</a>.
        </p>
        <p>
          You can object at any time to processing based on legitimate interest (Art. 21 GDPR).
        </p>
        <p>
          You can lodge a complaint with the Austrian Data Protection Authority (Datenschutzbehörde),
          Barichgasse 40–42, 1030 Vienna, <a href="https://dsb.gv.at">dsb.gv.at</a>.
        </p>
        <p class="text-xs">Last updated 3 December 2026.</p>
      </div>
    </div>
  </SectionCard>
</template>

<script lang="ts" setup>
  const { about } = useAppConfig();
  // Same address as "Get in touch" on the About page (conf/about.js)
  const email = about.contact.find((c) => c.platform === "email")!;

  useHead({ title: "Privacy · Lea" });
</script>
