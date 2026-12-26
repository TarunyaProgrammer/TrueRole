import Link from "next/link";

import type { Compensation, Opportunity } from "@/lib/types";

export function formatPay(pay: Compensation | null): string {
  const amounts = [pay?.min_amount, pay?.max_amount].filter((n): n is number => n != null);
  if (!pay || amounts.length === 0) return "Pay unknown";
  const range = [...new Set(amounts)].map((n) => n.toLocaleString("en-IN")).join(" to ");
  const unit = pay.period ? ` per ${pay.period}` : "";
  return `${pay.currency ?? ""} ${range}${unit}`.trim();
}

export function OpportunityList({ items }: { items: Opportunity[] }) {
  return (
    <ul className="listing">
      {items.map((item) => (
        <li key={item.id ?? item.apply_url}>
          <h2>
            {item.id ? <Link href={`/opportunities/${item.id}`}>{item.title}</Link> : item.title}
          </h2>
          <p>{item.organization}</p>
          <p>{item.locations.join(", ") || "Location unknown"}</p>
          <p>{formatPay(item.compensation)}</p>
          <p>{item.grad_years?.join(", ") ?? "Eligibility unclear"}</p>
        </li>
      ))}
    </ul>
  );
}
