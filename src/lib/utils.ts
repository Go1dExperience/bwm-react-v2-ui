import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const tryCatch = async <T>(
  fn: Promise<T> | (() => Promise<T>)
): Promise<[T, null] | [null, unknown]> => {
  try {
    const result = typeof fn === "function" ? await fn() : await fn;
    return [result, null];
  } catch (err) {
    return [null, err];
  }
};
