import Link from "next/link";

import { Fox } from "@/components/Fox";

const STEPS = [
  ["Collected", "From Greenhouse, Lever, Ashby, hackathon sources and admin imports."],
  ["Checked", "Apply link, deadline, eligibility and relevance."],
  ["Merged", "The same role from two places shows up once."],
  ["Held or published", "Doubtful listings wait for a person, with the reason."],
  ["Expired", "Closed roles leave. A failed fetch closes nothing."],
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <nav className="container hero__nav" aria-label="Main">
          <Link href="/" className="wordmark">
            TrueRole
          </Link>
          <Link href="/explore">Explore</Link>
          <Link href="/tracker">Tracker</Link>
          <Link href="/status">Build status</Link>
          <Link href="/login" className="btn btn--accent">
            Sign in
          </Link>
        </nav>

        <div className="hero__stage">
          <h1 className="hero__title">
            <span>True</span> <span>Role</span>
          </h1>
          <Fox
            className="hero__fox"
            alt="TrueRole's mascot, a toy fox in a space suit, waving"
          />
        </div>

        <div className="container hero__foot">
          <p>Jobs, internships and hackathons, checked before NST students see them.</p>
          <Link href="/explore" className="btn btn--accent">
            Browse listings
          </Link>
        </div>
      </header>

      <main>
        <section className="container journey">
          <h2>How a listing earns its place</h2>
          <ol>
            {STEPS.map(([name, detail]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="promise">
          <div className="container">
            <h2>Unknown stays unknown</h2>
            <p>If a listing does not state pay or graduation year, we say so.</p>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <p>TrueRole, for Newton School of Technology students.</p>
        <Link href="/status">See what is built</Link>
      </footer>
    </>
  );
}
