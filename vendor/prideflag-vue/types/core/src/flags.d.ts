import { type FlagOverlay, type ShapeOptions } from './overlay';
/**
 * A flag of your own: its stripe colours, first stripe first (top on the real flag).
 * Stripes are equally wide; repeat a colour to make its stripe wider.
 * Any CSS colour works, including `var(--brand)`.
 * For triangles, chevrons or symbols, pass `{ stripes, overlay }` (see FlagOverlay).
 */
export type CustomFlag = readonly string[] | CustomFlagSpec;
export interface CustomFlagSpec {
    stripes: readonly string[];
    overlay?: FlagOverlay;
    /**
     * The stripes stand side by side, first at the hoist, instead of one above the other, as on
     * the neurogender flag. Turned with the flag like any other: horizontal flags get them as rows.
     */
    columns?: boolean;
}
/**
 * How the colours are laid out:
 * - `stripes`: parallel stripes, as on the real flag.
 * - `conic`: around the centre, like the hands of a clock, starting at the top (vertical) or the
 *   left (horizontal) and going clockwise. `start` turns the starting point.
 */
export type Pattern = 'stripes' | 'conic';
export interface ColourOptions {
    /** The colours in reverse order, last first: the flag's mirror image. Shapes stay where they are. */
    mirror?: boolean;
    /** How many times the colours run, 1 (default) to 100. Whole numbers; anything else counts as 1. */
    repeat?: number;
}
export interface PatternOptions extends ColourOptions, ShapeOptions {
    pattern?: Pattern;
    /** For `conic`: degrees clockwise from the usual starting point. Default 0. */
    start?: number;
}
/** A repeat count from a prop or attribute: a whole number from 1 to 100, else 1. */
export declare function repeatCount(value: number | string | undefined): number;
/** Degrees from a prop or attribute; 0 for anything that isn't a finite number. */
export declare function startAngle(value: number | string | undefined): number;
/**
 * Gradient colour stops for equal stripes, e.g. `stripeStops(['#f00', '#fff', '#00f'])` gives
 * `#f00 33.33%, #fff 33.33% 66.67%, #00f 66.67%`. Neighbouring stripes of the same colour are merged.
 * `mirror` reverses the colours; `repeat` runs them several times.
 * Returns undefined when the list is empty or a colour contains `; : { } < > " ' \`.
 */
export declare function stripeStops(colours: readonly string[], options?: ColourOptions): string | undefined;
/** The same stops in reverse order, from stops written as by stripeStops or in flagStops. */
export declare function mirrorStops(colourStops: string): string;
/**
 * Gradient colour stops for each flag, listed from the first stripe to the last
 * (top to bottom on the real flag). The first twelve keep the colours and stop positions
 * of the original component in the card site. The colours from `lesbian-sappho` on were read
 * from the SVGs in the LGBTQIA+ Wiki pride flag gallery (lgbtqia.fandom.com/wiki/Pride_flag_gallery).
 */
