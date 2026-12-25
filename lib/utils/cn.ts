// ============================================================================
// lib/utils/cn.ts
// Hàm gộp class name: clsx + tailwind-merge.
// Giúp kết hợp class điều kiện và ghi đè (override) các utility Tailwind đúng cách.
// ============================================================================

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
