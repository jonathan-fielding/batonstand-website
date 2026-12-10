import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import summaryDark from "@/assets/summary-dark.webp";
import summaryLight from "@/assets/summary-light.webp";
import approvePlan from "@/assets/approve-the-plan.webp";
import agentAtWork from "@/assets/agent-at-work.webp";
import reviewDiff from "@/assets/review-the-diff.webp";
import dashboard from "@/assets/dashboard.webp";
import newFileDark from "@/assets/new-file-dark.webp";
import logo from "@/assets/logo.svg";
import {
  AppleIcon,
  ArrowRightIcon,
  BracesIcon,
  BranchIcon,
  CheckCircleIcon,
  FolderIcon,
  GitHubIcon,
  KeyboardIcon,
  LayersIcon,
  LockIcon,
  MergeIcon,
  PuzzleIcon,
  RefreshIcon,
  ShapesIcon,
  TerminalIcon,
} from "@/components/icons";
import { CONTRIBUTING_URL, DOWNLOAD_URL, PLUGINS_GUIDE_URL, REPO_URL } from "@/lib/links";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Steps />
        <Walkthrough />
        <Dashboard />
        <Appearance />
        <FeatureGrid />
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5 font-semibold text-white">
          <Image src={logo} alt="" width={32} height={32} className="-m-1 size-9" priority />
          Batonstand
        </a>
        <nav className="flex items-center gap-1 text-sm">
          <a href="#how-it-works" className="hidden rounded-md px-3 py-2 hover:text-white sm:block">
            How it works
          </a>
          <a href="#features" className="hidden rounded-md px-3 py-2 hover:text-white sm:block">
            Features
          </a>
          <a href="#get-started" className="hidden rounded-md px-3 py-2 hover:text-white sm:block">
            Get started
          </a>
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
        <a
          href={`${REPO_URL}/releases`}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-violet-200 transition hover:border-violet-300/30"
        >
          <span className="size-1.5 rounded-full bg-baton" />
          Early access for Apple Silicon Macs
          <ArrowRightIcon className="size-3" />
        </a>

        <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
          <span className="text-gradient">Conduct your</span>
          <br />
          <span className="text-gradient">coding agents.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
          Give every task its own agent and its own git worktree. Batonstand keeps them side by
          side, so you can approve plans, read diffs and merge pull requests without losing track of
          who is doing what.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={DOWNLOAD_URL}
            className="inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 font-medium text-ink-900 shadow-[0_0_40px_-8px_rgb(167_139_250/0.6)] transition hover:bg-violet-100"
          >
            <AppleIcon className="size-5" />
            Download for macOS
          </a>
          <a
            href={REPO_URL}
            className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 font-medium text-white transition hover:bg-white/10"
          >
            <GitHubIcon className="size-5" />
            View the source
          </a>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Free and open source (MIT). Signed and notarised. No telemetry.
        </p>

        <div className="relative mx-auto mt-16 max-w-6xl sm:mt-20">
          <div className="pointer-events-none absolute inset-x-10 top-10 bottom-0 rounded-[3rem] bg-violet-500/25 blur-3xl" />
          <AppWindow
            image={summaryDark}
            theme="dark"
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            alt="Batonstand in its dark theme. The sidebar lists three workspaces in the storefront repository: pear is working, owl is waiting for an answer and granite is done. Granite's chat shows the agent's summary of rate-limiting the checkout API, its pull request #128 has passed its checks and is ready to merge, and the five changed files are listed on the right."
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
    title: "Add a repository",
    body: "Point Batonstand at a repository on your Mac. Group repositories into projects however you like.",
  },
  {
    icon: LayersIcon,
    title: "Start a workspace per task",
    body: "Each workspace is a git worktree on its own branch with its own agent, so agents never trip over each other's changes. Name branches your way, like {type}/{ticketId}-{description}.",
  },
  {
    icon: MergeIcon,
    title: "Review and merge",
    body: "Approve plans, read diffs, open pull requests and watch their checks, all without switching windows.",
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
      <SectionIntro eyebrow="How it works" title="One task, from brief to merge.">
        Hand an agent a task and stay in charge of it at every step: what it plans to do, what it is
        doing, what it changed and when it ships.
      </SectionIntro>

      <div className="mt-24 space-y-32">
        <Feature
          step={1}
          eyebrow="Plan"
          title="Agree the plan before any code changes."
          image={approvePlan}
          theme="light"
          alt="The owl workspace with a plan from Claude to move order confirmation emails to React Email, in five numbered steps, with an Approve plan button, a Send feedback button and a box to tell Claude what to change."
          points={[
            "Switch on Plan and Claude Code reads the code first, then sets out what it will do. Copilot chats don't have plan mode yet.",
            "Approve with ⇧⌘↩, or tell it what to change and send your feedback with ⌘↩.",
            "While it waits for you, the workspace shows a ! in the sidebar, so nothing stalls unnoticed.",
            "Want every Claude Code chat to start with a plan? Turn on plan mode for new chats in Settings.",
          ]}
        />
        <Feature
          step={2}
          reverse
          eyebrow="Work"
          title="See every step it takes."
          image={agentAtWork}
          theme="light"
          alt="The granite workspace mid-task: the brief to rate-limit the checkout API, then the agent's steps in order, including a todo list, a file search, reading routes.ts, writing rate-limit.ts and edits to routes.ts and config.ts with lines added and removed."
          points={[
            "Each file it reads, search it runs, edit it makes and command it runs is listed in order.",
            "Its todo list ticks off as it goes, so you can tell how far through it is.",
            "A finished turn folds its work behind one line, and sub-agents get cards of their own. Find in chat (⌘F) searches it all.",
            "See how full the context window is and what each chat and turn has cost. If a usage limit stops it, your messages wait.",
            "Type / to pick from Claude Code's commands and skills, and copy code from a reply in one click.",
            "Changed files appear in the panel beside the chat as soon as they are written.",
            "Keep several agents busy at once. Each one works in its own worktree.",
          ]}
        />
        <Feature
          step={3}
          eyebrow="Review"
          title="Read every line before it ships."
          image={reviewDiff}
          theme="light"
          alt="The diff of src/checkout/routes.ts with three imports added and the checkout route wrapped in the new rate limit middleware. The Changes panel lists five files with lines added and removed and a count of files viewed."
          points={[
            "The Changes panel lists every file the agent touched, with lines added and removed.",
            "Look at all of its turns at once, or only what is still uncommitted.",
            "Read diffs inline or side by side, and tick files off as you view them.",
            "Leave comments on lines as you go.",
          ]}
        />
        <Feature
          step={4}
          reverse
          eyebrow="Ship"
          title="A clear summary, then a pull request."
          image={summaryLight}
          theme="light"
          alt="The agent's summary of the finished task: a table of the new rate limit's behaviour, a list of changed files, a note that all ten tests pass and the typecheck is clean, and one open question about the load balancer. Above it, pull request #128 has passed its checks and is ready to merge."
          points={[
            "When it finishes, the agent says what changed, how it checked the work and what is left for you to decide.",
            "Commit and push, then open a pull request from the workspace header.",
            "Watch its checks as they run. If one fails, Fix errors hands it back to the agent.",
            "When the checks pass, merge or squash and merge without leaving the app.",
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

const statuses = [
  { label: "Working", body: "The agent is busy on its task.", dot: "border-2 border-sky-400 border-r-transparent" },
  { label: "Needs you", body: "It has a plan or a question waiting.", dot: "border-2 border-amber-400 after:content-['!'] after:text-[9px] after:font-bold after:leading-none after:text-amber-400 grid place-items-center" },
  { label: "Idle", body: "It has finished its turn and is ready for more.", dot: "border-2 border-slate-500" },
];

function Dashboard() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-ink-900/60 py-28">
      <SectionIntro eyebrow="Dashboard" title="Every agent, at a glance.">
        The dashboard lays out your workspaces as a board, from Backlog through In progress and In
        review to Done, across every repository or just one.
      </SectionIntro>

      <div className="relative mx-auto mt-16 max-w-6xl px-6">
        <div className="pointer-events-none absolute inset-x-16 inset-y-8 rounded-[3rem] bg-violet-600/15 blur-3xl" />
        <AppWindow
          image={dashboard}
          theme="light"
          sizes="(min-width: 1152px) 1104px, 100vw"
          alt="The dashboard, a board with Backlog, In progress, In review, Done and Canceled columns. Pear and owl are in progress, and granite, with pull request #128, is in review."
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
        The same status shows beside each workspace in the sidebar.
      </p>
    </section>
  );
}

function Appearance() {
  return (
    <section className="py-32">
      <Feature
        eyebrow="Appearance"
        title="Light, dark and everything between."
        image={newFileDark}
        theme="dark"
        alt="A new file, src/middleware/rate-limit.ts, shown as a syntax-highlighted diff in Batonstand's dark theme."
        points={[
          "Pick a light theme and a dark theme, and Batonstand follows macOS between them.",
          "Catppuccin, Dracula, Gruvbox, Nord and Tokyo Night come built in, with Matcha, Blossom and Cotton Candy for something softer.",
          "Themes colour code, diffs and the terminal too, not only the window around them. Code is set in Fira Code.",
          "Lay out the sidebar by workspace, or in your own groups of repositories, and drag Dashboard and other pages into your order.",
        ]}
      />
    </section>
  );
}

const features: { icon: (p: { className?: string }) => ReactNode; title: string; body: string }[] = [
  {
    icon: TerminalIcon,
    title: "Your own agents",
    body: "Batonstand runs the Claude Code and GitHub Copilot CLIs you already have, signed in as you. It never ships one.",
  },
  {
    icon: MergeIcon,
    title: "Claude Code and Copilot",
    body: "Pick a model from either agent for each chat. Switch partway and carry on in a new chat, with a handoff summary, or with the whole conversation as a file.",
  },
  {
    icon: LayersIcon,
    title: "Boards for your tickets",
    body: "Official Jira and GitHub Projects plugins show your tickets as a board. Read one in full, then assign it to Claude.",
  },
  {
    icon: CheckCircleIcon,
    title: "Usage, kept private",
    body: "A local analytics plugin shows how you use Batonstand, as counts and timings on your Mac, never your messages or code.",
  },
  {
    icon: BranchIcon,
    title: "Real git worktrees",
    body: "Workspaces are plain worktrees and branches. Open one in VS Code or a terminal whenever you like.",
  },
  {
    icon: LockIcon,
    title: "Local-first",
    body: "Everything stays on your Mac, apart from what you send to GitHub and npm and what Claude Code sends. No telemetry.",
  },
  {
    icon: ShapesIcon,
    title: "Artifacts",
    body: "Agents can publish diagrams, reports and small pages you can open beside the chat.",
  },
  {
    icon: PuzzleIcon,
    title: "Plugins you can trust",
    body: "Themes and extensions are npm packages, checked before they install, with their registry signatures and build provenance shown. Browse them in Settings → Plugins.",
  },
  {
    icon: BracesIcon,
    title: "Environment and MCP",
    body: "Set variables once for agents, terminals and scripts, and manage MCP servers from Settings. Optionally keep your Mac awake while agents work.",
  },
  {
    icon: KeyboardIcon,
    title: "Keyboard first",
    body: "⌘K to search, ⌘T for a new chat, ⌘J for a terminal, ⌘R to run your app and ⌘, for Settings. Works with a screen reader too.",
  },
  {
    icon: RefreshIcon,
    title: "Updates itself",
    body: "New versions come from GitHub releases, checked against a SHA-256 and code signature before they install.",
  },
];

function FeatureGrid() {
  return (
    <section id="features" className="scroll-mt-24 border-y border-white/5 bg-ink-900/60">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Built for working with many agents at once.
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              The parts that matter when several agents are changing the same codebase.
            </p>
          </div>
          <a
            href={PLUGINS_GUIDE_URL}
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
    body: "Batonstand is a macOS app, built for M-series Macs.",
  },
  {
    title: "Claude Code or Copilot, signed in",
    body: "Run claude once in a terminal, or gh copilot then copilot login. If Claude Code isn't on your PATH, choose it in Settings → Advanced. Copilot's status is under Agents & environment.",
  },
  {
    title: "Git",
    body: "macOS offers to install the Command Line Tools the first time you need them.",
  },
  {
    title: "GitHub (optional)",
    body: "Connect it in Settings → GitHub for pull requests and checks.",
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
            Download the latest signed and notarised build, add a repository from the sidebar, start
            a workspace and give its agent a task.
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
          <a href={PLUGINS_GUIDE_URL} className="hover:text-white">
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
