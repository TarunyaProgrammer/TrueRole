import type { Metadata } from "next";
import { Suspense } from "react";

import { AppShell } from "@/components/AppShell";
import { Detail } from "./Detail";

export const metadata: Metadata = { title: "Opportunity" };

export default function OpportunityPage({ params }: PageProps<"/opportunities/[id]">) {
  return (
    <AppShell title="Opportunity" intro="Apply on the official site, then tell us if you did.">
      <Suspense fallback={<p role="status">Loading…</p>}>
        {params.then(({ id }) => (
          <Detail id={id} />
        ))}
      </Suspense>
    </AppShell>
  );
}
