
# 🎨 1️⃣ Tổng quan nguyên lý (HSL logic)

Mỗi màu trong UI đều là **biến thể (variant)** của **1 base color**, được điều chỉnh theo:

| Thành phần         | Ý nghĩa                           |
| ------------------ | --------------------------------- |
| **Hue (H)**        | tông màu chính (đỏ, xanh, tím...) |
| **Saturation (S)** | độ bão hòa (mạnh / nhạt)          |
| **Lightness (L)**  | độ sáng (sáng / tối)              |

👉 Để sinh các trạng thái khác nhau, **giữ nguyên Hue**, chỉ thay đổi **Saturation + Lightness**.

---

# ⚙️ 2️⃣ Công thức tổng quát (áp dụng được cho mọi base color)

| Variant                     | Công thức (HSL)               | Mục đích / Cảm giác                               |
| --------------------------- | ----------------------------- | ------------------------------------------------- |
| **Base**                    | `(h, s, l)`                   | màu chính ban đầu                                 |
| **Border**                  | `(h, s, l ± 15%)`             | tách nền nhẹ (tối hơn nếu sáng, sáng hơn nếu tối) |
| **Hover**                   | `(h, s + 10%, l - 10%)`       | đậm và rõ hơn base                                |
| **Focus**                   | `(h, s + 15%, l - 15%)`       | tạo nhấn, dùng cho outline/focus ring             |
| **Active**                  | `(h, s + 20%, l - 20%)`       | trạng thái “ấn giữ” mạnh nhất                     |
| **Disabled**                | `(h, s - 60%, l + 10%)`       | mờ nhạt, ít tương phản                            |
| **Text on light bg**        | `(h, s ~ 10–30%, l ~ 15–25%)` | dễ đọc, không quá đen                             |
| **Text on dark bg**         | `(h, s ~ 10–30%, l ~ 85%)`    | trắng xám mềm                                     |
| **Background tint (light)** | `(h, s, l + 20%)`             | nền phụ nhẹ                                       |
| **Background tint (dark)**  | `(h, s, l - 20%)`             | nền phụ tối                                       |

> 📘 Quy tắc nhanh:
>
> * Nếu **màu nền sáng (L ≥ 70%)** → các variant nên **giảm Lightness (l−x)**
> * Nếu **màu nền tối (L ≤ 40%)** → các variant nên **tăng Lightness (l+x)**

---

# 🧮 3️⃣ Ví dụ 1 — Base màu sáng: `hsl(220, 100%, 96%)` (light blue)

| Role             | HSL               | HEX     | Ghi chú             |
| ---------------- | ----------------- | ------- | ------------------- |
| Base             | hsl(220,100%,96%) | #f0f4ff | nền sáng            |
| Border           | hsl(220,100%,80%) | #b5c8ff | đậm hơn 16%         |
| Hover            | hsl(220,110%,75%) | #8faaff | cảm giác nổi        |
| Focus            | hsl(220,115%,70%) | #6d92ff | focus rõ            |
| Active           | hsl(220,120%,65%) | #517aff | nhấn mạnh           |
| Disabled         | hsl(220,40%,92%)  | #dfe6fa | nhạt, giảm contrast |
| Text             | hsl(220,30%,20%)  | #1f2d66 | dễ đọc              |
| Background (alt) | hsl(220,100%,98%) | #f8faff | nhẹ hơn base        |

---

# 🌑 4️⃣ Ví dụ 2 — Base màu tối: `hsl(220, 30%, 20%)` (navy)

| Role             | HSL              | HEX     | Ghi chú           |
| ---------------- | ---------------- | ------- | ----------------- |
| Base             | hsl(220,30%,20%) | #1f2d66 | nền chính tối     |
| Border           | hsl(220,30%,35%) | #4c5c99 | sáng hơn          |
| Hover            | hsl(220,40%,40%) | #5a6cb3 | nhấn mạnh         |
| Focus            | hsl(220,45%,45%) | #6e82d9 | rõ hơn            |
| Active           | hsl(220,50%,50%) | #8498ff | mạnh nhất         |
| Disabled         | hsl(220,10%,30%) | #394366 | giảm bão hòa      |
| Text             | hsl(0,0%,98%)    | #fafafa | sáng trên nền tối |
| Background (alt) | hsl(220,30%,15%) | #141c4d | nền phụ tối hơn   |

