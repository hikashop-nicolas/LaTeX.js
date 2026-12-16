import { Base } from './base.cjs';
export declare class Article extends Base {
    static css: string;
    constructor(...args: ConstructorParameters<typeof Base>);
    refname(): string[];
    appendix(): void;
}
