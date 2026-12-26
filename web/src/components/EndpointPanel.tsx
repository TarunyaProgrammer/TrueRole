"use client";

import type { ReactNode } from "react";

import { API_URL } from "@/lib/api";
import { useEndpoint, type EndpointState } from "@/lib/useEndpoint";

export function describe(state: EndpointState<unknown>): { label: string; detail: string } {
  switch (state.kind) {
    case "loading":
      return { label: "Checking", detail: "Waiting for the backend." };
    case "offline":
      return { label: "Backend offline", detail: `Nothing answered at ${API_URL}. Run make api.` };
    case "missing":
      return { label: "Not built", detail: "The backend is running but has no route for this yet." };
    case "signed-out":
      return { label: "Sign-in needed", detail: "The route exists and refused an anonymous request." };
    case "error":
      return {
        label: "Failing",
        detail: state.status ? `The route answered ${state.status}.` : "The reply was not readable.",
      };
    case "empty":
      return { label: "Working, no data", detail: "The route answered with an empty list." };
    case "ready":
      return { label: "Working", detail: "The route answered with data." };
  }
}

interface Props<T> {
  path: string;
  /** What will appear here once the route returns data. */
  expects: string;
  /** Omit while the response shape is not agreed. */
  children?: (data: T) => ReactNode;
}

export function EndpointPanel<T>({ path, expects, children }: Props<T>) {
  const state = useEndpoint<T>(path);
  if (state.kind === "ready" && children) return <>{children(state.data)}</>;

  const { label, detail } = describe(state);
  return (
    <section className="panel" role="status">
      <p className={`chip chip--${state.kind}`}>{label}</p>
      <h2>{expects}</h2>
      <p>{detail}</p>
      {state.kind === "ready" && <p>This screen waits for an agreed response shape.</p>}
      <code>GET {path}</code>
    </section>
  );
}
