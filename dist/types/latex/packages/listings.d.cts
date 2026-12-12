import { Generator } from '../../generator/generator.cjs';
import { MacroArgs, MacroMode } from '../../macros.cjs';
import { PackageOpts } from '../../options.cjs';
export declare class Listings {
    g: Generator;
    static args: Record<string, [MacroMode, ...MacroArgs]>;
    constructor(generator: Generator, options?: PackageOpts);
    lstset(_options: string): void;
}
