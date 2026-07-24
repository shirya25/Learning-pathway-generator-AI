import type { Waypoint } from "@/lib/types";

const TIER_LABEL: Record<Waypoint["tier"], string> = {
  foundation: "Foundation",
  core: "Core",
  advanced: "Advanced",
  mastery: "Mastery",
};

const TIER_MARK: Record<Waypoint["tier"], string> = {
  foundation: "○",
  core: "◐",
  advanced: "◑",
  mastery: "●",
};

export default function WaypointCard({
  index,
  waypoint,
  align,
}: {
  index: number;
  waypoint: Waypoint;
  align: "left" | "right";
}) {
  return (
    <div
      className={`waypoint-enter relative flex flex-col gap-3 rounded-sm border border-[var(--line)] bg-[var(--paper-raised)] p-5 sm:p-6 md:w-[calc(50%-2.5rem)] ${
        align === "right" ? "md:ml-auto" : ""
      }`}
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="field-label">
          Waypoint {String(index + 1).padStart(2, "0")}
        </span>
        <span className={`field-label tier-${waypoint.tier}`}>
          {TIER_MARK[waypoint.tier]} {TIER_LABEL[waypoint.tier]}
        </span>
      </div>

      <h3 className="display text-xl leading-snug text-[var(--ink)] sm:text-2xl">
        {waypoint.title}
      </h3>

      <p className="text-[15px] leading-relaxed text-[var(--ink-soft)]">
        {waypoint.summary}
      </p>

      <div className="mt-1 flex items-center gap-2">
        <span className="pill rounded-full px-2.5 py-1 text-[var(--ink-soft)]">
          {waypoint.estimate}
        </span>
      </div>

      {waypoint.resources.length > 0 && (
        <ul className="mt-1 flex flex-col gap-1.5 border-t border-dashed border-[var(--line)] pt-3">
          {waypoint.resources.map((resource, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-[var(--ink-soft)]"
            >
              <span aria-hidden className="mt-[3px] font-mono text-xs text-[var(--contour)]">
                ↳
              </span>
              <span>{resource}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
