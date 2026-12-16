import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export declare class Graphicx {
    g: any;
    constructor(generator: Generator, options?: PackageOpts);
    rotatebox(kvl?: Map<string, any>, angle?: number, text?: string): void;
    scalebox(hsc: number, vsc?: number, text?: string): any;
    reflectbox(text: string): any;
    resizebox(s: boolean, hl: any, vl: any, text: string): void;
    includegraphics(s: boolean, kvl: Map<string, any> | undefined, kvl2: Map<string, any> | undefined, file: string): any[];
    private cssLength;
}
