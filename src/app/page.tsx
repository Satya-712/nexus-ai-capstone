
import Link from "next/link";

const navigation = [
  { label: "Dashboard", href: "/", icon: "◫", active: true },
  { label: "Applications", href: "/applications", icon: "▤" },
  { label: "AI Resume Matcher", href: "/ai-matcher", icon: "✦" },
  { label: "Analytics", href: "/analytics", icon: "▥" },
  { label: "Settings", href: "/settings", icon: "⚙" },
];

const stats = [
  { label: "Total Applications", value: "24", change: "+12% this month", icon: "▤" },
  { label: "In Progress", value: "08", change: "Across 4 stages", icon: "◷" },
  { label: "Interviews", value: "05", change: "+2 this week", icon: "▣" },
  { label: "Offers Received", value: "02", change: "Keep it going!", icon: "✦" },
];

const applications = [
  { company: "Google", role: "AI/ML Intern", date: "Dec 22, 2026", status: "Interview", initials: "G", color: "bg-blue-500/15 text-blue-300" },
  { company: "Microsoft", role: "Data Science Intern", date: "Dec 20, 2026", status: "Applied", initials: "M", color: "bg-sky-500/15 text-sky-300" },
  { company: "Amazon", role: "Data Scientist Intern", date: "Dec 18, 2026", status: "Under Review", initials: "A", color: "bg-orange-500/15 text-orange-300" },
  { company: "Adobe", role: "Software Engineer Intern", date: "Dec 16, 2026", status: "Saved", initials: "A", color: "bg-red-500/15 text-red-300" },
];

function Status({ value }: { value: string }) {
  const styles: Record<string, string> = {
    Interview: "bg-emerald-400/10 text-emerald-300",
    Applied: "bg-blue-400/10 text-blue-300",
    "Under Review": "bg-amber-400/10 text-amber-300",
    Saved: "bg-zinc-700/60 text-zinc-300",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[value]}`}>
      {value}
    </span>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090d16] text-zinc-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-white/[0.07] bg-[#0c1220] px-5 py-7 md:flex md:flex-col">
          <Link href="/" className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-xl font-bold shadow-lg shadow-indigo-500/20">N</div>
            <div>
              <p className="text-lg font-bold tracking-wide">NEXUS <span className="text-indigo-400">AI</span></p>
              <p className="text-[10px] tracking-[0.22em] text-zinc-500">CAREER WORKSPACE</p>
            </div>
          </Link>

          <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.2em] text-zinc-500">WORKSPACE</p>
          <nav className="space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  item.active
                    ? "bg-indigo-500/15 font-semibold text-indigo-300 ring-1 ring-indigo-400/20"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl border border-indigo-400/15 bg-indigo-500/[0.08] p-4">
            <p className="text-sm font-semibold">Your next opportunity awaits.</p>
            <p className="mt-2 text-xs leading-5 text-zinc-400">Stay consistent. Track every step of your career journey.</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-indigo-400" />
            </div>
            <p className="mt-2 text-[10px] text-zinc-500">Your workspace is taking shape</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5 sm:px-8">
            <div>
              <p className="text-xs text-zinc-500">WORKSPACE / OVERVIEW</p>
              <h1 className="mt-1 text-xl font-semibold sm:text-2xl">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300 sm:inline-flex">● System operational</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#202a3c] text-sm font-semibold">S</div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
            <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-medium text-indigo-300">YOUR CAREER JOURNEY</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Stay focused. <span className="text-zinc-500">Move forward.</span></h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">A clear view of your applications, progress, and the opportunities ahead.</p>
              </div>
              <Link href="/applications" className="inline-flex w-fit items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400">
                + View applications
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/[0.07] bg-[#111827] p-5 transition hover:border-indigo-400/30">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-zinc-400">{stat.label}</p>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-400/10 text-lg text-indigo-300">{stat.icon}</span>
                  </div>
                  <p className="mt-5 text-3xl font-bold tracking-tight">{stat.value}</p>
                  <p className="mt-2 text-xs text-zinc-500">{stat.change}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
              <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111827]">
                <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5">
                  <div>
                    <h3 className="font-semibold">Recent applications</h3>
                    <p className="mt-1 text-xs text-zinc-500">Your latest career activity</p>
                  </div>
                  <Link href="/applications" className="text-xs font-medium text-indigo-300 hover:text-indigo-200">View all →</Link>
                </div>
                <div className="divide-y divide-white/[0.06]">
                  {applications.map((app) => (
                    <div key={app.company} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold ${app.color}`}>{app.initials}</div>
                        <div>
                          <p className="text-sm font-semibold">{app.company}</p>
                          <p className="mt-1 text-xs text-zinc-500">{app.role} · {app.date}</p>
                        </div>
                      </div>
                      <Status value={app.status} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#111827] p-5">
                <h3 className="font-semibold">Application activity</h3>
                <p className="mt-1 text-xs text-zinc-500">A snapshot of your current pipeline</p>
                <div className="mt-7 space-y-5">
                  {[
                    { label: "Applied", count: "12", width: "75%", color: "bg-indigo-400" },
                    { label: "Interview", count: "05", width: "42%", color: "bg-emerald-400" },
                    { label: "Under review", count: "04", width: "32%", color: "bg-amber-400" },
                    { label: "Saved", count: "03", width: "24%", color: "bg-sky-400" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-zinc-400">{item.label}</span>
                        <span className="font-semibold text-zinc-200">{item.count}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                        <div className={`h-full rounded-full ${item.color}`} style={{ width: item.width }} />
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/analytics" className="mt-8 block rounded-xl border border-white/10 px-4 py-3 text-center text-xs font-medium text-zinc-300 transition hover:bg-white/5">Explore analytics →</Link>
              </div>
            </div>

            <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-5 text-xs text-zinc-600 sm:flex-row">
              <p>© 2026 NEXUS AI. Your career, organized.</p>
              <p>Built with Next.js · Tailwind CSS</p>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
