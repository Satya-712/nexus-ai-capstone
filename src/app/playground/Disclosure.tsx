
"use client";

import { useState } from "react";

export default function Disclosure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="w-full max-w-xl rounded-xl border border-gray-700 bg-gray-900 p-6 text-white">
      <h2 className="mb-4 text-xl font-semibold">
        Accessible Disclosure
      </h2>

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="disclosure-panel"
        onClick={() => setIsOpen((previous) => !previous)}
        className="flex w-full items-center justify-between rounded-lg bg-gray-800 p-4 text-left hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span>What is NEXUS AI?</span>
        <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
      </button>

      <div
        id="disclosure-panel"
        hidden={!isOpen}
        className="p-4 text-gray-300"
      >
        NEXUS AI is an accessible AI-powered job application tracking platform.
      </div>
    </section>
  );
}
