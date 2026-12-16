export const BASE_PATH = "/orezy-accessories";

/** Prefix plain HTML asset paths (next/link already handles basePath itself). */
export const asset = (path: string) => `${BASE_PATH}${path}`;
