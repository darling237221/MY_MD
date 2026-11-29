import express from "express";
import { Mistral } from "@mistralai/mistralai";

const PORT = process.env.PORT || 3000;
const MODEL = "mistral-small-latest";

if (!process.env.MISTRAL_API_KEY) {
  console.error("Missing MISTRAL_API_KEY. Set it in your environment or .env file.");
  process.exit(1);
}

const client = new Mistral({ apiKey: process.env.MISTRAL_API_KEY });
const app = express();

app.use(express.static("public"));
app.use(express.json({ limit: "1mb" }));

app.post("/api/chat", async (req, res) => {
  const incoming = Array.isArray(req.body?.messages) ? req.body.messages : [];

  const messages = incoming
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content.trim() }));

  if (messages.length === 0) {
    return res.status(400).json({ error: "No valid messages provided." });
  }

  try {
    const result = await client.chat.complete({
      model: MODEL,
      messages,
    });

    const reply = result?.choices?.[0]?.message?.content;
    if (typeof reply !== "string") {
      return res.status(502).json({ error: "Empty response from Mistral API." });
    }

    res.json({ reply });
  } catch (err) {
    console.error("Mistral API error:", err?.message || err);
    res.status(502).json({ error: "Failed to get a response from Mistral API." });
  }
});

app.listen(PORT, () => {
  console.log(`Chat app listening on http://localhost:${PORT} (model: ${MODEL})`);
});
