# Project documents

## English

### Product

`wallpaper_gb` is the website for a Vietnamese wallpaper shop: a catalogue site for wallpaper, wall murals, other interior products, promotions and news. The storefront is bilingual (Vietnamese by default, English under `/en`), and page copy is edited in TinaCMS, not in code.

The pages are content-driven placeholders: real product listings, prices and a data source for the catalogue are still open (see [roadmap.md](./roadmap.md)).

### Stack

| Area | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js 16 (App Router) | Turbopack is the default bundler. |
| UI runtime | React 19 | Server Components by default; `"use client"` only where needed. |
| Styling | Tailwind CSS 4 | CSS-first: no `tailwind.config.*`. Theme lives in `src/app/globals.css`. |
| Components | shadcn/ui, style `base-nova` (Base UI) | Generated source in `src/components/ui`. |
| i18n | next-intl 4 | `[locale]` segment, `src/proxy.ts`, messages in `messages/`. |
| CMS | TinaCMS 3 (`@tinacms/cli` 4) | Markdown in `content/`, admin at `/admin/index.html`. |
| Hosting | Cloudflare Workers via `@opennextjs/cloudflare` 1.x | `wrangler.jsonc` + `open-next.config.ts`. |
| Theme | Chalk/sand/ink palette, heritage blue + copper accents | Tokens in `globals.css`; rules in [design.md](./design.md). |
| Icons | lucide-react | |
| Language | TypeScript 5.9, ESLint 9 flat config | |

### Languages and URLs

- Locales: `vi` (default) and `en`, defined once in `src/i18n/routing.ts`.
- Prefix strategy `as-needed`: Vietnamese has no prefix, English is prefixed.

| Path | Locale |
| --- | --- |
| `/`, `/wallpaper`, `/news` ... | Vietnamese |
| `/en`, `/en/wallpaper`, `/en/news` ... | English |

