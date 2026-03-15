
import OpenAI from "openai"

const openai = new OpenAI({
apiKey:process.env.OPENAI_API_KEY
})

export default async function handler(req,res){

const { niche } = req.body

const prompt = `Generate 20 companies in niche: ${niche}.
Return JSON array with company,email,message.`

const completion = await openai.chat.completions.create({
model:"gpt-4o-mini",
messages:[{role:"user",content:prompt}]
})

try{

const data = JSON.parse(completion.choices[0].message.content)

res.status(200).json(data)

}catch{

res.status(200).json([
{company:"ExampleCo",email:"hello@example.com",message:"Hello from AI agent"}
])

}

}
