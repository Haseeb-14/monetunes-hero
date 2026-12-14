import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Joins class names and resolves Tailwind conflicts, so a later class wins
 * over an earlier one for the same property (`px-3.5` then `px-3` gives `px-3`).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