- `src/proxy.ts` (Next.js 16's replacement for `middleware.ts`) detects the locale, rewrites unprefixed paths to the default locale and remembers the choice in a cookie. It skips `/admin`, `/api`, `/_next` and anything with a file extension.
- **UI strings** (menu labels, footer, 404 text, meta defaults) live in `messages/vi.json` and `messages/en.json`; read them with `useTranslations` / `getTranslations`.
- **Page copy** lives in the CMS content files, one folder per locale.
- In components, use `Link`, `usePathname`, `useRouter` from `@/i18n/navigation` (locale-aware), not the `next/navigation` versions.

### Content model (TinaCMS)

One collection, `page`, defined in `tina/config.ts`:

| Field | Type | Purpose |
| --- | --- | --- |
| `title` | string (title) | `<h1>` and the page title |
| `description` | string | `<meta name="description">` |
| `body` | rich-text | Main content |

Files: `content/pages/<locale>/<slug>.md` — localisation is directory-based, so the same slug exists once per locale and pages query `<locale>/<slug>.md`.

| Route | Slug | File |
| --- | --- | --- |
| `/` (home) | `home` | `content/pages/vi/home.md` |
| `/wallpaper` | `wallpaper` | `content/pages/vi/wallpaper.md` |
| `/wall_murals` | `wall_murals` | `content/pages/vi/wall_murals.md` |
| `/others` | `others` | `content/pages/vi/others.md` |
| `/sales` | `sales` | `content/pages/vi/sales.md` |
| `/news` | `news` | `content/pages/vi/news.md` |

The English versions are the same slugs under `content/pages/en/`. Route segments are identical in both locales, so `/wall_murals` and `/en/wall_murals` are the same page in two languages.

Reading content: `getPage(locale, slug)` in [src/lib/content.ts](../src/lib/content.ts) wraps Tina's generated client and is cached per request. The generated client (`tina/__generated__`) is git-ignored; `npm run dev` or `npm run build` creates it.

### Adding things

- **A page**: create `content/pages/vi/<slug>.md` and `content/pages/en/<slug>.md`, add `src/app/[locale]/<slug>/page.tsx` (copy an existing one and change `slug`), then add the label to `nav` in both message files and the entry to `NAV_ITEMS` in `src/components/menu-bar.tsx`.
- **A menu entry**: label in both `messages/*.json` under `nav`, plus the item in `NAV_ITEMS`.
- **A language**: add the locale in `src/i18n/routing.ts`, add `messages/<locale>.json`, add `content/pages/<locale>/` for each slug, and add the language name to `localeSwitcher` in every message file.
- **A shadcn component**: `npx shadcn@latest add <name>` (lands in `src/components/ui/`).

### Source layout

```
src/
  app/
    [locale]/
      layout.tsx        html/body, next-intl provider, header + menu, footer
      page.tsx          home (slug "home")
      <route>/page.tsx  one folder per menu route
      not-found.tsx     localized 404
      [...rest]/page.tsx  unknown paths -> notFound()
    globals.css         Tailwind 4 entry + shadcn tokens
  components/
    menu-bar.tsx        navigation (shadcn NavigationMenu + locale-aware Link)
    locale-switcher.tsx vi / en links for the current page
    page-body.tsx       renders a CMS page (title, description, rich text)
    ui/                 shadcn-generated primitives
  i18n/
    routing.ts          locales, defaultLocale, prefix strategy
    request.ts          locale + messages per request
    navigation.ts       Link/redirect/usePathname/useRouter
  lib/
    content.ts          getPage(locale, slug) via Tina's client
    utils.ts            `cn` helper
  proxy.ts              next-intl middleware (Next 16 proxy)
content/pages/<locale>/<slug>.md   page copy (CMS)
messages/<locale>.json             UI strings
tina/config.ts                     CMS schema
```

### Environment variables

Local development needs none. Tina Cloud (for editing on the [REDACTED] site, and required by `npm run build` / `npm run cf:build`) needs the values in [.env.example](../.env.example), copied to `.env.local`:

| Variable | Where it comes from |
| --- | --- |
| `NEXT_PUBLIC_TINA_CLIENT_ID` | app.tina.io → your project → Overview |
| `TINA_TOKEN` | app.tina.io → your project → Tokens (read-only) |
| `NEXT_PUBLIC_TINA_BRANCH` | branch the CMS commits to, defaults to `main` |

### Deployment (Cloudflare Workers)

The site is packaged as a Cloudflare Worker with `@opennextjs/cloudflare` 1.x (stable, supports Next.js 16). Cloudflare's newer default for Next.js is `vinext` (Vite-based, still beta); revisit that once it is out of beta, because it would replace `next build`/Turbopack.

| Piece | File / command |
| --- | --- |
| Worker config | `wrangler.jsonc` — `main: .open-next/worker.js`, `nodejs_compat`, assets binding `ASSETS` |
| Adapter config | `open-next.config.ts` — no incremental cache, every page is static |
| Build for [REDACTED] | `npm run cf:build` = `opennextjs-cloudflare build`, which calls `npm run build` (Tina Cloud) |
| Build without Tina Cloud credentials | `npm run build:local` |
| Local Worker preview | `npm run cf:preview` (needs WSL/Linux: workerd does not run in this Windows environment) |
| Deploy from a laptop | `npm run cf:deploy` |
| Static asset caching | `public/_headers` — `/_next/static/*` immutable for a year |

Workers Builds settings for `WebsiteGiayDanTuong/wallpaper_gb`:

- Build command: `npm run cf:build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Build-time variables: `NEXT_PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN`, `NEXT_PUBLIC_TINA_BRANCH`

Measured locally (`wrangler deploy --dry-run`): worker **6.4 MB / 1.4 MB gzip**, plus **135 static asset files (~11 MB**, which includes the 9.5 MB Tina admin). That is inside the Workers limits (3 MiB gzipped worker, 20 000 asset files).

Behaviour to know:

- Prerendered pages are served from the worker's bundled route cache (`.open-next/cache`), static files from the `ASSETS` binding.
- `src/proxy.ts` is bundled as **Node.js middleware**, which OpenNext marks experimental on Cloudflare. Check on the first deploy that `/` renders Vietnamese (the locale rewrite) and that `/en` switches language.
- No ISR: if pages start revalidating, enable the R2 incremental cache in `open-next.config.ts` and add the `NEXT_INC_CACHE_R2_BUCKET` binding in `wrangler.jsonc`.
- `next/image` needs a Cloudflare Images loader (or a custom loader) before product photos are added.
- `initOpenNextCloudflareForDev()` is intentionally not wired into `next.config.ts`: the app uses no bindings. Add it together with the first binding.

### Styling rules

- Add or change design tokens in `src/app/globals.css` (`@theme inline` / `:root` / `.dark`). Do not create a `tailwind.config.*` file.
- Use the semantic tokens (`bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`, ...) instead of hard-coded colours.
- Brand extras: `bg-sand` (secondary surfaces) and `text-clay` / `border-clay` (copper accents). Usage rules live in [design.md](./design.md).
- `--font-sans`, `--font-mono` and `--font-display` come from `next/font` in `src/app/[locale]/layout.tsx`. Headings and the wordmark use `font-display` (Playfair Display); every family must ship the `vietnamese` subset.

---

## Tiếng Việt

### Sản phẩm

`wallpaper_gb` là website cho một cửa hàng giấy dán tường tại Việt Nam: catalogue giấy dán tường, tranh dán tường, sản phẩm khác, khuyến mại và tin tức. Site song ngữ (mặc định tiếng Việt, tiếng Anh dưới `/en`), và nội dung trang được sửa trong TinaCMS chứ không sửa trong code.

Các trang hiện là nội dung mẫu có thể sửa qua CMS: danh sách sản phẩm thật, giá và nguồn dữ liệu cho catalogue vẫn còn bỏ ngỏ (xem [roadmap.md](./roadmap.md)).

### Stack

| Hạng mục | Lựa chọn | Ghi chú |
| --- | --- | --- |
| Framework | Next.js 16 (App Router) | Turbopack là bundler mặc định. |
| UI runtime | React 19 | Mặc định Server Component; chỉ thêm `"use client"` khi cần. |
| Styling | Tailwind CSS 4 | CSS-first: không có `tailwind.config.*`. Theme nằm trong `src/app/globals.css`. |
| Components | shadcn/ui, style `base-nova` (Base UI) | Source sinh ra trong `src/components/ui`. |
| i18n | next-intl 4 | Segment `[locale]`, `src/proxy.ts`, chuỗi trong `messages/`. |
| CMS | TinaCMS 3 (`@tinacms/cli` 4) | Markdown trong `content/`, admin tại `/admin/index.html`. |
| Hosting | Cloudflare Workers qua `@opennextjs/cloudflare` 1.x | `wrangler.jsonc` + `open-next.config.ts`. |
| Theme | Bảng màu chalk/sand/ink, nhấn xanh cổ điển + đồng | Token trong `globals.css`; quy tắc ở [design.md](./design.md). |
| Icons | lucide-react | |
| Ngôn ngữ | TypeScript 5.9, ESLint 9 flat config | |

### Ngôn ngữ và URL

- Locale: `vi` (mặc định) và `en`, khai báo một chỗ trong `src/i18n/routing.ts`.
- Kiểu prefix `as-needed`: tiếng Việt không có prefix, tiếng Anh có prefix.

| Đường dẫn | Locale |
| --- | --- |
| `/`, `/wallpaper`, `/news` ... | Tiếng Việt |
| `/en`, `/en/wallpaper`, `/en/news` ... | Tiếng Anh |

- `src/proxy.ts` (từ Next.js 16 thay cho `middleware.ts`) nhận diện locale, rewrite đường dẫn không có prefix về locale mặc định và ghi nhớ lựa chọn vào cookie. File này bỏ qua `/admin`, `/api`, `/_next` và các đường dẫn có phần mở rộng.
- **Chuỗi UI** (nhãn menu, footer, nội dung 404, metadata mặc định) nằm trong `messages/vi.json` và `messages/en.json`; đọc bằng `useTranslations` / `getTranslations`.
- **Nội dung trang** nằm trong file content của CMS, mỗi locale một thư mục.
- Trong component, dùng `Link`, `usePathname`, `useRouter` từ `@/i18n/navigation` (đã biết locale), không dùng bản của `next/navigation`.

### Mô hình nội dung (TinaCMS)

Một collection `page`, khai báo trong `tina/config.ts`:

| Field | Kiểu | Dùng cho |
| --- | --- | --- |
| `title` | string (title) | `<h1>` và tiêu đề trang |
| `description` | string | `<meta name="description">` |
| `body` | rich-text | Nội dung chính |

File: `content/pages/<locale>/<slug>.md` — i18n theo thư mục, nên mỗi slug có một file cho mỗi locale và trang query `<locale>/<slug>.md`.

| Route | Slug | File |
| --- | --- | --- |
| `/` (trang chủ) | `home` | `content/pages/vi/home.md` |
| `/wallpaper` | `wallpaper` | `content/pages/vi/wallpaper.md` |
| `/wall_murals` | `wall_murals` | `content/pages/vi/wall_murals.md` |
| `/others` | `others` | `content/pages/vi/others.md` |
| `/sales` | `sales` | `content/pages/vi/sales.md` |
| `/news` | `news` | `content/pages/vi/news.md` |

Bản tiếng Anh dùng đúng các slug đó trong `content/pages/en/`. Đoạn route giống nhau ở cả hai locale, nên `/wall_murals` và `/en/wall_murals` là một trang ở hai ngôn ngữ.

Cách đọc nội dung: `getPage(locale, slug)` trong [src/lib/content.ts](../src/lib/content.ts) bọc client do Tina sinh ra và được cache theo request. Client sinh ra (`tina/__generated__`) nằm trong gitignore; `npm run dev` hoặc `npm run build` sẽ tạo lại.

### Thêm nội dung mới

- **Thêm trang**: tạo `content/pages/vi/<slug>.md` và `content/pages/en/<slug>.md`, thêm `src/app/[locale]/<slug>/page.tsx` (copy một file có sẵn và đổi `slug`), sau đó thêm nhãn vào `nav` trong cả hai file messages và thêm mục vào `NAV_ITEMS` trong `src/components/menu-bar.tsx`.
- **Thêm mục menu**: nhãn trong cả hai `messages/*.json` ở `nav`, và mục trong `NAV_ITEMS`.
- **Thêm ngôn ngữ**: thêm locale vào `src/i18n/routing.ts`, thêm `messages/<locale>.json`, thêm `content/pages/<locale>/` cho từng slug, và thêm tên ngôn ngữ vào `localeSwitcher` trong mọi file messages.
- **Thêm component shadcn**: `npx shadcn@latest add <name>` (file vào `src/components/ui/`).

### Cấu trúc source

```
src/
  app/
    [locale]/
      layout.tsx        html/body, provider next-intl, header + menu, footer
      page.tsx          trang chủ (slug "home")
      <route>/page.tsx  mỗi route menu một thư mục
      not-found.tsx     trang 404 theo ngôn ngữ
      [...rest]/page.tsx  đường dẫn lạ -> notFound()
    globals.css         entry của Tailwind 4 + token shadcn
  components/
    menu-bar.tsx        menu (shadcn NavigationMenu + Link biết locale)
    locale-switcher.tsx link vi / en cho trang hiện tại
    page-body.tsx       render một trang CMS (title, description, rich text)
    ui/                 primitive do shadcn sinh ra
  i18n/
    routing.ts          locales, defaultLocale, kiểu prefix
    request.ts          locale + messages theo request
    navigation.ts       Link/redirect/usePathname/useRouter
  lib/
    content.ts          getPage(locale, slug) qua client của Tina
    utils.ts            helper `cn`
  proxy.ts              middleware next-intl (proxy của Next 16)
content/pages/<locale>/<slug>.md   nội dung trang (CMS)
messages/<locale>.json             chuỗi UI
tina/config.ts                     schema CMS
```

### Biến môi trường

Chạy local không cần biến nào. Tina Cloud (để sửa nội dung trên site [REDACTED], và `npm run build` / `npm run cf:build` cần biến này) cần các giá trị trong [.env.example](../.env.example), copy sang `.env.local`:

| Biến | Lấy ở đâu |
| --- | --- |
| `NEXT_PUBLIC_TINA_CLIENT_ID` | app.tina.io → project → Overview |
| `TINA_TOKEN` | app.tina.io → project → Tokens (read-only) |
| `NEXT_PUBLIC_TINA_BRANCH` | branch mà CMS commit vào, mặc định `main` |

### Triển khai (Cloudflare Workers)

Site được đóng gói thành Cloudflare Worker bằng `@opennextjs/cloudflare` 1.x (bản ổn định, hỗ trợ Next.js 16). Cloudflare hiện gợi ý `vinext` (dựa trên Vite, vẫn beta) làm hướng mặc định mới; cân nhắc chuyển khi vinext ra bản ổn định, vì nó sẽ thay `next build`/Turbopack.

| Hạng mục | File / lệnh |
| --- | --- |
| Cấu hình Worker | `wrangler.jsonc` — `main: .open-next/worker.js`, `nodejs_compat`, binding `ASSETS` |
| Cấu hình adapter | `open-next.config.ts` — không cấu hình incremental cache, mọi trang đều static |
| Build cho [REDACTED] | `npm run cf:build` = `opennextjs-cloudflare build`, lệnh này gọi `npm run build` (Tina Cloud) |
| Build khi không có key Tina Cloud | `npm run build:local` |
| Xem thử Worker ở local | `npm run cf:preview` (cần WSL/Linux: workerd không chạy được trong môi trường Windows này) |
| Deploy từ máy cá nhân | `npm run cf:deploy` |
| Cache static asset | `public/_headers` — `/_next/static/*` immutable một năm |

Thiết lập Workers Builds cho repo `WebsiteGiayDanTuong/wallpaper_gb`:

- Build command: `npm run cf:build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Biến cho lúc build: `NEXT_PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN`, `NEXT_PUBLIC_TINA_BRANCH`

Số đo ở local (`wrangler deploy --dry-run`): worker **6.4 MB / 1.4 MB gzip**, cộng **135 file static (~11 MB**, trong đó 9.5 MB là admin của Tina). Vẫn trong giới hạn của Workers (worker 3 MiB sau gzip, 20 000 file asset).

Những điểm cần biết:

- Các trang prerender được phục vụ từ route cache đóng gói trong worker (`.open-next/cache`), file tĩnh qua binding `ASSETS`.
- `src/proxy.ts` được đóng gói thành **Node.js middleware**, mà OpenNext ghi là thử nghiệm trên Cloudflare. Lần deploy đầu cần kiểm tra `/` ra tiếng Việt (rewrite theo locale) và `/en` đổi ngôn ngữ.
- Chưa có ISR: khi cần revalidate, bật R2 incremental cache trong `open-next.config.ts` và thêm binding `NEXT_INC_CACHE_R2_BUCKET` trong `wrangler.jsonc`.
- `next/image` cần loader của Cloudflare Images (hoặc loader tự viết) trước khi thêm ảnh sản phẩm.
- Cố ý không gọi `initOpenNextCloudflareForDev()` trong `next.config.ts`: app chưa dùng binding nào. Thêm cùng lúc với binding đầu tiên.

### Quy tắc styling

- Thêm/đổi token thiết kế trong `src/app/globals.css` (`@theme inline` / `:root` / `.dark`). Không tạo file `tailwind.config.*`.
- Dùng token ngữ nghĩa (`bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`, ...) thay vì màu hard-code.
- Token riêng của brand: `bg-sand` (bề mặt phụ) và `text-clay` / `border-clay` (điểm nhấn đồng). Quy tắc dùng ở [design.md](./design.md).
- `--font-sans`, `--font-mono` và `--font-display` do `next/font` khai báo trong `src/app/[locale]/layout.tsx`. Tiêu đề và wordmark dùng `font-display` (Playfair Display); mọi font phải có subset `vietnamese`.
