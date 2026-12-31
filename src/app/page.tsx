import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import summaryDark from "@/assets/summary-dark.webp";
import summaryLight from "@/assets/summary-light.webp";
import approvePlan from "@/assets/approve-the-plan.webp";
import agentAtWork from "@/assets/agent-at-work.webp";
import reviewDiff from "@/assets/review-the-diff.webp";
import dashboard from "@/assets/dashboard.webp";
import newFileDark from "@/assets/new-file-dark.webp";
import changePage from "@/assets/change-page.webp";
import logo from "@/assets/logo.svg";
import {
  AppleIcon,
  ArrowRightIcon,
  BranchIcon,
  CheckCircleIcon,
  FolderIcon,
  GitHubIcon,
  KeyboardIcon,
  LayersIcon,
  LockIcon,
  MergeIcon,
  PuzzleIcon,
  ShapesIcon,
  TerminalIcon,
} from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { CONTRIBUTING_URL, DOWNLOAD_URL, PLUGINS_DOCS_URL, REPO_URL } from "@/lib/links";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Steps />
        <Walkthrough />
        <Changes />
        <Dashboard />
        <Appearance />
        <FeatureGrid />
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}

/** A screenshot in a plain macOS-style window, so light and dark shots both sit well on the page. */
function AppWindow({
  image,
  alt,
  theme,
  priority = false,
  sizes,
}: {
  image: StaticImageData;
  alt: string;
  theme: "light" | "dark";
  priority?: boolean;
  sizes: string;
}) {
  const bar = theme === "light" ? "bg-[#e9e9ee] border-black/5" : "bg-[#1b1b26] border-white/5";
  return (
    <div className="relative overflow-hidden rounded-xl shadow-2xl shadow-black/60 ring-1 ring-white/10">
      <div className={`flex h-7 items-center gap-1.5 border-b px-3 sm:h-8 ${bar}`}>
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      <Image src={image} alt={alt} priority={priority} sizes={sizes} className="block w-full" />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-[-18rem] h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 text-center sm:pt-28">
        <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
          <span className="text-gradient">Conduct your</span>
          <br />
          <span className="text-gradient">coding agents.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
          Run Claude Code and GitHub Copilot side by side, each in its own git worktree. See at a
          glance who needs you, then review and merge their work without leaving the app.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={DOWNLOAD_URL}
            className="inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 font-medium text-ink-900 shadow-[0_0_40px_-8px_rgb(167_139_250/0.6)] transition hover:bg-violet-100"
          >
            <AppleIcon className="size-5" />
            Download for macOS
          </a>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Free and open source (MIT). Windows coming soon.
        </p>

        <div className="relative mx-auto mt-16 max-w-6xl sm:mt-20">
          <div className="pointer-events-none absolute inset-x-10 top-10 bottom-0 rounded-[3rem] bg-violet-500/25 blur-3xl" />
          <AppWindow
            image={summaryDark}
            theme="dark"
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            alt="Batonstand in its dark theme. The sidebar lists workspaces in the storefront-api, storefront-web and design-system repositories: one is working, three are waiting for an answer and two have finished. The rate-limit-the-checkout-api workspace shows the agent's summary of rate-limiting the checkout API, its pull request #128 has passed its checks and is ready to merge, and the five changed files are listed on the right."
          />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
    </section>
  );
}

const steps = [
  {
    icon: FolderIcon,
    title: "Add a repo",
    body: "Point Batonstand at any repository on your Mac.",
  },
  {
    icon: LayersIcon,
    title: "Start as many agents as you like",
    body: "Each one gets its own branch and worktree, so they never step on each other.",
  },
  {
    icon: MergeIcon,
    title: "Review and ship",
    body: "Read the diff, open the pull request, watch the checks and merge.",
  },
];

function Steps() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className="relative rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-7"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-violet-500/10 text-violet-300 ring-1 ring-violet-400/20">
                <step.icon className="size-5" />
              </span>
              <span className="font-mono text-sm text-slate-600">0{i + 1}</span>
            </div>
            <h3 className="mt-6 text-lg font-medium text-white">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-slate-400">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-6 text-center">
      <p className="text-sm font-medium tracking-wide text-baton">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>
      <p className="mt-5 text-lg leading-relaxed text-slate-400">{children}</p>
    </div>
  );
}

