import type { Metadata } from "next";

import { AppShell } from "@/components/AppShell";
import { StatusTable } from "./StatusTable";

export const metadata: Metadata = { title: "Build status" };

export default function StatusPage() {
  return (
    <AppShell title="Build status" intro="Asked of the running backend each time this page loads.">
      <StatusTable />
    </AppShell>
  );
}
