🚀 **AI Task Copilot**

A lightweight autonomous AI task execution interface built with React + TypeScript and a streaming Node backend.

This project demonstrates structured agent execution modeling, real-time streaming, cancellation handling, and a clean state-machine driven frontend architecture.

-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x

✨ **Features**

🔄 Real-time streaming responses

🛑 True cancellation using AbortController

🧠 Structured agent execution timeline (phases + events)

🧵 Typed reducer-based state machine

📝 Markdown rendering with syntax highlighting

📋 Copy-to-clipboard for code blocks and full responses

⌨️ Keyboard shortcuts:
Cmd/Ctrl + Enter → Run
Esc → Cancel
Cmd/Ctrl + K → Focus input

📦 Clean separation between:

User-visible result

Agent execution events

Lifecycle state

-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x

🏗 **Architecture Overview**
State Management

The app uses a reducer-based state machine:
type TaskStatus =
| "idle"
| "planning"
| "executing"
| "complete"
| "cancelled"
| "error";

Each task maintains:
result → Markdown output for display
events → Structured execution timeline
status → Current lifecycle phase
This separation allows clean evolution toward more advanced agent behaviors.

Structured Agent Event Model
Instead of raw logs, the app emits typed events:
Phase transitions (planning, executing, etc.)
System / network / agent messages
This powers the Agent Timeline panel and keeps UI separate from execution logic.

Streaming Implementation
Uses Fetch + ReadableStream
Incremental decoding with TextDecoder
Buffered UI updates using requestAnimationFrame
Graceful cancellation using AbortController

This ensures:
Smooth rendering
No UI flicker
Immediate interruption when cancelled

Markdown Rendering
react-markdown
remark-gfm
rehype-highlight
Custom formatting normalization
Inline vs block code differentiation
Code block copy support
Long lines wrap cleanly without layout breaking.

📂 Project Structure
ai-task-copilot/
│
│── src/ # React + TypeScript frontend
│── package.json
│
├── server/ # Node + OpenAI streaming backend
│ ├── index.ts
│ ├── .env.example
│
├── README.md
├── .gitignore

-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x

**🛠 Tech Stack**

**Frontend:**

React

TypeScript

React Markdown

Highlight.js

**Backend:**

Node.js

Express

OpenAI SDK

Streaming via Fetch API

-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x

⚙️ **Setup Instructions**

1️⃣ Clone the repository
git clone https://github.com/your-username/ai-task-copilot.git
cd ai-task-copilot

2️⃣ Install dependencies

npm install

3️⃣ Configure environment variables

Create:
server/.env

Add:

OPENAI_API_KEY=your_api_key_here
PORT=3001

⚠️ Never commit your .env file.

4️⃣ Run backend

npm run server

5️⃣ Run frontend

npm run dev

Open:
http://localhost:5173

-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x

🧪** What This Project Demonstrates**

This project focuses on frontend architecture and execution modeling rather than UI complexity.
It demonstrates:

Clean state machine modeling

Streaming UI synchronization

Abortable async flows

Typed discriminated unions

Execution/event separation

Scalable agent-oriented design

-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x

🚧 **Possible Future Enhancements**

Multi-step structured planning from LLM

Tool-call visualization

Phase duration tracking

Collapsible execution phases

IDE-style interface

-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x

🔐 **Security Notes**

.env is excluded via .gitignore

.env.example provides required environment variables

API keys should never be committed

Revoke keys immediately if exposed

-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x-x

🎯 **Why This Exists**

This project was built to explore:

Human ↔ AI interaction patterns

Structured agent lifecycle modeling

Streaming UX patterns

Cancellation-safe UI architecture

It intentionally avoids overengineering and focuses on clean, extensible foundations.
