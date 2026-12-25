// ============================================================================
// components/inventory/Inventory.tsx
// Giao diện Kho đồ 8 slot (4x2), mở bằng phím I.
// ============================================================================

'use client';

import { useEffect } from 'react';
import { useInventoryStore } from '@/lib/inventory/inventoryStore';
import { useGameStore } from '@/lib/store/useGameStore';

export default function Inventory() {
  const isOpen = useInventoryStore((s) => s.isOpen);
  const toggleOpen = useInventoryStore((s) => s.toggleOpen);
  const items = useInventoryStore((s) => s.items);
  const selectedSlot = useInventoryStore((s) => s.selectedSlot);
  const selectSlot = useInventoryStore((s) => s.selectSlot);
  const removeItem = useInventoryStore((s) => s.removeItem);

  const battery = useGameStore((s) => s.battery);
  const setBattery = useGameStore((s) => s.setBattery);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'i' || e.key === 'I') {
        toggleOpen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleOpen]);

  if (!isOpen) return null;

  const selectedItem = selectedSlot !== null ? items[selectedSlot] : null;

  const handleUse = () => {
    if (selectedSlot === null || !selectedItem || !selectedItem.usable) return;
    if (selectedItem.id === 'battery_spare') {
      setBattery(Math.min(100, battery + 50));
      removeItem(selectedSlot);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-lg border border-bone/20 bg-night/95 p-6 text-bone shadow-2xl">
        <div className="flex items-center justify-between border-b border-bone/15 pb-3">
          <h2 className="font-serif text-lg tracking-wider text-lantern">KHO ĐỒ (I)</h2>
          <button
            type="button"
            onClick={toggleOpen}
            className="rounded border border-bone/20 px-2.5 py-1 text-xs text-bone/70 hover:border-bone/50"
          >
            Đóng
          </button>
        </div>

        <div className="mt-4 grid gap-6 md:grid-cols-[1fr_220px]">
          <div className="grid grid-cols-4 gap-3">
            {items.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => selectSlot(idx)}
                className={`flex h-20 flex-col items-center justify-center rounded border p-2 text-center text-xs transition ${
                  selectedSlot === idx
                    ? 'border-lantern bg-lantern/15'
                    : 'border-bone/20 bg-black/40 hover:border-bone/40'
                }`}
              >
                {item ? (
                  <>
                    <span className="font-medium text-bone">{item.name}</span>
                    {item.quantity > 1 && (
                      <span className="mt-1 text-[10px] text-bone/60">x{item.quantity}</span>
                    )}
                  </>
                ) : (
                  <span className="text-[10px] text-bone/25">Trống</span>
                )}
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded border border-bone/15 bg-black/40 p-4">
            {selectedItem ? (
              <>
                <div>
                  <div className="font-serif text-sm text-lantern">{selectedItem.name}</div>
                  <p className="mt-2 text-xs leading-relaxed text-bone/75">
                    {selectedItem.description}
                  </p>
                </div>
                <div className="mt-4 flex gap-2">
                  {selectedItem.usable && (
                    <button
                      type="button"
                      onClick={handleUse}
                      className="flex-1 rounded bg-lantern px-3 py-1.5 text-xs font-semibold text-night hover:bg-lantern/90"
                    >
                      Dùng
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => selectedSlot !== null && removeItem(selectedSlot)}
                    className="rounded border border-bone/25 px-3 py-1.5 text-xs text-bone/70 hover:border-bone/50"
                  >
                    Bỏ
                  </button>
                </div>
              </>
            ) : (
              <div className="text-xs text-bone/40">Chọn một ô để xem chi tiết vật phẩm.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
