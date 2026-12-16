import { Constructor } from '../util/mixin.cjs';
import { GroupsAPI, StackItem } from './groups.cjs';
/**
 * Inline (font) attributes of a group; in HTML, those become CSS classes
 */
export interface TextAttributes {
    fontFamily?: string;
    fontWeight?: string;
    fontShape?: string;
    fontSize?: string;
    textDecoration?: string;
}
/**
 * Attributes that are not inherited; set per group level where they are changed
 */
export type Alignment = string | null;
declare module './groups.cjs' {
    interface StackItem {
        attrs: TextAttributes;
        align: Alignment;
        outerFontSize: string | undefined;
    }
}
export declare function Attributes<TBase extends Constructor<GroupsAPI>>(Base: TBase): (abstract new (...args: any[]) => {
    reset(): void;
    _newGroup(parent: StackItem | undefined, copyAttrs: boolean): StackItem;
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
    _activeAttributeValue(attr: keyof TextAttributes): string | undefined;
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
}) & TBase;
export type AttributesAPI = InstanceType<ReturnType<typeof Attributes>>;
