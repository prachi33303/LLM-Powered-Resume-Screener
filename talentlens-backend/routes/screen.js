import express from "express";
import multer from "multer";
import { screenResume } from "../controllers/screenController.js";

const router = express.Router();
const upload = multer();

router.post("/", upload.single("resume"), screenResume);

export default router;