function Walkthrough() {
  return (
    <section id="how-it-works" className="scroll-mt-24 pb-32">
      <SectionIntro eyebrow="How it works" title="From brief to merged PR.">
        Stay in charge at every step, without having to babysit.
      </SectionIntro>

      <div className="mt-24 space-y-32">
        <Feature
          step={1}
          eyebrow="Plan"
          title="Agree the plan first."
          image={approvePlan}
          theme="light"
          alt="The move-order-confirmation-emails workspace with a plan from Claude to move order confirmation emails to React Email, in five numbered steps, with an Approve plan button, a Send feedback button and a box to tell Claude what to change."
          points={[
            "Claude sets out what it will do before it touches the code.",
            "Approve it, or say what to change.",
            "Anything waiting on you is flagged in the sidebar.",
          ]}
        />
        <Feature
          step={2}
          reverse
          eyebrow="Work"
          title="Watch it work."
          image={agentAtWork}
          theme="light"
          alt="The rate-limit-the-checkout-api workspace with the agent's steps listed in order: a todo list, writing rate-limit.ts, edits to routes.ts and config.ts with lines added and removed, writing a test file, and running pnpm add, pnpm test and pnpm typecheck. The Diff panel lists the five files it changed."
          points={[
            "Every file it reads, edit it makes and command it runs, in order.",
            "Its todo list ticks off as it goes.",
            "See context use and cost for every chat.",
          ]}
        />
        <Feature
          step={3}
          eyebrow="Review"
          title="Read every line."
          image={reviewDiff}
          theme="light"
          alt="The diff of src/checkout/routes.ts, with two imports added and the checkout route wrapped in the new rate limit middleware. The Diff panel lists five files with lines added and removed, two of them ticked off as viewed."
          points={[
            "Inline or side-by-side diffs of everything it touched.",
            "Comment on a line and the agent picks it up.",
            "Ask another model for a code review first.",
          ]}
        />
        <Feature
          step={4}
          reverse
          eyebrow="Ship"
          title="Ship it from the same window."
          image={summaryLight}
          theme="light"
          alt="The agent's summary of the finished task: a table of the new rate limit's behaviour, a list of changed files, a note that all ten tests pass and the typecheck is clean, and one open question about the load balancer. Above it, pull request #128 has passed its checks and is ready to merge."
          points={[
            "The agent sums up what it did and what is left for you.",
            "Open the pull request and watch its checks.",
            "A check fails? One click hands it back to the agent.",
          ]}
        />
      </div>
    </section>
  );
}

function Feature({
  step,
  eyebrow,
  title,
  points,
  image,
  theme,
  alt,
  reverse = false,
  link,
}: {
  step?: number;
  eyebrow: string;
  title: string;
  points: string[];
  image: StaticImageData;
  theme: "light" | "dark";
  alt: string;
  reverse?: boolean;
  link?: { href: string; label: string };
}) {
  return (
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16">
      <div className={`lg:col-span-4 ${reverse ? "lg:order-2" : ""}`}>
        <p className="flex items-center gap-3 text-sm font-medium tracking-wide text-baton">
          {step !== undefined && (
            <span className="grid size-7 place-items-center rounded-full border border-baton/30 bg-baton/10 font-mono text-xs">
              {step}
            </span>
          )}
          {eyebrow}
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <ul className="mt-8 space-y-4">
          {points.map((point) => (
            <li key={point} className="flex gap-3 leading-relaxed text-slate-400">
              <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-violet-300" />
              {point}
            </li>
          ))}
        </ul>
        {link && (
          <a
            href={link.href}
            className="mt-8 inline-flex items-center gap-2 font-medium text-violet-200 hover:text-white"
          >
            {link.label}
            <ArrowRightIcon className="size-4" />
          </a>
        )}
      </div>
      <div className={`relative lg:col-span-8 ${reverse ? "lg:order-1" : ""}`}>
        <div className="pointer-events-none absolute inset-8 rounded-[3rem] bg-violet-600/15 blur-3xl" />
        <AppWindow
          image={image}
          theme={theme}
          alt={alt}
          sizes="(min-width: 1280px) 800px, (min-width: 1024px) 66vw, 100vw"
        />
      </div>
    </div>
  );
}

