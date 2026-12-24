
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

type AnalysisResult = {
  matchScore: number;
  summary: string;
  matchingSkills: string[];
  missingSkills: string[];
  improvements: string[];
};

export default function AIMatcherPage() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jobDescription }),
      });

      const data: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof data === "object" &&
          data !== null &&
          "error" in data &&
          typeof data.error === "string"
            ? data.error
            : "Analysis failed. Please try again.";

        throw new Error(message);
      }

      setResult(data as AnalysisResult);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#090d16] px-5 py-8 text-zinc-100 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-sm text-indigo-300 hover:text-indigo-200"
        >
          ← Back to Dashboard
        </Link>

        <header className="mb-8 mt-8">
          <p className="text-sm font-semibold tracking-wider text-indigo-300">
            NEXUS AI / INTELLIGENCE
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            AI Resume Matcher
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Compare your resume with a job description and discover your
            strengths, skill gaps, and improvement opportunities using Gemini AI.
          </p>
        </header>

        <form onSubmit={handleAnalyze} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-white/10 bg-[#111827] p-5">
              <label
                htmlFor="resume"
                className="text-sm font-semibold"
              >
                Your Resume
              </label>
              <p className="mb-3 mt-1 text-xs text-zinc-500">
                Paste your resume text (maximum 15,000 characters).
              </p>
              <textarea
                id="resume"
                value={resume}
                onChange={(event) => setResume(event.target.value)}
                maxLength={15000}
                required
                rows={14}
                placeholder="Paste your resume content here..."
                className="w-full resize-y rounded-xl border border-white/10 bg-[#090d16] p-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
              />
              <p className="mt-2 text-right text-xs text-zinc-500">
                {resume.length}/15,000
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#111827] p-5">
              <label
                htmlFor="jobDescription"
                className="text-sm font-semibold"
              >
                Job Description
              </label>
              <p className="mb-3 mt-1 text-xs text-zinc-500">
                Paste the target role requirements (maximum 10,000 characters).
              </p>
              <textarea
                id="jobDescription"
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                maxLength={10000}
                required
                rows={14}
                placeholder="Paste the job description here..."
                className="w-full resize-y rounded-xl border border-white/10 bg-[#090d16] p-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
              />
              <p className="mt-2 text-right text-xs text-zinc-500">
                {jobDescription.length}/10,000
              </p>
            </section>
          </div>

          <button
            type="submit"
            disabled={loading || !resume.trim() || !jobDescription.trim()}
            className="w-full rounded-xl bg-indigo-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {loading ? "Analyzing with Gemini AI..." : "✦ Analyze Resume"}
          </button>
        </form>

        <div aria-live="polite" className="mt-8">
          {loading && (
            <p className="rounded-xl border border-indigo-400/20 bg-indigo-400/10 p-4 text-sm text-indigo-200">
              Gemini AI is analyzing your resume. Please wait...
            </p>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-300"
            >
              {error}
            </div>
          )}
        </div>

        {result && (
          <section
            aria-labelledby="results-heading"
            className="mt-8 space-y-6"
          >
            <h2 id="results-heading" className="text-2xl font-bold">
              Analysis Results
            </h2>

            <div className="rounded-2xl border border-indigo-400/20 bg-[#111827] p-6">
              <p className="text-sm text-zinc-400">Resume Match Score</p>
              <p className="mt-2 text-5xl font-bold text-indigo-300">
                {result.matchScore}%
              </p>
              <p className="mt-4 leading-7 text-zinc-300">
                {result.summary}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <ResultList
                title="Matching Skills"
                items={result.matchingSkills}
                color="text-emerald-300"
              />
              <ResultList
                title="Missing Skills"
                items={result.missingSkills}
                color="text-amber-300"
              />
            </div>

            <ResultList
              title="Improvement Suggestions"
              items={result.improvements}
              color="text-indigo-300"
            />

            <p className="text-xs leading-5 text-zinc-500">
              AI-generated analysis is an estimate, not a hiring decision.
              Verify suggestions against the original job requirements.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}

function ResultList({
  title,
  items,
  color,
}: {
  title: string;
  items: string[];
  color: string;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#111827] p-5">
      <h3 className={`font-semibold ${color}`}>{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item, index) => (
          <li
            key={`${title}-${index}`}
            className="flex gap-3 text-sm leading-6 text-zinc-300"
          >
            <span aria-hidden="true" className={color}>•</span>
            {item}
          </li>
        ))}
      </ul>
      {items.length === 0 && (
        <p className="mt-3 text-sm text-zinc-500">No items returned.</p>
      )}
    </section>
  );
}
