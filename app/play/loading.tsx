// ============================================================================
// app/play/loading.tsx
// Màn hình loading khi đang tải trang /play: nền đen, spinner viền CSS,
// dòng chữ "Đang tải hồ sơ…" font Cinzel.
// ============================================================================

export default function PlayLoading() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center gap-6 bg-night">
      <div
        className="animate-spin-slow h-10 w-10 rounded-full border-2 border-ash border-t-bone"
        role="status"
        aria-label="Đang tải"
      />
      <p className="font-display text-sm tracking-[0.2em] text-bone/70">Đang tải hồ sơ…</p>
    </div>
  );
}
