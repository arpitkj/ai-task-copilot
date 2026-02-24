import { useReducer } from "react";
import TaskTimeline from "./components/TaskTimeline";
import TaskInput from "./components/TaskInput";
import ExecutionPanel from "./components/ExecutionPanel.tsx";
import { taskReducer } from "./state/taskReducer";
import type { Task } from "./types/task";

function App() {
  const [task, dispatch] = useReducer(taskReducer, null as Task | null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0b1220",
        color: "#e2e8f0",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Main Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          gap: "24px",
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "0 20px",
        }}
      >
        {/* Left Side — Result Panel */}
        <div style={{ flex: 3 }}>
          <TaskTimeline task={task} />
        </div>

        {/* Right Side — Execution Panel */}
        <div style={{ flex: 1 }}>
          <ExecutionPanel task={task} />
        </div>
      </div>

      {/* Bottom Input Bar */}
      <div
        style={{
          borderTop: "1px solid #1e293b",
          padding: "20px",
          background: "#0f172a",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <TaskInput task={task} dispatch={dispatch} />
        </div>
      </div>
    </div>
  );
}

export default App;
