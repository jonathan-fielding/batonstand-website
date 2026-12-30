export interface DocsPage {
  title: string;
  href: string;
}

export interface DocsSection {
  title: string;
  pages: DocsPage[];
}

/** The docs sidebar, in reading order. Previous and next links follow it too. */
export const DOCS_NAV: DocsSection[] = [
  {
    title: "Get started",
    pages: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Your first change", href: "/docs/first-change" },
    ],
  },
  {
    title: "Concepts",
    pages: [
      { title: "Changes", href: "/docs/concepts/changes" },
      { title: "Workspaces and branches", href: "/docs/concepts/workspaces" },
      { title: "Chats and agents", href: "/docs/concepts/chats" },
    ],
  },
  {
    title: "Guides",
    pages: [
      { title: "Set up a repository", href: "/docs/guides/repository-setup" },
      { title: "Review and merge", href: "/docs/guides/review-and-merge" },
      { title: "From ticket to pull request", href: "/docs/guides/ticket-to-pr" },
    ],
  },
  {
    title: "Reference",
    pages: [
      { title: "Settings", href: "/docs/reference/settings" },
      { title: "Keyboard shortcuts", href: "/docs/reference/keyboard-shortcuts" },
    ],
  },
  {
    title: "Plugins",
    pages: [
      { title: "Overview", href: "/docs/plugins" },
      { title: "Make a theme", href: "/docs/plugins/themes" },
      { title: "Your first extension", href: "/docs/plugins/extensions" },
      { title: "Manifest and permissions", href: "/docs/plugins/manifest" },
      { title: "Extension API", href: "/docs/plugins/api" },
      { title: "Pages, boards and mentions", href: "/docs/plugins/ui" },
      { title: "Working with changes", href: "/docs/plugins/changes" },
      { title: "Publishing", href: "/docs/plugins/publishing" },
    ],
  },
];

export const DOCS_PAGES: DocsPage[] = DOCS_NAV.flatMap((section) => section.pages);

/** A path without its trailing slash, as the nav lists it. */
export function normalisePath(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}
