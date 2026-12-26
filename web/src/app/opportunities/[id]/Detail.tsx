"use client";

import { useState } from "react";

import { EndpointPanel } from "@/components/EndpointPanel";
import { formatPay } from "@/components/OpportunityList";
import type { Opportunity } from "@/lib/types";

const day = (value: string | null) => (value ? value.slice(0, 10) : "Unknown");

function facts(item: Opportunity): [string, string][] {
  const common: [string, string][] = [
    ["Location", item.locations.join(", ") || "Unknown"],
    ["Work mode", item.work_mode ?? "Unknown"],
    ["Pay", formatPay(item.compensation)],
    ["Graduation years", item.grad_years?.join(", ") ?? "Unknown"],
  ];
  if (!item.event) return [...common, ["Apply by", day(item.deadline)]];
  return [
    ...common,
    ["Register by", day(item.event.registration_deadline)],
    ["Starts", day(item.event.starts_at)],
    ["Ends", day(item.event.ends_at)],
  ];
}

export function Detail({ id }: { id: string }) {
  const [answer, setAnswer] = useState<"asking" | "yes" | "no" | null>(null);

  return (
    <EndpointPanel<Opportunity>
      path={`/opportunities/${encodeURIComponent(id)}`}
      expects="Listing details (or no listing has this id)"
    >
      {(item) => (
        <article className="detail">
          <h2>{item.title}</h2>
          <p>{item.organization}</p>
          <dl>
            {facts(item).map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {item.description && <p>{item.description}</p>}
          {/^https?:\/\//.test(item.apply_url) && (
            <a
              className="btn"
              href={item.apply_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setAnswer("asking")}
            >
              Apply on the official site
            </a>
          )}
          {answer === "asking" && (
            <div className="ask" role="status">
              <p>Did you apply?</p>
              <button type="button" className="btn btn--quiet" onClick={() => setAnswer("yes")}>
                Yes, I applied
              </button>
              <button type="button" className="btn btn--quiet" onClick={() => setAnswer("no")}>
                Not yet
              </button>
            </div>
          )}
          {answer === "yes" && <p role="status">Not saved. The applications route is not built.</p>}
          {answer === "no" && <p role="status">Nothing marked. Opening a link is not applying.</p>}
        </article>
      )}
    </EndpointPanel>
  );
}
