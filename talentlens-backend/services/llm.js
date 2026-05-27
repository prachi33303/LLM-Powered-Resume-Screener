

import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
  throw new Error("GOOGLE_API_KEY is missing in .env file");
}

const ai = new GoogleGenAI({ apiKey });

export const analyzeResume = async (jd, resume) => {
  const prompt = `
Analyze this resume against the job description.

JOB DESCRIPTION:
${jd}

RESUME:
${resume}

Return ONLY valid JSON:
{
  "candidateName": "string",
  "score": 0,
  "verdict": "HIRE",
  "summary": "summary",
  "matchedSkills": ["skill"],
  "missingSkills": ["skill"]
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
};