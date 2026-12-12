import { HtmlGenerator } from '../../generator/html/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export declare class Amsthm {
    g: HtmlGenerator;
    private _style;
    private readonly _proofs;
    constructor(generator: HtmlGenerator, options?: PackageOpts);
    newtheorem(star: boolean, env: string, counter: string | undefined, name: Node, within?: string): void;
    theoremstyle(style: string): void;
    proofname(): string[];
    qedsymbol(): string[];
    qed(): HTMLElement[];
    qedhere(): HTMLElement[];
    proof(name?: Node): void;
    endproof(): void;
}
