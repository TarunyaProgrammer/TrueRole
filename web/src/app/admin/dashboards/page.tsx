// Owner: Dev 1. Operational dashboards (Week 4).
import type { Metadata } from "next";

import { AppShell } from "@/components/AppShell";
import { DashboardPanels } from "./DashboardPanels";

export const metadata: Metadata = { title: "Dashboards" };

export default function DashboardsPage() {
  return (
    <AppShell title="Dashboards" intro="Totals across students. Never one student's data.">
      <DashboardPanels />
    </AppShell>
  );
}
