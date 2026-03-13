
import { openai } from "../../utils/openaiClient";

export default async function handler(req, res) {
  const { niche } = JSON.parse(req.body);

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Generate 5 business leads for a niche in JSON with company and email." },
      { role: "user", content: niche }
    ]
  });

  try {
    const data = JSON.parse(response.choices[0].message.content);
    res.status(200).json(data);
  } catch {
    res.status(200).json([
      {company:"ExampleCo",email:"contact@example.com"}
    ]);
  }
}
