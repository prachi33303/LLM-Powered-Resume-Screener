import { parseResume } from "../services/parser.js";
import { analyzeResume } from "../services/llm.js";

export const screenResume = async (req, res) => {
  try {
    const { jd, resumeText } = req.body;

    if (!jd) {
      return res.status(400).json({ error: "Job description is required" });
    }

    let resume = resumeText;

    if (req.file) {
      resume = await parseResume(req.file);
    }

    if (!resume) {
      return res.status(400).json({ error: "Resume is required" });
    }

    const raw = await analyzeResume(jd, resume);

    const cleaned = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    res.json({
      candidateName: parsed.candidateName || "Unknown Candidate",
      score: parsed.score || parsed.overallScore || 0,
      verdict: parsed.verdict || "MAYBE",
      summary: parsed.summary || "",
      matchedSkills: parsed.matchedSkills || [],
      missingSkills: parsed.missingSkills || [],
    });
  } catch (err) {
  console.error("FULL SCREENING ERROR:", err);
  res.status(500).json({ error: err.message });
}
};
 