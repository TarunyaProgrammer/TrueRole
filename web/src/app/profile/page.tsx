import type { Metadata } from "next";

import { AppShell } from "@/components/AppShell";
import { ProfileForm } from "./ProfileForm";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <AppShell title="Profile" intro="Your feed is built from these answers.">
      <ProfileForm />
    </AppShell>
  );
}