declare const stops: {
    readonly lgbt: "#e00 16.66%, #f80 16.66% 33.33%, #fe0 33.33% 50%, #082 50% 66.66%, #05f 66.66% 83.33%, #708 83.33%";
    readonly gay: "#097 20%, #aec 20% 40%, #fff 40% 60%, #7be 60% 80%, #427 80%";
    readonly 'gay-7bars': "#097 14.29%, #2da 14.29% 28.57%, #aec 28.57% 42.86%, #fff 42.86% 57.14%, #7be 57.14% 71.43%, #54c 71.43% 85.71%, #427 85.71%";
    readonly lesbian: "#d30 20%, #f95 20% 40%, #fff 40% 60%, #d6a 60% 80%, #a06 80%";
    readonly 'lesbian-7bars': "#d30 14.29%, #e72 14.29% 28.57%, #f95 28.57% 42.86%, #fff 42.86% 57.14%, #d6a 57.14% 71.43%, #b59 71.43% 85.71%, #a06 85.71%";
    readonly bi: "#d07 37.5%, #959 37.5% 62.5%, #03a 62.5%";
    readonly pan: "#f28 33.33%, #fd0 33.33% 66.66%, #2bf 66.66%";
    readonly ace: "#000 25%, #aaa 25% 50%, #fff 50% 75%, #808 75%";
    readonly aro: "#3a4 20%, #ad7 20% 40%, #fff 40% 60%, #bbb 60% 80%, #000 80%";
    readonly demi: "#000 20%, #fff 20% 40%, #808 40% 60%, #fff 60% 80%, #000 80%";
    readonly trans: "#6cf 20%, #fab 20% 40%, #fff 40% 60%, #fab 60% 80%, #6cf 80%";
    readonly enby: "#ff3 25%, #fff 25% 50%, #95d 50% 75%, #222 75%";
    readonly 'lgbt-1978': string;
    readonly philadelphia: string;
    readonly aroace: string;
    readonly abrosexual: string;
    readonly graysexual: string;
    readonly omnisexual: string;
    readonly polysexual: string;
    readonly agender: string;
    readonly bigender: string;
    readonly demiboy: string;
    readonly demigirl: string;
    readonly genderfluid: string;
    readonly genderqueer: string;
    readonly 'lesbian-sappho': string;
    readonly butch: string;
    readonly femme: string;
    readonly 'ace-spectrum': string;
    readonly alloace: string;
    readonly 'oriented-aroace': string;
    readonly androsexual: string;
    readonly gynesexual: string;
    readonly bicurious: string;
    readonly ceterosexual: string;
    readonly cupiosexual: string;
    readonly fraysexual: string;
    readonly monosexual: string;
    readonly multisexual: string;
    readonly pomosexual: string;
    readonly queer: string;
    readonly queerhet: string;
    readonly 'straight-queer': string;
    readonly unlabeled: string;
    readonly 'aro-spectrum': string;
    readonly aroflux: string;
    readonly aroaceflux: string;
    readonly 'angled-aroace': string;
    readonly alloaro: string;
    readonly autoromantic: string;
    readonly cupioromantic: string;
    readonly desinoromantic: string;
    readonly frayromantic: string;
    readonly grayromantic: string;
    readonly lithromantic: string;
    readonly quoiromantic: string;
    readonly androgyne: string;
    readonly aporagender: string;
    readonly 'bigender-5bars': string;
    readonly boyflux: string;
    readonly girlflux: string;
    readonly demigender: string;
    readonly demiflux: string;
    readonly 'gender-neutral': string;
    readonly 'gender-nonconforming': string;
    readonly genderfae: string;
    readonly genderfaun: string;
    readonly genderflor: string;
    readonly genderflux: string;
    readonly graygender: string;
    readonly maverique: string;
    readonly multigender: string;
    readonly neutrois: string;
    readonly 'nonbinary-boy': string;
    readonly 'nonbinary-girl': string;
    readonly pangender: string;
    readonly polygender: string;
    readonly trigender: string;
    readonly transfeminine: string;
    readonly 'transfeminine-5bars': string;
    readonly transmasculine: string;
    readonly 'transmasculine-5bars': string;
    readonly waria: string;
    readonly progress: string;
    readonly 'progress-intersex': string;
    readonly intersex: string;
    readonly intergender: string;
    readonly demisexual: string;
    readonly demiromantic: string;
    readonly aegosexual: string;
    readonly aegoromantic: string;
    readonly polyamorous: string;
    readonly ally: string;
    readonly 'queer-chevron': string;
    readonly 'lesbian-labrys': string;
    readonly mogai: string;
    readonly xenogender: string;
    readonly neurogender: string;
};
/** Other names that map to a flag name. */
declare const aliases: {
    readonly bisexual: "bi";
    readonly pansexual: "pan";
    readonly asexual: "ace";
    readonly aromantic: "aro";
    readonly transgender: "trans";
    readonly 'non-binary': "enby";
    readonly nonbinary: "enby";
    readonly greysexual: "graysexual";
    readonly 'asexual-spectrum': "ace-spectrum";
    readonly 'aromantic-spectrum': "aro-spectrum";
    readonly greyromantic: "grayromantic";
    readonly greygender: "graygender";
    readonly 'gender-creative': "gender-nonconforming";
    readonly 'progress-pride': "progress";
    readonly 'intersex-inclusive': "progress-intersex";
    readonly polyamory: "polyamorous";
};
export type BaseFlagName = keyof typeof stops;
/** Colour stops per flag, without the angle: `linear-gradient(<angle>, <stops>)`. */
export declare const flagStops: Readonly<Record<BaseFlagName, string>>;
/** Shapes drawn over the stripes of some flags. Hoist coordinates are in flag heights. */
export declare const flagOverlays: Readonly<Partial<Record<BaseFlagName, FlagOverlay>>>;
/** Alias to flag name, e.g. `bisexual` to `bi`. */
export declare const flagAliases: Readonly<Record<FlagAlias, BaseFlagName>>;
export type FlagAlias = keyof typeof aliases;
export type FlagName = BaseFlagName | FlagAlias;
export type Orientation = 'horizontal' | 'vertical';
/** Every flag without aliases, in display order. */
export declare const baseFlags: BaseFlagName[];
/** Every accepted flag name, aliases included. */
export declare const flagNames: FlagName[];
export declare function resolveFlag(flag: FlagName): BaseFlagName | undefined;
/**
 * Reads a flag from text, e.g. an HTML attribute: a name, colours separated by commas
 * (`"#d07, #d07, #959, #03a, #03a"`), or a JSON `{ "stripes": [...], "overlay": {...} }`.
 * Commas inside `rgb(...)` and similar don't split.
 */
