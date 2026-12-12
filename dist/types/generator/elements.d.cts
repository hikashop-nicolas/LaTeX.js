declare const kinds: readonly ["inline", "block", "part", "chapter", "section", "subsection", "subsubsection", "paragraph", "subparagraph", "par", "linebreak", "list", "unorderedList", "orderedList", "descriptionList", "quote", "quotation", "verse", "listitem", "itemlabel", "term", "description", "titlepage", "title", "author", "date", "abstract", "float", "caption", "verb", "verbatim"];
export type ElementKind = typeof kinds[number];
export declare const Elements: {
    readonly [K in ElementKind]: K;
};
export declare function isElementKind(kind: unknown): kind is ElementKind;
export declare function isListElementKind(kind: unknown): kind is ElementKind;
export {};
