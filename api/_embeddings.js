// Shared by the chat function and the build script (the leading underscore keeps Vercel from serving it).
const { createHash } = require("node:crypto");

const EMBEDDING_MODEL = process.env.GEMINI_EMBEDDING_MODEL || "gemini-embedding-001";

const chunkText = (chunk) => `${chunk.title}\n${chunk.text}`;

/** Changes whenever the model or any knowledge text changes, so old embeddings are never reused. */
function fingerprint(chunks) {
  return createHash("sha256")
    .update(JSON.stringify([EMBEDDING_MODEL, chunks.map(chunkText)]))
    .digest("hex");
}

/** Runs a Gemini call again when it is refused for being busy or over the per-minute limit. */
async function withRetry(call, waits = [800, 2500]) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await call();
    } catch (err) {
      const temporary = [429, 500, 503].includes(err?.status);
      if (!temporary || attempt >= waits.length) throw err;
      await new Promise((r) => setTimeout(r, waits[attempt] + Math.random() * 400));
    }
  }
}

/** Embeds all texts in one request. */
async function embedTexts(genAI, texts, waits) {
  const model = genAI.getGenerativeModel({ model: EMBEDDING_MODEL });
  const result = await withRetry(
    () =>
      model.batchEmbedContents({
        requests: texts.map((text) => ({ content: { role: "user", parts: [{ text }] } })),
      }),
    waits
  );
  const vectors = result.embeddings.map((e) => e.values);
  if (vectors.length !== texts.length || vectors.some((v) => !v?.length)) {
    throw new Error("Gemini returned incomplete embeddings");
  }
  return vectors;
}

module.exports = { chunkText, fingerprint, embedTexts, withRetry };
