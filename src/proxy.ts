import createMiddleware from "next-intl/middleware";

import { routing } from "./i18n/routing";

// Next.js 16 calls this file proxy.ts (it was middleware.ts before).
export default createMiddleware(routing);

export const config = {
  // Everything except /api, /trpc, /_next, /_vercel and files with an extension
  // (e.g. favicon.ico, /admin/index.html).
  matcher: "/((?!api|trpc|_next|_vercel|admin|.*\\..*).*)",
};
