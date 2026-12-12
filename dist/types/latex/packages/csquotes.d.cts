import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export declare class Csquotes {
    g: Generator;
    constructor(generator: Generator, options?: PackageOpts);
    /**
     * \enquote{text} puts the text in quotes; nested, it alternates between the outer and the inner quotes.
     * \enquote*{text} skips the outer quotes.
     *
     * Declared "s X g", so it is called twice: first before the text is parsed, to enter the level of the
     * quotes; then with the parsed text, to put the quotes around it and leave that level.
     */
    enquote(...args: unknown[]): unknown[] | undefined;
}
