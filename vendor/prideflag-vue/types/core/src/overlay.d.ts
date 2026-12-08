import type { Orientation } from './flags';
/**
 * Vector shapes drawn over the stripes, as SVG markup. Each layer has its own coordinates,
 * all measured in flag heights so shapes keep their proportions however wide the flag is:
 *
 * - `hoist`: anchored to the hoist (the edge on the left of the real flag). x is the distance
 *   from the hoist, y runs from 0 (top) to 1 (bottom). `hoistWidth` (default 1) says how far the
 *   shapes reach. Triangles and chevrons. They always span the hoist; in a flag too narrow for
 *   them they are drawn smaller, or with `fit: 'fill'` squeezed narrower.
 * - `center`: centred on the flag. y runs from -0.5 to 0.5 across the height; x is centred too,
 *   and `centerWidth` (default 1) says how wide the symbol is. Symbols. A symbol is as big as on
 *   the real flag when the flag has room for it, and shrinks to fit when it hasn't, e.g. in a
 *   narrow flag or a thin bar.
 * - `full`: stretched over the whole flag, x and y from 0 to 1. For designs that span the
 *   flag's full width, such as the ally flag's chevron.
 *
 * Layers are drawn center over hoist over full over the stripes. `shapes` builds the markup;
 * any SVG markup works. Colours inside the markup must be literal colours: an SVG image can't
 * read the page's CSS variables.
 */
export interface FlagOverlay {
    hoist?: string;
    center?: string;
    full?: string;
    /** Width of the `center` symbol in flag heights, from x = -width/2 to width/2. Default 1. */
    centerWidth?: number;
    /** How far the `hoist` shapes reach from the hoist, in flag heights. Default 1. */
    hoistWidth?: number;
}
/**
 * How `hoist` shapes fit a flag too narrow for them:
 * - `contain` (default): they keep their proportions and are drawn smaller, centred on the hoist. The
 *   bands of chevrons carry on along the rest of the hoist at the same angle.
 * - `fill`: they keep the full height of the hoist and are squeezed narrower.
 * Symbols in the middle always keep their proportions.
 */
export type Fit = 'fill' | 'contain';
export interface ShapeOptions {
    fit?: Fit;
    /** The shapes mirrored left to right on the real flag: hoist shapes move to the far end. */
    flip?: boolean;
}
/** Builders for overlay markup. Coordinates are in flag heights (see FlagOverlay). */
export declare const shapes: {
    polygon(colour: string, points: readonly (readonly [number, number])[]): string;
    /**
     * A chevron or triangle at the hoist, pointing away from it: filled from the hoist up to two
     * edges that meet at (apex, 0.5) and cross the top and bottom edges at x = top. top 0 gives a
     * triangle with its base on the hoist; a negative top starts the edges on the hoist itself.
     * Stack several, outermost first, for bands like the Progress Pride flag.
     *
     * The edges carry on past the top and bottom, so the whole shape is one triangle. Where the
     * hoist is longer than the shapes (a narrow flag with `fit: 'contain'`) the outer bands still
     * reach along it at the same angle instead of stopping at the old corners.
     */
    chevron(colour: string, top: number, apex: number): string;
    circle(colour: string, cx: number, cy: number, r: number): string;
    /** A circle outline; r is measured to the middle of the line. */
    ring(colour: string, cx: number, cy: number, r: number, width: number): string;
    /**
     * A segment of a ring around (cx, cy), between radii inner and outer (0 for a pie slice), from
     * angle `from` to `to` in degrees, clockwise from the top. Twelve of 30 degrees make a full ring.
     */
    sector(colour: string, cx: number, cy: number, inner: number, outer: number, from: number, to: number): string;
    /** A path drawn as a line `width` wide rather than filled, e.g. arcs or an infinity sign. */
    stroke(colour: string, width: number, d: string): string;
    /** Any SVG path, e.g. a symbol drawn in a vector editor and scaled to flag heights. */
    path(colour: string, d: string): string;
};
/** CSS background layers for an overlay, topmost first, without the stripes. */
export declare function overlayLayers(overlay: FlagOverlay | undefined, orientation?: Orientation, options?: ShapeOptions): string[];