export declare function parseFlag(text: string): FlagName | CustomFlag;
/**
 * horizontal: stripes run left to right, first stripe on the left.
 * vertical: stripes run top to bottom, first stripe on top (as on the real flag).
 */
export declare const orientationAngles: Readonly<Record<Orientation, string>>;
/** Where `conic` starts, in degrees: at the top for vertical flags, at the left for horizontal ones. */
export declare const conicStarts: Readonly<Record<Orientation, number>>;
/** Flags whose stripes stand side by side, first at the hoist (see CustomFlagSpec.columns). */
export declare const columnFlags: ReadonlySet<BaseFlagName>;
/** The gradient angle for flags with columns: the hoist side first, turned with the flag. */
export declare const columnAngles: Readonly<Record<Orientation, string>>;
/** Whether a flag's stripes stand side by side (see CustomFlagSpec.columns). */
export declare function hasColumns(flag: FlagName | CustomFlag): boolean;
/**
 * Whether `conic` applies to a flag. It doesn't for flags whose design depends on a
 * triangle or chevron at the hoist or across the flag (a `hoist` or `full` overlay); those are
 * always drawn as stripes. Symbols in the middle (a `center` overlay) are kept.
 */
export declare function supportsPattern(flag: FlagName | CustomFlag): boolean;
/** The pattern a flag is drawn with: `stripes` when the one asked for doesn't apply to it. */
export declare function resolvePattern(flag: FlagName | CustomFlag, pattern: Pattern | undefined): Pattern;
/**
 * Gradient stops for a flag name or custom flag, with `mirror` and `repeat` applied. For the
 * CSS-only version, set it as `--prideflag-colours`. Undefined for an unknown name or invalid colours.
 */
export declare function flagColours(flag: FlagName | CustomFlag, options?: ColourOptions): string | undefined;
/**
 * The `from` angle of a conic flag: the orientation's starting point plus `start` degrees. Not
 * reduced to 0-360, so it is the same value the stylesheet computes.
 */
export declare function conicFrom(orientation?: Orientation, start?: number | string): string;
/**
 * CSS `background` value for a flag name or custom flag: the colours as stripes or a conic
 * gradient, with any overlay layers on top. Undefined for an unknown name or invalid colours.
 */
export declare function flagGradient(flag: FlagName | CustomFlag, orientation?: Orientation, options?: PatternOptions): string | undefined;
export {};
