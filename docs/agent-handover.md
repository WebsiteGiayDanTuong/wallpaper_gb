# Agent handover

## English

### Start here

```bash
npm install
npm run dev      # Tina + Next on http://localhost:3000, CMS at /admin/index.html
```

Node is not on the machine-wide `PATH`; it is managed by fnm — see `docs/local-environment.md` (git-ignored, machine local). Next 16 needs Node >= 20.9.

| Script | Use |
| --- | --- |
| `npm run dev` | TinaCMS + Next dev servers (the CMS needs them together). |
| `npm run build` | Production build through Tina Cloud. Needs the keys from `.env.example`. |
| `npm run build:local` | Same build without Tina Cloud (local content, no credentials). |
| `npm run cf:build` | Cloudflare bundle: `opennextjs-cloudflare build`, which runs `npm run build`. |
| `npm run cf:build:local` | Cloudflare bundle without Tina Cloud keys. |
| `npm run cf:preview` | Local workerd preview. **Needs WSL/Linux** — workerd cannot execute in this Windows environment. |
| `npm run cf:deploy` | Build + `opennextjs-cloudflare deploy`. |
| `npm run lint` / `npm run typecheck` | ESLint / `tsc --noEmit` (typecheck needs `tina/__generated__`, so build once first). |

Checks before handing work on: `npm run build:local` (or `npm run build` with credentials), `npm run lint`, `npm run typecheck`, and `npm run cf:build` when the worker output matters.

### What the last changes did

