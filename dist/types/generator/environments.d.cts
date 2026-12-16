import { Constructor } from '../util/mixin.cjs';
import { GroupsAPI, StackItem } from './groups.cjs';
import { MacroManagementAPI } from './macro-management.cjs';
/**
 * A list environment makes its items with this function: it is called at every \item with the label
 * being
 *  - undefined if there was none (\item ...),
 *  - [] if it was empty (\item[] ...)
 * and returns the function that is called with the content of the item when the item ends to create
 * the node(s) of the item.
 */
export type ItemFn = (label: unknown) => (content: unknown[]) => unknown;
/**
 * A level of the output: the nodes that were created so far for something that is not complete yet
 *  - "root":    the document
 *  - "env":     a vertical mode environment
 *  - "item":    an item of a list environment
 *  - "capture": something that needs its output as a value, like a macro argument
 *  - "cell":    a cell of a table (see Tables)
 */
export interface Level {
    kind: "root" | "env" | "item" | "capture" | "cell";
    nodes: unknown[];
    /** env: the output of the environment's macro */
    before?: unknown[];
    /** env: the environment is a list, this makes its items */
    list?: ItemFn;
    /** env: creates the node(s) of the list from its items when it ends */
    finishList?: (items: unknown[]) => unknown[];
    /** item: creates the item from its content */
    finish?: (content: unknown[]) => unknown;
}
declare module './groups.cjs' {
    interface StackItem {
        env?: string;
        begun?: boolean;
        ended?: boolean;
        level?: Level;
    }
}
export declare function Environments<TBase extends Constructor<GroupsAPI & MacroManagementAPI>>(Base: TBase): (abstract new (...args: any[]) => {
    _levels: Level[];
    reset(): void;
    isContainer(node: unknown): boolean;
    append(node: unknown, content: unknown[]): void;
    isVSpace(node: unknown): boolean;
    emit(...nodes: unknown[]): void;
    get outputLevels(): number;
    /**
     * Collect the output from here on, to get it as a value with endCapture().
     *
     * @param at collect it below the levels that were added since outputLevels was `at`: the cells of a table
     *      that began since (see the fragment_h rule)
     */
    beginCapture(at?: number): void;
    endCapture(): unknown[];
    _endLevel(kind: Level["kind"]): Level;
    /**
     * The group of a macro argument: {} ("arg") or [] ("opt"). Its output is collected and returned
     * by endArgument(); everything that begins in the argument has to end there.
     */
    beginArgument(kind: "arg" | "opt"): void;
    endArgument(kind: "arg" | "opt"): unknown[];
    endDocument(): unknown[];
    begin(envId: string): void;
    environment(starred: boolean): StackItem;
    /**
     * Execute the macro of the environment that was begun, with its arguments.
     *
     * @param args the parsed arguments
     * @param vertical is it a vertical mode environment? Then it gets a level of output, and the output
     *      of the macro is kept until the environment ends
     * @returns the output of the macro of a horizontal mode environment, otherwise []
     */
    beginEnvironment(args: unknown[], vertical: boolean): unknown[];
    /**
     * Does an \end end an environment here? Not while the arguments of the innermost environment are
     * parsed: an environment whose macro takes the content as an argument (like picture) has it ended by
     * its \end.
     */
    endsEnvironment(): boolean;
    /**
     * \end{id}: end the environment.
     *
     * Like in LaTeX, first the macro \end<id> is executed, which may end environments that the macro
     * \<id> began; only then the environment that is innermost has to be the one to end.
     *
     * A vertical mode environment is added to the output: if its macro created a node that can have
     * content, its content is added to the last one of those, otherwise it follows the nodes of the macro.
     *
     * @param id the name of the environment, with its star
     * @returns the output of the macro \end<id> of a horizontal mode environment
     */
    end(id: string): unknown[];
    /**
     * The environment that is beginning is a list. To be called by the macro of the environment.
     *
     * @param item called at every \item to make the item, see ItemFn
     * @param list called with all the items when the list ends, returns the node(s) of the list
     */
    beginList(item: ItemFn, list: (items: unknown[]) => unknown[]): void;
    /**
     * \item[label]: end the current item of the innermost list, and begin a new one
     *
     * @param label the label as the parser returns it, see ItemFn
     */
    item(label: unknown): void;
    _endItem(): void;
    _stack: import('../util/stack.cjs').default<StackItem>;
    _newGroup(parent: StackItem | undefined, copyAttrs: boolean): StackItem;
    enterGroup(copyAttrs?: boolean, kind?: import('./groups.cjs').GroupKind): void;
    exitGroup(kind?: import('./groups.cjs').GroupKind, by?: string): void;
    get group(): StackItem;
    inGroup(kind: import('./groups.cjs').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: import('../options.cjs').Options;
    _uid: number;
    get options(): import('../options.cjs').Options;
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
}) & TBase;
export type EnvironmentsAPI = InstanceType<ReturnType<typeof Environments>>;
