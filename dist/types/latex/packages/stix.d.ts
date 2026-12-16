import { Generator } from '../../generator/generator.ts';
import { PackageOpts } from '../../options.ts';
export declare class Stix {
    constructor(generator: Generator, options?: PackageOpts);
    static symbols: Map<string, string>;
}
