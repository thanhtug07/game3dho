// ============================================================================
// lib/inventory/inventoryStore.ts
// Kho đồ 8 slot (Zustand), mở bằng phím I.
// ============================================================================

import { create } from 'zustand';

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  usable: boolean;
  quantity: number;
}

interface InventoryState {
  isOpen: boolean;
  items: (InventoryItem | null)[];
  selectedSlot: number | null;
  toggleOpen: () => void;
  setOpen: (open: boolean) => void;
  selectSlot: (index: number | null) => void;
  addItem: (item: InventoryItem) => boolean;
  removeItem: (index: number) => void;
}

const INITIAL_SLOTS: (InventoryItem | null)[] = [
  {
    id: 'battery_spare',
    name: 'Pin dự phòng',
    description: 'Viên pin con thỏ cũ. Có thể thay vào đèn pin (+50% pin).',
    usable: true,
    quantity: 1,
  },
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];

export const useInventoryStore = create<InventoryState>((set, get) => ({
  isOpen: false,
  items: INITIAL_SLOTS,
  selectedSlot: 0,
  toggleOpen: () => set((s) => ({ isOpen: !s.isOpen })),
  setOpen: (open) => set({ isOpen: open }),
  selectSlot: (index) => set({ selectedSlot: index }),
  addItem: (item) => {
    const { items } = get();
    const emptyIdx = items.findIndex((x) => x === null);
    if (emptyIdx === -1) return false;
    const next = [...items];
    next[emptyIdx] = item;
    set({ items: next });
    return true;
  },
  removeItem: (index) => {
    const next = [...get().items];
    next[index] = null;
    set({ items: next, selectedSlot: null });
  },
}));
