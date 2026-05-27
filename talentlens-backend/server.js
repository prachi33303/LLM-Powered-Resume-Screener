import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import screenRoutes from "./routes/screen.js";

dotenv.config();
console.log("GOOGLE KEY:", process.env.GOOGLE_API_KEY ? "Loaded" : "Missing");

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/screen", screenRoutes);

// DB connection
//mongoose.connect(process.env.MONGO_URI)
//.then(() => console.log("MongoDB connected"))
//.catch(err => console.log(err));

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});