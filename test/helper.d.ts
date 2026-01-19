import { PathLike } from 'fs'

export declare function watchFileCreated(filename: PathLike): Promise<void>
export declare function watchForWrite(filename: PathLike, testString: string): Promise<void>
export declare function file(): string
export declare function getPathToNull(): string
export declare function sink(func?: (data: any) => void): any
export declare function check(is: any, chunk: any, level: number, msg: string): void
export declare function once(emitter: any, name: string): Promise<any>
export declare function sleep(ms: number): Promise<void>
export declare const isWin: boolean
export declare const isYarnPnp: boolean
