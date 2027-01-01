import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.svg";
import { GitHubIcon } from "@/components/icons";
import { DOWNLOAD_URL, REPO_URL } from "@/lib/links";

/** The bar along the top of every page. `wide` stretches it to the docs' full width. */
export function SiteHeader({ wide = false }: { wide?: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
      <div
        className={`mx-auto flex h-16 items-center justify-between px-6 ${wide ? "max-w-[90rem]" : "max-w-7xl"}`}
      >
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-white">
          <Image src={logo} alt="" width={32} height={32} className="-m-1 size-9" priority />
          Batonstand
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/#how-it-works" className="hidden rounded-md px-3 py-2 hover:text-white sm:block">
            How it works
          </Link>
          <Link href="/#changes" className="hidden rounded-md px-3 py-2 hover:text-white sm:block">
            Multi-repo
          </Link>
          <Link href="/#features" className="hidden rounded-md px-3 py-2 hover:text-white sm:block">
            Features
          </Link>
          <Link href="/docs" className="rounded-md px-3 py-2 hover:text-white">
            Docs
          </Link>
          <a
            href={REPO_URL}
            className="flex items-center gap-2 rounded-md px-3 py-2 hover:text-white"
            aria-label="Batonstand on GitHub"
          >
            <GitHubIcon className="size-4" />
            <span className="hidden md:inline">GitHub</span>
          </a>
          <a
            href={DOWNLOAD_URL}
            className="ml-2 rounded-lg bg-white px-3.5 py-2 font-medium text-ink-900 transition hover:bg-violet-100"
          >
            Download
          </a>
        </nav>
      </div>
    </header>
  );
}
