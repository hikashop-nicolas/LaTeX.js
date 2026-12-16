import { Generator } from '../../generator/generator.cjs';
import { PackageOpts } from '../../options.cjs';
export type SectionKind = "part" | "chapter" | "section" | "subsection" | "subsubsection" | "paragraph" | "subparagraph";
export declare class Base {
    g: Generator;
    protected readonly options: PackageOpts;
    constructor(generator: Generator, options?: PackageOpts);
    contentsname(): string[];
    listfigurename(): string[];
    listtablename(): string[];
    partname(): string[];
    figurename(): string[];
    tablename(): string[];
    appendixname(): string[];
    indexname(): string[];
    /**
     * \@startsection: called twice by each sectioning macro. First before its arguments are parsed
     * (toc and ttl are undefined), to step the counter and set \@currentlabel, so that a \label in the
     * title already refers to the new section; then with the arguments, to create the heading.
     *
     * @param sec the sectioning level/counter
     * @param level the numeric level, compared to secnumdepth
     * @param star true if the section should not be numbered
     * @param toc the title for the table of contents
     * @param ttl the title
     */
    protected _startsection(sec: SectionKind, level: number, star: boolean, toc?: unknown, ttl?: unknown): unknown;
    protected _numberedHeading(sec: SectionKind, ttl: unknown): unknown[];
    protected _unnumberedHeading(ttl: unknown): unknown[];
    part(s: any, toc: any, ttl: any): unknown[];
    section(s: any, toc: any, ttl: any): unknown[];
    subsection(s: any, toc: any, ttl: any): unknown[];
    subsubsection(s: any, toc: any, ttl: any): unknown[];
    paragraph(s: any, toc: any, ttl: any): unknown[];
    subparagraph(s: any, toc: any, ttl: any): unknown[];
    thepart(): string[];
    thesection(): string[];
    thesubsection(): string[];
    thesubsubsection(): string[];
    theparagraph(): string[];
    thesubparagraph(): string[];
    maketitle(): unknown[];
    tableofcontents(): unknown[];
    protected _bibname(): string;
    thebibliography(_widest: string): void;
    endthebibliography(): void;
    abstract(): any[];
    endabstract(): void;
    /**
     * The floats that are not ended yet, innermost last: their type (the counter, figure or table), and their
     * captions, each with its content and its id.
     *
     * A float does not float in HTML: it is placed where it is in the source, so its placement is ignored.
     */
    protected readonly _floats: {
        type: string;
        captions: Map<unknown, {
            content: unknown[];
            id: string;
        }>;
    }[];
    figure(_star: boolean, _placement?: unknown): void;
    endfigure(): void;
    table(_star: boolean, _placement?: unknown): void;
    endtable(): void;
    protected _startfloat(type: string): void;
    protected _endfloat(): void;
    private _placeCaptions;
    /**
     * \caption[short]{text}: "Figure 1: text", numbered with the counter of the float. Like a section, it is called
     * first before its arguments are parsed, to step the counter and set \@currentlabel, so that a \label in the text
     * refers to it. The short version is for the list of figures, which is not implemented yet.
     */
    caption(...args: [] | [short: unknown, text: unknown]): unknown[] | undefined;
    listoffigures(): unknown[];
    listoftables(): unknown[];
}
