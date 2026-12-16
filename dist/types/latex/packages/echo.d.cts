import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export declare class Echo {
    constructor(generator: Generator, options?: PackageOpts);
    gobbleO(): any[];
    echoO(o?: string): string[];
    echoOGO(o1?: string, g?: string, o2?: string): string[];
    echoGOG(g1: string, o?: string, g2?: string): string[];
}
