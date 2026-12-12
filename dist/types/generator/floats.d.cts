import { Constructor } from '../util/mixin.cjs';
import { Core } from './core.cjs';
/**
 * A margin paragraph.
 *
 * It holds its content, and the id that links it to its position in the text
 */
export interface MarginPar<TNode = unknown> {
    id: number;
    content: TNode;
}
/**
 * A footnote.
 *
 * It holds its mark (as \thefootnote shows it) and its content, and the id that links it to its mark in the text;
 * if there is no mark in the text (\footnotetext without \footnotemark), it can't link back
 */
export interface Footnote<TNode = unknown> {
    id: number;
    mark?: TNode;
    content: TNode;
    backlink: boolean;
}
export declare function Floats<TBase extends Constructor<Core>>(Base: TBase): (abstract new (...args: any[]) => {
    marginPars: MarginPar[];
    footnotes: Footnote[];
    _thanks: Footnote[];
    _footnoteMarks: Map<number, number>;
    reset(): void;
    createMarginParRef(id: number): unknown;
    createFootnoteMark(id: number, mark: unknown): unknown;
    marginpar(content: unknown): unknown;
    footnoteMark(n: number): number;
    footnoteText(n: number, mark: unknown, content: unknown, thanks?: boolean): number;
    makeThanks(): void;
    _options: import('../options.cjs').Options;
    _uid: number;
    get options(): import('../options.cjs').Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & TBase;
