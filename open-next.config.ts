import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Every page is generated at build time, so no incremental cache is configured.
// When ISR/revalidation is added, wire the R2 incremental cache here (it needs an
// R2 bucket binding called NEXT_INC_CACHE_R2_BUCKET in wrangler.jsonc).
export default defineCloudflareConfig({});