const changePoints = [
  "A coordinator splits up the work and briefs each agent.",
  "Shared notes keep them agreed on things like an API's shape.",
  "Bring in other repos as read-only context.",
  "Pull requests merge in the right order.",
];

function Changes() {
  return (
    <section id="changes" className="scroll-mt-24 pb-32">
      <SectionIntro eyebrow="Across repositories" title="One feature, several repos.">
        When a feature touches the front end and the API, give it to Batonstand as one task. Each
        repo gets its own agent, and a coordinator keeps them in step.
      </SectionIntro>

      <div className="mx-auto mt-20 grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <ul className="space-y-4">
            {changePoints.map((point) => (
              <li key={point} className="flex gap-3 leading-relaxed text-slate-400">
                <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-violet-300" />
                {point}
              </li>
            ))}
          </ul>
          <a
            href="/docs/concepts/changes"
            className="mt-8 inline-flex items-center gap-2 font-medium text-violet-200 hover:text-white"
          >
            Read the guide
            <ArrowRightIcon className="size-4" />
          </a>
        </div>
        <div className="relative lg:col-span-7">
          <div className="pointer-events-none absolute inset-8 rounded-[3rem] bg-violet-600/15 blur-3xl" />
          <AppWindow
            image={changePage}
            theme="light"
            sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
            alt="The Export orders as CSV change. Its two workspaces, storefront-api waiting on a plan and storefront-web working, share the branch export-orders-csv. The design-system repository is read for context only. Shared notes describe the new GET /orders/export endpoint, and the order says storefront-web is released after storefront-api."
          />
        </div>
      </div>
    </section>
  );
}

const statuses = [
  { label: "Working", body: "The agent is busy on its task.", dot: "border-2 border-sky-400 border-r-transparent" },
  { label: "Needs you", body: "It has a plan or a question waiting.", dot: "border-2 border-amber-400 after:content-['!'] after:text-[9px] after:font-bold after:leading-none after:text-amber-400 grid place-items-center" },
  { label: "Idle", body: "It has finished its turn and is ready for more.", dot: "border-2 border-slate-500" },
];

