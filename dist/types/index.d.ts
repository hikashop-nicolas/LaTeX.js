import { parse, SyntaxError } from './parser/latex-parser.pegjs.ts';
import { Generator } from './generator/generator.ts';
import { HtmlGenerator } from './generator/html/generator.ts';
import { LaTeXJSComponent, defineLaTeXJSComponent } from './latex.component.ts';
import { HtmlOptions, Hyphenator } from './options.ts';
declare function resetSvgIds(): void;
export type { HtmlOptions, Hyphenator };
export { parse, SyntaxError, Generator, HtmlGenerator, LaTeXJSComponent, defineLaTeXJSComponent, resetSvgIds };
