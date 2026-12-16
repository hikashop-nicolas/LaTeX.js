import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
import { Length } from '../../types.cjs';
export declare class Multirow {
    g: Generator;
    constructor(generator: Generator, options?: PackageOpts);
    multirow(pos: string | undefined, rows: number, _struts: number | undefined, width: Length | "*" | "=", _vmove: Length | undefined, text: unknown): unknown[];
}
