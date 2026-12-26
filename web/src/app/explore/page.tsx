import type { Metadata } from "next";
import { Suspense } from "react";

import { AppShell } from "@/components/AppShell";
import { Explore } from "./Explore";

export const metadata: Metadata = { title: "Explore" };

export default function ExplorePage() {
  return (
    <AppShell title="Explore" intro="Every published job, internship and hackathon.">
      <Suspense fallback={<p role="status">Loading filters…</p>}>
        <Explore />
      </Suspense>
    </AppShell>
  );
}
