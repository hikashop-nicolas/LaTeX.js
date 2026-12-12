import { parse, SyntaxError } from './parser/latex-parser.pegjs.cjs';
import { Generator } from './generator/generator.cjs';
import { HtmlGenerator } from './generator/html/generator.cjs';
import { LaTeXJSComponent, defineLaTeXJSComponent } from './latex.component.cjs';
import { HtmlOptions, Hyphenator } from './options.cjs';
declare function resetSvgIds(): void;
export type { HtmlOptions, Hyphenator };
export { parse, SyntaxError, Generator, HtmlGenerator, LaTeXJSComponent, defineLaTeXJSComponent, resetSvgIds };
