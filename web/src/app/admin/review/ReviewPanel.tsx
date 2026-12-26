"use client";

import { EndpointPanel } from "@/components/EndpointPanel";
import { OpportunityList } from "@/components/OpportunityList";
import type { Opportunity } from "@/lib/types";

export function ReviewPanel() {
  return (
    <EndpointPanel<Opportunity[]> path="/opportunities/review" expects="Listings held for review">
      {(items) => <OpportunityList items={items} />}
    </EndpointPanel>
  );
}
