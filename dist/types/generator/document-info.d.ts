import { Constructor } from '../util/mixin.ts';
import { Core } from './core.ts';
import { PackageOpts } from '../options.ts';
import { SizeOption } from '../latex/documentclasses/size.ts';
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
    _options: import('../options.ts').Options;
    _uid: number;
    get options(): import('../options.ts').Options;
    nextId(): number;
    round(num: number): number;
    _errorFn: (e: string) => never;
    setErrorFn(fn: (msg: string) => never): void;
    error(e: string): never;
}) & TBase;
