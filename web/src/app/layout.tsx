import type { Metadata } from "next";
import { Antonio, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const display = Antonio({ variable: "--ff-display", subsets: ["latin"], weight: "700" });
const body = IBM_Plex_Sans({ variable: "--ff-body", subsets: ["latin"], weight: ["400", "600"] });
const mono = IBM_Plex_Mono({ variable: "--ff-mono", subsets: ["latin"], weight: ["400", "600"] });

export const metadata: Metadata = {
  title: { default: "TrueRole", template: "%s · TrueRole" },
  description: "Verified jobs, internships and hackathons for NST students.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      {/* Browser extensions add attributes to <body> before React loads. Covers this tag only. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
