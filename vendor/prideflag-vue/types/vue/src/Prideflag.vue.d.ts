import { type CustomFlag, type FlagName, type Fit, type Orientation, type Pattern } from '../../core/src';
type __VLS_Props = {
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
    repeat?: number;
    /** For conic: degrees clockwise from the usual starting point. */
    start?: number;
    /** How triangles and chevrons fit a narrow flag: contain (default) keeps their proportions, fill squeezes them. */
    fit?: Fit;
    /** Triangles, chevrons and symbols mirrored left to right. */
    flip?: boolean;
};
declare const _default: import("vue").DefineComponent<__VLS_WithDefaults<__VLS_TypePropsToOption<__VLS_Props>, {
    orientation: string;
    label: undefined;
    pattern: string;
    mirror: boolean;
    repeat: number;
    start: number;
    fit: string;
    flip: boolean;
}>, {}, unknown, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToOption<__VLS_Props>, {
    orientation: string;
    label: undefined;
    pattern: string;
    mirror: boolean;
    repeat: number;
    start: number;
    fit: string;
    flip: boolean;
}>>>, {
    start: number;
    pattern: Pattern;
    mirror: boolean;
    repeat: number;
    orientation: Orientation;
    label: string;
    fit: Fit;
    flip: boolean;
}, {}>;
export default _default;
type __VLS_WithDefaults<P, D> = {
    [K in keyof Pick<P, keyof P>]: K extends keyof D ? __VLS_PrettifyLocal<P[K] & {
        default: D[K];
    }> : P[K];
};
type __VLS_NonUndefinedable<T> = T extends undefined ? never : T;
type __VLS_TypePropsToOption<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? {
        type: import('vue').PropType<__VLS_NonUndefinedable<T[K]>>;
    } : {
        type: import('vue').PropType<T[K]>;
        required: true;
    };
};
type __VLS_PrettifyLocal<T> = {
    [K in keyof T]: T[K];
} & {};
