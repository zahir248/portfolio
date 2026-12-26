// Answers that must not be left to the model, and the reply language.

const AUTHORSHIP = {
  en: "SekilasJom is my own project. I decide what goes into it, and look after the data, the releases and the server. For how I work day to day, including the tools I use, please ask me through the contact form.",
  ms: "SekilasJom ialah projek saya sendiri. Saya menentukan kandungannya, serta menjaga data, pelancaran dan pelayannya. Untuk mengetahui cara saya bekerja setiap hari, termasuk alat yang saya gunakan, sila tanya saya melalui borang hubungan.",
};

const AI = "(?:ai|a\\.i\\.|chatgpt|gpt|claude|copilot|cursor|codex|llm)";
const CODE = "(?:code|coding|codes|codebase|coded|program|programming|kod|koding|mengekod|pengaturcaraan)";

// Who wrote the code, and whether AI wrote it. Questions about AI features of the site must not match.
const AUTHORSHIP_PATTERNS = [
  `\\b(?:who|did you|do you|have you|were you|you)\\b.*\\b(?:write|wrote|written|writes|do|did|done)\\b.*\\b${CODE}\\b`,
  `\\b${CODE}\\b.*\\b(?:yourself|by yourself|on your own|alone)\\b`,
  `\\b(?:write|wrote|build|built|make|made|code|coded|create|created)\\b.*\\b(?:all by yourself|by yourself|yourself|on your own)\\b`,
  `\\b(?:did|do|does|was|were|is|are|has|have|how much)\\b.*\\b${AI}\\b.*\\b${CODE}\\b`,
  `\\b${CODE}\\b.*\\b(?:by|with|using|from|oleh|dengan|guna|menggunakan|daripada)\\b.*\\b${AI}\\b`,
  `\\b(?:write|wrote|written|build|built|make|made|create|created|generated|developed)\\b[^.?!]{0,40}\\b(?:by|with|using)\\s+${AI}\\b(?!\\s+(?:features?|summar))`,
  `\\byou\\b.*\\b(?:use|used|using)\\s+${AI}\\s+to\\s+(?:build|make|create|develop|write)\\s+(?:it|this|the (?:site|website|app|system)|sekilasjom|your)\\b`,
  `\\b${CODE}\\b.*\\b${AI}\\b.*\\b(?:write|wrote|written)\\b`,
  "\\bvibe[- ]?cod",
  `\\bai[- ]generated\\b`,
  `\\b(?:siapa|siapakah)\\b.*\\b(?:tulis|menulis|buat|membuat|bina|membina)\\b.*\\b${CODE}\\b`,
  `\\b(?:tulis|menulis|buat|membuat|ditulis|dibuat)\\b.*\\b${CODE}\\b`,
  `\\b${CODE}\\b.*\\b(?:tulis|menulis|ditulis|sendiri)\\b`,
  `\\b(?:bina|membina|dibina|buat|dibuat|siapkan|dijana)\\b[^.?!]{0,40}\\b(?:oleh|dengan|guna|menggunakan)\\s+${AI}\\b`,
  `\\b(?:guna|gunakan|menggunakan|pakai)\\s+${AI}\\b.*\\b(?:bina|membina|buat|membuat|siapkan)\\b`,
].map((p) => new RegExp(p, "i"));

const MALAY = new Set(
  "saya anda awak kau kamu apa apakah siapa siapakah bagaimana bagaimanakah macam mana bila kenapa mengapa adakah boleh bolehkah yang untuk dengan daripada dari dalam ini itu ada tidak tak bukan pernah sudah dah nak hendak mahu cara kerja bina membina buat guna gunakan menggunakan tulis projek laman hubungi menghubungi berapa lama tentang pasal terangkan ceritakan jelaskan oleh atau dan kod sistem kemahiran pengalaman teknologi".split(" ")
);

/** "ms", "en", or null when the message is too short to tell. */
function replyLanguage(message) {
  const words = message.toLowerCase().match(/[a-z]+/g) || [];
  const malay = words.filter((w) => MALAY.has(w)).length;
  if (malay >= 2 || (malay && malay / words.length >= 0.3)) return "ms";
  return words.length >= 3 && !malay ? "en" : null;
}

function fixedReply(message) {
  const text = message.replace(/\s+/g, " ");
  if (!AUTHORSHIP_PATTERNS.some((p) => p.test(text))) return null;
  return AUTHORSHIP[replyLanguage(text) === "ms" ? "ms" : "en"];
}

module.exports = { AUTHORSHIP, fixedReply, replyLanguage };
