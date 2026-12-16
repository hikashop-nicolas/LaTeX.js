import { Generator, ElementKind } from '../generator.cjs';
import { HtmlElementFactory } from './elements.cjs';
import { Table } from '../tables.cjs';
import { HtmlOptions } from '../../options.cjs';
import { CurrentLabel } from '../references.cjs';
import { MarginPar } from '../floats.cjs';
import { Length, Vector } from '../../types.cjs';
export declare class HtmlGenerator extends Generator<Node> {
    #private;
    _options: HtmlOptions;
    marginPars: MarginPar<Node>[];
    constructor(options?: Partial<HtmlOptions>);
    reset(): void;
    get options(): HtmlOptions;
    plainText(node: Node): string;
    /**
     * @return the HTMLDocument for use as a standalone webpage
     * @param baseURL the base URL to use to build an absolute URL
     */
    htmlDocument(baseURL?: string): HTMLDocument;
    /**
     * @return a DocumentFragment consisting of stylesheets and scripts
     */
    stylesAndScripts(baseURL?: string): DocumentFragment;
    /**
     * @return DocumentFragment, the full page without stylesheets or scripts
     */
    domFragment(): DocumentFragment;
    applyLengthsAndGeometryToDom(el: HTMLElement): void;
    createDocument(fs: any): void;
    create(kind: ElementKind, children?: Node | null | (Node | null)[], classes?: string, lengths?: ReadonlyMap<string, Length>): HTMLElement;
    useLengths(node: Node, names: readonly string[]): void;
    isContainer(node: Node): boolean;
    append(node: Node, content: Node[]): void;
    isVSpace(node: Node): boolean;
    setId(node: HTMLElement, id: string): void;
    protected createElement(type: HtmlElementFactory, children?: Node | null | (Node | null)[], classes?: string): HTMLElement;
    createText(t: string): any;
    createVerbatim(t: string): HTMLElement;
    createFragment(...args: (Node | Node[])[]): DocumentFragment | Node | undefined;
    createImage(width: string | undefined, height: string | undefined, url: string): HTMLElement;
    createLink(url?: string, children?: Node | Node[] | null): HTMLElement;
    createMinipage(classes: string, style: string, content: unknown[]): HTMLElement;
    createFill(kind: "hfill" | "hrulefill" | "dotfill"): HTMLElement;
    createRule(width: Length, height: Length, raise?: Length): HTMLElement;
    createMulticols(cols: number): HTMLElement;
    createTable(table: Table<Node>): HTMLElement;
    createPicture(size: Vector, content: any, offset?: Vector): HTMLElement;
    createVSpaceSkip(skip: "smallskip" | "medskip" | "bigskip"): HTMLElement;
    createVSpace(length: Length): HTMLElement;
    createBreakSpace(length: Length): Node;
    createHSpace(length: Length): HTMLElement;
    parseMath(math: string, display: boolean): Node;
    createAnchor(id: string): HTMLElement;
    createReference(label?: CurrentLabel): HTMLElement;
    fillReference(ref: HTMLElement, label: CurrentLabel): void;
    createMarginParRef(id: number): HTMLElement;
    createFootnoteMark(id: number, mark?: Node): HTMLElement;
    addAttribute(el: HTMLElement, attrs: string): void;
    hasAttribute(el: HTMLElement, attr: string): boolean;
    /**
     * This wraps the current attribute values around the given element or array of elements.
     *
     * The element that is created and wrapped around depends on the type of element(s) to wrap.
     *  - HTML tag:
     *    * wrap it with a block element if it isBlockLevel
     *    * wrap it with an inline element otherwise
     *  - Text or SVG: wrap it with an inline element
     *  - an array or document fragment with a set of elements: wrap them according to the above
     *    but wrap a sequence of inline elements all together
     */
    addAttributes(node: Node): Node;
    addAttributes(nodes: Node[]): Node[];
}
