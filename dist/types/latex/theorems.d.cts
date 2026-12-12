import { HtmlGenerator } from '../generator/html/generator.cjs';
/**
 * The fonts of a theorem style: functions that set them in the current group. The head is the name, the
 * number and the punctuation; the note is the optional argument of the environment, in the head.
 */
export interface TheoremStyle {
    headfont: (g: HtmlGenerator) => void;
    notefont?: (g: HtmlGenerator) => void;
    numberfont?: (g: HtmlGenerator) => void;
    headpunct: string;
    bodyfont: (g: HtmlGenerator) => void;
}
export declare const normalfont: (g: HtmlGenerator) => void;
export declare const theoremStyles: Record<string, TheoremStyle>;
/**
 * The head of a theorem: "Name number (note)" and the punctuation, in the fonts of the style.
 *
 * @param name the name of the theorem (it is copied)
 * @param number the number, or undefined if the theorem is not numbered
 * @param note the optional argument of the environment
 */
export declare function theoremHead(g: HtmlGenerator, style: TheoremStyle, name: Node, number?: Node[], note?: Node): Node[];
/**
 * Begin a theorem-like environment: \trivlist\item[head] in LaTeX. To be called by the macro of a vertical mode
 * environment. The head starts the first paragraph of the content, the environment is a block of the given
 * classes, and `end` may change the content (it is called when the environment ends).
 *
 * @param id the id of the block, the target of a \ref to it
 */
export declare function beginTrivlistItem(g: HtmlGenerator, classes: string, head: Node[], id?: string, end?: (content: Node[]) => void): void;
/**
 * \newtheorem{env}[numbered like]{name} and \newtheorem{env}{name}[within]: define the environment env, with an
 * optional argument, the note. Like in LaTeX, the definition is global.
 *
 * @param counter the counter of another theorem to share; or null to define a theorem without a number
 *                (\newtheorem* of amsthm)
 */
export declare function newTheorem(g: HtmlGenerator, style: TheoremStyle, env: string, counter: string | null | undefined, name: Node, within?: string): void;
