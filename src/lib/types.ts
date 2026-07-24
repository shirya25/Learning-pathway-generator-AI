export type Tier = "foundation" | "core" | "advanced" | "mastery";

export interface Waypoint {
  title: string;
  summary: string;
  estimate: string;
  tier: Tier;
  resources: string[];
}

export interface Pathway {
  goal: string;
  overview: string;
  totalEstimate: string;
  waypoints: Waypoint[];
}

export interface GenerateRequest {
  goal: string;
  experience: "new" | "some" | "returning";
  pace: "light" | "steady" | "intensive";
}
