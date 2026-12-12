type ClassValue = ((...args: never[]) => unknown) | false | null | string | undefined

/**
 * Join class names, dropping empty and falsy values.
 *
 * `cn` is short for class names. Functions (Base UI's state-based `className`)
 * are ignored, as they were before.
 *
 * @param {ClassValue[]} values - Class strings and optional values to ignore.
 * @returns {string} A single space-separated class string.
 */
export function cn(...values: ClassValue[]): string {
  return values.filter((value) => typeof value === "string" && value !== "").join(" ")
}
