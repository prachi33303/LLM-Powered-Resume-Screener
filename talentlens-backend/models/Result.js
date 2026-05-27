import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  candidateName: String,
  score: Number,
  verdict: String,
  summary: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Result", resultSchema);