function Dashboard() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-ink-900/60 py-28">
      <SectionIntro eyebrow="Dashboard" title="Every agent, at a glance.">
        A board of everything in flight, from backlog to done. Whatever needs you rises to the
        top.
      </SectionIntro>

      <div className="relative mx-auto mt-16 max-w-6xl px-6">
        <div className="pointer-events-none absolute inset-x-16 inset-y-8 rounded-[3rem] bg-violet-600/15 blur-3xl" />
        <AppWindow
          image={dashboard}
          theme="light"
          sizes="(min-width: 1152px) 1104px, 100vw"
          alt="The dashboard. Along the top, a Needs you row lists plans waiting for approval, a pull request ready to merge and finished work. Below it, a board: the Export orders as CSV change, with one workspace waiting and one working, is in progress beside the order emails workspace; pull requests #128 and #127 are in review; and #126 is done."
        />
      </div>

      <ul className="mx-auto mt-14 grid max-w-4xl gap-6 px-6 sm:grid-cols-3">
        {statuses.map((s) => (
          <li key={s.label} className="flex gap-3">
            <span className={`mt-1 size-3.5 shrink-0 rounded-full ${s.dot}`} />
            <div>
              <p className="font-medium text-white">{s.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.body}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-sm text-slate-500">
        The same status shows in the sidebar.
      </p>
    </section>
  );
}

function Appearance() {
  return (
    <section className="py-32">
      <Feature
        eyebrow="Appearance"
        title="Make it yours."
        image={newFileDark}
        theme="dark"
        alt="A new file, src/middleware/rate-limit.ts, shown as a syntax-highlighted diff in Batonstand's dark theme."
        points={[
          "Catppuccin, Dracula, Nord, Tokyo Night and more, built in.",
          "Pick a light and a dark theme, and it follows macOS.",
          "Themes colour the code, diffs and terminal too.",
        ]}
      />
    </section>
  );
}

const features: { icon: (p: { className?: string }) => ReactNode; title: string; body: string }[] = [
  {
    icon: TerminalIcon,
    title: "Bring your own agents",
    body: "Uses the Claude Code and Copilot you already have, signed in as you.",
  },
  {
    icon: LayersIcon,
    title: "Your tickets, on a board",
    body: "Jira and GitHub Projects plugins. Hand a ticket straight to an agent.",
  },
  {
    icon: BranchIcon,
    title: "Plain git underneath",
    body: "Every workspace is a real worktree. Open it in VS Code or a terminal any time.",
  },
  {
    icon: LockIcon,
    title: "Local-first",
    body: "Runs on your Mac, with no account and no telemetry.",
  },
  {
    icon: ShapesIcon,
    title: "Artifacts",
    body: "Agents can publish diagrams and reports you open beside the chat.",
  },
  {
    icon: PuzzleIcon,
    title: "Plugins",
    body: "Add themes and extensions from npm, checked before they install.",
  },
  {
    icon: KeyboardIcon,
    title: "Keyboard first",
    body: "⌘K to search, ⌘T for a new chat, ⌘J for a terminal.",
  },
  {
    icon: GitHubIcon,
    title: "Open source",
    body: "MIT licensed. Read the code, file an issue or send a pull request.",
  },
];

function FeatureGrid() {
  return (
    <section id="features" className="scroll-mt-24 border-y border-white/5 bg-ink-900/60">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Built for running many agents at once.
            </h2>
          </div>
          <a
            href={PLUGINS_DOCS_URL}
            className="inline-flex shrink-0 items-center gap-2 font-medium text-violet-200 hover:text-white"
          >
            Write a plugin
            <ArrowRightIcon className="size-4" />
          </a>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="bg-ink-900 p-6">
              <f.icon className="size-5 text-violet-300" />
              <h3 className="mt-4 font-medium text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const requirements = [
  {
    title: "A Mac with Apple Silicon",
    body: "Any M-series Mac.",
  },
  {
    title: "Claude Code or GitHub Copilot",
    body: "Installed and signed in. Batonstand uses your own.",
  },
  {
    title: "Git",
    body: "macOS offers to install it if you need it.",
  },
  {
    title: "GitHub, if you like",
    body: "For pull requests and checks.",
  },
];

function GetStarted() {
  return (
    <section id="get-started" className="relative scroll-mt-24 overflow-hidden">
      <div className="pointer-events-none absolute bottom-[-20rem] left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet-700/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-2">
        <div>
          <Image src={logo} alt="" width={96} height={96} className="-ml-3 size-24" />
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Pick up the baton.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-400">
            Download it, add a repository and give an agent its first task.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={DOWNLOAD_URL}
              className="inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 font-medium text-ink-900 transition hover:bg-violet-100"
            >
              <AppleIcon className="size-5" />
              Download for macOS
            </a>
            <a
              href={CONTRIBUTING_URL}
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 font-medium text-white transition hover:bg-white/10"
            >
              <GitHubIcon className="size-5" />
              Contribute
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-ink-900/80 p-2 backdrop-blur">
          <p className="px-5 pt-4 pb-2 text-sm font-medium text-slate-500">What you need</p>
          <ul>
            {requirements.map((r) => (
              <li key={r.title} className="flex gap-4 rounded-xl px-5 py-4 hover:bg-white/[0.03]">
                <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-baton" />
                <div>
                  <p className="font-medium text-white">{r.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{r.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-slate-500 sm:flex-row">
        <div className="flex items-center gap-2">
          <Image src={logo} alt="" width={24} height={24} className="size-6" />
          <span>Batonstand · MIT licence</span>
        </div>
        <nav className="flex gap-6">
          <a href={`${REPO_URL}/releases`} className="hover:text-white">
            Releases
          </a>
          <a href="/docs" className="hover:text-white">
            Docs
          </a>
          <a href={PLUGINS_DOCS_URL} className="hover:text-white">
            Plugins
          </a>
          <a href={`${REPO_URL}/issues`} className="hover:text-white">
            Issues
          </a>
          <a href={REPO_URL} className="hover:text-white">
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
