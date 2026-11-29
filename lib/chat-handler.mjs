import { Mistral } from "@mistralai/mistralai";

export const MODEL_NAME = "mistral-small-latest";

export async function handleChatRequest(body, apiKey) {
  const incoming = Array.isArray(body?.messages) ? body.messages : [];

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
    return { status: 400, body: { error: "No valid messages provided." } };
  }

  try {
    const client = new Mistral({ apiKey });
    const result = await client.chat.complete({
      model: MODEL_NAME,
      messages,
    });

    const reply = result?.choices?.[0]?.message?.content;
    if (typeof reply !== "string") {
      return { status: 502, body: { error: "Empty response from Mistral API." } };
    }

    return { status: 200, body: { reply } };
  } catch (err) {
    console.error("Mistral API error:", err?.message || err);
    return { status: 502, body: { error: "Failed to get a response from Mistral API." } };
  }
}
