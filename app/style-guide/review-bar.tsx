"use client";

import { ChevronDown } from "lucide-react";

const sections = {
  preview: "Homepage hero",
  disciplines: "Disciplines",
  clubs: "Clubs & classes",
  timetable: "Timetable",
  colours: "Colour",
  layout: "Layout & motion",
  typography: "Typography",
  actions: "Buttons & links",
  controls: "Forms & messages",
};

export function ReviewBar() {
  return (
    <div className="review-bar">
      <div className="wrap">
        <span>Style guide</span>
        <details
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              event.currentTarget.open = false;
          }}
        >
          <summary>
            Sections <ChevronDown size={16} aria-hidden />
          </summary>
          <nav aria-label="Style guide sections">
            {Object.entries(sections).map(([id, title]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => {
                  event.currentTarget.closest("details")!.open = false;
                }}
              >
                {title}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </div>
  );
}
