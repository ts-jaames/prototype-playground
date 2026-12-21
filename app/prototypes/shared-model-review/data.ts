import { defineControls } from "@/components/playground/controls";

import type { Change, Part, Person } from "./types";

export const NAMESPACE = "shared-model-review";

export const controls = defineControls({
  autonomy: {
    type: "select",
    label: "Agent may",
    default: "apply-own",
    options: [
      { value: "apply-own", label: "Apply changes to my parts" },
      { value: "propose-all", label: "Only propose changes" },
    ],
  },
});

export const ME = "you";

export const PEOPLE: Record<string, Person> = {
  you: { id: "you", name: "You", initials: "YO" },
  marco: { id: "marco", name: "Marco", initials: "MR" },
};

export const MODEL = { name: "Mounting bracket assembly", version: 14, baseGrams: 412 };

export const REQUEST = "Make the mounting bracket lighter, but keep the hinge interface as it is.";

export const PARTS: Record<string, Part> = {
  body: { id: "body", name: "Bracket body", ownerId: "you" },
  pockets: { id: "pockets", name: "Bracket body", ownerId: "you" },
  hinge: { id: "hinge", name: "Hinge plate", ownerId: "marco" },
};

export const CHANGES: Change[] = [
  {
    id: "wall",
    partId: "body",
    label: "Wall thickness",
    before: "4.0 mm",
    after: "3.0 mm",
    gramsSaved: 52,
    reason: "The biggest weight saving with no change to the outer shape.",
    check: { ran: true, text: "Stress check ran: peak stress at 61% of the limit." },
    touches: [],
  },
  {
    id: "pockets",
    partId: "pockets",
    label: "Lightening pockets",
    before: "None",
    after: "4 × Ø12 mm",
    gramsSaved: 22,
    reason: "Removes material from the low-stress web between the mounting holes.",
    check: {
      ran: false,
      text: "I didn't run a stress check with the pockets added.",
      onRun: "Stress check ran: peak stress at 74% of the limit, near the lower pockets.",
    },
    touches: [],
  },
  {
    id: "flange",
    partId: "hinge",
    label: "Flange hole spacing",
    before: "40 mm",
    after: "38 mm",
    gramsSaved: 9,
    reason: "Narrows the flange to match the thinner wall. It changes the hinge interface you asked me to keep.",
    check: {
      ran: false,
      text: "Not checked against Marco's hinge assembly.",
      onRun: "Marco checked it against the current hinge.",
    },
    touches: ["Hinge plate"],
    handoff: {
      note: [
        "The bracket wall is going from 4.0 to 3.0 mm to save weight.",
        "To keep the flange matched, I'd change hole spacing on your Hinge plate from 40 to 38 mm.",
        "Nothing on your part has changed yet.",
      ],
      reply: "38 mm works with the current hinge. Go ahead.",
    },
  },
];
