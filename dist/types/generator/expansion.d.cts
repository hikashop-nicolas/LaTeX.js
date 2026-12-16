import { Constructor } from '../util/mixin.cjs';
import { GroupKind, GroupsAPI } from './groups.cjs';
import { MacroManagementAPI } from './macro-management.cjs';
import { MacroDef } from '../macro-manager.cjs';
import { MacroFn, MacroMeta, RawBody } from '../macros.cjs';
/** the start rules of the parser for the expansion of a macro: horizontal or vertical material */
export type FragmentRule = "fragment_h" | "fragment_v";
/** parses a piece of LaTeX source with the generator the function was created for; returns the output */
export type ParseFragmentFn = (source: string, startRule: FragmentRule) => unknown;
/** which of \newcommand, \renewcommand, \providecommand */
export type DefinitionKind = "new" | "renew" | "provide";
/** the hooks of \AtBeginDocument and \AtEndDocument */
export type DocumentHook = "begindocument" | "enddocument";
declare module './groups.cjs' {
    interface StackItem {
        macros?: Map<string, MacroDef | undefined>;
    }
}
export declare function Expansion<TBase extends Constructor<GroupsAPI & MacroManagementAPI>>(Base: TBase): (abstract new (...args: any[]) => {
    _parseFragment: ParseFragmentFn | undefined;
    _expansions: number[];
    _classifying: Set<string>;
    _hooks: Record<DocumentHook, string[] | undefined>;
    reset(): void;
    setParseFn(fn: ParseFragmentFn): void;
    allowsRightBracket(): boolean;
    newcommand(name: string, fn: MacroFn, meta?: MacroMeta): void;
    exitGroup(kind?: GroupKind, by?: string): void;
    /**
     * \newcommand, \renewcommand, \providecommand: define the macro `name` with LaTeX source as its body.
     *
     * @param kind which of the three commands
     * @param name the name of the macro, without the backslash
     * @param nargs the number of arguments
     * @param optional the default of the first argument, which makes it an optional argument
     * @param body the body as the parser returns it (argument type "rb"): its source, with the parameters #1 to #9,
     *             and what decides its mode, see _bodyMode()
     */
    defineCommand(kind: DefinitionKind, name: string, nargs: number | undefined, optional: string | undefined, body: RawBody): void;
    /**
     * \newenvironment, \renewenvironment: define the environment `name` with LaTeX source as the code
     * at its beginning and at its end. These are the macros \<name>, which takes the arguments, and
     * \end<name>.
     *
     * @param kind which of the two commands
     * @param name the name of the environment
     * @param nargs the number of arguments
     * @param optional the default of the first argument, which makes it an optional argument
     * @param begin the code at the beginning, with the parameters #1 to #9 (argument type "rb", like the
     *              body of defineCommand())
     * @param end the code at the end, without parameters (argument type "rb")
     */
    defineEnvironment(kind: "new" | "renew", name: string, nargs: number | undefined, optional: string | undefined, begin: RawBody, end: RawBody): void;
    /**
     * The mode of a macro with the given body. TeX changes modes while it executes a macro; here, the
     * body is either
     *  - vertical material ("V"), a sequence of paragraphs: if it contains, outside of groups, a paragraph
     *    break (the parser determined that already, see RawBody), a vertical mode macro, or the beginning or
     *    end of a vertical mode environment;
     *  - or horizontal material ("H"), part of the paragraph it is used in, otherwise.
     *
     * The parser found the macros of the body, but whether they are vertical mode macros is only known now,
     * when the body is used: they may have been (re)defined since.
     */
    _bodyMode(name: string, [, mode, macros]: RawBody): "H" | "V";
    /**
     * \AtBeginDocument, \AtEndDocument: add LaTeX source to the hook, to be parsed when it is used. Like in
     * <latex/>, code added to a hook that is used already runs at once, in the mode it is used in.
     *
     * @param mode the current mode: parse the code as horizontal ("H") or vertical ("V") material if it runs at once
     * @returns the output if the code ran at once as horizontal material
     */
    addToHook(hook: DocumentHook, code: string, mode: "H" | "V"): unknown[];
    /**
     * Use the hook: parse its code in the order it was added, as vertical material, like the body of a macro
     * (see expand()). The parser does this at \begin{document} and \end{document}.
     */
    useHook(hook: DocumentHook): void;
    /**
     * Expand a macro: parse the source of its expansion, which changes the state of this generator like
     * the same source in the place of the macro would.
     *
     * @param name the name of the macro, for error messages
     * @param source the source to parse
     * @param mode parse horizontal ("H") or vertical ("V") material
     * @returns the output of horizontal material: a node, or undefined if there is none; vertical
     *      material is added to the output of the generator (see emit()), because it may begin an
     *      environment without ending it, or the other way round
     */
    expand(name: string, source: string, mode: "H" | "V"): unknown;
    _stack: import('../util/stack.cjs').default<import('./groups.cjs').StackItem>;
    _newGroup(parent: import('./groups.cjs').StackItem | undefined, copyAttrs: boolean): import('./groups.cjs').StackItem;
    enterGroup(copyAttrs?: boolean, kind?: GroupKind): void;
    get group(): import('./groups.cjs').StackItem;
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
    _manager: import('../macro-manager.cjs').MacroManager;
    get macroManager(): import('../macro-manager.cjs').MacroManager;
    createText(text: string | String): unknown;
    addAttributes(node: unknown): unknown;
    hasMacro(name: string): boolean;
    macro(name: string, args?: unknown[], addAttributes?: boolean): any[];
}) & TBase;
export type ExpansionAPI = InstanceType<ReturnType<typeof Expansion>>;
