import { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { topic, mood } = req.body;

  const mockResult = {
    framework_name: "Point - Story - Message",
     structure: [
        "Set the scene - describe where we're starting from",
        "Navigate the challenge - explore the obstacles and opportunities",
        "Arrive at insight - share the lesson learned or conclusion reached",
      ],
    opening: `When I think about "${topic}", one idea always stands out.`,
    closing: `That's why I believe every ${mood.toLowerCase()} story deserves to be heard.`,
    one_sentence_hook: "Ideas become powerful when they find a story.",
  };
  console.log("Framework generated with:", { mood, topic });

  return res.status(200).json({ ok: true, result: mockResult });
}


// 
// pages/api/generate.ts
// import { NextApiRequest, NextApiResponse } from "next";
// import axios from "axios";

// type Body = {
//   topic: string;
//   mood: string;
//   max_length?: number;
// };

// const OPENAI_URL = "https://api.openai.com/v1/responses"; // using Responses endpoint
// const OPENAI_KEY = process.env.OPENAI_API_KEY;

// if (!OPENAI_KEY) {
//   console.warn("OPENAI_API_KEY not set");
// }

// const makePrompt = (topic: string, mood: string) => {
//   return `
// You are PromptSpeak, an assistant that creates short, reliable frameworks for impromptu/table-topic speeches.

// Output MUST be valid JSON only, fields: framework_name (string), structure (array of {step_title, instruction}), opening (string), closing (string), one_sentence_hook (string).

// Rules:
// - Keep structure 2-4 steps max, each step 6-14 words instruction.
// - Tone: ${mood}.
// - Keep opening <= 18 words. Keep closing <= 20 words.
// - Provide a concise framework_name (3 words max).
// - Provide a one_sentence_hook the user can say immediately (<= 12 words).
// - Example input: "Do failures make you stronger?"
// - Example output JSON:
// {
//   "framework_name": "Story – Point – Takeaway",
//   "structure": [
//     {"step_title":"Story","instruction":"Share a short personal or observed failure"},
//     {"step_title":"Point","instruction":"Explain the lesson you learned"},
//     {"step_title":"Takeaway","instruction":"Give actionable final line for the audience"}
//   ],
//   "opening":"I once learned that failure teaches more than success ever did.",
//   "closing":"So failures don't break us — they build us, if we learn.",
//   "one_sentence_hook":"Failure taught me more than any victory."
// }

// Now produce the JSON for topic: "${topic}" and mood: "${mood}".
// `;
// };

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   if (req.method !== "POST") return res.status(405).end();
//   const { topic, mood }: Body = req.body;
//   if (!topic || !mood) return res.status(400).json({ error: "Missing topic or mood" });

//   try {
//     const prompt = makePrompt(topic, mood);
//     const response = await axios.post(
//       OPENAI_URL,
//       {
//         model: "gpt-4o-mini", // choose the model you have access to; replace if needed
//         input: prompt,
//         max_tokens: 400
//       },
//       {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${OPENAI_KEY}`
//         }
//       }
//     );

//     // The Responses API shape may vary. Attempt to parse typical fields.
//     const text = (
//       response.data?.output?.[0]?.content?.[0]?.text ??
//       response.data?.choices?.[0]?.message?.content ??
//       response.data?.text ??
//       ""
//     ).toString();

//     // If model responded with additional text, try parse JSON
//     let parsed;
//     try {
//       parsed = JSON.parse(text);
//     } catch (e) {
//       // try to extract JSON substring
//       const jsonMatch = text.match(/\{[\s\S]*\}/);
//       parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : { raw: text };
//     }

//     return res.status(200).json({ ok: true, result: parsed, raw: text });
//   } catch (err: any) {
//     console.error(err?.response?.data ?? err.message);
//     return res.status(500).json({ error: err?.response?.data ?? err.message });
//   }
// }
