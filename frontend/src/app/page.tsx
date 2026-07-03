const features = [
  {
    href: "/board",
    title: "Kanban Board",
    description:
      "Plan and track work across date-specific columns with draggable task cards.",
    icon: (
      <>
        <rect x="3" y="3" width="6" height="18" rx="1.5" />
        <rect x="9" y="3" width="6" height="11" rx="1.5" />
        <rect x="15" y="3" width="6" height="15" rx="1.5" />
      </>
    ),
  },
  {
    href: "/annotate",
    title: "Image Annotation",
    description:
      "Upload radiology images and outline regions of interest with precise polygon tools.",
    icon: (
      <>
        <path d="M12 3l8 5v8l-8 5-8-5V8l8-5z" />
        <circle cx="12" cy="3" r="1.6" fill="currentColor" />
        <circle cx="20" cy="8" r="1.6" fill="currentColor" />
        <circle cx="20" cy="16" r="1.6" fill="currentColor" />
        <circle cx="12" cy="21" r="1.6" fill="currentColor" />
        <circle cx="4" cy="16" r="1.6" fill="currentColor" />
        <circle cx="4" cy="8" r="1.6" fill="currentColor" />
      </>
    ),
  },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-4xl">
        <header className="mb-12 text-center">
          <span className="glass mb-6 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Phase 0 · Workspace ready
          </span>
          <h1 className="bg-gradient-to-r from-accent via-foreground to-accent bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-6xl">
            Two tools. One workspace.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-muted">
            A date-driven Kanban board and a polygon image annotator, built for a
            fast, focused radiology workflow.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map(({ href, title, description, icon }) => (
            <a
              key={href}
              href={href}
              className="glass group flex flex-col p-6 hover:-translate-y-1 hover:border-accent/40"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {icon}
                </svg>
              </span>
              <h2 className="mb-2 text-xl font-semibold">{title}</h2>
              <p className="mb-6 flex-1 text-sm leading-6 text-muted">
                {description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Open
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          ))}
        </div>

        <p className="mt-12 text-center font-mono text-xs text-faint">
          Next.js · TypeScript · Tailwind · React Context — Django · DRF · SQLite
        </p>
      </div>
    </main>
  );
}
