import type { Metadata } from "next";

import { ConfidenceInk } from "./confidence-ink";
import meta from "./metadata.json";

export const metadata: Metadata = { title: meta.title, description: meta.description };

export default function ConfidenceInkPage() {
  return <ConfidenceInk />;
}
