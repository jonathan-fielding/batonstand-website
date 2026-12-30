"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCS_PAGES, normalisePath } from "@/lib/docs-nav";
import { REPO_URL } from "@/lib/links";

/** Previous and next pages, in the sidebar's order. */
export function PageNav() {
  const current = normalisePath(usePathname());
  const index = DOCS_PAGES.findIndex((p) => p.href === current);
  const previous = index > 0 ? DOCS_PAGES[index - 1] : undefined;
  const next = index >= 0 ? DOCS_PAGES[index + 1] : undefined;
  return (
    <footer className="mt-16 border-t border-white/5 pt-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {previous ? (
          <Link
            href={previous.href}
            className="rounded-xl border border-white/5 p-4 transition hover:border-violet-300/30"
          >
            <span className="text-xs text-slate-500">Previous</span>
            <span className="mt-1 block font-medium text-white">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={next.href}
            className="rounded-xl border border-white/5 p-4 text-right transition hover:border-violet-300/30"
          >
            <span className="text-xs text-slate-500">Next</span>
            <span className="mt-1 block font-medium text-white">{next.title}</span>
          </Link>
        )}
      </div>
      <p className="mt-8 text-sm text-slate-500">
        Something missing or wrong?{" "}
        <a href={`${REPO_URL}/issues`} className="text-violet-300 hover:text-white">
          Open an issue
        </a>
        .
      </p>
    </footer>
  );
}
