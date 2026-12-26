import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// shadcn 專案已有 lib/utils 的 cn，直接改 import，不要留兩份。
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
