// import { NextApiRequest, NextApiResponse } from "next";

// export default function handler(req: NextApiRequest, res: NextApiResponse) {
//   const { topic, mood } = req.body;

//   const mockResult = {
//     framework_name: "Point - Story - Message",
//      structure: [
//         "Set the scene - describe where we're starting from",
//         "Navigate the challenge - explore the obstacles and opportunities",
//         "Arrive at insight - share the lesson learned or conclusion reached",
//       ],
//     opening: `When I think about "${topic}", one idea always stands out.`,
//     closing: `That's why I believe every ${mood.toLowerCase()} story deserves to be heard.`,
//     one_sentence_hook: "Ideas become powerful when they find a story.",
//   };
//   console.log("Framework generated with:", { mood, topic });

//   return res.status(200).json({ ok: true, result: mockResult });
// }



// pages/api/generate.ts
// pages/api/generate.ts
import { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";

type Body = {
  topic: string;
  mood: string;
};

// ==========================
// CONFIG
// ==========================
const OPENAI_URL = "https://api.openai.com/v1/responses";
const OPENAI_KEY = process.env.OPENAI_API_KEY;
const MODEL_PRIMARY = process.env.OPENAI_MODEL || "gpt-4o-mini";
const MODEL_FALLBACK = "gpt-4o";

if (!OPENAI_KEY) {
  console.warn("⚠️ OPENAI_API_KEY not set. Add it to your .env.local file.");
}

// ==========================
// PROMPT
// ==========================
function makePrompt(topic: string, mood: string) {
  return `
You are PromptSpeak, an assistant that creates short, reliable frameworks for impromptu/table-topic speeches.

Return only valid JSON with these fields:
{
  "framework_name": string,
  "structure": [string],
  "opening": string,
  "closing": string,
  "one_sentence_hook": string
}

Rules:
- 2–4 steps max.
- Each step 6–14 words.
- Tone: ${mood}.
- Opening ≤ 18 words, Closing ≤ 20 words.
- Short, crisp framework_name (≤ 3 words).
- Example input: "Do failures make you stronger?"
- Example output:
{
  "framework_name": "Story – Point – Takeaway",
  "structure": [
    "Story - Share a brief failure story",
    "Point - Explain the core lesson",
    "Takeaway - Give one actionable insight"
  ],
  "opening": "I once learned that failure teaches more than success ever did.",
  "closing": "Failures don't break us — they build us, if we learn.",
  "one_sentence_hook": "Failure taught me more than any victory."
}

Now generate the JSON for topic: "${topic}" and mood: "${mood}".
`;
}

// ==========================
// HELPER FUNCTIONS
// ==========================
async function callModel(model: string, prompt: string) {
  const res = await axios.post(
    OPENAI_URL,
    {
      model,
      input: prompt,
      max_output_tokens: 400,
      temperature: 0.3,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_KEY}`,
      },
      timeout: 15000,
    }
  );
   if (process.env.NODE_ENV === "development") {
    const usage = res.data?.usage;
    console.log(
      `Model used: ${model} | input_tokens: ${usage?.input_tokens ?? "?"} | output_tokens: ${usage?.output_tokens ?? "?"} | total: ${usage?.total_tokens ?? "?"}`
    );
  }
  const text =
    res.data?.output?.[0]?.content?.[0]?.text ??
    res.data?.choices?.[0]?.message?.content ??
    res.data?.text ??
    "";

  return text.toString();
}

function safeJSONParse(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch {
        return null;
      }
    }
    return null;
  }
}

// ==========================
// HANDLER
// ==========================
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST")
    return res.status(405).json({ ok: false, error: { message: "Method not allowed" } });

  const { topic, mood }: Body = req.body;
  if (!topic || !mood)
    return res.status(400).json({ ok: false, error: { message: "Missing topic or mood" } });

  if (!OPENAI_KEY)
    return res
      .status(500)
      .json({ ok: false, error: { message: "OPENAI_API_KEY not configured on the server" } });

  const prompt = makePrompt(topic, mood);

  try {
    // Primary (cheap) model
    let text = await callModel(MODEL_PRIMARY, prompt);
    let parsed = safeJSONParse(text);

    // Fallback if output invalid or missing
    if (!parsed || !parsed.framework_name) {
      console.warn("Primary model failed, retrying with fallback model...");
      text = await callModel(MODEL_FALLBACK, prompt);
      parsed = safeJSONParse(text);
    }

    if (!parsed)
      return res.status(500).json({
        ok: false,
        error: { message: "Model returned unparseable output." },
        raw: text,
      });

    return res.status(200).json({ ok: true, result: parsed });
  } catch (unknownError: unknown) {
  let message = "Unknown API error";

  if (axios.isAxiosError(unknownError)) {
    const axiosErr = unknownError;
    const remote = axiosErr.response?.data as
      | { error?: { message?: string } | string }
      | undefined;

    message =
      (typeof remote?.error === "string"
        ? remote.error
        : remote?.error?.message) ??
      axiosErr.message ??
      message;
  } else if (unknownError instanceof Error) {
    message = unknownError.message;
  }

  console.error("OpenAI API error:", message);
  return res.status(500).json({ ok: false, error: { message } });

  }
}
