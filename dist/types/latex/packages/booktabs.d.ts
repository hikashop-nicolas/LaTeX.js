import { Generator } from '../../generator/generator.ts';
import { SpacedRule } from '../../generator/tables.ts';
import { PackageOpts } from '../../options.ts';
import { Length } from '../../types.ts';
export declare class Booktabs {
    g: Generator;
    _last?: {
        rule: SpacedRule;
        kind: "rule" | "cmidrule" | "fixed";
    };
    constructor(generator: Generator, options?: PackageOpts);
    toprule(width?: Length): void;
    midrule(width?: Length): void;
    bottomrule(width?: Length): void;
    cmidrule(width: Length | undefined, trim: {
        l?: Length | true;
        r?: Length | true;
    } | undefined, columns: string): void;
    morecmidrules(): void;
    specialrule(width: Length, above: Length, below: Length): void;
    addlinespace(space?: Length): void;
    _rule(by: string, kind: "rule" | "cmidrule", width: Length | undefined, defaultWidth: string, above: string, below: string): SpacedRule;
    _add(by: string, kind: "rule" | "cmidrule" | "fixed", rule: SpacedRule): SpacedRule;
    _lastRule(by: string): Booktabs["_last"];
}
