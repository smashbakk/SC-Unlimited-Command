const metrics = [
  {
    label: "Active Projects",
    value: "12",
    detail: "3 priority initiatives",
    icon: "folder",
  },
  {
    label: "Engineering Status",
    value: "Stable",
    detail: "All systems nominal",
    icon: "pulse",
  },
  {
    label: "Deployments",
    value: "28",
    detail: "This sprint",
    icon: "deploy",
  },
  {
    label: "AI Agents Online",
    value: "08",
    detail: "Running autonomously",
    icon: "agents",
  },
] as const;

const actions = [
  {
    label: "Projects",
    description: "View active operations",
    icon: "folder",
  },
  {
    label: "GitHub",
    description: "Source control center",
    icon: "github",
  },
  {
    label: "Azure",
    description: "Cloud infrastructure",
    icon: "cloud",
  },
  {
    label: "Reports",
    description: "Intelligence and insights",
    icon: "report",
  },
] as const;

const systems = [
  { name: "GitHub", status: "Connected", sprint: false },
  { name: "Next.js", status: "Running", sprint: false },
  { name: "Local Host", status: "Online", sprint: false },
  { name: "Sprint", status: "001", sprint: true },
] as const;

type IconName = (typeof metrics)[number]["icon"] | (typeof actions)[number]["icon"];

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    folder: <path d="M3 7.5h6l2-2h10v13H3v-11Z" />,
    pulse: <path d="M3 12h4l2.2-5 4 10 2.2-5H21" />,
    deploy: (
      <>
        <path d="M12 3v12m0-12 4 4m-4-4L8 7" />
        <path d="M5 13v7h14v-7" />
      </>
    ),
    agents: (
      <>
        <rect x="5" y="7" width="14" height="11" rx="3" />
        <path d="M9 11h.01M15 11h.01M9 15h6M12 7V4M9 4h6" />
      </>
    ),
    github: (
      <path d="M12 2.8a9.2 9.2 0 0 0-2.9 17.93c.46.08.63-.2.63-.45v-1.78c-2.56.56-3.1-1.08-3.1-1.08-.42-1.06-1.02-1.34-1.02-1.34-.84-.57.06-.56.06-.56.92.07 1.41.95 1.41.95.83 1.41 2.17 1 2.69.77.08-.6.32-1 .58-1.23-2.04-.23-4.19-1.02-4.19-4.55 0-1 .36-1.83.95-2.47-.1-.23-.41-1.17.09-2.44 0 0 .77-.25 2.53.94A8.8 8.8 0 0 1 12 7.18a8.7 8.7 0 0 1 2.3.31c1.76-1.19 2.53-.94 2.53-.94.5 1.27.19 2.21.1 2.44.58.64.94 1.46.94 2.47 0 3.54-2.15 4.31-4.2 4.54.33.29.62.85.62 1.71v2.56c0 .25.17.54.63.45A9.2 9.2 0 0 0 12 2.8Z" />
    ),
    cloud: <path d="M7 18h11a4 4 0 0 0 .55-7.96A6.5 6.5 0 0 0 6.2 8.55 4.75 4.75 0 0 0 7 18Z" />,
    report: (
      <>
        <path d="M6 3h9l4 4v14H6V3Z" />
        <path d="M14 3v5h5M9 17v-4m3 4V9m3 8v-6" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill={name === "github" ? "currentColor" : "none"}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090a0b] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(201,161,75,0.12),transparent_38%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-12 lg:py-8">
        <header className="flex items-center justify-between border-b border-white/8 pb-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center border border-[#c9a14b]/50 bg-[#c9a14b]/10 text-sm font-bold tracking-wider text-[#e6c775]">
              SC
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#c9a14b]">
                S.C. Unlimited
              </p>
              <p className="mt-1 text-lg font-semibold tracking-wide text-white">SC Command</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
            Secure connection
          </div>
        </header>

        <section className="pb-8 pt-10 sm:pt-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#c9a14b]">
            Command overview
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Executive Operations Center
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">
            Centralized intelligence, infrastructure, and operational control.
          </p>
        </section>

        <section aria-label="Key performance indicators" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="group border border-white/8 bg-[#111315] p-5 transition-colors hover:border-[#c9a14b]/35"
            >
              <div className="mb-7 flex items-start justify-between">
                <p className="text-xs font-medium uppercase tracking-[0.13em] text-zinc-500">
                  {metric.label}
                </p>
                <span className="text-[#c9a14b]">
                  <Icon name={metric.icon} />
                </span>
              </div>
              <p className="text-3xl font-semibold tracking-tight text-zinc-100">{metric.value}</p>
              <div className="mt-3 flex items-center gap-2 text-xs text-zinc-500">
                <span className="h-1 w-1 rounded-full bg-[#c9a14b]" />
                {metric.detail}
              </div>
            </article>
          ))}
        </section>

        <section className="py-9 sm:py-11">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">Quick access</p>
              <h2 className="mt-2 text-xl font-semibold text-zinc-200">Command Modules</h2>
            </div>
            <p className="hidden text-xs text-zinc-600 sm:block">Select a module to continue</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {actions.map((action) => (
              <button
                key={action.label}
                type="button"
                className="group flex min-h-32 cursor-pointer flex-col items-start justify-between border border-white/8 bg-[#111315] p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#c9a14b]/60 hover:bg-[#151513] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a14b]"
              >
                <span className="flex w-full items-start justify-between text-[#c9a14b]">
                  <Icon name={action.icon} className="h-6 w-6" />
                  <span className="text-lg text-zinc-700 transition-colors group-hover:text-[#c9a14b]">↗</span>
                </span>
                <span>
                  <span className="block text-base font-semibold text-zinc-200">{action.label}</span>
                  <span className="mt-1 block text-xs text-zinc-500">{action.description}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-auto border border-white/8 bg-[#0e1011]">
          <div className="flex items-center justify-between border-b border-white/8 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-300">System Status</h2>
            </div>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-600">Live monitor</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {systems.map((system, index) => (
              <div
                key={system.name}
                className={`flex items-center justify-between px-5 py-4 sm:px-6 ${
                  index > 0 ? "border-t border-white/8 sm:border-t-0" : ""
                } ${index % 2 === 1 ? "sm:border-l" : ""} ${index > 1 ? "lg:border-l" : ""} border-white/8`}
              >
                <span className="text-sm text-zinc-500">{system.name}</span>
                <span
                  className={`flex items-center gap-2 text-xs font-semibold ${
                    system.sprint ? "tracking-[0.2em] text-[#d8b968]" : "text-emerald-400"
                  }`}
                >
                  {!system.sprint && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                  {system.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex items-center justify-between pt-5 text-[10px] uppercase tracking-[0.18em] text-zinc-700">
          <span>SC Command / Operations</span>
          <span>© 2026 S.C. Unlimited</span>
        </footer>
      </div>
    </main>
  );
}