---

# 🧰 5️⃣ Cách tính bằng code (JS/TypeScript)

Cài thư viện:

```bash
npm i tinycolor2
```

Tạo hàm:

```ts
import tinycolor from "tinycolor2";

export function generateColorSystem(base: string) {
  const c = tinycolor(base);
  const { h, s, l } = c.toHsl();

  const adjust = (dl = 0, ds = 0) =>
    tinycolor({ h, s: clamp(s + ds / 100, 0, 1), l: clamp(l + dl / 100, 0, 1) });

  return {
    base: c.toHexString(),
    border: adjust(l > 0.5 ? -15 : +15).toHexString(),
    hover: adjust(l > 0.5 ? -10 : +10, +10).toHexString(),
    focus: adjust(l > 0.5 ? -15 : +15, +15).toHexString(),
    active: adjust(l > 0.5 ? -20 : +20, +20).toHexString(),
    disabled: adjust(l > 0.5 ? +10 : -10, -60).toHexString(),
    text: l > 0.5
      ? tinycolor({ h, s: 0.3, l: 0.2 }).toHexString()
      : tinycolor({ h, s: 0.2, l: 0.85 }).toHexString(),
    backgroundAlt: adjust(l > 0.5 ? +5 : -5).toHexString(),
  };
}

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}
```

✅ Ví dụ:

```ts
console.log(generateColorSystem("#f0f4ff"));
console.log(generateColorSystem("#1f2d66"));
```

---

# 🎯 6️⃣ Bảng tham chiếu nhanh (mang đi phỏng vấn hoặc dùng trong dự án)

| Variant        | Light Mode Formula | Dark Mode Formula |
| -------------- | ------------------ | ----------------- |
| Border         | l - 15%            | l + 15%           |
| Hover          | l - 10%, s + 10%   | l + 10%, s + 10%  |
| Focus          | l - 15%, s + 15%   | l + 15%, s + 15%  |
| Active         | l - 20%, s + 20%   | l + 20%, s + 20%  |
| Disabled       | l + 10%, s - 60%   | l - 10%, s - 60%  |
| Text           | l ~ 20%            | l ~ 85%           |
| Background Alt | l + 5%             | l - 5%            |

---

# 💡 7️⃣ Mẹo nhớ cực nhanh (nằm lòng)

> 🌞 **Light background** → Giảm **Lightness** để nhấn
> 🌚 **Dark background** → Tăng **Lightness** để nổi
> 🎯 Focus = hover + contrast
> 💤 Disabled = giảm saturation mạnh
> 🧱 Border = cùng hue, lệch 15% lightness

---

# ⚡ 8️⃣ Kết hợp với bất kỳ màu bạn có (ví dụ ColorHunt)

Khi bạn lấy 1 màu (vd: `#FFADAD`), chỉ cần:

1. Chuyển sang HSL (dùng devtools hoặc color picker)
2. Áp công thức trên (hoặc chạy qua hàm `generateColorSystem`)
   → bạn sẽ có đủ `border, hover, active, text, disabled` phù hợp tone.

---

# 📘 9️⃣ Bonus — ứng dụng vào Tailwind

```js
theme: {
  extend: {
    colors: {
      brand: {
        DEFAULT: '#f0f4ff',
        border: '#b5c8ff',
        hover: '#8faaff',
        focus: '#6d92ff',
        active: '#517aff',
        disabled: '#dfe6fa',
        text: '#1f2d66',
      },
    },
  },
}
```

---

## ✅ Tổng kết: Công thức vàng

> ```
> border = l ± 15%
> hover = l ± 10%, s + 10%
> focus = l ± 15%, s + 15%
> active = l ± 20%, s + 20%
> disabled = l ± 10%, s - 60%
> text = l ~ 20% (light) / ~85% (dark)
> ```
>
> Nếu base sáng → giảm Lightness, nếu base tối → tăng Lightness.

---

Nếu bạn muốn, mình có thể tạo cho bạn **một file React hook `useColorVariants(baseColor)`** — bạn chỉ truyền `#hex`, nó sẽ trả về `{border, hover, focus, active, text, disabled}` tự động tính theo công thức trên.
👉 Bạn muốn mình code giúp luôn không?
