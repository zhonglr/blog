import { defineBlogConfig } from "./src/types/config";

const env = import.meta.env;

const socials = [
  { name: "github", url: env.BLOG_GITHUB_URL },
  { name: "x", url: env.BLOG_X_URL },
  { name: "linkedin", url: env.BLOG_LINKEDIN_URL },
  {
    name: "mail",
    url: env.BLOG_EMAIL ? `mailto:${env.BLOG_EMAIL}` : undefined,
  },
].filter((link): link is { name: string; url: string } => Boolean(link.url));

export default defineBlogConfig({
  site: {
    url: env.BLOG_URL ?? "http://localhost:4321",
    title: env.BLOG_TITLE ?? "My Blog",
    description:
      env.BLOG_DESCRIPTION ?? "A personal blog about tech and writing.",
    author: env.BLOG_AUTHOR ?? "Blog Author",
    profile: env.BLOG_AUTHOR_PROFILE,
    lang: env.BLOG_LANG ?? "zh-CN",
    timezone: env.BLOG_TIMEZONE ?? "Asia/Shanghai",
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
    editPost: env.BLOG_EDIT_POST_URL
      ? { enabled: true, url: env.BLOG_EDIT_POST_URL }
      : { enabled: false },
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
