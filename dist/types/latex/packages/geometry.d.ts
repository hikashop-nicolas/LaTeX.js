import { Generator } from '../../generator/generator.ts';
import { PackageOpts } from '../../options.ts';
export declare class Geometry {
    g: Generator;
    constructor(generator: Generator, options?: PackageOpts);
    geometry(_options: string): void;
    newgeometry(_options: string): void;
    restoregeometry(): void;
}
