/**
 * Stylesheet for using the flags without JavaScript:
 * <div class="prideflag" data-flag="trans" data-orientation="vertical" data-pattern="conic" data-mirror></div>
 * The markup is the same as the root element the components render. `--prideflag-start` turns a
 * conic flag (e.g. `90deg`). For repeats, set `--prideflag-colours` to what `flagColours()` gives.
 * A flag of your own sets `--prideflag-stops` (and `--prideflag-stops-mirror` for data-mirror), and
 * `--prideflag-overlay` for shapes, inline or in a rule for its own `data-flag`. `stripeStops()`,
 * `mirrorStops()` and `overlayLayers()` give the values. Written to dist/prideflag.css at build time.
 */
export declare function buildCss(): string;
