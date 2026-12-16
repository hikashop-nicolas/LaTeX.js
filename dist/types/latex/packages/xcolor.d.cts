import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export interface ColorData {
    rgb?: {
        r: number;
        g: number;
        b: number;
    };
    hsb?: Record<string, any>;
    cmyk?: Record<string, any>;
    gray?: number;
    [key: string]: any;
}
export interface SpecItem {
    name: string;
    speclist: any[];
}
export interface ColorModels {
    models: string[];
    core?: any;
}
export declare class XColor {
    g: Generator;
    private options?;
    colors: Map<string, ColorData>;
    constructor(generator: Generator, options?: PackageOpts);
    definecolorset(type: string | undefined, models: ColorModels, hd: string | undefined, tl: string | undefined, setspec: SpecItem[]): void;
    definecolor(type: string | undefined, name: string, models: ColorModels, colorspec: any[]): void;
    private specToRgb;
    private nameToRgb;
    private exprToRgb;
    private css;
    color(...args: any[]): void;
    textcolor(...args: any[]): Node[] | void;
    colorbox(...args: any[]): Node[];
    fcolorbox(...args: any[]): Node[];
}
