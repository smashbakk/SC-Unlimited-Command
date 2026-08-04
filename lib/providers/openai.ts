import OpenAI from "openai";

const MODEL = process.env.OPENAI_MODEL ?? "gpt-5.5";

export interface OpenAIResult {
  success: boolean;
  response?: string;
  provider: "OpenAI";
  model: string;
  error?: string;
}

function getClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "OPENAI_API_KEY is not configured. Check your .env.local file."
    );
  }

  return new OpenAI({
    apiKey,
  });
}

export async function sendCommand(
  prompt: string
): Promise<OpenAIResult> {
  try {
    const client = getClient();

    const completion = await client.responses.create({
      model: MODEL,
      input: prompt,
    });

    return {
      success: true,
      response: completion.output_text,
      provider: "OpenAI",
      model: MODEL,
    };
  } catch (error) {
    return {
      success: false,
      provider: "OpenAI",
      model: MODEL,
      error:
        error instanceof Error
          ? error.message
          : "Unknown OpenAI error",
    };
  }
}