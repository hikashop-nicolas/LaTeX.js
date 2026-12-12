import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export declare class Url {
    g: Generator;
    constructor(generator: Generator, options?: PackageOpts);
    url(url: string): any[];
    urlstyle(_style: string): void;
}
