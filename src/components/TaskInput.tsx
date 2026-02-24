// components/TaskInput.tsx

import { useEffect, useRef, useState } from "react";
import type { Task, PhaseEvent, AgentMessageEvent } from "../types/task";
import type { Action } from "../state/taskReducer";

type Props = {
  task: Task | null;
  dispatch: React.Dispatch<Action>;
};
type NewAgentEvent =
  | Omit<PhaseEvent, "id" | "timestamp">
  | Omit<AgentMessageEvent, "id" | "timestamp">;

function TaskInput({ task, dispatch }: Props) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  /**
   * Helper: Emit structured agent event
   */
  const addEvent = (event: NewAgentEvent) => {
    dispatch({
      type: "ADD_EVENT",
      payload: {
        ...event,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
      },
    });
  };

  /**
   * Streaming function
   */
  const streamResponse = async (prompt: string) => {
    abortRef.current = new AbortController();

    const response = await fetch("http://localhost:3001/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
      signal: abortRef.current.signal,
    });

    if (!response.body) return;

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let buffer = "";
    let resultAccumulator = "";
    let rafId: number | null = null;

    const flush = () => {
      dispatch({ type: "SET_RESULT", payload: resultAccumulator });
      rafId = null;
    };

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;

        const data = line.slice(6);

        if (data === "[DONE]") {
          flush();
          return;
        }

        resultAccumulator += data;

        if (!rafId) {
          rafId = requestAnimationFrame(flush);
        }
      }
    }
  };

  /**
   * Run Task
   */
  const runTask = async () => {
    if (!input.trim()) return;

    dispatch({ type: "START_TASK", payload: input });

    addEvent({ type: "phase", phase: "planning" });
    addEvent({
      type: "message",
      role: "system",
      content: "Preparing request for model",
    });

    try {
      dispatch({ type: "SET_STATUS", payload: "executing" });

      addEvent({ type: "phase", phase: "executing" });
      addEvent({
        type: "message",
        role: "network",
        content: "Streaming response started",
      });

      await streamResponse(input);

      addEvent({
        type: "message",
        role: "agent",
        content: "Response generation complete",
      });

      addEvent({ type: "phase", phase: "complete" });

      dispatch({ type: "SET_STATUS", payload: "complete" });

      setInput("");
      textareaRef.current?.focus();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      if (err.name === "AbortError") {
        addEvent({ type: "phase", phase: "cancelled" });
        dispatch({ type: "SET_STATUS", payload: "cancelled" });
        return;
      }

      addEvent({
        type: "message",
        role: "error",
        content: "Unexpected error occurred",
      });

      addEvent({ type: "phase", phase: "error" });

      dispatch({ type: "SET_STATUS", payload: "error" });
    }
  };

  /**
   * Cancel Task
   */
  const handleCancel = () => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    dispatch({ type: "CANCEL_TASK" });
  };

  /**
   * Keyboard Shortcuts
   */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + Enter → Run
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        runTask();
      }

      // Esc → Cancel
      if (e.key === "Escape" && task?.status === "executing") {
        handleCancel();
      }

      // Cmd/Ctrl + K → Focus input
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        textareaRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [task?.status, input]);

  /**
   * Auto focus on mount
   */
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const isRunning = task?.status === "planning" || task?.status === "executing";

  return (
    <div>
      <textarea
        ref={textareaRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Describe your task... (⌘/Ctrl + Enter to run • Esc to cancel)"
        rows={4}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #334155",
          background: "#1e293b",
          color: "white",
          resize: "vertical",
          fontSize: "14px",
        }}
        disabled={isRunning}
      />

      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <button
          onClick={runTask}
          disabled={isRunning}
          style={buttonStyle("#2563eb")}
        >
          Run
        </button>

        {isRunning && (
          <button onClick={handleCancel} style={buttonStyle("#ef4444")}>
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}

function buttonStyle(color: string) {
  return {
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: color,
    color: "white",
    fontSize: "13px",
  } as const;
}

export default TaskInput;
