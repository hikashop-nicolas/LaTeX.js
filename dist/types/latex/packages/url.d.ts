import { Generator } from '../../generator/generator.ts';
import { PackageOpts } from '../../options.ts';
export declare class Url {
    g: Generator;
    constructor(generator: Generator, options?: PackageOpts);
    url(url: string): any[];
    urlstyle(_style: string): void;
}
