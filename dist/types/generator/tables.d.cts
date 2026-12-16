import { Constructor } from '../util/mixin.cjs';
import { Alignment, AttributesAPI } from './attributes.cjs';
import { EnvironmentsAPI, Level } from './environments.cjs';
import { ExpansionAPI } from './expansion.cjs';
import { StackItem } from './groups.cjs';
import { Paragraph, ParagraphsAPI } from './paragraphs.cjs';
import { Length } from '../types.cjs';
/** how the cells of a column are typeset: left-aligned, centered, right-aligned, or as paragraphs of a width */
export type ColumnAlign = "l" | "c" | "r" | "p";
/** additional space between columns (\extracolsep): a length, or as much as there is (\fill) */
export type ColumnSkip = Length | "fill";
/**
 * An item of a column specification, as the parser returns it:
 *  - "column": l, c, r, or p{width}
 *  - "rule":   |
 *  - "sep":    @{content}; skip is the length of an \extracolsep in it
 */
export type ColumnSpec<TNode = unknown> = {
    type: "column";
    align: ColumnAlign;
    width?: Length;
} | {
    type: "rule";
} | {
    type: "sep";
    content?: TNode;
    skip?: ColumnSkip;
};
/** a horizontal rule: \hline, \cline over the columns first to last (counted from 0), or one with its own width and space */
export type Rule = "hline" | {
    first: number;
    last: number;
} | SpacedRule;
/**
 * A horizontal rule of a given width with space above and below it, like those of the booktabs package; only space
 * if it has no width.
 */
export interface SpacedRule {
    width?: Length;
    above?: Length;
    below?: Length;
    /** the parts of the rule, if it is not over all columns */
    parts?: RulePart[];
}
/** a part of a rule, over the columns first to last (counted from 0), possibly shortened at its ends */
export interface RulePart {
    first: number;
    last: number;
    /** the width of this part, if it differs from the one of the rule */
    width?: Length;
    trimLeft?: Length;
    trimRight?: Length;
}
/** what is at the side of a column: a vertical rule, or the text of an @-expression */
export type Separator<TNode = unknown> = {
    rule: true;
} | {
    text: TNode;
};
export interface Column<TNode = unknown> {
    align: ColumnAlign;
    /** the width of a p column */
    width?: Length;
    /** what is left of the column: only the first column of a specification has that */
    before: Separator<TNode>[];
    /** what is right of the column */
    after: Separator<TNode>[];
    /** is there space (\tabcolsep) left and right of the cells? An @-expression next to the column replaces it. */
    sepBefore: boolean;
    sepAfter: boolean;
    /** \extracolsep: additional space between this column and the next one */
    skip?: ColumnSkip;
}
export interface MultiRow {
    /** the number of rows; negative if they are above the cell */
    rows: number;
    /** the position of the content in these rows: top, center, or bottom */
    pos: "t" | "c" | "b";
    /** the width of the content, if it is not its natural width */
    width?: Length;
}
export interface Cell<TNode = unknown> {
    /** how the cell is typeset: the column it is in, or what \multicolumn specified instead */
    column: Column<TNode>;
    /** the number of columns the cell takes */
    span: number;
    /** \multicolumn: the cell replaces the columns it takes, with their separators */
    multicolumn: boolean;
    /** \multirow: the cell takes the (empty) cells below it as well, or above it */
    multirow?: MultiRow;
    content: TNode[];
    /** the alignment that was declared in the cell, e.g. with \centering */
    align: Alignment;
}
export interface Row<TNode = unknown> {
    /** the rules above the row */
    rules: Rule[];
    /** a row may have fewer cells than the table has columns */
    cells: Cell<TNode>[];
    /** additional space below the row: \\[space] */
    space?: Length;
}
export interface TableOptions {
    /** what is aligned with the line the table is in: its top row (t), its bottom row (b), or its center */
    pos?: "t" | "b" | "c";
    /** the width of the table, if it is not its natural width (tabular*) */
    width?: Length;
    /** the factor by which the height of the rows is stretched (\arraystretch) */
    stretch?: number;
}
/**
 * A table, complete.
 * This is what a concrete generator turns into output, see Generator.createTable()
 */
