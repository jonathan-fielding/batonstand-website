import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { DocsSidebar } from "@/components/docs/sidebar";
import { PageNav } from "@/components/docs/page-nav";
import { TableOfContents } from "@/components/docs/toc";

export const metadata: Metadata = {
  title: { template: "%s · Batonstand docs", default: "Batonstand docs" },
  description: "How to use Batonstand, and how to write plugins for it.",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader wide />
      <div className="mx-auto flex max-w-[90rem] flex-col lg:flex-row">
        <DocsSidebar />
        <main className="min-w-0 flex-1 px-6 py-10 lg:px-12 lg:py-14">
          <article className="mx-auto max-w-3xl">{children}</article>
          <div className="mx-auto max-w-3xl">
            <PageNav />
          </div>
        </main>
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 overflow-y-auto py-14 pr-6 xl:block">
          <TableOfContents />
        </aside>
      </div>
    </>
  );
}
