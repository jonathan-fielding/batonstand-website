import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";

/** A heading that links to itself, so a section can be shared. */
function heading(Tag: "h2" | "h3" | "h4", className: string) {
  return function Heading({ id, children, ...props }: ComponentPropsWithoutRef<"h2">) {
    return (
      <Tag id={id} className={`group scroll-mt-24 ${className}`} {...props}>
        {children}
        {id && (
          <a
            href={`#${id}`}
            data-heading-anchor
            aria-label="Link to this section"
            className="ml-2 text-slate-600 opacity-0 transition group-hover:opacity-100 hover:text-violet-300"
          >
            #
          </a>
        )}
      </Tag>
    );
  };
}

/** Internal links go through Next's router; the rest open as plain links. */
function Anchor({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  const className = "font-medium text-violet-300 underline decoration-violet-300/30 underline-offset-4 hover:text-white hover:decoration-white/50";
  if (href.startsWith("/")) return <Link href={href} className={className} {...props} />;
  return <a href={href} className={className} {...props} />;
}

export const mdxElements = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1 className="text-4xl font-semibold tracking-tight text-white" {...props} />
  ),
  h2: heading("h2", "mt-14 mb-4 border-t border-white/5 pt-10 text-2xl font-semibold tracking-tight text-white first:mt-0"),
  h3: heading("h3", "mt-10 mb-3 text-lg font-semibold text-white"),
  h4: heading("h4", "mt-8 mb-2 font-semibold text-white"),
  p: (props: ComponentPropsWithoutRef<"p">) => <p className="my-4 leading-7 text-slate-300" {...props} />,
  a: Anchor,
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="my-4 list-disc space-y-2 pl-6 leading-7 text-slate-300 marker:text-violet-400/60" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="my-4 list-decimal space-y-2 pl-6 leading-7 text-slate-300 marker:text-slate-500" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li className="pl-1" {...props} />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => <strong className="font-semibold text-white" {...props} />,
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="my-6 border-l-2 border-violet-400/40 pl-4 text-slate-400" {...props} />
  ),
  hr: () => <hr className="my-10 border-white/5" />,
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] text-violet-100 [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-[13px] [pre_&]:text-slate-200"
      {...props}
    />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className="my-6 overflow-x-auto rounded-xl border border-white/5 bg-ink-900 p-4 leading-6"
      {...props}
    />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-white/5">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th className="border-b border-white/5 bg-white/[0.03] px-4 py-2.5 font-medium text-white" {...props} />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td className="border-b border-white/5 px-4 py-2.5 align-top text-slate-300 [tr:last-child_&]:border-b-0" {...props} />
  ),
  kbd: (props: ComponentPropsWithoutRef<"kbd">) => (
    <kbd
      className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-sans text-[0.8em] text-slate-200"
      {...props}
    />
  ),
};

/**
 * The line under a page's title. A div, not a p: MDX wraps text that spans several lines in a
 * paragraph of its own, and a p inside a p is invalid HTML. Whichever it gets, it looks the same.
 */
export function Lead({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 mb-10 text-lg leading-8 text-slate-400 [&>p]:my-0! [&>p]:text-lg! [&>p]:leading-8! [&>p]:text-slate-400!">
      {children}
    </div>
  );
}

const calloutTones = {
  note: "border-violet-400/30 bg-violet-500/[0.06]",
  tip: "border-emerald-400/30 bg-emerald-500/[0.06]",
  warning: "border-amber-400/30 bg-amber-500/[0.06]",
};

/** A note set apart from the text around it. */
export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof calloutTones;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className={`my-6 rounded-xl border px-5 py-1 [&>p]:my-3 ${calloutTones[type]}`}>
      {title && <p className="!mb-0 font-medium text-white">{title}</p>}
      {children}
    </div>
  );
}

/** A grid of links to other pages. */
export function Cards({ children }: { children: ReactNode }) {
  return <div className="my-8 grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function Card({ href, title, children }: { href: string; title: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group block rounded-xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-5 transition hover:border-violet-300/30"
    >
      <span className="flex items-center justify-between font-medium text-white">
        {title}
        <ArrowRightIcon className="size-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-violet-300" />
      </span>
      {/* A div, as MDX may give it a paragraph, which can't go in a span. */}
      <div className="mt-2 text-sm leading-6 text-slate-400 [&>p]:my-0! [&>p]:text-sm! [&>p]:leading-6! [&>p]:text-slate-400!">
        {children}
      </div>
    </Link>
  );
}
