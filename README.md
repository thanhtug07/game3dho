# Hồ Sơ Bóng Đêm — Giai đoạn 1 (Nền móng & Deploy)

Game 3D kinh dị tâm lý trên web, lấy cảm hứng từ các vụ án hình sự đã xét xử tại Việt Nam.
Mọi nhân vật, tình tiết và địa danh đều **hư cấu**. Nội dung **16+**, không mô tả chi tiết hành vi phạm tội.

Giai đoạn 1 chỉ dựng nền móng: landing page, scene 3D tĩnh, HUD khung và cấu hình deploy Vercel.
Gameplay (di chuyển, tương tác, âm thanh, postprocessing, mobile controls) sẽ làm ở GĐ 2 và GĐ 3.

## Công nghệ

- Next.js 14.2.5 (App Router) + TypeScript (strict)
- Three.js 0.160 + React Three Fiber 8 + Drei 9
- TailwindCSS 3.4 với theme tối (CSS variables)
- Zustand (state HUD), Framer Motion (animation UI)
- Font: Cinzel (tiêu đề) + Be Vietnam Pro (body tiếng Việt), qua `next/font/google`
- Package manager: **npm**

## Yêu cầu môi trường

- Node.js 20.x trở lên (đã kiểm thử với Node 22)
- npm 10+

## Cài đặt và chạy

```bash
# 1. Cài dependencies (dùng npm, KHÔNG dùng pnpm/yarn)
npm install

# 2. Chạy môi trường phát triển
npm run dev
# Mở http://localhost:3000
```

## Các lệnh

| Lệnh | Mô tả |
| --- | --- |
| `npm run dev` | Chạy dev server tại `http://localhost:3000` |
| `npm run build` | Build production (kiểm tra TypeScript + lint) |
| `npm start` | Chạy bản build production |
| `npm run lint` | Kiểm tra ESLint (`next/core-web-vitals`) |
| `npm run typecheck` | Kiểm tra TypeScript (`tsc --noEmit`) |

## Cấu trúc thư mục

```
app/
  layout.tsx            Root layout: font, metadata, viewport, lang="vi"
  page.tsx              Landing page (tiêu đề, CTA, disclaimer, footer)
  globals.css           Tailwind + biến theme tối + animation
  play/page.tsx         Trang chơi (GameCanvas ssr:false + DisclaimerModal)
  play/loading.tsx      Màn hình loading khi tải 3D
  not-found.tsx         Trang 404
  cases/, about/        Để trống ở GĐ 1 (sẽ làm ở GĐ 3)
components/
  ui/                   DisclaimerModal, Button, Footer
  scene/                GameCanvas, StaticScene, Sky, Ground, Walls, Props
  hud/                  Hud, BatteryBar, ClueCounter
  providers/            GameStateProvider
lib/
  constants.ts          Tên game, disclaimer, bảng màu, khóa localStorage
  store/useGameStore.ts Zustand store (battery, cluesCollected, phase)
  utils/cn.ts           clsx + tailwind-merge
  utils/proceduralTextures.ts  Texture gạch / vôi / gỗ bằng Canvas 2D
public/
  favicon.ico, og-image.png   Sinh bằng code (scripts/gen_assets.py)
scripts/
  gen_assets.py         Tạo lại favicon.ico và og-image.png (Python 3, không cần thư viện)
```

## Nguyên tắc kỹ thuật

- Mọi geometry là primitive của Three.js (box, plane, cylinder, torus, cone, sphere). Không load model ngoài.
- Mọi texture là `CanvasTexture` vẽ bằng code. Không load ảnh bên ngoài.
- Scene 3D được import động với `ssr: false`, nên three.js không chạy lúc server-render.
- Không cài `@react-three/postprocessing` và `howler` ở GĐ 1 (sẽ thêm ở GĐ 2/3).

## Trạng thái GĐ 1

- Landing page `/`: tiêu đề, subtitle, 2 CTA, khối disclaimer 16+ (luôn hiển thị), footer.
- `/play`: lần đầu vào hiện `DisclaimerModal`. Xác nhận được lưu vào localStorage với khóa `hsb_demo_accepted_v1`. Sau đó vào thẳng scene.
- Scene tĩnh: sân gạch bát tràng, 4 tường vôi ố, giếng cổ, cây chuối, cửa gỗ lim, ánh trăng, đèn dầu, sương mù và bầu trời sao thưa.
- HUD: thanh pin 100% góc dưới trái, "MANH MỐI 0 / 5" góc trên phải (chỉ hiển thị tĩnh).
- `/cases` và `/about` chưa có nội dung (có thể trả 404 ở GĐ 1).

## Deploy lên Vercel

1. Push code lên GitHub (repo public hoặc private).
2. Vào [vercel.com](https://vercel.com) → **Add New Project** → import repo.
3. Framework Preset: **Next.js** (Vercel tự nhận diện).
4. Build Command: `npm run build` (mặc định). Output: `.next` (mặc định).
5. Environment variables: **không cần** ở GĐ 1.
6. Nhấn **Deploy**, đợi 1–2 phút. Bạn sẽ có URL dạng `https://ho-so-bong-dem-xxx.vercel.app`.
7. Mở URL trên cả máy tính và điện thoại để kiểm tra.

Không cần `vercel.json`. Vercel phát hiện Next.js và cấu hình tự động.

## Kiểm tra hiệu năng

Mục tiêu: ≥ 55 FPS trên laptop tầm trung.
Đo bằng Chrome DevTools → Performance → bật FPS meter khi đang ở `/play` sau khi xác nhận modal.

## Lưu ý nội dung

Không đưa tên thật của nạn nhân, nghi phạm hay điều tra viên vào mã nguồn. Không dùng địa danh thật gắn với vụ án cụ thể (chỉ dùng "Bắc Bộ", "miền Trung", "miền Nam"). Không dùng ngày tháng chính xác của vụ án thật (chỉ dùng thập niên, ví dụ "thập niên 1990").
