import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export declare class Geometry {
    g: Generator;
    constructor(generator: Generator, options?: PackageOpts);
    geometry(_options: string): void;
    newgeometry(_options: string): void;
    restoregeometry(): void;
}
