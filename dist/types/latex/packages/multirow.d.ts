import { Generator } from '../../generator/generator.ts';
import { PackageOpts } from '../../options.ts';
import { Length } from '../../types.ts';
export declare class Multirow {
    g: Generator;
    constructor(generator: Generator, options?: PackageOpts);
    multirow(pos: string | undefined, rows: number, _struts: number | undefined, width: Length | "*" | "=", _vmove: Length | undefined, text: unknown): unknown[];
}
