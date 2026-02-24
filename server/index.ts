import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("Missing OPENAI_API_KEY in environment variables.");
}

const openai = new OpenAI({
  apiKey: apiKey,
});

app.post("/stream", async (req, res) => {
  const { prompt } = req.body;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const stream = await openai.responses.stream({
    model: "gpt-4.1-mini",
    input: [
      {
        role: "system",
        content:
          "You are a senior engineer. Format all responses using clean Markdown with proper spacing. Use fenced code blocks with language labels.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  for await (const event of stream) {
    if (event.type === "response.output_text.delta") {
      res.write(`data: ${event.delta}\n\n`);
    }
  }

  res.write("data: [DONE]\n\n");
  res.end();
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});
