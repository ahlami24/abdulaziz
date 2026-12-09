const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

async function readBody(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

function errorMessage(response, body) {
  if (response.status === 422) {
    return "Please send a message between 1 and 1000 characters.";
  }
  if (response.status === 429) {
    return "Too many questions in a short time. Please wait a moment and try again.";
  }
  if (typeof body.detail === "string" && body.detail.trim()) {
    return body.detail;
  }
  return "The assistant could not answer that. Please try again.";
}

export async function getHealth() {
  const response = await fetch(`${API_BASE}/api/health`);
  if (!response.ok) {
    throw new Error("The assistant service could not be reached.");
  }
  return response.json();
}

export async function sendChat(message, history) {
  let response;
  try {
    response = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ message, history }),
    });
  } catch {
    throw new Error(
      "The assistant service could not be reached. Check that the backend is running.",
    );
  }

  const body = await readBody(response);
  if (!response.ok) {
    throw new Error(errorMessage(response, body));
  }
  if (typeof body.reply !== "string" || !body.reply.trim()) {
    throw new Error("The assistant returned an empty response. Please try again.");
  }
  return body.reply.trim();
}
