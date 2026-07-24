"use client";

import { useState } from "react";
import type { GenerateRequest } from "@/lib/types";

const EXPERIENCE_OPTIONS: { value: GenerateRequest["experience"]; label: string }[] = [
  { value: "new", label: "Starting fresh" },
  { value: "some", label: "Some exposure" },
  { value: "returning", label: "Coming back to it" },
];

const PACE_OPTIONS: { value: GenerateRequest["pace"]; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "steady", label: "Steady" },
  { value: "intensive", label: "Intensive" },
];

export default function PathwayForm({
  onSubmit,
  loading,
}: {
  onSubmit: (req: GenerateRequest) => void;
  loading: boolean;
}) {
  const [goal, setGoal] = useState("");
  const [experience, setExperience] = useState<GenerateRequest["experience"]>("new");
  const [pace, setPace] = useState<GenerateRequest["pace"]>("steady");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!goal.trim() || loading) return;
    onSubmit({ goal: goal.trim(), experience, pace });
  }

  return (
    <form
      id="plot-route"
      onSubmit={handleSubmit}
      className="field-card flex flex-col gap-6 rounded-sm p-6 sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="goal" className="field-label">
          [ Destination ] What do you want to learn?
        </label>
        <input
          id="goal"
          name="goal"
          type="text"
          required
          maxLength={300}
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g. Build and ship a full-stack web app"
          className="display border-b border-[var(--line)] bg-transparent pb-3 text-lg text-[var(--ink)] outline-none placeholder:text-[var(--ink-soft)]/50 focus-visible:border-[var(--trail)] sm:text-xl"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="field-label">[ Starting point ] Where are you now?</span>
        <div className="flex flex-wrap gap-2">
          {EXPERIENCE_OPTIONS.map((opt) => (
            <button
              type="button"
              key={opt.value}
              onClick={() => setExperience(opt.value)}
              data-active={experience === opt.value}
              className="pill rounded-full px-3 py-1.5 text-[var(--ink-soft)] transition-colors"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="field-label">[ Pace ] How much ground can you cover?</span>
        <div className="flex flex-wrap gap-2">
          {PACE_OPTIONS.map((opt) => (
            <button
              type="button"
              key={opt.value}
              onClick={() => setPace(opt.value)}
              data-active={pace === opt.value}
              className="pill rounded-full px-3 py-1.5 text-[var(--ink-soft)] transition-colors"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !goal.trim()}
        className="btn-trailhead mt-2 flex w-fit items-center gap-2 rounded-sm px-5 py-3"
      >
        {loading ? "Plotting your route…" : "Plot my pathway →"}
      </button>
    </form>
  );
}
