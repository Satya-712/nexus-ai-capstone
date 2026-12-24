"use client";

import { useEffect, useState } from "react";

type HealthData = {
  status: string;
  application: string;
  framework: string;
  timestamp: string;
};

export default function HealthPage() {
  const [data, setData] = useState<HealthData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/health")
      .then((response) => {
        if (!response.ok) throw new Error("Health check failed");
        return response.json();
      })
      .then(setData)
      .catch(() => setError("Unable to connect to health API"));
  }, []);

  return (
    <main className="min-h-screen bg-[#090d16] px-6 py-12 text-zinc-100">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm text-indigo-300">SYSTEM / HEALTH CHECK</p>
        <h1 className="mt-3 text-3xl font-bold">System Health</h1>
        <p className="mt-2 text-zinc-400">Live status of your NEXUS AI application.</p>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#111827] p-6">
          {data ? (
            <>
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <h2 className="text-xl font-semibold text-emerald-300">System Healthy</h2>
              </div>
              <div className="mt-7 space-y-5">
                <div>
                  <p className="text-xs text-zinc-500">APPLICATION</p>
                  <p className="mt-1">{data.application}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">STATUS</p>
                  <p className="mt-1">{data.status}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">FRAMEWORK</p>
                  <p className="mt-1">{data.framework}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">LAST CHECKED</p>
                  <p className="mt-1 break-all text-sm">{data.timestamp}</p>
                </div>
              </div>
            </>
          ) : error ? (
            <p className="text-red-400">{error}</p>
          ) : (
            <p className="text-zinc-400">Checking system health...</p>
          )}
        </section>
      </div>
    </main>
  );
}
