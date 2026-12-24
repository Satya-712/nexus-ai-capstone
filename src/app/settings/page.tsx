export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-[#090d16] px-6 py-10 text-zinc-100 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm text-indigo-300">WORKSPACE / SETTINGS</p>
        <h1 className="mt-3 text-3xl font-bold">Settings</h1>
        <p className="mt-2 text-zinc-400">Manage your workspace preferences.</p>

        <section className="mt-8 max-w-2xl rounded-2xl border border-white/10 bg-[#111827] p-6">
          <h2 className="text-lg font-semibold">Workspace information</h2>
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-xs text-zinc-500">APPLICATION NAME</p>
              <p className="mt-2 text-sm font-medium">NEXUS AI</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500">FRAMEWORK</p>
              <p className="mt-2 text-sm font-medium">Next.js 16</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500">STYLING</p>
              <p className="mt-2 text-sm font-medium">Tailwind CSS</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500">PROJECT STATUS</p>
              <span className="mt-2 inline-flex rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">Development</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
