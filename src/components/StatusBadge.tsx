import type { TaskStatus } from "../types/task";

type Props = {
  status: TaskStatus;
};

function StatusBadge({ status }: Props) {
  const config = {
    idle: { label: "Idle", color: "#6b7280" },
    planning: { label: "Planning", color: "#3b82f6" },
    executing: { label: "Executing", color: "#f59e0b" },
    reviewing: { label: "Reviewing", color: "#8b5cf6" },
    complete: { label: "Complete", color: "#10b981" },
    error: { label: "Error", color: "#ef4444" },
    cancelled: { label: "Cancelled", color: "#ef4444" },
  };

  const current = config[status];

  return (
    <span
      style={{
        backgroundColor: `${current.color}20`,
        color: current.color,
        padding: "4px 10px",
        borderRadius: "12px",
        fontSize: "12px",
        fontWeight: 500,
      }}
    >
      {current.label}
    </span>
  );
}

export default StatusBadge;
