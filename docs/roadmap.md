# Roadmap

## English

Guided by the brand direction in [design.md](./design.md): an editorial, image-led wallpaper shop in the spirit of grahambrown.com.

### Phase 0 — Foundation (done)

- Next.js 16 + React 19, shadcn/ui (Base UI), Tailwind CSS 4 CSS-first, no `tailwind.config.*`.
- Bilingual storefront (next-intl 4): `/` = Vietnamese, `/en` = English.
- TinaCMS for page copy; Cloudflare Workers packaging via `@opennextjs/cloudflare`.
- Brand theme: chalk/ink/sand palette, heritage blue + copper accents, Playfair Display + Geist, square radius, editorial header/footer/typography.

### Phase 1 — Identity on screen

Goal: a homepage that feels like the brand, not a placeholder.

1. **Hero** — full-bleed room photograph, serif headline, one heritage-blue CTA, eyebrow in copper. Content editable in Tina (new `hero` fields on the home document).
2. **Category tiles** — Wallpaper / Wall murals / Others / Promotions as 4:5 image tiles with uppercase labels on sand.
3. **“Shop the look” style module** — one editorial image with 2–4 hotspots linking to products later (Graham & Brown's key pattern); can start as static links.
4. **Service strip** — advice, samples, delivery, showroom: 3–4 short items with a hairline separator, no icons-in-circles.
5. **Footer** — grouped links (categories, help, about), locale switcher, wordmark. Still text-first.
6. **Imagery system** — decide the photo source (own shoot / supplier assets / licensed stock) and add `next/image` with the Cloudflare image loader. This blocks a credible hero.

Done means: home page passes a visual review against `docs/design.md`, all copy comes from Tina, Lighthouse perf ≥ 90 on mobile with the hero image optimised.

### Phase 2 — Catalogue

1. **Tina `product` collection**: title, slug, category, images, price (or price range), pattern, colour, material, room, roll size / coverage, description. `collection` (category) documents for listing headers.
2. **Listing pages** — `/wallpaper`, `/wall_murals`, `/others`, `/sales` become product grids (4:5 cards, sand background, name + price in sans, no rounded cards).
3. **Filters** — colour family, pattern, room, price; URL-driven so filtered views are shareable and indexable.
4. **Product detail** — gallery, spec table (roll size, match type, washability), “how many rolls do I need?” calculator, related items, sample request CTA.
5. **Locale fallback** — if a product exists in `vi` but not `en`, fall back to the default locale instead of 404.

Done means: an editor can publish a product in both locales and it appears in listings, detail page and sitemap without a deploy.

### Phase 3 — How people buy (decision needed)

Two viable models for a Vietnamese shop — pick one before building UI:

- **A. Lead generation** (fastest): product page → “Yêu cầu báo giá” form / Zalo / phone; no cart, no payment. Weeks, not months.
- **B. Full commerce**: cart, checkout, VN payment (VNPay / MoMo / bank transfer / COD), shipping rules, order emails, admin order view. Months.

Roadmap assumes **A first**, with the product data model designed so B can be added later. Either way: a sample-order flow (small, cheap, memorable) is the highest-converting next step after the catalogue.

### Phase 4 — Content and discovery

1. **Journal** — `/news` becomes a real article collection (title, cover, body, tags, locale).
2. **Inspiration** — rooms by style/room with linked products.
3. **How-to guides** — measuring a wall, choosing palettes, hanging wallpaper.
4. **Search** — Tina search index or a simple filtered listing; Vietnamese diacritic-insensitive matching.

### Phase 5 — Growth and operations

- SEO: `alternates.languages` per page, `sitemap.ts`, `robots.ts`, product structured data (`Product`, `BreadcrumbList`).
- Analytics: Cloudflare Web Analytics (no cookie banner needed) + conversion events.
- Wishlist / saved patterns, reviews with photos, showroom locator.
- Admin quality of life: Tina visual editing (`useTina` + `/api/preview`) so editors see changes in place, and a rebuild hook so publishing refreshes the worker.

### Cross-cutting (every phase)

- Accessibility: AA contrast, visible focus ring (already in tokens), keyboard-operable menu and filters.
- Performance budget: LCP < 2.5 s on mobile; one hero image per page; no icon fonts.
- i18n: every new string in both message files, every new content type in both locales.
- Tests: start with Playwright for the buy flow and a Vitest pass for pricing/calculator logic.

### Open decisions

| Decision | Owner | Blocks |
| --- | --- | --- |
| Payment model (A lead-gen vs B commerce) | shop owner | Phase 3 |
| Price unit (per roll vs per m²) | shop owner | Phase 2 pricing UI |
| Photo source and budget | shop owner + designer | Phase 1 hero, Phase 2 cards |
| Who edits content day to day | shop owner | Tina Cloud setup, roles |

---

## Tiếng Việt

Bám theo định hướng ở [design.md](./design.md): cửa hàng giấy dán tường theo phong cách editorial, lấy ảnh làm trung tâm, tinh thần giống grahambrown.com.

### Giai đoạn 0 — Nền tảng (xong)

- Next.js 16 + React 19, shadcn/ui (Base UI), Tailwind CSS 4 CSS-first, không có `tailwind.config.*`.
- Storefront song ngữ (next-intl 4): `/` = tiếng Việt, `/en` = tiếng Anh.
- TinaCMS cho nội dung trang; đóng gói Cloudflare Workers qua `@opennextjs/cloudflare`.
- Theme thương hiệu: bảng màu chalk/ink/sand, nhấn xanh cổ điển + đồng, Playfair Display + Geist, bo góc vuông, header/footer/typography kiểu editorial.

### Giai đoạn 1 — Đưa nhận diện lên màn hình

Mục tiêu: trang chủ ra dáng thương hiệu, không còn là placeholder.

1. **Hero** — ảnh phòng full-bleed, tiêu đề serif, một CTA xanh cổ điển, eyebrow màu đồng. Nội dung sửa được trong Tina (thêm field `hero` cho document home).
2. **Tile danh mục** — Giấy dán tường / Tranh dán tường / Sản phẩm khác / Khuyến mại dạng tile 4:5, nhãn in hoa trên nền sand.
3. **Module kiểu “Shop the look”** — một ảnh editorial với 2–4 hotspot dẫn tới sản phẩm (mẫu chính của Graham & Brown); giai đoạn đầu có thể chỉ là link tĩnh.
4. **Dải dịch vụ** — tư vấn, mẫu thử, giao hàng, showroom: 3–4 mục ngắn, ngăn bằng đường kẻ, không dùng icon trong vòng tròn.
5. **Footer** — nhóm link (danh mục, hỗ trợ, giới thiệu), switcher ngôn ngữ, wordmark. Vẫn ưu tiên chữ.
6. **Hệ thống ảnh** — chốt nguồn ảnh (tự chụp / ảnh nhà cung cấp / stock có bản quyền) và dùng `next/image` với loader của Cloudflare. Việc này chặn hero tử tế.

Xong khi: trang chủ qua được review thị giác theo `docs/design.md`, mọi chữ đến từ Tina, Lighthouse mobile ≥ 90 với hero đã tối ưu.

### Giai đoạn 2 — Catalogue

1. **Collection `product` trong Tina**: tên, slug, danh mục, ảnh, giá (hoặc khoảng giá), hoa văn, màu, chất liệu, phòng, kích thước cuộn / độ phủ, mô tả. Thêm document `collection` (danh mục) cho phần đầu trang danh sách.
2. **Trang danh sách** — `/wallpaper`, `/wall_murals`, `/others`, `/sales` thành grid sản phẩm (card 4:5, nền sand, tên + giá bằng sans, không bo góc card).
3. **Bộ lọc** — nhóm màu, hoa văn, phòng, giá; điều khiển bằng URL để chia sẻ và index được.
4. **Trang chi tiết** — gallery, bảng thông số (kích thước cuộn, kiểu ghép hoa văn, khả năng lau), công cụ “cần bao nhiêu cuộn?”, sản phẩm liên quan, CTA xin mẫu.
5. **Fallback ngôn ngữ** — sản phẩm có `vi` nhưng chưa có `en` thì fallback về locale mặc định thay vì 404.

Xong khi: người sửa nội dung publish được một sản phẩm ở cả hai locale và nó xuất hiện ở danh sách, trang chi tiết và sitemap mà không cần deploy.

### Giai đoạn 3 — Cách bán (cần quyết định)

Hai mô hình khả thi cho shop Việt Nam — chọn một trước khi làm UI:

- **A. Lead generation** (nhanh nhất): trang sản phẩm → form “Yêu cầu báo giá” / Zalo / điện thoại; không giỏ hàng, không thanh toán. Vài tuần.
- **B. Commerce đầy đủ**: giỏ hàng, checkout, thanh toán VN (VNPay / MoMo / chuyển khoản / COD), quy tắc vận chuyển, email đơn hàng, màn hình quản lý đơn. Vài tháng.

Roadmap tạm giả định **A trước**, với mô hình dữ liệu sản phẩm thiết kế để thêm B sau. Dù chọn cách nào, luồng **xin mẫu thử** (nhỏ, rẻ, dễ nhớ) là bước chuyển đổi tốt nhất ngay sau khi có catalogue.

### Giai đoạn 4 — Nội dung và khám phá

1. **Journal** — `/news` thành collection bài viết thật (tiêu đề, ảnh cover, nội dung, tag, locale).
2. **Cảm hứng** — phòng theo phong cách / theo không gian, liên kết tới sản phẩm.
3. **Hướng dẫn** — đo tường, chọn bảng màu, cách dán giấy.
4. **Tìm kiếm** — search index của Tina hoặc danh sách lọc đơn giản; tìm được không dấu.

### Giai đoạn 5 — Tăng trưởng và vận hành

- SEO: `alternates.languages` từng trang, `sitemap.ts`, `robots.ts`, structured data sản phẩm (`Product`, `BreadcrumbList`).
- Analytics: Cloudflare Web Analytics (không cần banner cookie) + đo chuyển đổi.
- Wishlist / lưu mẫu, review kèm ảnh, trang showroom.
- Tiện cho người sửa nội dung: visual editing của Tina (`useTina` + `/api/preview`) và hook rebuild để publish là worker cập nhật.

### Xuyên suốt (mọi giai đoạn)

- Accessibility: tương phản AA, focus ring rõ (đã có trong token), menu và bộ lọc dùng được bằng bàn phím.
- Ngân sách hiệu năng: LCP < 2.5 s trên mobile; mỗi trang một ảnh hero; không icon font.
- i18n: chuỗi mới vào cả hai file messages, loại nội dung mới có ở cả hai locale.
- Test: bắt đầu bằng Playwright cho luồng mua và Vitest cho logic giá/công cụ tính.

### Quyết định còn mở

| Quyết định | Ai quyết | Chặn gì |
| --- | --- | --- |
| Mô hình thanh toán (A lead-gen hay B commerce) | chủ shop | Giai đoạn 3 |
| Đơn vị giá (theo cuộn hay theo m²) | chủ shop | UI giá ở giai đoạn 2 |
| Nguồn và ngân sách ảnh | chủ shop + designer | Hero giai đoạn 1, card giai đoạn 2 |
| Ai sửa nội dung hằng ngày | chủ shop | Thiết lập Tina Cloud, phân quyền |

