import type { Metadata } from "next";

import { AppShell } from "@/components/AppShell";
import { FeedPanel } from "./FeedPanel";

export const metadata: Metadata = { title: "Feed" };

export default function FeedPage() {
  return (
    <AppShell title="Your feed" intro="Listings you are eligible for, ranked, each with its reason.">
      <FeedPanel />
    </AppShell>
  );
}
