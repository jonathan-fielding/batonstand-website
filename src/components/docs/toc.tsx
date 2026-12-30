"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface Heading {
  id: string;
  text: string;
  level: number;
}

/** A heading's words, without the # that links to it. */
function headingText(heading: HTMLElement): string {
  const copy = heading.cloneNode(true) as HTMLElement;
  for (const anchor of copy.querySelectorAll("[data-heading-anchor]")) anchor.remove();
  return copy.textContent?.trim() ?? "";
}

/** "On this page": the article's h2 and h3 headings, with the one being read picked out. */
export function TableOfContents() {
  const pathname = usePathname();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const found = Array.from(document.querySelectorAll<HTMLElement>("article h2[id], article h3[id]"));
    setHeadings(found.map((h) => ({ id: h.id, text: headingText(h), level: h.tagName === "H2" ? 2 : 3 })));
    setActive(found[0]?.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    for (const h of found) observer.observe(h);
    return () => observer.disconnect();
  }, [pathname]);

  if (headings.length < 2) return null;
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 font-medium text-white">On this page</p>
      <ul className="space-y-2 border-l border-white/5">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={`-ml-px block border-l py-0.5 transition ${h.level === 3 ? "pl-6" : "pl-3"} ${
                active === h.id
                  ? "border-violet-300 text-violet-200"
                  : "border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
