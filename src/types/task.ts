// types/task.ts

export type TaskStatus =
  | "idle"
  | "planning"
  | "executing"
  | "reviewing"
  | "complete"
  | "cancelled"
  | "error";

/**
 * Structured Agent Timeline Event
 */
export type PhaseEvent = {
  id: string;
  type: "phase";
  phase:
    | "planning"
    | "executing"
    | "reviewing"
    | "complete"
    | "cancelled"
    | "error";
  timestamp: number;
};

export type AgentMessageEvent = {
  id: string;
  type: "message";
  role: "system" | "agent" | "network" | "error";
  content: string;
  timestamp: number;
};

export type AgentEvent = PhaseEvent | AgentMessageEvent;

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  result: string;
  events: AgentEvent[];
};
