import type { Metadata } from "next";
import Link from "next/link";

import { Fox } from "@/components/Fox";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="signin">
      <Link href="/" className="wordmark">
        TrueRole
      </Link>
      <Fox className="signin__fox" alt="" />
      <div>
        <h1>Sign in</h1>
        <p>College sign-in is not built yet.</p>
        <button type="button" className="btn btn--accent" disabled>
          Continue with college account
        </button>
        <Link href="/explore">Look around without signing in</Link>
      </div>
    </main>
  );
}
