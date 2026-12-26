"use client";

import { EndpointPanel } from "@/components/EndpointPanel";
import { OpportunityList } from "@/components/OpportunityList";
import type { Opportunity } from "@/lib/types";

export function FeedPanel() {
  // Assumes a plain list. The /recs/feed shape (reasons, eligibility) is not agreed yet.
  return (
    <EndpointPanel<Opportunity[]> path="/recs/feed" expects="Ranked opportunities">
      {(items) => <OpportunityList items={items} />}
    </EndpointPanel>
  );
}
