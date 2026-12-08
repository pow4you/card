/** One colour band of a gradient, from start to end in percent of the gradient's length. */
export interface Band {
    colour: string;
    start: number;
    end: number;
}
/** Reads stops written by formatBands (and the hand-written stops of the original flags). */
export declare function parseBands(stops: string): Band[];
/** Gradient stops with hard edges. Neighbouring bands of the same colour are merged. */
export declare function formatBands(bands: readonly Band[]): string;
/** The bands in reverse order, last first, each keeping its width: the mirror image. */
export declare function mirrorBands(bands: readonly Band[]): Band[];
/** The bands `times` times over the same length, each copy 1/times as long. */
export declare function repeatBands(bands: readonly Band[], times: number): Band[];
