<template>
  <button
    type="button"
    class="flex items-center gap-1.5 px-4 py-1.5 max-sm:px-3 border-r border-white border-solid transition duration-300 ease-in-out pink-hover"
    @click="copy"
  >
    <Icon :name="copied ? 'ph:check-bold' : icon" />
    {{ copied ? "Copied!" : label }}
  </button>
  <pre
    v-if="fallback"
    class="basis-full text-xs p-2 m-2 rounded frosted-glass border border-white overflow-x-auto select-all font-argon"
  >{{ text }}</pre>
</template>

<script lang="ts" setup>
  const props = withDefaults(defineProps<{ text: string; label?: string; icon?: string }>(), {
    label: "Copy",
    icon: "ph:copy",
  });

  const copied = ref(false);
  const fallback = ref(false);

  const legacyCopy = (text: string) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove();
    return ok;
  };

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(props.text);
      ok = true;
    } catch {
      ok = legacyCopy(props.text);
    }

    if (ok) {
      copied.value = true;
      setTimeout(() => (copied.value = false), 1800);
    } else {
      // Clipboard blocked entirely – show the text so it can be copied by hand.
      fallback.value = true;
    }
  };
</script>
