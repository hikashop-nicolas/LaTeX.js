import { Url } from './url.cjs';
export declare class Hyperref extends Url {
    href(opts: any, url: string, txt: string): any[];
    nolinkurl(url: string): any[];
    hypersetup(_options: string): void;
}
