# Blog

A personal blog built with [Astro](https://astro.build/) and Tailwind CSS.

## Setup

```bash
pnpm install
cp .env.example .env   # then edit .env with your site info
pnpm run dev
```

## Configuration

Site identity is configured through environment variables (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `BLOG_URL` | Deployed site URL |
| `BLOG_TITLE` | Blog title shown in header and meta tags |
| `BLOG_DESCRIPTION` | SEO description and homepage intro |
| `BLOG_AUTHOR` | Default post author |
| `BLOG_AUTHOR_PROFILE` | Author profile URL (structured data) |
| `BLOG_LANG` | Site language, e.g. `zh-CN` |
| `BLOG_TIMEZONE` | IANA timezone for post dates |
| `BLOG_GITHUB_URL` / `BLOG_X_URL` / `BLOG_LINKEDIN_URL` / `BLOG_EMAIL` | Social links in header/footer |
| `BLOG_EDIT_POST_URL` | Base URL for the "edit post" link |

## Writing

Add Markdown files under `src/content/posts/`. Use the `frontmatter` VS Code snippet for the frontmatter template.

## Commands

| Command | Action |
| --- | --- |
| `pnpm run dev` | Start dev server |
| `pnpm run build` | Type-check, build, and generate the search index |
| `pnpm run preview` | Preview the production build |
