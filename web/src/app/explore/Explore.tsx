"use client";

import Form from "next/form";
import { useSearchParams } from "next/navigation";

import { EndpointPanel } from "@/components/EndpointPanel";
import { OpportunityList } from "@/components/OpportunityList";
import type { Opportunity } from "@/lib/types";

// Query parameter names are proposals until the catalogue API is agreed.
const TEXT_FILTERS = [
  { name: "role", label: "Role" },
  { name: "company", label: "Company" },
  { name: "location", label: "Location" },
  { name: "source", label: "Source" },
];
const SELECT_FILTERS = [
  { name: "type", label: "Type", options: ["internship", "full_time", "hackathon"] },
  { name: "work_mode", label: "Work mode", options: ["remote", "hybrid", "onsite"] },
];

export function Explore() {
  const params = useSearchParams();
  const query = new URLSearchParams([...params].filter(([, value]) => value)).toString();

  return (
    <>
      <Form action="/explore" className="filters" key={query}>
        {TEXT_FILTERS.map(({ name, label }) => (
          <label key={name}>
            {label}
            <input name={name} defaultValue={params.get(name) ?? ""} />
          </label>
        ))}
        {SELECT_FILTERS.map(({ name, label, options }) => (
          <label key={name}>
            {label}
            <select name={name} defaultValue={params.get(name) ?? ""}>
              <option value="">Any</option>
              {options.map((option) => (
                <option key={option} value={option}>
                  {option.replace("_", " ")}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button type="submit" className="btn">
          Apply filters
        </button>
      </Form>
      <EndpointPanel<Opportunity[]>
        path={query ? `/opportunities?${query}` : "/opportunities"}
        expects="Published listings"
      >
        {(items) => <OpportunityList items={items} />}
      </EndpointPanel>
    </>
  );
}
