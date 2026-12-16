import { Constructor } from '../util/mixin.cjs';
import { Core } from './core.cjs';
import { MacroManager } from '../macro-manager.cjs';
import { MacroFn, MacroMeta } from '../macros.cjs';
export declare function MacroManagement<TBase extends Constructor<Core>>(Base: TBase): (abstract new (...args: any[]) => {
    _manager: MacroManager;
    reset(): void;
    get macroManager(): MacroManager;
    createText(text: string | String): unknown;
    addAttributes(node: unknown): unknown;
    hasMacro(name: string): boolean;
    /**
     * "execute" (expand) a macro with the given (parsed) arguments
     * @param name the macro's name to expand
     * @param [args=[]] macro's parsed arguments as array
     * @param [addAttributes=true] add the current attributes to the nodes of the result;
     *    environments don't: the text inside is created in the environment's group
     *    and gets its attributes there
     */
    macro(name: string, args?: unknown[], addAttributes?: boolean): any[];
    newcommand(name: string, fn: MacroFn, meta?: MacroMeta): void;
    _options: import('../options.cjs').Options;
    _uid: number;
    get options(): import('../options.cjs').Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & TBase;
export type MacroManagementAPI = InstanceType<ReturnType<typeof MacroManagement>>;
