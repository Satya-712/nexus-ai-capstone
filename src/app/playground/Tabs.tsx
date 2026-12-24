
"use client";

import { useState } from "react";

const tabs = [
  {
    id: "overview",
    label: "Overview",
    content: "Welcome to the Overview tab. This section introduces the application.",
  },
  {
    id: "features",
    label: "Features",
    content: "Explore accessible components built with React and TypeScript.",
  },
  {
    id: "settings",
    label: "Settings",
    content: "Manage your application preferences and configuration.",
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(0);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex = activeTab;

    if (event.key === "ArrowRight") {
      nextIndex = (activeTab + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (activeTab - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveTab(nextIndex);

    document.getElementById(`tab-${tabs[nextIndex].id}`)?.focus();
  };

  return (
    <section className="w-full max-w-xl rounded-xl border border-gray-700 bg-gray-900 p-6 text-white">
      <h2 className="mb-5 text-xl font-semibold">Accessible Tabs</h2>

      <div
        role="tablist"
        aria-label="Application information"
        className="flex gap-2 border-b border-gray-700"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            onKeyDown={handleKeyDown}
            className={`rounded-t-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              activeTab === index
                ? "border-b-2 border-blue-500 text-blue-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={activeTab !== index}
          tabIndex={0}
          className="pt-5 text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {tab.content}
        </div>
      ))}
    </section>
  );
}
