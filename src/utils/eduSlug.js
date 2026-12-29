export const SITE_URL = "https://sabjab.com";

/**
 * Generates a clean, URL-safe, keyword-rich slug for Google Search & Lens URLs.
 */
export const slugifyText = (text = "", maxLen = 72) =>
  String(text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, maxLen)
    .replace(/-+$/g, "");

export const buildQuestionSlug = (questionText = "", questionCode = "") => {
  const base = slugifyText(questionText, 64) || "question";
  const code = slugifyText(questionCode, 24);
  if (!code) return base;
  return base.endsWith(code) ? base : `${base}-${code}`;
};

export const buildQuestionSeoTitle = (q = {}) => {
  if (q.seoTitle && String(q.seoTitle).trim()) return String(q.seoTitle).trim();
  const cleanQ = String(q.question || "Exam Question").replace(/\s+/g, " ").trim();
  const shortQ = cleanQ.length > 62 ? `${cleanQ.slice(0, 59).trim()}...` : cleanQ;
  const tag = [q.examLabel || q.exam?.toUpperCase(), q.subject].filter(Boolean).join(" ");
  return tag ? `${shortQ} | ${tag} Answer — Sabjab` : `${shortQ} | Answer — Sabjab Education`;
};

export const buildQuestionSeoDescription = (q = {}) => {
  if (q.seoDescription && String(q.seoDescription).trim()) return String(q.seoDescription).trim();
  const ans = String(q.answer || "").replace(/\s+/g, " ").trim();
  const ref = q.ncertRef ? ` Ref: ${q.ncertRef}.` : "";
  const body = ans
    ? `Answer: ${ans.slice(0, 125)}${ans.length > 125 ? "..." : ""}${ref} Free 3-step hints & Hinglish solution on Sabjab Education.`
    : `Step-by-step solution, Hint Ladder, and Board/Shortcut answer for ${q.subject || "exam"} question on Sabjab Education.`;
  return body.slice(0, 160);
};

export const buildQuestionImageAlt = (q = {}) => {
  if (q.imageAlt && String(q.imageAlt).trim()) return String(q.imageAlt).trim();
  const cleanQ = String(q.question || "").replace(/\s+/g, " ").trim();
  const tag = [q.subject, q.examLabel || q.exam?.toUpperCase()].filter(Boolean).join(" ");
  return `${cleanQ.slice(0, 140)}${tag ? ` - ${tag} Question & Answer` : ""}`;
};
