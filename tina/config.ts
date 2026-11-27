import { defineConfig } from "tinacms";

// TinaCMS config. Content lives in the repo as Markdown, so every edit is a commit.
// Localisation uses the directory-based approach: content/pages/<locale>/<slug>.md
// (see docs/documents.md). No i18n block is needed in the schema for that.
const branch =
  process.env.NEXT_PUBLIC_TINA_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,
  // Only needed for Tina Cloud. Local mode (npm run dev) works without them.
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      {
        name: "page",
        label: "Pages",
        path: "content/pages",
        format: "md",
        // Each locale is a sub-folder, so every document's relativePath is
        // "<locale>/<slug>.md" and pages can query it directly.
        match: { include: "**/*" },
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "description",
            label: "Meta description",
            ui: { component: "textarea" },
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
          },
        ],
      },
    ],
  },
});
