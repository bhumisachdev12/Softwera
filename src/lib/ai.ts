import Anthropic from "@anthropic-ai/sdk";

const DEFAULT_OLLAMA_MODEL = "qwen3:8b";
const OLLAMA_HOST = "http://localhost:11434";

function getOllamaModel(): string {
  return process.env.OLLAMA_MODEL ?? DEFAULT_OLLAMA_MODEL;
}

// Strip <think>...</think> blocks and markdown fences that thinking models may emit
function extractJson(raw: string): string {
  return raw
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/^```(?:json)?\s*/m, "")
    .replace(/\s*```\s*$/m, "")
    .trim();
}

async function generateWithAnthropic(prompt: string): Promise<string> {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 8192,
    messages: [{ role: "user", content: prompt }],
  });
  const block = message.content.find((b) => b.type === "text");
  if (!block || block.type !== "text") throw new Error("No text response from Anthropic.");
  return block.text;
}

async function generateWithOllama(prompt: string): Promise<string> {
  const model = getOllamaModel();

  console.log(`[ai] provider=ollama model=${model} host=${OLLAMA_HOST}`);

  let res: Response;
  try {
    res = await fetch(`${OLLAMA_HOST}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: prompt }],
        stream: false,
      }),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[ai] fetch error:", msg);
    throw new Error("Local AI model is not running. Start Ollama and try again.");
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`[ai] ollama http ${res.status}:`, body);
    if (res.status === 404 || body.toLowerCase().includes("not found")) {
      throw new Error(
        `The configured Ollama model is not installed. Run: ollama pull ${model}`
      );
    }
    throw new Error(`Ollama returned HTTP ${res.status}: ${body}`);
  }

  const data = (await res.json()) as { message?: { content?: string } };
  const text = data.message?.content;
  if (!text) throw new Error("Ollama returned an empty response.");

  return extractJson(text);
}

export async function generateText(prompt: string): Promise<string> {
  if (process.env.ANTHROPIC_API_KEY) {
    console.log("[ai] provider=anthropic");
    return generateWithAnthropic(prompt);
  }
  return generateWithOllama(prompt);
}
