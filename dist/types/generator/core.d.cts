import { Options } from '../options.cjs';
/**
 * Root of the generator class hierarchy: the infrastructure every mixin relies on, namely
 * options, error reporting, unique ids, and the root of the reset() chain.
 *
 * The Generator itself is composed of this core plus the mixins, see generator.ts.
 *
 * Core options:
 *  - precision, used for rounding numbers to that many decimal places (default is 2)
 */
export declare abstract class Core {
    _options: Options;
    _uid: number;
    constructor(options: Options);
    reset(): void;
    get options(): Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}
