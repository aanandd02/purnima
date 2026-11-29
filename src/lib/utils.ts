import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prefixes root-relative public asset paths with the configured Next.js basePath.
 */
export function withBasePath(path: string): string {
  if (!basePath || !path.startsWith("/") || path.startsWith(`${basePath}/`) || path === basePath) {
    return path;
  }
  return `${basePath}${path}`;
}
