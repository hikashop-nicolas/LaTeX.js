/** nodes to append: a node, nothing, or arrays of those, however deeply nested */
export type Nodes = Node | null | undefined | Nodes[];
/**
 * Create an HTML element with the given classes and style.
 */
export declare function createTag<Tag extends keyof HTMLElementTagNameMap>(tagName: Tag, classes?: string, style?: string): HTMLElementTagNameMap[Tag];
/**
 * Append the nodes to the parent, in their order, skipping null and undefined.
 *
 * @returns the parent
 */
export declare function appendChildren<T extends Node>(parent: T, children?: Nodes): T;
export declare function isBlockLevel(el: HTMLElement): boolean;
/**
 * Is the node a block-level element, or is one somewhere in it?
 */
export declare function containsBlock(node: Node): boolean;
/**
 * The custom elements that take the place of the elements in which HTML doesn't allow block-level elements, if they
 * contain some.
 */
export declare const BlockContainers: Record<string, HtmlElementFactory | undefined>;
/**
 * The HtmlElementFactory type is needed for typing `HtmlElements`.
 * a tag name, or a factory creating the (empty) element
 */
export type HtmlElementFactory = string | (() => HTMLElement);
/**
 * The mapping of the generic element kinds to HTML: a tag name or an element factory.
 * Every ElementKind has to be mapped, checked by `satisfies`.
 */
export declare const HtmlElements: {
    inline: string;
    block: string;
    part: string;
    chapter: string;
    section: string;
    subsection: string;
    subsubsection: string;
    paragraph: string;
    subparagraph: string;
    linebreak: string;
    par: string;
    listitem: string;
    term: string;
    description: string;
    verbatim: string;
    verb: () => HTMLElement;
    titlepage: () => HTMLDivElement;
    title: () => HTMLDivElement;
    author: () => HTMLDivElement;
    date: () => HTMLDivElement;
    abstract: () => HTMLDivElement;
    float: string;
    caption: string;
    list: () => HTMLDivElement;
    unorderedList: () => HTMLUListElement;
    orderedList: () => HTMLOListElement;
    descriptionList: () => HTMLDListElement;
    itemlabel: () => HTMLSpanElement;
    quote: () => HTMLDivElement;
    quotation: () => HTMLDivElement;
    verse: () => HTMLDivElement;
};
/**
 * HTML element factories that need arguments or are only used internally by the HtmlGenerator;
 * these are not part of the generic ElementKinds, the Generator offers dedicated create*() methods.
 */
export declare const HtmlFactories: {
    multicols: (c: number) => () => HTMLDivElement;
    anchor: (id: string) => () => HTMLAnchorElement;
    link: (url?: string) => () => HTMLAnchorElement;
    image: (width: string | undefined, height: string | undefined, url: string) => () => HTMLImageElement;
    marginPars: (margin: string) => () => HTMLElement;
    footnotes: () => HTMLElement;
    picture: () => HTMLSpanElement;
    pictureCanvas: () => HTMLSpanElement;
};
