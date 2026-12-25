// ============================================================================
// components/providers/GameStateProvider.tsx
// Provider bao bọc ứng dụng. GĐ 1: CHƯA gắn logic, chỉ render children.
// Store zustand (useGameStore) là global nên component con tự import khi cần.
// Giữ provider để GĐ 2/3 dễ mở rộng (reset state, persist, sync multiplayer...).
// ============================================================================

'use client';

import { ReactNode } from 'react';

export function GameStateProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
