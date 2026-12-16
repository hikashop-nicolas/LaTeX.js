import { Table } from '../tables.cjs';
/**
 * Create the HTML of a table.
 *
 * @param table the table, see Tables
 * @param lengths the CSS custom properties of the lengths of the table that differ from those in base.css,
 *        like "--tabcolsep:12pt"
 */
export declare function createTable(table: Table<Node>, lengths: string[]): HTMLElement;
