import { Constructor } from '../util/mixin.cjs';
import { GroupKind, GroupsAPI, StackItem } from './groups.cjs';
import { Length } from '../types.cjs';
declare module './groups.cjs' {
    interface StackItem {
        lengths: Map<string, Length>;
        ownsLengths: boolean;
        list?: ListStart;
    }
}
/** the lengths of a list at its start, see Generator.startList() */
export interface ListStart {
    depth: number;
    lengths: ReadonlyMap<string, Length>;
}
export declare function Lengths<TBase extends Constructor<GroupsAPI>>(Base: TBase): (abstract new (...args: any[]) => {
    _inDocument: boolean;
    _changedLengths: Set<string>;
    _frozenLengths: WeakSet<Map<string, Length>>;
    reset(): void;
    enterGroup(copyAttrs?: boolean, kind?: GroupKind): void;
    _newGroup(parent: StackItem | undefined, copyAttrs: boolean): StackItem;
    _writableLengths(): Map<string, Length>;
    newLength(l: string): void;
    hasLength(l: string): boolean;
    setLength(id: string, length: Length): void;
    length(l: string): Length;
    /**
     * The current lengths; setting a length later doesn't change them. Used for elements that LaTeX starts
     * before they can be created, like a paragraph, which uses \parindent at its start.
     */
    currentLengths(): ReadonlyMap<string, Length>;
    /**
     * Those of the given lengths that were set in the document, with their values in lengths (default: the
     * current lengths). Their defaults (the values at \begin{document}) are part of the stylesheets, so an
     * element that uses them needs these values.
     *
     * Once set in the document, a length is returned even if it has its default value again, so that an
     * element never takes a changed value from an element around it that was created later.
     */
    changedLengths(names: Iterable<string>, lengths?: ReadonlyMap<string, Length>): Map<string, Length>;
    startList(depth: number): void;
    listStart(): ListStart | undefined;
    _stack: import('../util/stack.cjs').default<StackItem>;
    exitGroup(kind?: GroupKind, by?: string): void;
    get group(): StackItem;
    inGroup(kind: GroupKind): boolean;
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
}) & TBase;
export type LengthsAPI = InstanceType<ReturnType<typeof Lengths>>;
