import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export declare class Latexsym {
    constructor(generator: Generator, options?: PackageOpts);
    static symbols: Map<string, string>;
}
