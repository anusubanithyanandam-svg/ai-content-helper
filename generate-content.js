require('dotenv').config();
const fs = require('fs');
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const topic = fs.readFileSync('topic.txt', 'utf-8');

async function generateContent() {
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: `You are a YouTube & Amazon KDP SEO Content Strategist. Based on the following topic, generate:
1. 3 catchy, clickable Titles
2. A short, engaging SEO Description with hashtags
3. 10 relevant search Tags / Keywords
4. A 1-line hook for the first 3 seconds

Topic details:
${topic}`
  });
  console.log(response.text);
}

generateContent();