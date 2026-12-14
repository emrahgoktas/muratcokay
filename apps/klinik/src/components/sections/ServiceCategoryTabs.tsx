"use client";

import { Children, useState, type ReactNode } from "react";

type ServiceTab = {
  id: string;
  label: string;
};

export function ServiceCategoryTabs({
  label,
  tabs,
  children,
}: {
  label: string;
  tabs: readonly ServiceTab[];
  children: ReactNode;
}) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const panels = Children.toArray(children);

  return (
    <section className="mt-16" aria-labelledby="all-services-title">
      <h3 id="all-services-title" className="sr-only">
        {label}
      </h3>
      <div
        role="tablist"
        aria-label={label}
        className="flex w-full max-w-full flex-wrap rounded-xl border border-[var(--gold)]/35 bg-background p-1 shadow-sm"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`services-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`services-panel-${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring sm:px-6 ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-mutedText hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {panels.map((panel, index) => {
        const tab = tabs[index];
        if (!tab) return null;
        const isActive = tab.id === activeId;

        return (
          <div
            key={tab.id}
            id={`services-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`services-tab-${tab.id}`}
            hidden={!isActive}
          >
            {panel}
          </div>
        );
      })}
    </section>
  );
}
