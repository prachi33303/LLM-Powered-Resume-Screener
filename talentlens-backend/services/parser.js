import { createRequire } from "module";
const require = createRequire(import.meta.url);

const pdfParseModule = require("pdf-parse");
const pdf = pdfParseModule.default || pdfParseModule;

export const parseResume = async (file) => {
  if (file.mimetype === "application/pdf") {
    const data = await pdf(file.buffer);
    return data.text;
  }

  return file.buffer.toString("utf-8");
};