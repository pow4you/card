import { inject } from '@vercel/analytics';

// Vercel Web Analytics: no cookies, page views only (disclosed on pages/privacy.vue).
// Visitors whose browser sends Global Privacy Control or Do Not Track don't get the script at all.
// That's a courtesy, not something the privacy page promises.
const optedOut = () =>
  (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true ||
  navigator.doNotTrack === '1';

export default defineNuxtPlugin(() => {
  if (optedOut()) return;
  inject();
});
