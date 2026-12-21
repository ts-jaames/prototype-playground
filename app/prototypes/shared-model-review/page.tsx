import type { Metadata } from "next";

import meta from "./metadata.json";
import { SharedModelReview } from "./shared-model-review";

export const metadata: Metadata = { title: meta.title, description: meta.description };

export default function SharedModelReviewPage() {
  return <SharedModelReview />;
}
