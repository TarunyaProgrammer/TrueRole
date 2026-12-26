"use client";

import { EndpointPanel } from "@/components/EndpointPanel";

export function SourcesPanel() {
  return <EndpointPanel path="/ops/sources" expects="Source health" />;
}
