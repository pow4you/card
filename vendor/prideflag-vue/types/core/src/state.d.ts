import { type CustomFlag, type FlagName, type Orientation, type Pattern } from './flags';
import type { Fit } from './overlay';
export interface PrideflagInput {
    /** A flag name, or a flag of your own. */
    flag: FlagName | CustomFlag;
    orientation?: Orientation;
    /** Accessible name. Without it the flag is treated as decorative. */
    label?: string;
    /** stripes (default) or conic. */
    pattern?: Pattern;
    /** The colours in reverse order: the flag's mirror image. */
    mirror?: boolean;
    /** How many times the colours run, 1 (default) to 100. */
    repeat?: number | string;
    /** For conic: degrees clockwise from the usual starting point. */
    start?: number | string;
    /** How triangles and chevrons fit a narrow flag: contain (default) keeps their proportions, fill squeezes them. */
    fit?: Fit;
    /** Triangles, chevrons and symbols mirrored left to right. */
    flip?: boolean;
}
export interface PrideflagAria {
    role?: 'img';
    'aria-label'?: string;
    'aria-hidden'?: 'true';
}
export interface PrideflagData {
    'data-flag': string;
    'data-orientation': Orientation;
    /** Absent for stripes. */
    'data-pattern'?: 'conic';
    /** Absent unless mirrored. */
    'data-mirror'?: '';
}
export interface PrideflagState {
    /** Value for `data-flag`: the name as given, or `custom` for a custom flag. */
    name: string;
    /** CSS `background` value, undefined for an unknown flag or invalid colours. */
    background: string | undefined;
    orientation: Orientation;
    /** The pattern drawn: `stripes` when the one asked for doesn't apply to the flag. */
    pattern: Pattern;
    mirror: boolean;
    repeat: number;
    start: number;
    fit: Fit;
    flip: boolean;
    /** Attributes for the root element. A key that is absent must be removed. */
    aria: PrideflagAria;
    /** data-* attributes for the root element, the same as the CSS-only markup uses. */
    data: PrideflagData;
}
/** Everything a wrapper needs to render one flag. Each wrapper applies it to its root element. */
export declare function prideflagState({ flag, orientation, label, pattern, mirror, repeat, start, fit, flip }: PrideflagInput): PrideflagState;
