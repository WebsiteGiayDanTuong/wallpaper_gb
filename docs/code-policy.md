# Code policy

## English

### Language rules

| Artefact | Language |
| --- | --- |
| Code — identifiers, types, file and folder names | English |
| Comments, doc comments, `TODO` notes | English |
| Commit messages, branch names, PR descriptions, code review | English |
| Files in `docs/`, `README.md` | English **and** Vietnamese |
| Site content and UI copy | Two locales: `vi` (default) and `en` |

### Text and content

User-facing text has exactly two homes, and neither is a component:

| Kind of text | Where it lives | Edited by |
| --- | --- | --- |
| UI chrome — nav labels, footer, 404 page, default meta | `messages/<locale>.json`, read with `useTranslations` / `getTranslations` | developers |
| Page copy — headings, descriptions, body | `content/pages/<locale>/<slug>.md` via TinaCMS | content editors |

Rules:

- Every UI string must exist in **both** message files in the same change; `messages/vi.json` and `messages/en.json` must always have the same keys.
- Page copy never goes into `messages/` and UI chrome never goes into the CMS.
- Use the locale-aware navigation helpers from `@/i18n/navigation`; raw `next/link` / `next/navigation` is only acceptable when a component computes the final href itself (see `locale-switcher.tsx`).
- New locales require a new `messages/<locale>.json` plus a `content/pages/<locale>/` folder — see [documents.md](./documents.md#adding-things).

Bilingual **documents** keep the same structure twice: an `## English` section first, then `## Tiếng Việt`. Both parts must contain the same information; when you update one, update the other in the same change.

### Comments

- Write comments in English only.
- Comment the rule or the reason, not the mechanics: explain *why* the code is written that way when it is not obvious. Do not narrate what each line does.
- Keep comments that explain a workaround, an upstream bug, or a non-obvious invariant. Delete comments that restate the code.
- TypeScript doc comments (`/** ... */`) on exported helpers and components, when the name alone does not make the contract clear.

### Code style

- TypeScript in `strict` mode; no `any` — prefer `unknown` plus narrowing.
- Server Components by default; add `"use client"` only for state, effects or browser APIs.
- Style with Tailwind utility classes and the semantic tokens from `src/app/globals.css`. No inline styles, no hard-coded colours.
- `src/components/ui/` is shadcn CLI output — add components with `npx shadcn@latest add <name>`. App components live in `src/components/` as kebab-case files with named exports.
- Before finishing a change: `npm run lint`, `npm run typecheck`, `npm run build`.

---

## Tiếng Việt

### Quy định ngôn ngữ

| Hạng mục | Ngôn ngữ |
| --- | --- |
| Code — tên biến, type, tên file/thư mục | Tiếng Anh |
| Comment, doc comment, ghi chú `TODO` | Tiếng Anh |
| Commit message, tên branch, mô tả PR, review code | Tiếng Anh |
| File trong `docs/`, `README.md` | Tiếng Anh **và** tiếng Việt |
| Nội dung hiển thị cho người dùng | Hai locale: `vi` (mặc định) và `en` |

### Chữ và nội dung

Chữ hiển thị cho người dùng có đúng hai nơi, và không nơi nào là component:

| Loại chữ | Nằm ở đâu | Ai sửa |
| --- | --- | --- |
| Chữ UI — nhãn menu, footer, trang 404, metadata mặc định | `messages/<locale>.json`, đọc bằng `useTranslations` / `getTranslations` | developer |
| Nội dung trang — tiêu đề, mô tả, body | `content/pages/<locale>/<slug>.md` qua TinaCMS | người sửa nội dung |

Quy định:

- Mọi chuỗi UI phải có ở **cả hai** file messages trong cùng một thay đổi; `messages/vi.json` và `messages/en.json` luôn phải cùng bộ key.
- Nội dung trang không đưa vào `messages/`, chữ UI không đưa vào CMS.
- Dùng helper navigation biết locale trong `@/i18n/navigation`; chỉ dùng `next/link` / `next/navigation` trực tiếp khi component tự tính href cuối (xem `locale-switcher.tsx`).
- Thêm locale mới cần thêm `messages/<locale>.json` và thư mục `content/pages/<locale>/` — xem [documents.md](./documents.md#thêm-nội-dung-mới).

Tài liệu song ngữ giữ hai phần cùng cấu trúc: phần `## English` trước, sau đó `## Tiếng Việt`. Hai phần phải cùng thông tin; sửa phần này thì sửa luôn phần kia trong cùng một thay đổi.

### Comment

- Comment chỉ viết bằng tiếng Anh.
- Comment vào quy tắc hoặc lý do, không mô tả máy móc: giải thích *vì sao* code viết như vậy khi điều đó không hiển nhiên. Không kể lại từng dòng làm gì.
- Giữ lại comment giải thích workaround, bug của thư viện, hoặc invariant khó thấy. Xoá comment chỉ nhắc lại code.
- Dùng doc comment TypeScript (`/** ... */`) cho helper và component được export khi chỉ đọc tên chưa đủ rõ ràng hợp đồng sử dụng.

### Phong cách code

- TypeScript bật `strict`; không dùng `any` — ưu tiên `unknown` rồi thu hẹp kiểu.
- Mặc định là Server Component; chỉ thêm `"use client"` khi cần state, effect hoặc API trình duyệt.
- Style bằng class Tailwind và token ngữ nghĩa trong `src/app/globals.css`. Không inline style, không hard-code màu.
- `src/components/ui/` là output của shadcn CLI — thêm component bằng `npx shadcn@latest add <name>`. Component của app nằm ở `src/components/`, tên file kebab-case, named export.
- Trước khi kết thúc một thay đổi: `npm run lint`, `npm run typecheck`, `npm run build`.