export interface Table<TNode = unknown> extends TableOptions {
    columns: Column<TNode>[];
    rows: Row<TNode>[];
    /** the rules below the last row */
    rules: Rule[];
}
/** a table that is not ended yet */
export interface OpenTable {
    table: Table;
    /** the environment of the table, for error messages; undefined if it was not begun by an environment */
    env?: string;
    /** the current row and cell; the cell is a group, and a level of the output */
    row: Row;
    cell: Cell;
    group: StackItem;
    level: Level;
    /** the paragraph that the table is in, as it was when the table began: the cells may change the current one */
    paragraph: Paragraph;
    /**
     * the source that the table is in, as a depth of expansion: where it began, and once that source ends, the
     * source around it (see cellsFollow())
     */
    source: number;
    /** the parser is parsing the cells of the table (rule cells) in the source at this depth of expansion */
    loop?: number;
    ended: boolean;
}
export declare function Tables<TBase extends Constructor<ExpansionAPI & ParagraphsAPI & AttributesAPI & EnvironmentsAPI>>(Base: TBase): (abstract new (...args: any[]) => {
    _tables: OpenTable[];
    reset(): void;
    /**
     * Begin a table, in the current group, with the given columns. To be called by the macro that begins the
     * table, usually the one of an environment (\tabular); endTable() ends it.
     *
     * A table is part of a paragraph: like in LaTeX (\leavevmode), it starts one if there is none yet.
     */
    beginTable(spec: ColumnSpec[], options?: TableOptions): void;
    /**
     * End the innermost table, which has to be what is innermost at all.
     *
     * @returns the table (ready for output to be created from)
     */
    endTable(): Table;
    hline(): void;
    cline(columns: string): void;
    /**
     * The horizontal rules above the row that begins here, for a macro to add rules to them.
     *
     * @param by the macro, for the error message
     */
    rulesHere(by: string): Rule[];
    ruleColumns(columns: string, by: string): {
        first: number;
        last: number;
    };
    /**
     * \multicolumn{n}{spec}{content}: the current cell takes n columns, and it is typeset like spec tells,
     * with only the separators that are given there. This has to be the first thing in the cell.
     */
    multicolumn(n: number, spec: ColumnSpec[], content: unknown): void;
    /**
     * \multirow: the current cell takes several rows. Those are known when the table ends, so it is up to the
     * concrete generator which of them the cell can have: the cells it takes there have to be empty.
     */
    multirow(multirow: MultiRow): void;
    nextCell(): void;
    /**
     * \\: end the current row of the innermost table, and begin the next one
     *
     * @param space additional space below the row
     */
    endRow(space?: Length): void;
    _beginRow(table: OpenTable, at?: number): void;
    _beginCell(table: OpenTable, at?: number): void;
    _column(table: OpenTable): number;
    /**
     * Begin the next cell of a row of a table: a group, and a level of the output.
     *
     * @param env the environment of the table
     * @param at which level of the output the cell is (default: the innermost)
     */
    _openCell(table: Table, row: Row, env: string | undefined, at?: number): Pick<OpenTable, "cell" | "group" | "level">;
    /**
     * End the current cell of the innermost table, which has to be the innermost group.
     *
     * @param by what ends the cell, for the error message
     * @returns which level of the output the cell was
     */
    _endCell(by: string): number;
    expand(name: string, source: string, mode: "H" | "V"): unknown;
    endCapture(): unknown[];
    inCell(): boolean;
    atCellStart(): boolean;
    inParagraphCell(): boolean;
    /**
     * Do the cells of a table follow here, for the parser to parse them (rule cells)?
     *
     * In a cell, text is not part of the paragraph the table is in, it has to be added to the cell. That is
     * the case where a table began, and from then on, up to its end:
     *  - in the same source, where the parser already does so if this is asked there again;
     *  - if the source ends before, in the source around it - a macro, or the code of an environment, that
     *    was defined in the document may begin a table without ending it.
     *
     * But not in a macro that is expanded in a cell: it is part of the cell like text is, and so is its
     * output. It may still contain & and \\, see _endCell().
     *
     * The expansions form a stack: one that is expanded in a cell is above the source that the table is in.
     */
    cellsFollow(): boolean;
    beginCells(): OpenTable;
    endCells(table: OpenTable): void;
    _parseFragment: import('./expansion.cjs').ParseFragmentFn | undefined;
    _expansions: number[];
    _classifying: Set<string>;
    _hooks: Record<import('./expansion.cjs').DocumentHook, string[] | undefined>;
    setParseFn(fn: import('./expansion.cjs').ParseFragmentFn): void;
    allowsRightBracket(): boolean;
    newcommand: ((name: string, fn: import('../macros.cjs').MacroFn, meta?: import('../macros.cjs').MacroMeta) => void) & ((name: string, fn: import('../macros.cjs').MacroFn, meta?: import('../macros.cjs').MacroMeta) => void);
    exitGroup: ((kind?: import('./groups.cjs').GroupKind, by?: string) => void) & ((kind?: import('./groups.cjs').GroupKind, by?: string) => void);
    defineCommand(kind: import('./expansion.cjs').DefinitionKind, name: string, nargs: number | undefined, optional: string | undefined, body: import('../macros.cjs').RawBody): void;
    defineEnvironment(kind: "new" | "renew", name: string, nargs: number | undefined, optional: string | undefined, begin: import('../macros.cjs').RawBody, end: import('../macros.cjs').RawBody): void;
    _bodyMode(name: string, [, mode, macros]: import('../macros.cjs').RawBody): "H" | "V";
    addToHook(hook: import('./expansion.cjs').DocumentHook, code: string, mode: "H" | "V"): unknown[];
    useHook(hook: import('./expansion.cjs').DocumentHook): void;
    _stack: import('../util/stack.cjs').default<StackItem>;
    _newGroup: ((parent: StackItem | undefined, copyAttrs: boolean) => StackItem) & ((parent: StackItem | undefined, copyAttrs: boolean) => StackItem) & ((parent: StackItem | undefined, copyAttrs: boolean) => StackItem);
    enterGroup: ((copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind) => void) & ((copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind) => void);
    get group(): StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: import('../options.cjs').Options;
    _uid: number;
    get options(): import('../options.cjs').Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (/**
     * A horizontal rule of a given width with space above and below it, like those of the booktabs package; only space
     * if it has no width.
     */ e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
    _manager: import('../macro-manager.cjs').MacroManager;
    get macroManager(): import('../macro-manager.cjs').MacroManager;
    createText(text: string | String): unknown;
    addAttributes(node: unknown): unknown;
    hasMacro(name: string): boolean;
    macro(name: string, args?: unknown[], addAttributes?: boolean): any[];
    paragraph: Paragraph;
    inVmode(): boolean;
    enterVmode(): void;
    leaveVmode(classes?: string): void;
    break(): void;
    continue(): void;
    _inDocument: boolean;
    _changedLengths: Set<string>;
    _frozenLengths: WeakSet<Map<string, Length>>;
    _writableLengths(): Map<string, Length>;
    newLength(l: string): void;
    hasLength(l: string): boolean;
    setLength(id: string, length: Length): void;
    length(l: string): Length;
    currentLengths(): ReadonlyMap<string, Length>;
    changedLengths(names: Iterable<string>, lengths?: ReadonlyMap<string, Length>): Map<string, Length>;
    startList(depth: number): void;
    listStart(): import('./lengths.cjs').ListStart | undefined;
    setAlignment(align: Alignment): void;
    alignment(): Alignment;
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
    _levels: Level[];
    isContainer(node: unknown): boolean;
    append(node: unknown, content: unknown[]): void;
    isVSpace(node: unknown): boolean;
    emit(...nodes: unknown[]): void;
    get outputLevels(): number;
    beginCapture(at?: number): void;
    _endLevel(kind: Level["kind"]): Level;
    beginArgument(kind: "arg" | "opt"): void;
    endArgument(kind: "arg" | "opt"): unknown[];
    endDocument(): unknown[];
    begin(envId: string): void;
    environment(starred: boolean): StackItem;
    beginEnvironment(args: unknown[], vertical: boolean): unknown[];
    endsEnvironment(): boolean;
    end(id: string): unknown[];
    beginList(item: import('./environments.cjs').ItemFn, list: (items: unknown[]) => unknown[]): void;
    item(label: unknown): void;
    _endItem(): void;
}) & TBase;
export type TablesAPI = InstanceType<ReturnType<typeof Tables>>;
