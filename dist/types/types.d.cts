import { Core } from './generator/core.cjs';
export declare class Length {
    #private;
    constructor(g: Core, value: number, unit: string);
    get value(): string;
    /**
     * The length as \the shows it: in pt, like TeX, e.g. 15.0pt. A relative length is shown in its own unit, e.g.
     * 2.0em, because unlike TeX, LaTeX.js doesn't convert it to pt when it is set.
     */
    get print(): string;
    get px(): number;
    get pxpct(): string | number;
    get _value(): number;
    get unit(): string;
    /**
     * Compare this length to another length. This throws if the units are incompatible.
     * @returns -1, 0, 1 if this is smaller, equal, greater
     */
    cmp(l: Length): number;
    /**
     * Check if this length is equal to another length. This doesn't throw an
     * error if the units are incompatible.
     * @see cmp
     * @returns true if this is equal to l
     */
    eq(l: Length): boolean;
    add(l: Length): Length;
    sub(l: Length): Length;
    mul(s: number): Length;
    div(s: number): Length;
    abs(): Length;
    ratio(l: Length): number;
    norm(l: Length): Length;
    static min(...args: Length[]): Length;
    static max(...args: Length[]): Length;
}
/**
 * A position vector (from origin to point)
 */
export declare class Vector {
    #private;
    constructor(x: Length, y: Length);
    get x(): Length;
    get y(): Length;
    add(v: Vector): Vector;
    sub(v: Vector): Vector;
    mul(s: number): Vector;
    norm(): Length;
    shift_start(l: Length, dir?: Vector): Vector;
    shift_end(l: Length, dir?: Vector): Vector;
}
