export default function ApplicationsPage() {
  return (
    <main className="min-h-screen bg-[#090d16] px-6 py-10 text-zinc-100 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm text-indigo-300">WORKSPACE / APPLICATIONS</p>
        <h1 className="mt-3 text-3xl font-bold">My Applications</h1>
        <p className="mt-2 text-zinc-400">
          Track and manage your job applications in one place.
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#111827] p-6">
          <h2 className="text-lg font-semibold">Application workspace</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Your application management workspace is ready.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["Saved", "03"],
              ["Applied", "12"],
              ["Interview", "05"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white/5 p-5">
                <p className="text-sm text-zinc-400">{label}</p>
                <p className="mt-2 text-2xl font-bold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
