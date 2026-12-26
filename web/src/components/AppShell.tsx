"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

const LINKS = [
  { href: "/feed", label: "Feed" },
  { href: "/explore", label: "Explore" },
  { href: "/tracker", label: "Tracker" },
  { href: "/profile", label: "Profile" },
  { href: "/admin/review", label: "Review queue" },
  { href: "/admin/sources", label: "Sources" },
  { href: "/admin/dashboards", label: "Dashboards" },
  { href: "/status", label: "Build status" },
];

function NavLinks() {
  const pathname = usePathname();
  return LINKS.map(({ href, label }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
      {label}
    </Link>
  ));
}

function PlainLinks() {
  return LINKS.map(({ href, label }) => (
    <Link key={href} href={href}>
      {label}
    </Link>
  ));
}

export function AppShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="bar">
        <div className="container bar__row">
          <Link href="/" className="wordmark">
            TrueRole
          </Link>
          <nav aria-label="Main">
            <Suspense fallback={<PlainLinks />}>
              <NavLinks />
            </Suspense>
          </nav>
        </div>
      </header>
      <main className="container page">
        <div className="page__head">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        {children}
      </main>
    </>
  );
}
