import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export declare class Multicol {
    g: Generator;
    constructor(generator: Generator, options?: PackageOpts);
    multicols(cols: number, pre?: any): any[];
}
