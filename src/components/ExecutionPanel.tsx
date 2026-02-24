import type { Task } from "../types/task";

type Props = {
  task: Task | null;
};

function ExecutionPanel({ task }: Props) {
  if (!task) return null;

  return (
    <div
      style={{
        background: "#0f172a",
        border: "1px solid #1e293b",
        borderRadius: "12px",
        padding: "20px",
        fontSize: "13px",
      }}
    >
      <h3 style={{ marginBottom: "16px" }}>Agent Timeline</h3>

      <div style={{ position: "relative", paddingLeft: "16px" }}>
        {task.events.map((event) => {
          if (event.type === "phase") {
            return (
              <div
                key={event.id}
                style={{
                  marginBottom: "16px",
                  fontWeight: 600,
                  color: getPhaseColor(event.phase),
                  position: "relative",
                }}
              >
                <span style={dotStyle(event.phase)} />
                {event.phase.toUpperCase()}
              </div>
            );
          }

          return (
            <div
              key={event.id}
              style={{
                marginLeft: "20px",
                marginBottom: "8px",
                color: getMessageColor(event.role),
                fontSize: "12px",
              }}
            >
              ↳ {event.content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getPhaseColor(phase: string) {
  switch (phase) {
    case "complete":
      return "#22c55e";
    case "error":
      return "#ef4444";
    case "cancelled":
      return "#f97316";
    default:
      return "#facc15";
  }
}

function getMessageColor(role: string) {
  switch (role) {
    case "agent":
      return "#22c55e";
    case "network":
      return "#60a5fa";
    case "error":
      return "#ef4444";
    default:
      return "#94a3b8";
  }
}

function dotStyle(phase: string) {
  return {
    position: "absolute" as const,
    left: "-12px",
    top: "4px",
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: getPhaseColor(phase),
  };
}

export default ExecutionPanel;
