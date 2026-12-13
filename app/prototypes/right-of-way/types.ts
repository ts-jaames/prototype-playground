export type AgentPhase = "writing" | "yielding" | "resuming" | "done";

export type AgentState = {
  text: string;
  phase: AgentPhase;
  /** 1 while the agent holds the floor, eases toward 0 while it waits for the person. */
  presence: number;
};
