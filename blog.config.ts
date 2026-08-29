import { defineBlogConfig } from "./src/types/config";

// This module is evaluated in two contexts: Vite's config loader (where
// import.meta.env is empty but process.env works) and prerender chunks (where
// import.meta.env carries the build env). read() checks both, and treats
// empty strings as unset so dashboard/env-file blanks still hit the defaults.
const procEnv: Record<string, unknown> =
  typeof process !== "undefined" ? process.env : {};
const e = import.meta.env as Record<string, unknown>;
const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() !== "" ? v : undefined;
const read = (name: string): string | undefined =>
  str(procEnv[name]) ?? str(e[name]);

// Vercel injects VERCEL_PROJECT_PRODUCTION_URL at build time, so production
// builds get correct canonical/og/sitemap URLs even without BLOG_URL set.
function siteUrl(): string {
  const explicit = read("BLOG_URL");
  if (explicit) return explicit;
  const vercel = read("VERCEL_PROJECT_PRODUCTION_URL");
  if (vercel) return `https://${vercel}`;
  return "http://localhost:4321";
}

const blogEmail = read("BLOG_EMAIL");
const socials = [
  { name: "github", url: read("BLOG_GITHUB_URL") },
  { name: "x", url: read("BLOG_X_URL") },
  { name: "linkedin", url: read("BLOG_LINKEDIN_URL") },
  { name: "mail", url: blogEmail && `mailto:${blogEmail}` },
].filter((link): link is { name: string; url: string } => Boolean(link.url));

const editPostUrl = read("BLOG_EDIT_POST_URL");

export default defineBlogConfig({
  site: {
    url: siteUrl(),
    title: read("BLOG_TITLE") ?? "My Blog",
    description:
      read("BLOG_DESCRIPTION") ?? "A personal blog about tech and writing.",
    author: read("BLOG_AUTHOR") ?? "Blog Author",
    profile: read("BLOG_AUTHOR_PROFILE"),
    lang: read("BLOG_LANG") ?? "zh-CN",
    timezone: read("BLOG_TIMEZONE") ?? "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: editPostUrl ? { enabled: true, url: editPostUrl } : { enabled: false },
    search: "pagefind",
  },
  socials,
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
