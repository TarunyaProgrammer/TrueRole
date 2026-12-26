import type { Metadata } from "next";

import { AppShell } from "@/components/AppShell";
import { OutcomeChoices } from "./OutcomeChoices";

export const metadata: Metadata = { title: "Update status", robots: { index: false } };

export default function OutcomePage() {
  return (
    <AppShell title="What happened?" intro="A reminder link opens this page. One tap, then done.">
      <OutcomeChoices />
    </AppShell>
  );
}
