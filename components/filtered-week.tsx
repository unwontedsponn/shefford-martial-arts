"use client";

import { useState, type ReactNode } from "react";
import { weekdays } from "@/types";

type Row = {
  id: string;
  day: (typeof weekdays)[number];
  discipline: string;
  town: string;
  link: ReactNode;
};

export function FilteredWeek({
  rows,
  example,
}: {
  rows: Row[];
  example: boolean;
}) {
  const [discipline, setDiscipline] = useState("");
  const [town, setTown] = useState("");
  const disciplines = [...new Set(rows.map((row) => row.discipline))].sort();
  const towns = [...new Set(rows.map((row) => row.town))].sort();
  const results = rows.filter(
    (row) =>
      (!discipline || row.discipline === discipline) &&
      (!town || row.town === town),
  );
  const Day = example ? "h3" : "h2";
  return (
    <div className="space-y-8">
      {(disciplines.length > 1 || towns.length > 1) && (
        <div className="space-y-4">
          <div className="filters">
            {disciplines.length > 1 && (
              <label className="field">
                Discipline
                <select
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                >
                  <option value="">All disciplines</option>
                  {disciplines.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
            )}
            {towns.length > 1 && (
              <label className="field">
                Location
                <select value={town} onChange={(e) => setTown(e.target.value)}>
                  <option value="">All locations</option>
                  {towns.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
            )}
            <button
              type="button"
              className="action secondary"
              onClick={() => {
                setDiscipline("");
                setTown("");
              }}
            >
              Clear filters
            </button>
          </div>
          <p role="status" className="support">
            {results.length
              ? results.length + (results.length === 1 ? " class" : " classes")
              : "No classes match. Try another location or clear the filters."}
          </p>
        </div>
      )}
      {weekdays.map((day) => {
        const entries = results.filter((row) => row.day === day);
        if (!entries.length) return null;
        return (
          <section key={day}>
            <Day className="subheading mb-3 text-accent">{day}</Day>
            <ul className="week">
              {entries.map((row) => (
                <li key={row.id}>{row.link}</li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
