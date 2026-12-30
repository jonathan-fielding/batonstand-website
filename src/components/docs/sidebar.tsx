"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCS_NAV, DOCS_PAGES, normalisePath } from "@/lib/docs-nav";

function NavList({ current }: { current: string }) {
  return (
    <div className="space-y-8">
      {DOCS_NAV.map((section) => (
        <div key={section.title}>
          <p className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-slate-500">
            {section.title}
          </p>
          <ul className="space-y-0.5">
            {section.pages.map((page) => {
              const active = page.href === current;
              return (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-md px-3 py-1.5 text-sm transition ${
                      active
                        ? "bg-violet-500/10 font-medium text-violet-200"
                        : "text-slate-400 hover:bg-white/[0.03] hover:text-white"
                    }`}
                  >
                    {page.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** The docs' contents: a column on wide screens, a menu that opens on narrow ones. */
export function DocsSidebar() {
  const current = normalisePath(usePathname());
  const page = DOCS_PAGES.find((p) => p.href === current);
  return (
    <>
      <details className="group border-b border-white/5 px-6 py-3 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm text-slate-300">
          <span>{page?.title ?? "Contents"}</span>
          <span className="text-slate-500 transition group-open:rotate-180">▾</span>
        </summary>
        <nav aria-label="Docs" className="pt-4 pb-2">
          <NavList current={current} />
        </nav>
      </details>
      <nav
        aria-label="Docs"
        className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-white/5 py-10 pr-4 pl-3 lg:block"
      >
        <NavList current={current} />
      </nav>
    </>
  );
}
