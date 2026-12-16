import { Generator } from '../../generator/generator.ts';
import { MacroArgs, MacroMode } from '../../macros.ts';
import { PackageOpts } from '../../options.ts';
export declare class Listings {
    g: Generator;
    static args: Record<string, [MacroMode, ...MacroArgs]>;
    constructor(generator: Generator, options?: PackageOpts);
    lstset(_options: string): void;
}
