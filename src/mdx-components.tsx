import type { MDXComponents } from "mdx/types";
import { Callout, Card, Cards, Lead, mdxElements } from "@/components/docs/mdx";

/** How MDX pages draw their elements, and the components they may use without importing. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...mdxElements, Lead, Callout, Cards, Card, ...components };
}
