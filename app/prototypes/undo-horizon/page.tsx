import type { Metadata } from "next";

import meta from "./metadata.json";
import { UndoHorizon } from "./undo-horizon";

export const metadata: Metadata = { title: meta.title, description: meta.description };

export default function UndoHorizonPage() {
  return <UndoHorizon />;
}
