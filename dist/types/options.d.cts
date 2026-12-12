import { MacroPackageClass } from './macros.cjs';
export type Hyphenator = (text: string) => string;
export interface Options {
    documentClass: string;
    precision: number;
    hyphenate: boolean | Hyphenator;
    CustomMacros?: MacroPackageClass;
}
export interface HtmlOptions extends Options {
    styles: Array<string>;
}
export type PackageOpts = Map<string, string>;
