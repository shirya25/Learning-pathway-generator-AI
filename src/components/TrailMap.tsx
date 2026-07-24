import type { Pathway } from "@/lib/types";
import WaypointCard from "./WaypointCard";

export default function TrailMap({ pathway }: { pathway: Pathway }) {
  const count = pathway.waypoints.length;

  return (
    <section aria-label="Generated learning pathway" className="relative">
      <div className="mb-8 flex flex-col gap-2 border-b border-[var(--line)] pb-6">
        <span className="eyebrow">Route plotted</span>
        <h2 className="display text-2xl text-[var(--ink)] sm:text-3xl">
          {pathway.goal}
        </h2>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--ink-soft)]">
          {pathway.overview}
        </p>
        <span className="pill mt-1 inline-flex w-fit items-center rounded-full px-3 py-1 text-[var(--ink-soft)]">
          Total distance: {pathway.totalEstimate}
        </span>
      </div>

      <div className="relative">
        {/* Winding trail spine, hidden on small screens where cards stack in one column */}
        <svg
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-24 -translate-x-1/2 md:block"
          viewBox="0 0 100 800"
          preserveAspectRatio="none"
        >
          <path
            d="M50,0 C10,80 90,160 50,240 C10,320 90,400 50,480 C10,560 90,640 50,720 C20,760 50,780 50,800"
            fill="none"
            stroke="var(--contour)"
            strokeWidth="2"
            strokeDasharray="2 10"
            strokeLinecap="round"
            className="trail-path"
            style={{ strokeDasharray: "10 10", animation: "none", opacity: 0.6 }}
          />
        </svg>

        <div className="flex flex-col gap-8 md:gap-10">
          {pathway.waypoints.map((wp, i) => (
            <div key={i} className="relative">
              <span
                aria-hidden
                className="absolute left-1/2 top-6 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--paper)] bg-[var(--trail)] md:block"
                style={{ boxShadow: "0 0 0 1px var(--contour)" }}
              />
              <WaypointCard
                index={i}
                waypoint={wp}
                align={i % 2 === 0 ? "left" : "right"}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3 border-t border-dashed border-[var(--line)] pt-6">
          <span className="text-lg" aria-hidden>
            ⛳
          </span>
          <p className="text-sm text-[var(--ink-soft)]">
            {count} waypoints charted. Mastery is the destination, not a finish
            line, plan to circle back and go deeper wherever it counts.
          </p>
        </div>
      </div>
    </section>
  );
}
