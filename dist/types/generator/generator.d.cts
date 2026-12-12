import { Core } from './core.cjs';
import { Options } from '../options.cjs';
import { Length, Vector } from '../types.cjs';
import { ElementKind } from './elements.cjs';
export { Elements, isListElementKind, isElementKind, type ElementKind } from './elements.cjs';
declare const Generator_base: (abstract new (...args: any[]) => {
    documentClass?: {
        name: string;
        options: import('../options.cjs').PackageOpts;
    } | undefined;
    sizeOption: import('../latex/documentclasses/size.cjs').SizeOption;
    _title?: unknown;
    _author?: unknown;
    _date?: unknown;
    documentTitle: string;
    reset(): void;
    plainText(node: unknown): string;
    makeDocumentTitle(): void;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & (abstract new (...args: any[]) => {
    marginPars: import('./floats.cjs').MarginPar[];
    footnotes: import('./floats.cjs').Footnote[];
    _thanks: import('./floats.cjs').Footnote[];
    _footnoteMarks: Map<number, number>;
    reset(): void;
    createMarginParRef(id: number): unknown;
    createFootnoteMark(id: number, mark: unknown): unknown;
    marginpar(content: unknown): unknown;
    footnoteMark(n: number): number;
    footnoteText(n: number, mark: unknown, content: unknown, thanks?: boolean): number;
    makeThanks(): void;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & (abstract new (...args: any[]) => {
    _levels: import('./environments.cjs').Level[];
    reset(): void;
    isContainer(node: unknown): boolean;
    append(node: unknown, content: unknown[]): void;
    isVSpace(node: unknown): boolean;
    emit(...nodes: unknown[]): void;
    beginCapture(): void;
    endCapture(): unknown[];
    _endLevel(kind: import('./environments.cjs').Level["kind"]): import('./environments.cjs').Level;
    beginArgument(kind: "arg" | "opt"): void;
    endArgument(kind: "arg" | "opt"): unknown[];
    endDocument(): unknown[];
    begin(envId: string): void;
    environment(starred: boolean): import('./groups.cjs').StackItem;
    beginEnvironment(args: unknown[], vertical: boolean): unknown[];
    endsEnvironment(): boolean;
    end(id: string): unknown[];
    beginList(item: import('./environments.cjs').ItemFn, list: (items: unknown[]) => unknown[]): void;
    item(label: unknown): void;
    _endItem(): void;
    _stack: import('../util/stack.cjs').default<import('./groups.cjs').StackItem>;
    _newGroup(parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean): import('./groups.cjs').StackItem;
    enterGroup(copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind): void;
    exitGroup(kind?: import('./groups.cjs').GroupKind, by?: string): void;
    get group(): import('./groups.cjs').StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
    _manager: import('../macro-manager.cjs').MacroManager;
    get macroManager(): import('../macro-manager.cjs').MacroManager;
    createText(text: string | String): unknown;
    addAttributes(node: unknown): unknown;
    hasMacro(name: string): boolean;
    macro(name: string, args?: unknown[], addAttributes?: boolean): any[];
    newcommand(name: string, fn: import('../macros.cjs').MacroFn, meta?: import('../macros.cjs').MacroMeta): void;
}) & (abstract new (...args: any[]) => {
    _labels: Map<string, import('./references.cjs').CurrentLabel>;
    _refs: Map<string, unknown[]>;
    _bibitems: Map<string, import('./references.cjs').CurrentLabel>;
    _cites: Map<string, unknown[]>;
    reset(): void;
    _newGroup(parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean): import('./groups.cjs').StackItem;
    createFragment(...args: unknown[]): unknown;
    createAnchor(id: string): unknown;
    createReference(label?: import('./references.cjs').CurrentLabel): unknown;
    fillReference(ref: unknown, label: import('./references.cjs').CurrentLabel): void;
    currentLabel(): import('./references.cjs').CurrentLabel;
    refCounter(c: string, id?: string): unknown;
    setLabel(label: string): void;
    ref(label: string): unknown;
    setBibitem(key: string, label: import('./references.cjs').CurrentLabel): void;
    cite(key: string): unknown;
    _define(labels: Map<string, import('./references.cjs').CurrentLabel>, refs: Map<string, unknown[]>, name: string, label: import('./references.cjs').CurrentLabel): void;
    _reference(labels: Map<string, import('./references.cjs').CurrentLabel>, refs: Map<string, unknown[]>, name: string): unknown;
    logUndefinedRefs(): void;
    _stack: import('../util/stack.cjs').default<import('./groups.cjs').StackItem>;
    enterGroup(copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind): void;
    exitGroup(kind?: import('./groups.cjs').GroupKind, by?: string): void;
    get group(): import('./groups.cjs').StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
    _manager: import('../macro-manager.cjs').MacroManager;
    get macroManager(): import('../macro-manager.cjs').MacroManager;
    createText(text: string | String): unknown;
    addAttributes(node: unknown): unknown;
    hasMacro(name: string): boolean;
    macro(name: string, args?: unknown[], addAttributes?: boolean): any[];
    newcommand(name: string, fn: import('../macros.cjs').MacroFn, meta?: import('../macros.cjs').MacroMeta): void;
}) & (abstract new (...args: any[]) => {
    reset(): void;
    readonly sp: " ";
    readonly brsp: "\u200B ";
    readonly nbsp: "\u00A0";
    readonly visp: "\u2423";
    readonly zwnj: "\u200C";
    readonly shy: "\u00AD";
    readonly thinsp: "\u2009";
    character(c: string): string;
    textquote(q: string): string | undefined;
    hyphen(): string;
    ligature(l: string): string;
    hasDiacritic(d: string): boolean;
    diacritic(d: string, c?: string): string;
    controlSymbol(c: string): string;
    hasSymbol(name: string): boolean;
    symbol(name: string): string;
    _newGroup: ((parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean) => import('./groups.cjs').StackItem) & ((parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean) => import('./groups.cjs').StackItem);
    setAlignment(align: import('./attributes.cjs').Alignment): void;
    alignment(): import('./attributes.cjs').Alignment;
    setFontFamily(family: string): void;
    fontFamily(): string | undefined;
    setFontWeight(weight: string): void;
    fontWeight(): string | undefined;
    setFontShape(shape: string): void;
    fontShape(): string | undefined;
    setFontSize(size: string): void;
    fontSize(): string | undefined;
    _outerFontSize(): string;
    setTextDecoration(decoration: string): void;
    textDecoration(): string | undefined;
    _activeAttributeValue(attr: keyof import('./attributes.cjs').TextAttributes): string | undefined;
    _stack: import('../util/stack.cjs').default<import('./groups.cjs').StackItem>;
    enterGroup(copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind): void;
    exitGroup(kind?: import('./groups.cjs').GroupKind, by?: string): void;
    get group(): import('./groups.cjs').StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & (abstract new (...args: any[]) => {
    reset(): void;
    _newGroup(parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean): import('./groups.cjs').StackItem;
    setAlignment(align: import('./attributes.cjs').Alignment): void;
    alignment(): import('./attributes.cjs').Alignment;
    setFontFamily(family: string): void;
    fontFamily(): string | undefined;
    setFontWeight(weight: string): void;
    fontWeight(): string | undefined;
    setFontShape(shape: string): void;
    fontShape(): string | undefined;
    setFontSize(size: string): void;
    fontSize(): string | undefined;
    _outerFontSize(): string;
    setTextDecoration(decoration: string): void;
    textDecoration(): string | undefined;
    _activeAttributeValue(attr: keyof import('./attributes.cjs').TextAttributes): string | undefined;
    _stack: import('../util/stack.cjs').default<import('./groups.cjs').StackItem>;
    enterGroup(copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind): void;
    exitGroup(kind?: import('./groups.cjs').GroupKind, by?: string): void;
    get group(): import('./groups.cjs').StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & (abstract new (...args: any[]) => {
    paragraph: import('./paragraphs.cjs').Paragraph;
    reset(): void;
    inVmode(): boolean;
    enterVmode(): void;
    leaveVmode(classes?: string): void;
    break(): void;
    continue(): void;
    _inDocument: boolean;
    _changedLengths: Set<string>;
    _frozenLengths: WeakSet<Map<string, Length>>;
    enterGroup: ((copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind) => void) & ((copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind) => void);
    _newGroup: ((parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean) => import('./groups.cjs').StackItem) & ((parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean) => import('./groups.cjs').StackItem);
    _writableLengths(): Map<string, Length>;
    newLength(l: string): void;
    hasLength(l: string): boolean;
    setLength(id: string, length: Length): void;
    length(l: string): Length;
    currentLengths(): ReadonlyMap<string, Length>;
    changedLengths(names: Iterable<string>, lengths?: ReadonlyMap<string, Length>): Map<string, Length>;
    startList(depth: number): void;
    listStart(): import('./lengths.cjs').ListStart | undefined;
    _stack: import('../util/stack.cjs').default<import('./groups.cjs').StackItem>;
    exitGroup(kind?: import('./groups.cjs').GroupKind, by?: string): void;
    get group(): import('./groups.cjs').StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & (abstract new (...args: any[]) => {
    _inDocument: boolean;
    _changedLengths: Set<string>;
    _frozenLengths: WeakSet<Map<string, Length>>;
    reset(): void;
    enterGroup(copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind): void;
    _newGroup(parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean): import('./groups.cjs').StackItem;
    _writableLengths(): Map<string, Length>;
    newLength(l: string): void;
    hasLength(l: string): boolean;
    setLength(id: string, length: Length): void;
    length(l: string): Length;
    currentLengths(): ReadonlyMap<string, Length>;
    changedLengths(names: Iterable<string>, lengths?: ReadonlyMap<string, Length>): Map<string, Length>;
    startList(depth: number): void;
    listStart(): import('./lengths.cjs').ListStart | undefined;
    _stack: import('../util/stack.cjs').default<import('./groups.cjs').StackItem>;
    exitGroup(kind?: import('./groups.cjs').GroupKind, by?: string): void;
    get group(): import('./groups.cjs').StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & (abstract new (...args: any[]) => {
    _counters: Map<string, number>;
    _resets: Map<string, string[]>;
    reset(): void;
    newCounter(c: string, parent?: string): void;
    hasCounter(c: string): boolean;
    counter(c: string): number;
    setCounter(c: string, v: number): void;
    stepCounter(c: string): void;
    addToReset(c: string, parent: string): void;
    _clearCounter(c: string): void;
    alph(num: number): string;
    Alph(num: number): string;
    arabic(num: number): string;
    roman(num: number): string;
    Roman(num: number): string;
    fnsymbol(num: number): string[];
    _doubleSymbol(name: string): string[];
    _manager: import('../macro-manager.cjs').MacroManager;
    get macroManager(): import('../macro-manager.cjs').MacroManager;
    createText(text: string | String): unknown;
    addAttributes(node: unknown): unknown;
    hasMacro(name: string): boolean;
    macro(name: string, args?: unknown[], addAttributes?: boolean): any[];
    newcommand(name: string, fn: import('../macros.cjs').MacroFn, meta?: import('../macros.cjs').MacroMeta): void;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & (abstract new (...args: any[]) => {
    _parseFragment: import('./expansion.cjs').ParseFragmentFn | undefined;
    _expansions: number[];
    _classifying: Set<string>;
    _hooks: Record<import('./expansion.cjs').DocumentHook, string[] | undefined>;
    reset(): void;
    setParseFn(fn: import('./expansion.cjs').ParseFragmentFn): void;
    allowsRightBracket(): boolean;
    newcommand(name: string, fn: import('../macros.cjs').MacroFn, meta?: import('../macros.cjs').MacroMeta): void;
    exitGroup(kind?: import('./groups.cjs').GroupKind, by?: string): void;
    defineCommand(kind: import('./expansion.cjs').DefinitionKind, name: string, nargs: number | undefined, optional: string | undefined, body: import('../macros.cjs').RawBody): void;
    defineEnvironment(kind: "new" | "renew", name: string, nargs: number | undefined, optional: string | undefined, begin: import('../macros.cjs').RawBody, end: import('../macros.cjs').RawBody): void;
    _bodyMode(name: string, [, mode, macros]: import('../macros.cjs').RawBody): "H" | "V";
    addToHook(hook: import('./expansion.cjs').DocumentHook, code: string, mode: "H" | "V"): unknown[];
    useHook(hook: import('./expansion.cjs').DocumentHook): void;
    expand(name: string, source: string, mode: "H" | "V"): unknown;
    _stack: import('../util/stack.cjs').default<import('./groups.cjs').StackItem>;
    _newGroup(parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean): import('./groups.cjs').StackItem;
    enterGroup(copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind): void;
    get group(): import('./groups.cjs').StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
    _manager: import('../macro-manager.cjs').MacroManager;
    get macroManager(): import('../macro-manager.cjs').MacroManager;
    createText(text: string | String): unknown;
    addAttributes(node: unknown): unknown;
    hasMacro(name: string): boolean;
    macro(name: string, args?: unknown[], addAttributes?: boolean): any[];
}) & (abstract new (...args: any[]) => {
    _stack: import('../util/stack.cjs').default<import('./groups.cjs').StackItem>;
    reset(): void;
    _newGroup(parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean): import('./groups.cjs').StackItem;
    enterGroup(copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind): void;
    exitGroup(kind?: import('./groups.cjs').GroupKind, by?: string): void;
    get group(): import('./groups.cjs').StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & (abstract new (...args: any[]) => {
    _manager: import('../macro-manager.cjs').MacroManager;
    reset(): void;
    get macroManager(): import('../macro-manager.cjs').MacroManager;
    createText(text: string | String): unknown;
    addAttributes(node: unknown): unknown;
    hasMacro(name: string): boolean;
    macro(name: string, args?: unknown[], addAttributes?: boolean): any[];
    newcommand(name: string, fn: import('../macros.cjs').MacroFn, meta?: import('../macros.cjs').MacroMeta): void;
    _options: Options;
    _uid: number;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & typeof Core;
/**
 * The generator: the contract between the parser (and the macros) and any concrete generator,
 * like HtmlGenerator, or a future TextGenerator or MarkdownGenerator.
 *
 * It is composed of the Core and the format-independent mixins, each handling one part of the
 * document state; a mixin may depend on the ones before it (e.g. Lengths needs Groups).
 *
 * Everything that depends on the output format is declared abstract here and has
 * to be implemented by a concrete generator.
 *
 * Generator options:
 *  - CustomMacros
 *
 * @typeParam TNode the type of the output nodes, e.g. DOM `Node` for HTML
 */
export declare abstract class Generator<TNode = unknown> extends Generator_base {
    constructor(options: Options);
    reset(): void;
    /**
     * Create an element of the given kind.
     *
     * @param kind the generic kind of element
     * @param children the content of the element
     * @param classes additional (space separated) classes of the element;
     *                TODO: right now kind of HTML specific
     * @param lengths the lengths at the start of the element (see currentLengths()), if LaTeX uses them there
     *                but the element is created later: a paragraph, which is created at its end, uses \parindent
     *                and \parskip at its start, and a list item \itemsep and \labelsep at its \item
     */
    abstract create(kind: ElementKind, children?: TNode | TNode[] | null, classes?: string, lengths?: ReadonlyMap<string, Length>): TNode;
    /**
     * The node uses the current values of the given lengths, e.g. \fbox uses \fboxsep and \fboxrule. Their
     * defaults are part of the output (like the stylesheets), so this only has to apply the lengths that were
     * changed in the document (see changedLengths()).
     */
    abstract useLengths(node: TNode, names: readonly string[]): void;
    abstract isContainer(node: TNode): boolean;
    abstract append(node: TNode, content: TNode[]): void;
    abstract isVSpace(node: TNode): boolean;
    abstract setId(node: TNode, id: string): void;
    abstract createText(t: string | String): TNode | undefined;
    abstract createVerbatim(t: string): TNode;
    abstract createFragment(...args: (TNode | TNode[])[]): TNode | undefined;
    abstract createImage(width: string | undefined, height: string | undefined, url: string): TNode;
    abstract createPicture(size: Vector, content: any, offset?: Vector): TNode;
    abstract createLink(url?: string, children?: TNode | TNode[] | null): TNode;
    abstract createMulticols(cols: number): TNode;
    abstract createMinipage(classes: string, style: string): TNode;
    abstract createFill(kind: "hfill" | "hrulefill" | "dotfill"): TNode;
    abstract createRule(width: Length, height: Length, raise?: Length): TNode;
    abstract createDocument(fs: unknown): void;
    abstract createVSpaceSkip(skip: "smallskip" | "medskip" | "bigskip"): TNode;
    abstract createVSpace(length: Length): TNode;
    abstract createBreakSpace(length: Length): TNode;
    abstract createHSpace(length: Length): TNode;
    abstract parseMath(math: string, display: boolean): TNode;
    abstract theLength(id: string): TNode;
}
