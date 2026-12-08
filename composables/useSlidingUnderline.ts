// Sliding underline for a row of links, revived from the old portfolio prototype's navbar.
// The bar sits under the active link, follows the mouse (and keyboard focus) while it's over
// the row, and slides back to the active link when it leaves.
//
// The container must be `position: relative`, with the links as its direct children; the bar
// is an absolutely positioned element inside it, styled from `style`. Call `refresh()` after
// the links or the active one change.
import type { Ref } from "vue";

type Options = {
  activeSelector: string; // finds the active link inside the container
  inset?: number;         // px trimmed from each side of the link
  offset?: number;        // px from the link's bottom edge to the bar's top
};

export function useSlidingUnderline(container: Ref<HTMLElement | null>, opts: Options) {
  const { activeSelector, inset = 6, offset = 0 } = opts;

  const style = ref<Record<string, string>>({ opacity: "0" });
  let hovered: HTMLElement | null = null;
  let shown = false; // first placement fades in where it is instead of sliding from the corner

  const links = () =>
    [...(container.value?.querySelectorAll<HTMLElement>(":scope > a") ?? [])];

  const place = () => {
    // The hovered link may have been replaced (new page's sections) while the mouse sat on it
    if (hovered && hovered.parentElement !== container.value) hovered = null;
    const el = hovered ?? container.value?.querySelector<HTMLElement>(activeSelector) ?? null;
    if (!el) {
      style.value = { ...style.value, opacity: "0" };
      return;
    }
    style.value = {
      left: `${el.offsetLeft + inset}px`,
      top: `${el.offsetTop + el.offsetHeight + offset}px`,
      width: `${Math.max(el.offsetWidth - 2 * inset, 0)}px`,
      opacity: "1",
      ...(shown ? {} : { transitionProperty: "opacity" }),
    };
    shown = true;
  };

  // Links change width when they turn bold, labels hide on phones, or the font loads
  let resize: ResizeObserver | null = null;
  const observe = () => {
    resize?.disconnect();
    if (!container.value) return;
    resize = new ResizeObserver(place);
    resize.observe(container.value);
    for (const a of links()) resize.observe(a);
  };

  const refresh = async () => {
    await nextTick();
    observe();
    place();
  };

  const linkFrom = (e: Event) => {
    const a = (e.target as HTMLElement | null)?.closest("a");
    return a && a.parentElement === container.value ? a : null;
  };

  const onEnter = (e: Event) => {
    const a = linkFrom(e);
    if (a && a !== hovered) {
      hovered = a;
      place();
    }
  };
  const onLeave = () => {
    hovered = null;
    place();
  };

  // Spread on the container: v-on="underlineEvents"
  const events = {
    mouseover: onEnter,
    focusin: onEnter,
    mouseleave: onLeave,
    focusout: onLeave,
  };

  onMounted(() => {
    refresh();
    document.fonts?.ready.then(place);
  });
  onBeforeUnmount(() => resize?.disconnect());

  return { style, events, refresh };
}
