import { Base, SectionKind } from './base.cjs';
export declare class Report extends Base {
    static css: string;
    constructor(...args: ConstructorParameters<typeof Base>);
    chaptername(): string[];
    bibname(): string[];
    protected _bibname(): string;
    part(s: any, toc: any, ttl: any): unknown[];
    chapter(s: any, toc: any, ttl: any): unknown[];
    protected _numberedHeading(sec: SectionKind, ttl: unknown): unknown[];
    protected _unnumberedHeading(ttl: unknown): unknown[];
    thechapter(): string[];
    thesection(): any[];
    thefigure(): any[];
    thetable(): any[];
    appendix(): void;
}
