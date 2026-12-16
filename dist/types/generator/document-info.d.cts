import { Constructor } from '../util/mixin.cjs';
import { Core } from './core.cjs';
import { PackageOpts } from '../options.cjs';
import { SizeOption } from '../latex/documentclasses/size.cjs';
export declare function DocumentInfo<TBase extends Constructor<Core>>(Base: TBase): (abstract new (...args: any[]) => {
    documentClass?: {
        name: string;
        options: PackageOpts;
    };
    sizeOption: SizeOption;
    _title?: unknown;
    _author?: unknown;
    _date?: unknown;
    /** once \maketitle is called, the title is set as documentTitle (plain text) */
    documentTitle: string;
    reset(): void;
    plainText(node: unknown): string;
    makeDocumentTitle(): void;
    _options: import('../options.cjs').Options;
    _uid: number;
    get options(): import('../options.cjs').Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & TBase;
