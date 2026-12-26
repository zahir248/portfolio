// Embeds the chatbot's knowledge once per deployment. Vercel runs this as "vercel-build", where
// GEMINI_API_KEY is available. The result is not committed.
// It never fails the deployment: without a usable file, api/chat.js embeds the knowledge itself.
const { writeFileSync } = require("node:fs");
const { join } = require("node:path");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const chunks = require("../knowledge/chunks.json");
const { chunkText, fingerprint, embedTexts } = require("../api/_embeddings.js");

const out = join(__dirname, "..", "knowledge", "embeddings.json");

(async () => {
  let data = { fingerprint: "", vectors: [] };
  try {
    if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not set");
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const vectors = await embedTexts(genAI, chunks.map(chunkText), [5000, 20000, 40000]);
    data = {
      fingerprint: fingerprint(chunks),
      vectors: vectors.map((v) => v.map((n) => Number(n.toFixed(6)))),
    };
    console.log(`Embedded ${vectors.length} knowledge chunks`);
  } catch (err) {
    console.warn("Knowledge not embedded at build time:", err.message);
  }
  writeFileSync(out, JSON.stringify(data));
})();
