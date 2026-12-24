export default function AnalyticsPage() {
  const metrics = [
    { label: "Total Applications", value: "24", detail: "All tracked opportunities" },
    { label: "Interview Rate", value: "20.8%", detail: "5 interviews from 24 applications" },
    { label: "Offer Rate", value: "8.3%", detail: "2 offers received" },
  ];

  const stages = [
    { label: "Applied", value: 12, width: "100%" },
    { label: "Interview", value: 5, width: "42%" },
    { label: "Under Review", value: 4, width: "33%" },
    { label: "Saved", value: 3, width: "25%" },
  ];

  return (
    <main className="min-h-screen bg-[#090d16] px-6 py-10 text-zinc-100 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm text-indigo-300">WORKSPACE / ANALYTICS</p>
        <h1 className="mt-3 text-3xl font-bold">Analytics</h1>
        <p className="mt-2 text-zinc-400">Understand your job search progress.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-white/10 bg-[#111827] p-6">
              <p className="text-sm text-zinc-400">{metric.label}</p>
              <p className="mt-4 text-3xl font-bold">{metric.value}</p>
              <p className="mt-2 text-xs text-zinc-500">{metric.detail}</p>
            </div>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#111827] p-6">
          <h2 className="text-lg font-semibold">Application pipeline</h2>
          <p className="mt-1 text-sm text-zinc-500">Applications grouped by status</p>
          <div className="mt-8 space-y-6">
            {stages.map((stage) => (
              <div key={stage.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-zinc-300">{stage.label}</span>
                  <span className="font-semibold">{stage.value}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-indigo-400" style={{ width: stage.width }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
