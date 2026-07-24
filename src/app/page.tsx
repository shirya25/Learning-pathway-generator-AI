"use client";

import { useState } from "react";
import PathwayForm from "@/components/PathwayForm";
import TrailMap from "@/components/TrailMap";
import type { GenerateRequest, Pathway } from "@/lib/types";

export default function Home() {
  const [pathway, setPathway] = useState<Pathway | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate(req: GenerateRequest) {
    setLoading(true);
    setError(null);
    setPathway(null);
    try {
      const res = await fetch("/api/generate-pathway", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Try again.");
        return;
      }
      setPathway(data as Pathway);
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="field-texture min-h-screen">
      {/* Hero */}
      <section className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-16 pt-16 sm:pt-24 md:flex-row md:items-center md:gap-16">
        <div className="flex flex-1 flex-col gap-6">
          <span className="eyebrow">Waypoint · AI pathway generator</span>
          <h1 className="display text-4xl leading-[1.08] text-[var(--ink)] sm:text-5xl md:text-6xl">
            Name the summit.
            <br />
            We&apos;ll{" "}
            <span className="squiggle-underline text-[var(--trail)]">
              chart the trail
              <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                <path
                  d="M0,8 C20,2 40,12 60,6 C80,0 100,10 120,6 C140,2 160,10 180,6 C190,4 195,6 200,5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </h1>
          <p className="max-w-md text-[17px] leading-relaxed text-[var(--ink-soft)]">
            Tell Waypoint what you&apos;re trying to learn. It plots a route of
            concrete waypoints, from foundation to mastery, with realistic
            timing and resources worth your time.
          </p>
          <a
            href="#plot-route"
            className="btn-trailhead flex w-fit items-center gap-2 rounded-sm px-5 py-3"
          >
            Start plotting ↓
          </a>
        </div>

        <div className="hidden flex-1 items-center justify-center md:flex">
          <svg
            viewBox="0 0 320 320"
            className="h-64 w-64 text-[var(--contour)]"
            aria-hidden
          >
            <circle cx="160" cy="160" r="150" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
            <circle cx="160" cy="160" r="110" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
            <circle cx="160" cy="160" r="70" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
            <line x1="160" y1="10" x2="160" y2="310" stroke="currentColor" strokeWidth="1" opacity="0.35" />
            <line x1="10" y1="160" x2="310" y2="160" stroke="currentColor" strokeWidth="1" opacity="0.35" />
            <path
              d="M160,160 L160,40"
              stroke="var(--trail)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M160,160 L235,205"
              stroke="var(--ochre)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="160" cy="160" r="5" fill="var(--ink)" />
            <text
              x="160"
              y="28"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="11"
              fill="var(--ink)"
            >
              N
            </text>
          </svg>
        </div>
      </section>

      {/* Form */}
      <section className="mx-auto max-w-2xl px-6 pb-20">
        <PathwayForm onSubmit={handleGenerate} loading={loading} />

        {error && (
          <div className="mt-6 rounded-sm border border-[var(--trail)] bg-[var(--paper-raised)] px-4 py-3 text-sm text-[var(--trail)]">
            {error}
          </div>
        )}
      </section>

      {/* Results */}
      {pathway && (
        <section className="mx-auto max-w-4xl px-6 pb-24">
          <TrailMap pathway={pathway} />
        </section>
      )}

      <footer className="border-t border-[var(--line)] px-6 py-8">
        <p className="mx-auto max-w-5xl text-center text-xs text-[var(--ink-soft)]">
          Waypoint generates a starting route, not gospel. Adjust as you go.
        </p>
      </footer>
    </main>
  );
}
