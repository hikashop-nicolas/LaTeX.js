import { Generator } from '../../generator/generator.ts';
import { PackageOpts } from '../../options.ts';
export declare class Multicol {
    g: Generator;
    constructor(generator: Generator, options?: PackageOpts);
    multicols(cols: number, pre?: any): any[];
}
