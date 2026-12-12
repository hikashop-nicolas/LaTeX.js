import { Constructor } from '../util/mixin.cjs';
import { LengthsAPI } from './lengths.cjs';
import { Length } from '../types.cjs';
/** a paragraph (of text), see Generator.paragraph */
export interface Paragraph {
    /** its classes, e.g. "noindent" */
    readonly classes: string;
    /** the lengths at its start; undefined if it hasn't started yet */
    readonly lengths?: ReadonlyMap<string, Length>;
}
export declare function Paragraphs<TBase extends Constructor<LengthsAPI>>(Base: TBase): (abstract new (...args: any[]) => {
    /**
     * The current paragraph, or, in vertical mode, the next one. It is only created at its end, but it uses
     * \parindent and \parskip at its start.
     */
    paragraph: Paragraph;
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
    _options: import('../options.cjs').Options;
    _uid: number;
    get options(): import('../options.cjs').Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & TBase;
export type ParagraphsAPI = InstanceType<ReturnType<typeof Paragraphs>>;
