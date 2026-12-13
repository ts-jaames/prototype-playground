import type { Metadata } from "next";

import { IntentEcho } from "./intent-echo";
import meta from "./metadata.json";

export const metadata: Metadata = { title: meta.title, description: meta.description };

export default function IntentEchoPage() {
  return <IntentEcho />;
}
