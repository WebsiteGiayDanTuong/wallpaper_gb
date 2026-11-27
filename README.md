# wallpaper_gb

Website catalogue for a Vietnamese wallpaper shop: giấy dán tường, tranh dán tường, sản phẩm khác, khuyến mại, tin tức. Bilingual (Vietnamese default, English under `/en`) and content is edited in TinaCMS, not in code.

[English](#english) · [Tiếng Việt](#tiếng-việt)

## English

### Stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI runtime | React 19 |
| Styling | Tailwind CSS 4 — CSS-first, **no `tailwind.config.*`** |
| Components | [shadcn/ui](https://ui.shadcn.com) — `base-nova` style on Base UI primitives |
| i18n | [next-intl](https://next-intl.dev) 4 — `[locale]` segment, `src/proxy.ts`, `messages/` |
| CMS | [TinaCMS](https://tina.io) 3 — markdown in `content/`, admin at `/admin/index.html` |
| Hosting | [Cloudflare Workers](https://workers.cloudflare.com) via `@opennextjs/cloudflare` — `wrangler.jsonc` |
| Theme | Chalk/ink/sand palette, heritage blue + copper accents, Playfair Display + Geist — see [docs/design.md](docs/design.md) |
| Icons | lucide-react |
| Language | TypeScript (strict), ESLint 9 flat config |

The theme is defined once, in [`src/app/globals.css`](src/app/globals.css): Tailwind 4 `@import "tailwindcss"` plus the shadcn design tokens in `@theme inline` / `:root` / `.dark`. There is no Tailwind config file to keep in sync.

### Requirements

- Node.js >= 20.9 (Next 16). The repo pins `24` in `.nvmrc`.
- On Windows the project machine runs Node through **fnm**; if `node` is not found, activate it first — see `docs/local-environment.md`.
- No environment variables for local work. Tina Cloud (hosted editing and `npm run build`) needs the keys listed in `.env.example`.
- Cloudflare deploys build with those same keys; `npm run cf:preview` needs WSL/Linux because workerd does not run in this Windows environment.

### Getting started

```bash
npm install
npm run dev      # Tina + Next on http://localhost:3000, CMS at /admin/index.html
```

| Script | What it does |
| --- | --- |
| `npm run dev` | TinaCMS dev server + Next dev server (Turbopack, hot reload). |
| `npm run build` | Production build through Tina Cloud — needs the keys from `.env.example`. |
| `npm run build:local` | Same build without Tina Cloud credentials (reads local content). |
| `npm run start` | Serve the production build locally (static pages, no Tina needed). |
| `npm run cf:build` | Build the Cloudflare Worker bundle (`opennextjs-cloudflare build`). |
| `npm run cf:preview` | Run the Worker locally in workerd — needs WSL/Linux. |
| `npm run cf:deploy` | Build and deploy to Cloudflare Workers. |
| `npm run lint` | ESLint CLI with the `eslint-config-next` flat config. |
| `npm run typecheck` | `tsc --noEmit`. Needs `tina/__generated__`, so build once on a fresh clone. |

Deployment details — worker config, Workers Builds settings, measured bundle size and Cloudflare caveats — are in [docs/documents.md](docs/documents.md#deployment-cloudflare-workers).

### Project structure

```
src/
  app/
    [locale]/
      layout.tsx        root layout: fonts, next-intl provider, header + menu, footer
      page.tsx          home
      wallpaper/        /wallpaper
      wall_murals/      /wall_murals
      others/           /others
      sales/            /sales
      news/             /news
      not-found.tsx     localized 404
    globals.css         Tailwind 4 entry and all design tokens
  components/
    menu-bar.tsx        navigation (shadcn NavigationMenu + locale-aware links)
    locale-switcher.tsx vi / en links for the current page
    page-body.tsx       renders one CMS page
    ui/                 shadcn-generated primitives
  i18n/                 routing, request config, navigation helpers
  lib/content.ts        getPage(locale, slug) via Tina's client
  proxy.ts              next-intl middleware (Next 16 proxy)
content/pages/<locale>/<slug>.md   page copy (CMS)
messages/<locale>.json             UI strings
tina/config.ts                     CMS schema
```

### Conventions

- Text has two homes: UI strings in `messages/<locale>.json`, page copy in `content/pages/<locale>/<slug>.md` (edited in TinaCMS). Nothing user-facing is hard-coded in a component.
- URLs: `/` is Vietnamese, `/en` is English. Use `Link`, `usePathname` and `useRouter` from `@/i18n/navigation`, not the `next/navigation` versions.
- To add a page: content file in both locales, `src/app/[locale]/<slug>/page.tsx`, label in both message files plus an entry in `NAV_ITEMS` (`src/components/menu-bar.tsx`).
- Add shadcn components with the CLI — `npx shadcn@latest add <component>` — instead of hand-writing them; they land in `src/components/ui/`.
- Style with the semantic tokens (`bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`, ...) rather than raw colours.
- Before finishing a change: `npm run lint && npm run typecheck && npm run build`.
- Code, comments and commits in English; documentation bilingual.

### Documentation

| File | Content |
| --- | --- |
| [docs/documents.md](docs/documents.md) | Product, languages and URLs, content model, source layout, styling rules. |
| [docs/design.md](docs/design.md) | Brand direction, palette, typography, component rules. |
| [docs/agent-handover.md](docs/agent-handover.md) | Current state of the codebase for the next agent. |
| [docs/roadmap.md](docs/roadmap.md) | Done / next / later. |
| [docs/code-policy.md](docs/code-policy.md) | Language and code rules. |

---

## Tiếng Việt

Website catalogue cho cửa hàng giấy dán tường: giấy dán tường, tranh dán tường, sản phẩm khác, khuyến mại, tin tức. Song ngữ (mặc định tiếng Việt, tiếng Anh dưới `/en`) và nội dung được sửa trong TinaCMS chứ không sửa trong code.

### Stack

| Hạng mục | Lựa chọn |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI runtime | React 19 |
| Styling | Tailwind CSS 4 — CSS-first, **không có `tailwind.config.*`** |
| Components | [shadcn/ui](https://ui.shadcn.com) — style `base-nova` trên primitive Base UI |
| i18n | [next-intl](https://next-intl.dev) 4 — segment `[locale]`, `src/proxy.ts`, `messages/` |
| CMS | [TinaCMS](https://tina.io) 3 — markdown trong `content/`, admin tại `/admin/index.html` |
| Hosting | [Cloudflare Workers](https://workers.cloudflare.com) qua `@opennextjs/cloudflare` — `wrangler.jsonc` |
| Theme | Bảng màu chalk/ink/sand, nhấn xanh cổ điển + đồng, Playfair Display + Geist — xem [docs/design.md](docs/design.md) |
| Icons | lucide-react |
| Ngôn ngữ | TypeScript (strict), ESLint 9 flat config |

Theme chỉ khai báo một chỗ, trong [`src/app/globals.css`](src/app/globals.css): `@import "tailwindcss"` của Tailwind 4 cộng với token thiết kế shadcn trong `@theme inline` / `:root` / `.dark`. Không có file config Tailwind nào cần đồng bộ.

### Yêu cầu

- Node.js >= 20.9 (Next 16). Repo pin `24` trong `.nvmrc`.
- Trên Windows, máy của project chạy Node qua **fnm**; nếu `node` không tìm thấy thì kích hoạt fnm trước — xem `docs/local-environment.md`.
- Chạy local không cần biến môi trường. Tina Cloud (sửa nội dung trên site [REDACTED] và `npm run build`) cần các key trong `.env.example`.
- Deploy lên Cloudflare dùng đúng các key đó; `npm run cf:preview` cần WSL/Linux vì workerd không chạy trong môi trường Windows này.

### Bắt đầu

```bash
npm install
npm run dev      # Tina + Next tại http://localhost:3000, CMS tại /admin/index.html
```

| Lệnh | Tác dụng |
| --- | --- |
| `npm run dev` | Chạy TinaCMS dev server + Next dev server (Turbopack, hot reload). |
| `npm run build` | Build production qua Tina Cloud — cần key trong `.env.example`. |
| `npm run build:local` | Như trên nhưng không cần key Tina Cloud (đọc nội dung local). |
| `npm run start` | Chạy bản production ở local (trang static, không cần Tina). |
| `npm run cf:build` | Đóng gói bundle cho Cloudflare Worker (`opennextjs-cloudflare build`). |
| `npm run cf:preview` | Chạy Worker ở local bằng workerd — cần WSL/Linux. |
| `npm run cf:deploy` | Build và deploy lên Cloudflare Workers. |
| `npm run lint` | ESLint CLI với flat config `eslint-config-next`. |
| `npm run typecheck` | `tsc --noEmit`. Cần `tina/__generated__`, nên build một lần trên clone mới. |

Chi tiết deploy — cấu hình worker, thiết lập Workers Builds, kích thước bundle đã đo và các lưu ý của Cloudflare — nằm trong [docs/documents.md](docs/documents.md#triển-khai-cloudflare-workers).

### Cấu trúc project

```
src/
  app/
    [locale]/
      layout.tsx        layout gốc: font, provider next-intl, header + menu, footer
      page.tsx          trang chủ
      wallpaper/        /wallpaper
      wall_murals/      /wall_murals
      others/           /others
      sales/            /sales
      news/             /news
      not-found.tsx     404 theo ngôn ngữ
    globals.css         entry của Tailwind 4 và toàn bộ token thiết kế
  components/
    menu-bar.tsx        menu (shadcn NavigationMenu + link biết locale)
    locale-switcher.tsx link vi / en cho trang hiện tại
    page-body.tsx       render một trang CMS
    ui/                 primitive do shadcn sinh ra
  i18n/                 routing, request config, helper navigation
  lib/content.ts        getPage(locale, slug) qua client của Tina
  proxy.ts              middleware next-intl (proxy của Next 16)
content/pages/<locale>/<slug>.md   nội dung trang (CMS)
messages/<locale>.json             chuỗi UI
tina/config.ts                     schema CMS
```

### Quy ước

- Chữ có hai nơi: chuỗi UI trong `messages/<locale>.json`, nội dung trang trong `content/pages/<locale>/<slug>.md` (sửa qua TinaCMS). Không hard-code chữ hiển thị trong component.
- URL: `/` là tiếng Việt, `/en` là tiếng Anh. Dùng `Link`, `usePathname`, `useRouter` từ `@/i18n/navigation`, không dùng bản của `next/navigation`.
- Muốn thêm trang: file content cho cả hai locale, `src/app/[locale]/<slug>/page.tsx`, nhãn trong cả hai file messages và thêm mục vào `NAV_ITEMS` (`src/components/menu-bar.tsx`).
- Thêm component shadcn bằng CLI — `npx shadcn@latest add <component>` — đừng tự viết; file sẽ vào `src/components/ui/`.
- Style bằng token ngữ nghĩa (`bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`, ...) thay vì màu trực tiếp.
- Trước khi kết thúc một thay đổi: `npm run lint && npm run typecheck && npm run build`.
- Code, comment, commit bằng tiếng Anh; tài liệu song ngữ.

### Tài liệu

| File | Nội dung |
| --- | --- |
| [docs/documents.md](docs/documents.md) | Sản phẩm, ngôn ngữ và URL, mô hình nội dung, cấu trúc source, quy tắc styling. |
| [docs/design.md](docs/design.md) | Định hướng thương hiệu, bảng màu, kiểu chữ, quy tắc component. |
| [docs/agent-handover.md](docs/agent-handover.md) | Trạng thái codebase hiện tại cho agent kế tiếp. |
| [docs/roadmap.md](docs/roadmap.md) | Đã xong / tiếp theo / sau này. |
| [docs/code-policy.md](docs/code-policy.md) | Quy định ngôn ngữ và code. |
