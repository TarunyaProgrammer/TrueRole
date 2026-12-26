// Mirrors backend/truerole/engine/schema.py. A contract change there must be copied here.

export type OpportunityType =
  | "full_time"
  | "part_time"
  | "internship"
  | "hackathon"
  | "competition"
  | "fellowship"
  | "graduate_program";

export type WorkMode = "onsite" | "remote" | "hybrid";

export interface Compensation {
  min_amount: number | null;
  max_amount: number | null;
  currency: string | null;
  period: string | null;
}

export interface EventDetails {
  registration_deadline: string | null;
  starts_at: string | null;
  ends_at: string | null;
}

export interface Opportunity {
  id: string | null;
  type: OpportunityType;
  title: string;
  organization: string;
  description: string | null;
  skills_required: string[];
  locations: string[];
  work_mode: WorkMode | null;
  compensation: Compensation | null;
  grad_years: number[] | null;
  deadline: string | null;
  event: EventDetails | null;
  apply_url: string;
  source_key: string;
}
