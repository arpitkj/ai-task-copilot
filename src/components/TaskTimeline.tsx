import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import type { Components } from "react-markdown";
import "highlight.js/styles/github-dark.css";
import type { Task } from "../types/task";

type Props = {
  task: Task | null;
};

function TaskTimeline({ task }: Props) {
  const [copied, setCopied] = useState(false);
  const formatMarkdown = (text: string) => {
    if (!text) return "";

    return (
      text
        // Ensure horizontal rules are separated
        .replace(/---/g, "\n\n---\n\n")

        // Ensure headings start on new line
        .replace(/(#{1,6}\s)/g, "\n\n$1")

        // Ensure bullet points start on new line
        .replace(/(\n?[-*]\s)/g, "\n$1")

        // Ensure numbered lists start on new line
        .replace(/(\n?\d+\.\s)/g, "\n$1")

        // Fix cases like "text### Heading"
        .replace(/([^\n])(\n?#{1,6}\s)/g, "$1\n\n$2")

        // Collapse excessive newlines
        .replace(/\n{3,}/g, "\n\n")
    );
  };
  if (!task) {
    return (
      <div
        style={{
          padding: "40px",
          borderRadius: "12px",
          background: "#0f172a",
          border: "1px solid #1e293b",
          color: "#94a3b8",
          textAlign: "center",
        }}
      >
        No task yet. Start by describing what you'd like to do.
      </div>
    );
  }

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(task.result || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const markdownComponents: Components = {
    code({ className, children, ...props }) {
      const codeString = String(children).replace(/\n$/, "");
      const isBlock = className?.startsWith("language-");

      // Inline code
      if (!isBlock) {
        return (
          <code
            style={{
              background: "#1e293b",
              padding: "2px 6px",
              borderRadius: "4px",
              fontSize: "0.9em",
            }}
            {...props}
          >
            {children}
          </code>
        );
      }

      // Block code
      return (
        <div style={{ position: "relative", marginTop: "16px" }}>
          <button
            onClick={() => navigator.clipboard.writeText(codeString)}
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              fontSize: "12px",
              padding: "4px 8px",
              cursor: "pointer",
              borderRadius: "4px",
              background: "#334155",
              color: "white",
              border: "none",
            }}
          >
            Copy
          </button>

          <pre className={className}>
            <code>{codeString}</code>
          </pre>
        </div>
      );
    },
  };

  const isStreaming =
    task.status === "planning" ||
    task.status === "executing" ||
    task.status === "reviewing";

  return (
    <div
      style={{
        background: "#0f172a",
        border: "1px solid #1e293b",
        borderRadius: "12px",
        padding: "24px",
        lineHeight: 1.7,
        fontSize: "15px",
        minHeight: "300px",
        maxWidth: "100%",
        overflowWrap: "break-word",
        wordBreak: "break-word",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <div style={{ fontWeight: 600, fontSize: "16px" }}>{task.title}</div>

        {task.result && (
          <button
            onClick={handleCopyAll}
            style={{
              padding: "6px 12px",
              fontSize: "12px",
              borderRadius: "6px",
              background: "#334155",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            {copied ? "Copied!" : "Copy All"}
          </button>
        )}
      </div>

      {/* Status Badge */}
      <div
        style={{
          marginBottom: "20px",
          fontSize: "12px",
          color:
            task.status === "complete"
              ? "#22c55e"
              : task.status === "error"
                ? "#ef4444"
                : "#facc15",
        }}
      >
        {task.status.toUpperCase()}
      </div>

      {/* Markdown Content */}
      <div className="markdown-content">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={markdownComponents}
        >
          {formatMarkdown(task.result || "")}
        </ReactMarkdown>

        {/* Streaming Cursor */}
        {isStreaming && (
          <span
            style={{
              marginLeft: "4px",
              animation: "blink 1s infinite",
            }}
          >
            |
          </span>
        )}
      </div>
    </div>
  );
}

export default TaskTimeline;