**1. Bilingual site with next-intl 4** — locales `vi` (default) + `en` with `localePrefix: "as-needed"` (`/` = Vietnamese, `/en` = English) in `src/i18n/routing.ts`; `src/proxy.ts` (Next 16's `middleware.ts` successor) does locale negotiation and the rewrite; the whole app lives in `src/app/[locale]/` with a localized `not-found.tsx` and a `[...rest]` catch-all; UI strings are in `messages/vi.json` + `messages/en.json`.

**2. TinaCMS as the content source** — `tina/config.ts` defines one `page` collection over `content/pages`; localisation is directory-based (`content/pages/<locale>/<slug>.md`). Every page is `getPage(locale, slug)` from [src/lib/content.ts](../src/lib/content.ts) plus `<PageBody>`; `generateMetadata` reads the same document through React `cache`. Generated artefacts (`tina/__generated__`, `tina/tina-lock.json`, `public/admin`) are git-ignored.

**3. Cloudflare Workers deployment** — `@opennextjs/cloudflare` 1.20.19 (supports Next >= 16.4.5), `wrangler` 4.169, `wrangler.jsonc` (`main: .open-next/worker.js`, `nodejs_compat`, `global_fetch_strictly_public`, `ASSETS` binding), `open-next.config.ts` (no incremental cache), `public/_headers` for immutable `_next/static`. New scripts: `cf:build`, `cf:build:local`, `cf:preview`, `cf:deploy`.

**4. Brand theme** — chalk (#faf7f2) canvas, ink (#141210) text, heritage-blue primary (#213651), copper accent (`--clay` #8c431f) and a warm `--sand` surface in `src/app/globals.css`; **Playfair Display** (`font-display`, headings + wordmark) added next to Geist, both with the `vietnamese` subset; square corners (`--radius: 0.125rem`); a primary-blue category strip above a sticky header, sand footer, uppercase tracked nav, editorial rich-text styles in `page-body.tsx`. Rules: [design.md](./design.md).

### Gotchas (do not "clean these up")

1. **`build:local` pins `cross-env NODE_ENV=[REDACTED] next build`.** In local mode `@tinacms/cli` sets `NODE_ENV=[REDACTED]` for its child command, and Next then fails prerendering `/_global-error` (`Cannot read properties of null (reading 'useContext')`) plus dozens of missing-key warnings. Tina only overrides `NODE_ENV` when it is not already `[REDACTED]`, so pinning it inside the sub-command fixes the build.
2. **`npm run build` is now the Tina Cloud build and needs credentials.** No-credential builds are `build:local`. Do not swap these: Cloudflare must build through Tina Cloud so the deployed admin and client point at Tina Cloud instead of `http://localhost:4001`.
3. **`opennextjs-cloudflare build` runs `npm run build` itself** and sets `NEXT_PRIVATE_STANDALONE=true`, which is what produces `.next/standalone` and lets OpenNext bundle node middleware. If you use `--skipBuild`, you must set that variable yourself — that is why `cf:build:local` starts with `cross-env NEXT_PRIVATE_STANDALONE=true npm run build:local`. Without it the bundle step dies on `.next/server/middleware.js.nft.json` (ENOENT).
4. **`src/proxy.ts` is bundled as Node.js middleware**, which OpenNext labels experimental on Cloudflare. If locale rewriting misbehaves in [REDACTED], the fallback is `localePrefix: "always"` plus a `/` redirect page and no proxy.
5. **`npm run cf:preview` cannot run on this Windows machine.** The `workerd` binary was initially missing because npm 11 blocks install scripts (`npm rebuild workerd` fixes that), and even after it exists the OS refuses to execute it (`Permission denied` → miniflare `spawn UNKNOWN`). Use WSL, a Linux box or a Workers preview deployment. `wrangler deploy --dry-run` does work on Windows and is the cheap sanity check.
6. **Restructuring `src/app` requires `rm -rf .next`.** Stale `.next/types` + `.next/dev/types` produced bogus "cannot find module" type errors from deleted routes.
7. **next-intl's `<Link locale=...>` always forces a locale prefix**, so the switcher would emit `/vi` for the default locale. `src/components/locale-switcher.tsx` computes hrefs with `getPathname({locale, href, forcePrefix: false})` and renders `next/link`.
8. **`/admin` is excluded from the proxy matcher** on purpose; otherwise next-intl rewrites the CMS bundle.
9. `npm run typecheck` on a fresh clone fails until `tina/__generated__` exists — run `npm run dev`, `build:local` or `build` once.
10. **The built CSS never contains `oklch(...)`** — Next's Lightning CSS converts the tokens to hex plus a `lab()` fallback. Check `--primary` in the compiled chunk (it becomes `#213651`); the source of truth is still `src/app/globals.css`.
11. **Every font family must include the `vietnamese` subset** (`subsets: ["latin", "vietnamese"]` in `layout.tsx`). Without it, Vietnamese diacritics fall back glyph by glyph — broken on screen but easy to miss in review.

### Evidence

- `npm run build:local` prerenders 12 pages (`/vi|/en` × home, wallpaper, wall_murals, others, sales, news) as SSG; `[locale]/[...rest]` is dynamic; the proxy is registered as middleware.
- `next start`: `/` and `/en` return 200 with `<html lang="vi"|"en">` and CMS titles; nav hrefs `/wallpaper` vs `/en/wallpaper`; switcher emits `/` and `/en`; localized 404s; `/admin/index.html` → 200.
- `npm run dev`: editing `title` in `content/pages/vi/news.md` changed the rendered page within seconds and reverting restored it.
- `npm run cf:build:local` produced `.open-next/worker.js`, `.open-next/middleware/handler.mjs`, 27 route-cache files and 135 static assets (including `admin/` and `_headers`).
- `wrangler deploy --dry-run`: **6 382 KiB upload / 1 363 KiB gzip**, assets read OK, `env.ASSETS` bound.
- `npm run lint`, `npm run typecheck` pass. `npm run build` (Tina Cloud) and the workerd runtime were **not** executed here — no credentials, and workerd cannot run on this machine.
- Theme: `/` serves the Vietnamese category strip, `/en` the English one; the compiled CSS carries `--primary:#213651`, `--clay:#8c431f`, `--radius:.125rem`, three `@font-face` blocks with the Vietnamese `unicode-range` (`U+1EA0-1EF9`), and `.font-display` resolves to the Playfair Display variable on `<html>`.

### Known gaps

- **Tina Cloud is not connected**: no `NEXT_PUBLIC_TINA_CLIENT_ID` / `TINA_TOKEN` anywhere yet, so `npm run build`, `cf:build` and `cf:deploy` will fail until the keys are in `.env.local` (local) and in the Workers Builds variables ([REDACTED]).
- **Worker runtime never executed**: the first [REDACTED] deploy is the real test of node middleware + locale rewrite. Also verify `/admin/index.html` and that Tina Cloud login works on the deployed domain (add the domain to the Tina Cloud project).
- No visual editing (`useTina`, `/api/preview`); content is read at build time only, so publishing means a rebuild.
- Page copy is sample text (`> Nội dung mẫu` / `> Sample content`).
- No ISR/R2 cache, no `next/image` loader, no tests. Theme toggle (`.dark` unused) and the mobile `Sheet` menu are still open.
- Cloudflare now recommends `vinext` (beta) over OpenNext for Next.js; this project stays on OpenNext until `vinext` is stable — revisit then.

### Conventions

- Text: UI chrome → `messages/<locale>.json`; page copy → `content/pages/<locale>/`. Never hard-code either.
- New pages per [documents.md](./documents.md#adding-things); shadcn primitives via `npx shadcn@latest add <name>`.
- Code and comments in English, docs bilingual — [code-policy.md](./code-policy.md).

---

## Tiếng Việt

### Bắt đầu từ đây

```bash
npm install
npm run dev      # Tina + Next tại http://localhost:3000, CMS tại /admin/index.html
```

Node không có trên `PATH` toàn máy mà do fnm quản lý — xem `docs/local-environment.md` (đã gitignore, chỉ đúng cho máy này). Next 16 cần Node >= 20.9.

| Lệnh | Dùng khi nào |
| --- | --- |
| `npm run dev` | Chạy TinaCMS + Next dev server (CMS cần cả hai cùng chạy). |
| `npm run build` | Build production qua Tina Cloud. Cần key trong `.env.example`. |
| `npm run build:local` | Build tương tự nhưng không cần Tina Cloud (nội dung local, không cần key). |
| `npm run cf:build` | Đóng gói cho Cloudflare: `opennextjs-cloudflare build`, lệnh này gọi `npm run build`. |
| `npm run cf:build:local` | Đóng gói Cloudflare khi không có key Tina Cloud. |
| `npm run cf:preview` | Xem thử workerd ở local. **Cần WSL/Linux** — workerd không chạy được trong môi trường Windows này. |
| `npm run cf:deploy` | Build + `opennextjs-cloudflare deploy`. |
| `npm run lint` / `npm run typecheck` | ESLint / `tsc --noEmit` (typecheck cần `tina/__generated__`, nên build một lần trước). |

Trước khi bàn giao: `npm run build:local` (hoặc `npm run build` nếu có key), `npm run lint`, `npm run typecheck`, và `npm run cf:build` khi cần kiểm tra output cho worker.

### Những thay đổi gần nhất

**1. Site song ngữ với next-intl 4** — locale `vi` (mặc định) + `en`, `localePrefix: "as-needed"` (`/` = tiếng Việt, `/en` = tiếng Anh) trong `src/i18n/routing.ts`; `src/proxy.ts` (file kế nhiệm `middleware.ts` của Next 16) làm nhiệm vụ nhận diện locale và rewrite; toàn bộ app nằm trong `src/app/[locale]/` với `not-found.tsx` theo ngôn ngữ và catch-all `[...rest]`; chuỗi UI trong `messages/vi.json` + `messages/en.json`.

**2. TinaCMS làm nguồn nội dung** — `tina/config.ts` định nghĩa một collection `page` trên `content/pages`; i18n theo thư mục (`content/pages/<locale>/<slug>.md`). Mỗi trang gọi `getPage(locale, slug)` trong [src/lib/content.ts](../src/lib/content.ts) rồi `<PageBody>`; `generateMetadata` đọc cùng document qua `cache` của React. Artifact sinh ra (`tina/__generated__`, `tina/tina-lock.json`, `public/admin`) đã gitignore.

**3. Triển khai Cloudflare Workers** — `@opennextjs/cloudflare` 1.20.19 (hỗ trợ Next >= 16.4.5), `wrangler` 4.169, `wrangler.jsonc` (`main: .open-next/worker.js`, `nodejs_compat`, `global_fetch_strictly_public`, binding `ASSETS`), `open-next.config.ts` (không incremental cache), `public/_headers` cho `_next/static` immutable. Script mới: `cf:build`, `cf:build:local`, `cf:preview`, `cf:deploy`.

**4. Theme thương hiệu** — nền chalk (#faf7f2), chữ ink (#141210), primary xanh cổ điển (#213651), nhấn đồng (`--clay` #8c431f) và bề mặt `--sand` ấm trong `src/app/globals.css`; thêm **Playfair Display** (`font-display`, tiêu đề + wordmark) bên cạnh Geist, cả hai có subset `vietnamese`; bo góc vuông (`--radius: 0.125rem`); dải danh mục nền xanh trên header sticky, footer nền sand, menu in hoa có tracking, style rich-text kiểu editorial trong `page-body.tsx`. Quy tắc: [design.md](./design.md).

### Cạm bẫy (đừng "dọn dẹp")

1. **`build:local` ghim `cross-env NODE_ENV=[REDACTED] next build`.** Ở local mode `@tinacms/cli` đặt `NODE_ENV=[REDACTED]` cho process con, khiến Next lỗi prerender `/_global-error` (`Cannot read properties of null (reading 'useContext')`) kèm hàng loạt cảnh báo thiếu `key`. Tina chỉ ghi đè khi `NODE_ENV` chưa phải `[REDACTED]`, nên ghim trong lệnh con là cách sửa.
2. **`npm run build` bây giờ là build qua Tina Cloud và cần key.** Bản không cần key là `build:local`. Đừng đổi lại: Cloudflare phải build qua Tina Cloud để admin và client trên site trỏ vào Tina Cloud thay vì `http://localhost:4001`.
3. **`opennextjs-cloudflare build` tự chạy `npm run build`** và đặt `NEXT_PRIVATE_STANDALONE=true`, chính biến này tạo `.next/standalone` để OpenNext đóng gói node middleware. Nếu dùng `--skipBuild` thì phải tự đặt biến đó — vì thế `cf:build:local` bắt đầu bằng `cross-env NEXT_PRIVATE_STANDALONE=true npm run build:local`. Thiếu nó, bước bundle chết ở `.next/server/middleware.js.nft.json` (ENOENT).
4. **`src/proxy.ts` được đóng gói thành Node.js middleware**, OpenNext ghi là thử nghiệm trên Cloudflare. Nếu rewrite locale lỗi trên [REDACTED] thì phương án lùi: `localePrefix: "always"` + trang `/` redirect và bỏ proxy.
5. **`npm run cf:preview` không chạy được trên máy Windows này.** Ban đầu `workerd` thiếu binary vì npm 11 chặn install script (`npm rebuild workerd` sẽ khắc phục), và kể cả khi có binary thì OS vẫn từ chối thực thi (`Permission denied` → miniflare `spawn UNKNOWN`). Dùng WSL, máy Linux hoặc deploy preview trên Workers. `wrangler deploy --dry-run` vẫn chạy được trên Windows và là bước kiểm tra nhanh.
6. **Đổi cấu trúc `src/app` thì phải `rm -rf .next`.** `.next/types` + `.next/dev/types` cũ sinh lỗi type sai ("cannot find module") cho route đã xoá.
7. **`<Link locale=...>` của next-intl luôn thêm prefix locale**, nên switcher sẽ ra `/vi` cho locale mặc định. `src/components/locale-switcher.tsx` tự tính href bằng `getPathname({locale, href, forcePrefix: false})` rồi render `next/link`.
8. **`/admin` bị loại khỏi matcher của proxy** là có chủ đích; nếu không next-intl sẽ rewrite bundle của CMS.
9. Trên clone mới, `npm run typecheck` fail cho đến khi có `tina/__generated__` — chạy `npm run dev`, `build:local` hoặc `build` một lần.
10. **CSS sau build không còn `oklch(...)`** — Lightning CSS của Next đổi token thành hex kèm fallback `lab()`. Muốn kiểm tra thì grep `--primary` trong chunk đã build (giá trị thành `#213651`), đừng grep `oklch`; nguồn thật vẫn là `src/app/globals.css`.
11. **Mọi font phải có subset `vietnamese`** (`subsets: ["latin", "vietnamese"]` trong `layout.tsx`). Thiếu subset thì dấu tiếng Việt bị fallback từng ký tự — nhìn là thấy sai nhưng rất dễ bỏ sót khi review.

### Bằng chứng

- `npm run build:local` prerender 12 trang (`/vi|/en` × home, wallpaper, wall_murals, others, sales, news) ở dạng SSG; `[locale]/[...rest]` dynamic; proxy được đăng ký là middleware.
- `next start`: `/` và `/en` trả 200 với `<html lang="vi"|"en">` và tiêu đề từ CMS; href menu `/wallpaper` vs `/en/wallpaper`; switcher ra `/` và `/en`; 404 theo ngôn ngữ; `/admin/index.html` → 200.
- `npm run dev`: sửa `title` trong `content/pages/vi/news.md` thì trang đổi trong vài giây, hoàn lại thì về như cũ.
- `npm run cf:build:local` tạo `.open-next/worker.js`, `.open-next/middleware/handler.mjs`, 27 file route cache và 135 file static (gồm `admin/` và `_headers`).
- `wrangler deploy --dry-run`: **upload 6 382 KiB / 1 363 KiB sau gzip**, đọc asset OK, binding `env.ASSETS`.
- `npm run lint`, `npm run typecheck` pass. **Chưa** chạy `npm run build` (Tina Cloud) và chưa chạy workerd — không có key, và workerd không chạy được trên máy này.
- Theme: `/` trả dải danh mục tiếng Việt, `/en` trả bản tiếng Anh; CSS đã build có `--primary:#213651`, `--clay:#8c431f`, `--radius:.125rem`, ba block `@font-face` với `unicode-range` tiếng Việt (`U+1EA0-1EF9`), và `.font-display` trỏ vào biến Playfair Display trên `<html>`.

### Phần còn thiếu

- **Chưa nối Tina Cloud**: chưa có `NEXT_PUBLIC_TINA_CLIENT_ID` / `TINA_TOKEN` ở đâu cả, nên `npm run build`, `cf:build`, `cf:deploy` sẽ fail cho đến khi có key trong `.env.local` (local) và trong biến của Workers Builds ([REDACTED]).
- **Chưa chạy thử worker runtime**: lần deploy [REDACTED] đầu tiên chính là bài kiểm tra node middleware + rewrite locale. Cần kiểm tra thêm `/admin/index.html` và việc đăng nhập Tina Cloud trên domain đã deploy (phải thêm domain vào project Tina Cloud).
- Chưa có visual editing (`useTina`, `/api/preview`); nội dung chỉ đọc lúc build, nên muốn cập nhật phải rebuild.
- Nội dung vẫn là văn bản mẫu (`> Nội dung mẫu` / `> Sample content`).
- Chưa có ISR/R2 cache, chưa có loader `next/image`, chưa có test. Theme toggle (token `.dark` chưa dùng) và menu mobile `Sheet` vẫn mở.
- Cloudflare hiện khuyến nghị `vinext` (beta) thay cho OpenNext; project này giữ OpenNext đến khi `vinext` ổn định — xem lại sau.

### Quy ước

- Chữ: UI → `messages/<locale>.json`; nội dung trang → `content/pages/<locale>/`. Không hard-code cả hai.
- Thêm trang theo [documents.md](./documents.md#adding-things); primitive shadcn qua `npx shadcn@latest add <name>`.
- Code và comment tiếng Anh, tài liệu song ngữ — [code-policy.md](./code-policy.md).
