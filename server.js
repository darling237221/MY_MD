import express from "express";
import { handleChatRequest, MODEL_NAME } from "./lib/chat-handler.mjs";

const PORT = process.env.PORT || 3000;

if (!process.env.MISTRAL_API_KEY) {
  console.error("Missing MISTRAL_API_KEY. Set it in your environment or .env file.");
  process.exit(1);
}

const app = express();

app.use(express.static("public"));
app.use(express.json({ limit: "1mb" }));

app.post("/api/chat", async (req, res) => {
  const { status, body } = await handleChatRequest(req.body, process.env.MISTRAL_API_KEY);
  res.status(status).json(body);
});

app.listen(PORT, () => {
  console.log(`Chat app listening on http://localhost:${PORT} (model: ${MODEL_NAME})`);
});
