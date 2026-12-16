import { default as Stack } from '../util/stack.cjs';
import { Constructor } from '../util/mixin.cjs';
import { Core } from './core.cjs';
/**
 * What a group was begun by, which determines what can end it:
 *  - "root":     the state outside of all groups, never ended
 *  - "document": the document environment
 *  - "brace":    { or \bgroup, ended by } or \egroup
 *  - "semi":     \begingroup, ended by \endgroup
 *  - "env":      \begin{env}, ended by \end{env}
 *  - "arg":      the {} of a macro argument, ended by the parser at the end of the argument
 *  - "opt":      the [] of an optional macro argument, likewise
 *  - "cell":     a cell of a table, ended by &, \\, or the end of the table
 *  - "internal": a group that a macro written in JavaScript needs while it works
 */
export type GroupKind = "root" | "document" | "brace" | "semi" | "env" | "arg" | "opt" | "cell" | "internal";
/**
 * The group-local state, one item per group level. Groups itself only knows what kind of group it is:
 * each mixin with group-local state adds its own slice by module augmentation, e.g.
 *
 *     declare module "./groups.cjs" {
 *         interface StackItem { lengths: Map<string, Length> }
 *     }
 *
 * and initializes it by overriding _newGroup().
 */
export interface StackItem {
    kind: GroupKind;
}
export declare function Groups<TBase extends Constructor<Core>>(Base: TBase): (abstract new (...args: any[]) => {
    _stack: Stack<StackItem>;
    reset(): void;
    /**
     * Create the stack item for a new group. Mixins with group-local state override this,
     * call super, and initialize their slice of the item.
     *
     * @param parent the enclosing group's item, undefined for the outermost group
     * @param copyAttrs whether the new group inherits the attributes of the parent
     */
    _newGroup(parent: StackItem | undefined, copyAttrs: boolean): StackItem;
    /**
     * Start a new group.
     *
     * @param copyAttrs whether the group inherits the attributes of the enclosing group
     * @param kind what begins the group; it can only be ended by its counterpart
     */
    enterGroup(copyAttrs?: boolean, kind?: GroupKind): void;
    /**
     * End the current group. Groups have to be nested properly: it is an error if the current group is
     * not of the given kind, i.e., if it was begun by something else.
     *
     * @param kind what ends the group
     * @param by how to call it in the error message, if not by the default of its kind
     */
    exitGroup(kind?: GroupKind, by?: string): void;
    get group(): StackItem;
    inGroup(kind: GroupKind): boolean;
    /**
     * A } in the text: it ends the current group if that was begun by a {. Returns false if the } is not
     * part of the text, but the end of the macro argument that is being parsed.
     */
    endBraceGroup(): boolean;
    /**
     * Is a ] just text here? Not in an optional argument, where it is the end of the argument - unless
     * it is inside of a group there.
     *
     * @param depth only look at the groups above this many groups
     */
    rightBracketIsText(depth?: number): boolean;
    _options: import('../options.cjs').Options;
    _uid: number;
    get options(): import('../options.cjs').Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & TBase;
export type GroupsAPI = InstanceType<ReturnType<typeof Groups>>;
