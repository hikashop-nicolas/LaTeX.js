declare const clsFontSizes: readonly ["tiny", "scriptsize", "footnotesize", "small", "normalsize", "large", "Large", "LARGE", "huge", "Huge"];
export type FontSize = (typeof clsFontSizes)[number];
export declare const fontSizes: Set<string>;
export interface ListSpacing {
    topsep: number;
    parsep: number;
    itemsep: number;
}
export interface SizeOption {
    fontSizes: Record<FontSize, number>;
    parindent: number;
    smallskipamount: number;
    medskipamount: number;
    bigskipamount: number;
    lists: [ListSpacing, ListSpacing, ListSpacing];
    listiSmall: ListSpacing;
    listiFootnotesize: ListSpacing;
    textwidth: number;
    marginparsep: number;
    marginparsepBook: number;
    marginparpush: number;
}
export declare const fixedLengths: {
    columnsep: number;
    columnseprule: number;
};
export declare const standardSizes: {
    10: SizeOption;
    11: SizeOption;
    12: SizeOption;
};
export declare function sizeOption(pt: number): SizeOption;
export declare function standardSize(size: SizeOption): 10 | 11 | 12;
export declare function listSpacing(size: SizeOption, depth: number, fontSize?: string): ListSpacing | undefined;
export declare function classLengths(size: SizeOption): Map<string, number>;
export declare function cssVariables(size: SizeOption): Map<string, number>;
export {};
