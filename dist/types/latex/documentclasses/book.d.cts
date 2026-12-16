import { Report } from './report.cjs';
export declare class Book extends Report {
    static css: string;
    private _mainmatter;
    constructor(...args: ConstructorParameters<typeof Report>);
    chapter(s: any, toc: any, ttl: any): unknown[];
    abstract(): never;
    frontmatter(): void;
    mainmatter(): void;
    backmatter(): void;
}
