import { NextRequest, NextResponse } from "next/server";
import type { GenerateRequest, Pathway } from "@/lib/types";

export const runtime = "nodejs";

const PACE_LABEL: Record<GenerateRequest["pace"], string> = {
  light: "light pace, a few short sessions a week",
  steady: "steady pace, roughly an hour most days",
  intensive: "intensive pace, several focused hours a day",
};

const EXPERIENCE_LABEL: Record<GenerateRequest["experience"], string> = {
  new: "brand new to this subject",
  some: "has some prior exposure but no solid foundation",
  returning: "returning after time away and needs a refresher before advancing",
};

function buildPrompt(input: GenerateRequest): string {
  return `You are a curriculum designer who plots learning journeys the way a cartographer plots trail routes: clear waypoints, realistic distances, no wasted steps.

Design a learning pathway for this goal: "${input.goal}"

Learner context:
- Experience level: ${EXPERIENCE_LABEL[input.experience]}
- Available pace: ${PACE_LABEL[input.pace]}

Return 5 to 7 waypoints that move from foundation to mastery. Each waypoint should be a concrete, checkable milestone, not a vague topic. Resources should be specific and realistic (name real books, docs, courses, or project types), 2 to 4 per waypoint.

Respond with ONLY raw JSON, no markdown fences, no commentary, matching exactly this shape:
{
  "goal": string,
  "overview": string (1-2 sentences framing the route),
  "totalEstimate": string (e.g. "about 10-14 weeks"),
  "waypoints": [
    {
      "title": string,
      "summary": string (1-2 sentences, what the learner can do after this waypoint),
      "estimate": string (e.g. "1-2 weeks"),
      "tier": "foundation" | "core" | "advanced" | "mastery",
      "resources": string[]
    }
  ]
}`;
}

function extractJson(text: string): string {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) return fenced[1].trim();
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    return text.slice(start, end + 1);
  }
  return text.trim();
}

export async function POST(req: NextRequest) {
  let body: GenerateRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const goal = (body.goal || "").trim();
  if (!goal) {
    return NextResponse.json({ error: "A learning goal is required." }, { status: 400 });
  }
  if (goal.length > 300) {
    return NextResponse.json({ error: "Goal is too long. Keep it under 300 characters." }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server is missing GEMINI_API_KEY. Add it in your Vercel project's environment variables." },
      { status: 500 }
    );
  }

  const experience = ["new", "some", "returning"].includes(body.experience) ? body.experience : "new";
  const pace = ["light", "steady", "intensive"].includes(body.pace) ? body.pace : "steady";

  const model = "gemini-3.6-flash";

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: buildPrompt({ goal, experience, pace }) }],
            },
          ],
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 4096,          // was 2000 — give room for thinking + the JSON
            responseMimeType: "application/json",
            thinkingConfig: { thinkingLevel: "low" },   // new — keeps thinking short for this simple task
            },
        }),
      }
    );

    if (!response.ok) {
      const detail = await response.text();
      console.error("Gemini API error:", response.status, detail);
      return NextResponse.json(
        { error: "The pathway generator is temporarily unavailable. Try again shortly." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const text: string =
      data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text || "")
        .filter(Boolean)
        .join("\n") ?? "";

    if (!text) {
      const blockReason = data?.promptFeedback?.blockReason;
      console.error("Gemini returned no text.", blockReason, JSON.stringify(data));
      return NextResponse.json(
        { error: "The generator didn't return a route. Try rephrasing your goal." },
        { status: 502 }
      );
    }

    let parsed: Pathway;
    try {
      parsed = JSON.parse(extractJson(text));
    } catch (err) {
      console.error("Failed to parse model output as JSON:", err, text);
      return NextResponse.json(
        { error: "The generator returned something unreadable. Try rephrasing your goal." },
        { status: 502 }
      );
    }

    if (!Array.isArray(parsed.waypoints) || parsed.waypoints.length === 0) {
      return NextResponse.json(
        { error: "The generator didn't return any waypoints. Try again." },
        { status: 502 }
      );
    }

    return NextResponse.json(parsed satisfies Pathway);
  } catch (err) {
    console.error("Unexpected error generating pathway:", err);
    return NextResponse.json({ error: "Something went wrong. Try again." }, { status: 500 });
  }
}
