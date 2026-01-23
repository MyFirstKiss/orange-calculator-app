declare module 'clsx' {
  export type ClassDictionary = { [id: string]: any };
  export type ClassArray = Array<ClassValue>;
  export type ClassValue = string | number | boolean | null | undefined | ClassDictionary | ClassArray;

  function clsx(...inputs: ClassValue[]): string;

  export default clsx;
  export { clsx };
}
declare module 'clsx' {
  export type ClassValue = string | number | null | undefined | ClassDictionary | ClassArray;
  export interface ClassDictionary {
    [id: string]: any;
  }
  export interface ClassArray extends Array<ClassValue> {}

  function clsx(...inputs: Array<ClassValue | ClassValue[]>): string;
  export default clsx;
  export { clsx };
}
