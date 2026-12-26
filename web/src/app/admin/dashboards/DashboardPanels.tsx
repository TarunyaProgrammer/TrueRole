"use client";

import { EndpointPanel } from "@/components/EndpointPanel";

// Dashboard names are proposals for GET /ops/dashboards/{name}.
const DASHBOARDS = [
  ["collection", "Collection health"],
  ["quality", "Listing quality"],
  ["signups", "Sign-ups"],
  ["recommendations", "Recommendation performance"],
  ["outcomes", "Application outcomes"],
];

export function DashboardPanels() {
  return (
    <div className="grid">
      {DASHBOARDS.map(([name, title]) => (
        <EndpointPanel key={name} path={`/ops/dashboards/${name}`} expects={title} />
      ))}
    </div>
  );
}
