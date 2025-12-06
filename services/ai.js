// backend/services/ai.js
const axios = require('axios');
let openaiClient;
try {
  const { OpenAI } = require('openai');
  if (process.env.OPENAI_API_KEY) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
} catch (err) {
  // openai package not available or no key
  openaiClient = null;
}

const hfKey = process.env.HUGGINGFACE_API_KEY || null;

async function callOpenAI(prompt) {
  const resp = await openaiClient.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 800
  });
  return resp.choices[0].message.content;
}

async function callHuggingFace(prompt) {
  // Very simple HF example: pick an available model in your HF account
  const url = 'https://api-inference.huggingface.co/models/gpt2';
  const res = await axios.post(url, { inputs: prompt }, { headers: { Authorization: `Bearer ${hfKey}` } });
  return res.data[0]?.generated_text || '';
}

async function generateOnboarding({ name, role, experience }) {
  const prompt = `You are an HR assistant. Given:
Name: ${name}
Role: ${role}
Experience: ${experience}

Return ONLY valid JSON exactly in this shape:
{
  "plan": [{"day":1,"summary":"..."}],
  "email":{"subject":"...","body":"..."},
  "gap":"...",
  "tasks":["task1","task2","task3","task4","task5"]
}
Do not include any commentary.`;

  let text = '';
  try {
    if (openaiClient) text = await callOpenAI(prompt);
    else if (hfKey) text = await callHuggingFace(prompt);
    else throw new Error('No AI key set. Set OPENAI_API_KEY or HUGGINGFACE_API_KEY in .env');
  } catch (err) {
    console.error('AI call failed:', err.message);
    // Fallback minimal result
    return {
      plan: [{ day: 1, summary: "Meet team and setup workspace" }],
      email: { subject: `Welcome ${name}!`, body: `Hi ${name}, welcome aboard!` },
      gap: "Needs setup and tooling training.",
      tasks: ["Set up laptop", "Fill HR forms", "Meet team lead"]
    };
  }

  // Try to extract JSON
  try {
    const i = text.indexOf('{');
    const jsonText = i >= 0 ? text.slice(i) : text;
    return JSON.parse(jsonText);
  } catch (err) {
    console.error('JSON parse failed, returning fallback', err.message);
    return {
      plan: [{ day: 1, summary: "Meet team and setup workspace" }],
      email: { subject: `Welcome ${name}!`, body: `Hi ${name}, welcome aboard!` },
      gap: "Needs setup and tooling training.",
      tasks: ["Set up laptop", "Fill HR forms", "Meet team lead"]
    };
  }
}

module.exports = { generateOnboarding };
