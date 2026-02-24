// state/taskReducer.ts

import type { Task, TaskStatus, AgentEvent } from "../types/task";

export type Action =
  | { type: "START_TASK"; payload: string }
  | { type: "SET_STATUS"; payload: TaskStatus }
  | { type: "SET_RESULT"; payload: string }
  | { type: "APPEND_RESULT"; payload: string }
  | { type: "ADD_EVENT"; payload: AgentEvent }
  | { type: "CANCEL_TASK" }
  | { type: "RESET_TASK" };

export function taskReducer(state: Task | null, action: Action): Task | null {
  switch (action.type) {
    case "START_TASK":
      return {
        id: crypto.randomUUID(),
        title: action.payload,
        status: "planning",
        result: "",
        events: [],
      };

    case "SET_STATUS":
      if (!state) return state;
      return {
        ...state,
        status: action.payload,
      };

    case "SET_RESULT":
      if (!state) return state;
      return {
        ...state,
        result: action.payload,
      };

    case "APPEND_RESULT":
      if (!state) return state;
      return {
        ...state,
        result: state.result + action.payload,
      };

    case "ADD_EVENT":
      if (!state) return state;
      return {
        ...state,
        events: [...state.events, action.payload],
      };

    case "CANCEL_TASK":
      if (!state) return state;
      return {
        ...state,
        status: "cancelled",
      };

    case "RESET_TASK":
      return null;

    default:
      return state;
  }
}
