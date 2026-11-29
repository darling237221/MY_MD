import { handleChatRequest } from "../../lib/chat-handler.mjs";

export default async (req) => {
  let body = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  const { status, body: payload } = await handleChatRequest(body, process.env.MISTRAL_API_KEY);
  return Response.json(payload, { status });
};

export const config = { path: "/api/chat" };
