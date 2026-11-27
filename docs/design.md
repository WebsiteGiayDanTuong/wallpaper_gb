# Design system

## English

### Direction

A quiet, editorial shop for wallpaper: large imagery, generous white space, warm neutral surfaces, a heritage serif for headings and an uppercase wordmark. The reference is [grahambrown.com](https://www.grahambrown.com) and its 2026 refresh — heritage serif wordmark, a signature deep blue, and restrained editorial layouts that let the patterns do the talking. We borrow the *feel*, not the identity: our own name, wordmark and palette.

Three rules drive every screen:

1. Photography is the hero. Layouts stay calm so patterns and rooms read clearly.
2. Type does the decorating. A high-contrast serif for display, a neutral sans for everything else, nothing louder than that.
3. Warm neutrals, one strong accent. Chalk, sand and ink; heritage blue for actions; copper only for small accents.

### Palette

All tokens live in `src/app/globals.css` (`:root`, `.dark`, mapped in `@theme inline`). Values below are the source `oklch()` plus the hex the build produces.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` | `#faf7f2` | `#100e0c` | Page canvas (chalk / near-black) |
| `--foreground` | `#141210` | `#f2f0ec` | Text, headings (ink) |
| `--primary` | `#213651` | `#bacde1` | Actions, links, top strip, focus ring (heritage blue) |
| `--primary-foreground` | `#faf8f5` | `#1c1a17` | Text on primary |
| `--sand` / `--secondary` | `#ede9e1` | `#2a2724` | Section and footer surfaces, cards |
| `--muted-foreground` | `#5f5a54` | `#b8b2aa` | Secondary text, captions |
| `--border` | `#dcd9d3` | white 12% | Hairlines, dividers, inputs |
| `--clay` | `#8c431f` | `#d49375` | Copper accent: eyebrows, links underline, quote rules, promos |

Usage rules:

- Heritage blue (`primary`) is the only colour for a clickable block. No second button colour.
- Copper (`clay`) is a small accent — eyebrows, underline decoration, blockquote rules, sale labels. Never a background for large surfaces.
- Sand is the second surface. Use it for full-width sections and the footer so photos sit against something warm, not pure white.
- Never hard-code a colour in a component; use the semantic utilities (`bg-background`, `text-muted-foreground`, `border-border`, `text-clay`, `bg-sand`).

Contrast (measured against `--background`): ink 16.1:1, muted 6.2:1, clay 5.6:1, primary 11.2:1. All pass WCAG AA for body text; clay is also fine for small labels.

### Typography

| Role | Family | Loaded in | Notes |
| --- | --- | --- | --- |
| Display / headings / wordmark | **Playfair Display** (`--font-display`) | `src/app/[locale]/layout.tsx` | High-contrast serif, matches the heritage wordmark feel. Vietnamese subset required. |
| Body / UI | **Geist** (`--font-sans`) | same | Neutral grotesque; Vietnamese subset required. |
| Code / numerals in tables | **Geist Mono** (`--font-mono`) | same | Rare; specs and SKUs. |

Both Google families ship a `vietnamese` subset and the layout requests it — the storefront is Vietnamese by default, so a family without it would fall back glyph-by-glyph.

Scale and treatment:

| Element | Classes |
| --- | --- |
| Wordmark | `font-display text-lg uppercase tracking-[0.18em]` |
| Page title (h1) | `font-display text-4xl sm:text-5xl leading-[1.06] tracking-tight text-balance` |
| Section title (h2) | `font-display text-2xl tracking-tight` |
| Lead paragraph | `text-lg leading-relaxed text-muted-foreground max-w-2xl text-balance` |
| Body | `text-[0.975rem] leading-relaxed` |
| Eyebrow / label | `uppercase text-[0.68rem] tracking-[0.16em]` (in `text-clay` or `text-primary-foreground` on blue) |
| Nav link | `uppercase text-[0.72rem] tracking-[0.16em]` |

The `font-heading` theme token also points at the display serif, so shadcn components that use it inherit the brand automatically.

### Space, shape, layout

- Radius: `--radius: 0.125rem`. Corners are nearly square on purpose; do not reintroduce rounded cards.
- Container: `mx-auto w-full max-w-7xl px-4 sm:px-5`. Long-form pages use `max-w-3xl`.
- Section rhythm: `py-16 sm:py-24`; hairlines (`border-b`) separate top-level sections instead of shadowing cards.
- No drop shadows for layout. Elevation is for interactive overlays (menus, popovers) only.

### Components

- **Top strip**: full-width `bg-primary text-primary-foreground`, one uppercase line of categories. Keep it to one line of text.
- **Header**: sticky, `bg-background/90`, `backdrop-blur`, 1px border below. Wordmark left, nav next to it, locale switcher pushed right with `ml-auto`.
- **Nav**: shadcn `NavigationMenu` with square corners and uppercase tracking; the active item gets `data-active` styling (muted background).
- **Footer**: `bg-sand/70`, centered wordmark above the copyright line.
- **Buttons**: shadcn `Button`; `default` is heritage blue, `outline` for secondary actions, `ghost` in dense UI. Never a filled clay button.
- **Rich text (CMS pages)**: headings switch to the display serif, links and blockquote rules use clay, lists get `space-y-1`.

### Imagery

- Wide editorial shots: soft daylight, neutral walls, lived-in rooms; 3:2 for banners, 4:5 for product cards.
- Product patterns: photographed or rendered on a warm plaster backdrop, never pure `#fff`.
- Leave room for type: prefer images with calm areas at one edge.
- Deliver through `next/image` once the loader is wired (see roadmap); until then, no placeholder stock photos.

### Adding to the system

1. Need a new colour? Add a semantic token in `globals.css` (`:root` + `.dark` + a `--color-*` mapping in `@theme inline`), never a raw hex in a component.
2. Need a new type style? Compose the existing families; do not add a third font family without updating this file.
3. Changing `--radius` rescales every rounded element (shadcn derives `radius-sm/md/lg/xl` from it).

### References

- Inspiration: Graham & Brown storefront and their 2026 brand refresh (heritage serif, "1946" signature blue, warm neutral editorial layouts).
- Token format: shadcn/ui with Tailwind CSS 4 (no config file). See [documents.md](./documents.md#styling-rules).

---

## Tiếng Việt

### Định hướng

Một cửa hàng giấy dán tường theo hướng tạp chí nội thất: ảnh lớn, nhiều khoảng trắng, bề mặt trung tính ấm, tiêu đề dùng serif mang tính kế thừa và wordmark chữ in hoa. Tham chiếu là [grahambrown.com](https://www.grahambrown.com) cùng bản làm mới thương hiệu 2026 — wordmark serif cổ điển, một màu xanh đậm đặc trưng, và bố cục editorial tiết chế để mẫu giấy dán tường tự nói lên mình. Mình lấy **cảm giác**, không sao chép nhận diện: tên, wordmark và bảng màu của riêng mình.

Ba nguyên tắc cho mọi màn hình:

1. Hình ảnh là nhân vật chính. Bố cục giữ yên để mẫu và không gian phòng đọc rõ.
2. Chữ làm nhiệm vụ trang trí. Serif tương phản cao cho tiêu đề, sans trung tính cho phần còn lại.
3. Nền trung tính ấm, một điểm nhấn mạnh. Chalk, sand và ink; xanh cổ điển cho hành động; đồng (clay) chỉ cho điểm nhấn nhỏ.

### Bảng màu

Mọi token nằm trong `src/app/globals.css` (`:root`, `.dark`, ánh xạ trong `@theme inline`). Bảng dưới ghi giá trị `oklch()` nguồn và hex mà bản build sinh ra.

| Token | Sáng | Tối | Dùng cho |
| --- | --- | --- | --- |
| `--background` | `#faf7f2` | `#100e0c` | Nền trang (chalk / gần đen) |
| `--foreground` | `#141210` | `#f2f0ec` | Chữ, tiêu đề (ink) |
| `--primary` | `#213651` | `#bacde1` | Hành động, link, dải trên cùng, focus ring (xanh cổ điển) |
| `--primary-foreground` | `#faf8f5` | `#1c1a17` | Chữ trên nền primary |
| `--sand` / `--secondary` | `#ede9e1` | `#2a2724` | Nền section, footer, card |
| `--muted-foreground` | `#5f5a54` | `#b8b2aa` | Chữ phụ, caption |
| `--border` | `#dcd9d3` | trắng 12% | Đường kẻ, input |
| `--clay` | `#8c431f` | `#d49375` | Điểm nhấn đồng: eyebrow, gạch chân link, vạch quote, nhãn khuyến mại |

Quy tắc dùng:

- Xanh cổ điển (`primary`) là màu duy nhất cho khối bấm được. Không có nút màu thứ hai.
- Đồng (`clay`) chỉ là điểm nhấn nhỏ — eyebrow, gạch chân, vạch blockquote, nhãn sale. Không dùng làm nền diện tích lớn.
- Sand là bề mặt thứ hai. Dùng cho section full-width và footer để ảnh nằm trên nền ấm, không phải trắng tinh.
- Không hard-code màu trong component; dùng utility ngữ nghĩa (`bg-background`, `text-muted-foreground`, `border-border`, `text-clay`, `bg-sand`).

Độ tương phản (so với `--background`): ink 16.1:1, muted 6.2:1, clay 5.6:1, primary 11.2:1. Tất cả đạt WCAG AA cho chữ thường; clay dùng cho nhãn nhỏ vẫn ổn.

### Kiểu chữ

| Vai trò | Font | Khai báo ở | Ghi chú |
| --- | --- | --- | --- |
| Display / tiêu đề / wordmark | **Playfair Display** (`--font-display`) | `src/app/[locale]/layout.tsx` | Serif tương phản cao, gần với cảm giác wordmark cổ điển. Bắt buộc có subset tiếng Việt. |
| Body / UI | **Geist** (`--font-sans`) | như trên | Grotesque trung tính; bắt buộc có subset tiếng Việt. |
| Code / số trong bảng | **Geist Mono** (`--font-mono`) | như trên | Ít dùng; thông số và mã sản phẩm. |

Cả hai font Google đều có subset `vietnamese` và layout đã yêu cầu — site mặc định tiếng Việt, thiếu subset thì trình duyệt sẽ thay glyph từng ký tự.

Thang chữ và cách dùng:

| Thành phần | Class |
| --- | --- |
| Wordmark | `font-display text-lg uppercase tracking-[0.18em]` |
| Tiêu đề trang (h1) | `font-display text-4xl sm:text-5xl leading-[1.06] tracking-tight text-balance` |
| Tiêu đề section (h2) | `font-display text-2xl tracking-tight` |
| Đoạn mở đầu | `text-lg leading-relaxed text-muted-foreground max-w-2xl text-balance` |
| Nội dung | `text-[0.975rem] leading-relaxed` |
| Eyebrow / nhãn | `uppercase text-[0.68rem] tracking-[0.16em]` (`text-clay`, hoặc `text-primary-foreground` trên nền xanh) |
| Link menu | `uppercase text-[0.72rem] tracking-[0.16em]` |

Token `font-heading` cũng trỏ vào serif display, nên các component shadcn dùng token này tự động theo brand.

### Khoảng cách, hình khối, bố cục

- Bo góc: `--radius: 0.125rem`. Góc gần vuông là có chủ đích; đừng bo tròn lại card.
- Container: `mx-auto w-full max-w-7xl px-4 sm:px-5`. Trang nội dung dài dùng `max-w-3xl`.
- Nhịp section: `py-16 sm:py-24`; dùng đường kẻ (`border-b`) để tách section thay vì đổ bóng card.
- Không dùng drop shadow cho bố cục. Chỉ overlay tương tác (menu, popover) mới có elevation.

### Component

- **Dải trên cùng**: full-width `bg-primary text-primary-foreground`, một dòng chữ in hoa liệt kê nhóm sản phẩm.
- **Header**: sticky, `bg-background/90`, `backdrop-blur`, kẻ 1px phía dưới. Wordmark bên trái, menu cạnh đó, switcher ngôn ngữ đẩy sang phải bằng `ml-auto`.
- **Menu**: `NavigationMenu` của shadcn, góc vuông, chữ in hoa có tracking; mục đang mở nhận style `data-active` (nền muted).
- **Footer**: `bg-sand/70`, wordmark căn giữa phía trên dòng bản quyền.
- **Nút**: `Button` của shadcn; `default` là xanh cổ điển, `outline` cho hành động phụ, `ghost` trong UI dày. Không dùng nút nền đồng.
- **Rich text (trang CMS)**: tiêu đề chuyển sang serif display, link và vạch blockquote dùng clay, danh sách có `space-y-1`.

### Hình ảnh

- Ảnh editorial rộng: ánh sáng ban ngày dịu, tường trung tính, phòng có người ở; tỷ lệ 3:2 cho banner, 4:5 cho card sản phẩm.
- Ảnh mẫu giấy: chụp hoặc render trên nền thạch cao ấm, không dùng nền trắng tinh.
- Chừa khoảng lặng cho chữ: ưu tiên ảnh có vùng yên tĩnh ở một bên.
- Dùng qua `next/image` khi đã có loader (xem roadmap); trước đó không dùng ảnh stock giữ chỗ.

### Thêm vào hệ thống

1. Cần màu mới? Thêm token ngữ nghĩa trong `globals.css` (`:root` + `.dark` + ánh xạ `--color-*` trong `@theme inline`), không viết hex trực tiếp trong component.
2. Cần kiểu chữ mới? Ghép từ các font hiện có; không thêm font thứ ba mà không cập nhật file này.
3. Đổi `--radius` sẽ đổi toàn bộ bo góc (shadcn suy ra `radius-sm/md/lg/xl` từ đó).

### Tham chiếu

- Cảm hứng: storefront Graham & Brown và bản làm mới thương hiệu 2026 (serif cổ điển, xanh "1946", bố cục editorial trung tính ấm).
- Định dạng token: shadcn/ui với Tailwind CSS 4 (không có file config). Xem [documents.md](./documents.md#styling-rules).
