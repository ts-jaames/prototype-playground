export type EchoRow = {
  /** The words the person used. */
  said: string;
  /** What the agent took them to mean. */
  meant: string;
  /** A small note under the meaning, e.g. where it came from. */
  note: string;
  /** True when the meaning is a guess the person may want to check. */
  guess: boolean;
};

export type Box = { x: number; y: number };
