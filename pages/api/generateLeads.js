
import { openai } from "../../utils/openaiClient";

export default async function handler(req, res) {
  const { niche } = req.body;

  const prompt = `
You are an AI business agent.
Generate 50 potential clients for niche: ${niche}.
Provide JSON array with: company, email, message.
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });

  try {
    const data = JSON.parse(response.choices[0].message.content);
    res.status(200).json(data);
  } catch {
    res.status(200).json([
      { company: "ExampleCo", email: "contact@example.com", message: "Hi, try our AI agent!" }
    ]);
  }
}
