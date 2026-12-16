import { Constructor } from '../util/mixin.ts';
import { LengthsAPI } from './lengths.ts';
import { Length } from '../types.ts';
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
    enterGroup: ((copyAttrs?: boolean, kind?: import('./groups.ts').GroupKind) => void) & ((copyAttrs?: boolean, kind?: import('./groups.ts').GroupKind) => void);
    _newGroup: ((parent: import('./groups.ts').StackItem | undefined, copyAttrs: boolean) => import('./groups.ts').StackItem) & ((parent: import('./groups.ts').StackItem | undefined, copyAttrs: boolean) => import('./groups.ts').StackItem);
    _writableLengths(): Map<string, Length>;
    newLength(l: string): void;
    hasLength(l: string): boolean;
    setLength(id: string, length: Length): void;
    length(l: string): Length;
    currentLengths(): ReadonlyMap<string, Length>;
    changedLengths(names: Iterable<string>, lengths?: ReadonlyMap<string, Length>): Map<string, Length>;
    startList(depth: number): void;
    listStart(): import('./lengths.ts').ListStart | undefined;
    _stack: import('../util/stack.ts').default<import('./groups.ts').StackItem>;
    exitGroup(kind?: import('./groups.ts').GroupKind, by?: string): void;
    get group(): import('./groups.ts').StackItem;
    inGroup(kind: import('./groups.ts').GroupKind): boolean;
    endBraceGroup(): boolean;
    rightBracketIsText(depth?: number): boolean;
    _options: import('../options.ts').Options;
    _uid: number;
    get options(): import('../options.ts').Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & TBase;
export type ParagraphsAPI = InstanceType<ReturnType<typeof Paragraphs>>;
