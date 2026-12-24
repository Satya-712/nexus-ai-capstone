
"use client";

import { useState } from "react";
import Modal from "./Modal";
import Tabs from "./Tabs";
import Disclosure from "./Disclosure";

export default function PlaygroundPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center gap-10 bg-gray-950 p-8 text-white">
      <section className="text-center">
        <h1 className="mb-4 text-3xl font-bold">
          Accessible Component Playground
        </h1>

        <p className="mb-6 text-gray-400">
          Test keyboard navigation and focus management.
        </p>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="rounded-lg bg-blue-600 px-6 py-3 hover:bg-blue-700 focus:ring-2 focus:ring-blue-400"
        >
          Open Modal
        </button>

        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Welcome to NEXUS AI"
        >
          <p className="mb-5 text-gray-300">
            Accessible modal built with React and TypeScript.
          </p>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded-lg bg-gray-700 px-4 py-2 focus:ring-2 focus:ring-blue-400"
          >
            Close Modal
          </button>
        </Modal>
      </section>

      <Tabs />
      <Disclosure />
    </main>
  );
}
