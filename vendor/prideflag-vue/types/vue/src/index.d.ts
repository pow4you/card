import type { App } from 'vue';
import Prideflag from './Prideflag.vue';
export { Prideflag };
export * from '../../core/src';
/** Registers <Prideflag> globally: app.use(PrideflagPlugin). */
export declare const PrideflagPlugin: {
    install(app: App): void;
};
export default Prideflag;
