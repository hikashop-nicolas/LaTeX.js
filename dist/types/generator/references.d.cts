import { Constructor } from '../util/mixin.cjs';
import { GroupsAPI, StackItem } from './groups.cjs';
import { MacroManagementAPI } from './macro-management.cjs';
/**
 * \@currentlabel:
 * the id of the element to link to,
 * and the label to display in a \ref{}
 */
export interface CurrentLabel {
    id: string;
    label?: unknown;
}
declare module './groups.cjs' {
    interface StackItem {
        currentlabel: CurrentLabel;
    }
}
export declare function References<TBase extends Constructor<GroupsAPI & MacroManagementAPI>>(Base: TBase): (abstract new (...args: any[]) => {
    _labels: Map<string, CurrentLabel>;
    _refs: Map<string, unknown[]>;
    _bibitems: Map<string, CurrentLabel>;
    _cites: Map<string, unknown[]>;
    reset(): void;
    _newGroup(parent: StackItem | undefined, copyAttrs: boolean): StackItem;
    createFragment(...args: unknown[]): unknown;
    createAnchor(id: string): unknown;
    createReference(label?: CurrentLabel): unknown;
    fillReference(ref: unknown, label: CurrentLabel): void;
    currentLabel(): CurrentLabel;
    /**
     * Make counter c the one referred to by the next \label, i.e. set `\@currentlabel`.
     *
     * `\@currentlabel` is local, the counter is global;
     * we need to store the id of the element to link to as well as the formatted counter value (\p@c\thec).
     *
     * @param c the counter
     * @param id the id of an existing element to link to; if not given, a new anchor is created
     * @return the newly created anchor, or undefined if an id was given
     */
    refCounter(c: string, id?: string): unknown;
    setLabel(label: string): void;
    ref(label: string): unknown;
    setBibitem(key: string, label: CurrentLabel): void;
    cite(key: string): unknown;
    _define(labels: Map<string, CurrentLabel>, refs: Map<string, unknown[]>, name: string, label: CurrentLabel): void;
    _reference(labels: Map<string, CurrentLabel>, refs: Map<string, unknown[]>, name: string): unknown;
    logUndefinedRefs(): void;
    _stack: import('../util/stack.cjs').default<StackItem>;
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
export type ReferencesAPI = InstanceType<ReturnType<typeof References>>;
