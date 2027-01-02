import GlobalConfig from "../models/globalConfig.js";
import { solutionLines } from "./solutionLines.js";
import { formatMathHtml, MATH_HTML_CSS } from "./mathHtml.js";

const CONFIG_KEY = "edu_pdf_branding";

export const DEFAULT_EDU_BRANDING = {
  brandName: "SabJab.com",
  tagline: "Free NCERT-Verified PYQs • Boards • NEET • IIT JEE",
  logoUrl: "",
  website: "https://sabjab.com",
  footerNote:
    "Free Solved PYQs, Hint Ladders & Stepwise NCERT Solutions • Study smarter at SabJab.com",
  watermarkText: "SabJab.com",
  showWatermark: true,
  primaryColor: "#03102e",
  accentColor: "#FFB300",
};

/**
 * Crisp built-in vector logo mark for SabJab.com Education.
 * Used automatically whenever no custom logo image has been uploaded in Manager.
 * Zero external requests, razor-sharp at any print DPI.
 */
export const DEFAULT_SABJAB_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="SabJab.com logo">
  <rect x="0" y="0" width="64" height="64" rx="14" fill="#03102e"/>
  <path d="M32 9L14 16v14.5C14 42.3 21.8 51.6 32 55c10.2-3.4 18-12.7 18-24.5V22" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M44 7l1.8 4.4L50.2 13l-4.4 1.8L44 19.2l-1.8-4.4L37.8 13l4.4-1.6z" fill="#FFB300"/>
  <path d="M17.5 34.5c4.8-2 9.8-1.4 14.5 2.4v10c-4.7-3.4-9.7-4-14.5-2V34.5z" fill="#ffffff"/>
  <path d="M46.5 34.5c-4.8-2-9.8-1.4-14.5 2.4v10c4.7-3.4 9.7-4 14.5-2V34.5z" fill="#e2e8f0"/>
  <path d="M22.5 37.8l3.5 3.6 3.7-4.5" fill="none" stroke="#16A34A" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M29.5 37L40 22.8" fill="none" stroke="#FFB300" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M34.2 23.4L41.8 20.6l-1 8z" fill="#FFB300"/>
</svg>`;

const sanitizeHex = (val, fallback) => {
  const s = String(val || "").trim();
  return /^#[0-9a-fA-F]{6}$/.test(s) ? s : fallback;
};

export const sanitizeLogoUrl = (raw) => {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s.slice(0, 1200);
  if (/^data:image\/(png|jpe?g|webp);base64,/i.test(s)) return s.slice(0, 400000);
  return "";
};

const sanitizeWebsite = (raw) => {
  const s = String(raw || "").trim();
  if (!s) return DEFAULT_EDU_BRANDING.website;
  if (/^https?:\/\//i.test(s)) return s.slice(0, 240);
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(s)) return `https://${s}`.slice(0, 240);
  return DEFAULT_EDU_BRANDING.website;
};

export const normalizeEduBranding = (raw = {}) => ({
  brandName: String(raw.brandName || DEFAULT_EDU_BRANDING.brandName).trim().slice(0, 64) || DEFAULT_EDU_BRANDING.brandName,
  tagline: String(raw.tagline || DEFAULT_EDU_BRANDING.tagline).trim().slice(0, 120) || DEFAULT_EDU_BRANDING.tagline,
  logoUrl: sanitizeLogoUrl(raw.logoUrl),
  website: sanitizeWebsite(raw.website),
  footerNote:
    String(raw.footerNote ?? DEFAULT_EDU_BRANDING.footerNote).trim().slice(0, 200) ||
    DEFAULT_EDU_BRANDING.footerNote,
  watermarkText:
    String(raw.watermarkText ?? DEFAULT_EDU_BRANDING.watermarkText).trim().slice(0, 40) ||
    DEFAULT_EDU_BRANDING.watermarkText,
  showWatermark:
    typeof raw.showWatermark === "boolean"
      ? raw.showWatermark
      : DEFAULT_EDU_BRANDING.showWatermark,
  primaryColor: sanitizeHex(raw.primaryColor, DEFAULT_EDU_BRANDING.primaryColor),
  accentColor: sanitizeHex(raw.accentColor, DEFAULT_EDU_BRANDING.accentColor),
  updatedAt: raw.updatedAt || null,
});

export const getEduBranding = async () => {
  try {
    const doc = await GlobalConfig.findOne({ key: CONFIG_KEY }).lean();
    if (!doc?.value) return { ...DEFAULT_EDU_BRANDING, updatedAt: null };
    return normalizeEduBranding({ ...doc.value, updatedAt: doc.updatedAt || null });
  } catch {
    return { ...DEFAULT_EDU_BRANDING, updatedAt: null };
  }
};

export const saveEduBranding = async (patch = {}) => {
  const current = await getEduBranding();
  const next = normalizeEduBranding({
    ...current,
    ...patch,
    logoUrl: patch.logoUrl !== undefined ? patch.logoUrl : current.logoUrl,
  });
  const toStore = {
    brandName: next.brandName,
    tagline: next.tagline,
    logoUrl: next.logoUrl,
    website: next.website,
    footerNote: next.footerNote,
    watermarkText: next.watermarkText,
    showWatermark: next.showWatermark,
    primaryColor: next.primaryColor,
    accentColor: next.accentColor,
  };
  const saved = await GlobalConfig.findOneAndUpdate(
    { key: CONFIG_KEY },
    {
      $set: {
        value: toStore,
        description: "Logo, wordmark & visual theme for Sabjab Education exported PDFs",
      },
    },
    { upsert: true, new: true }
  ).lean();
  return normalizeEduBranding({ ...saved.value, updatedAt: saved.updatedAt || new Date() });
};

const getCardAccent = (it = {}) => {
  const m = Number(it.marks) || 1;
  const t = String(it.type || "").trim();
  if (t === "MCQ") return { color: "#2563EB", soft: "#EFF6FF", label: "MCQ" };
  if (t === "Numerical") return { color: "#BE185D", soft: "#FDF2F8", label: "Numerical" };
  if (m <= 1) return { color: "#0891B2", soft: "#ECFEFF", label: "VSA 1M" };
  if (m === 2) return { color: "#15803D", soft: "#ECFDF5", label: "SA 2M" };
  if (m === 3) return { color: "#D97706", soft: "#FFFBEB", label: "SA 3M" };
  if (m === 4) return { color: "#7C3AED", soft: "#F5F3FF", label: "Case 4M" };
  return { color: "#DC2626", soft: "#FEF2F2", label: `LA ${m}M` };
};

const formatBrandWordmarkHtml = (name, accent, escHtml) => {
  const s = String(name || "SabJab.com").trim();
  const dotIdx = s.lastIndexOf(".");
  if (dotIdx > 0 && dotIdx < s.length - 1) {
    return `${escHtml(s.slice(0, dotIdx))}<span style="color:${escHtml(accent)}">${escHtml(s.slice(dotIdx))}</span>`;
  }
  return escHtml(s);
};

const summarizeQuestionTypes = (items = []) => {
  const counts = {};
  for (const it of items) {
    const a = getCardAccent(it);
    counts[a.label] = (counts[a.label] || 0) + 1;
  }
  const order = ["MCQ", "Numerical", "VSA 1M", "SA 2M", "SA 3M", "Case 4M"];
  return Object.entries(counts)
    .sort(([a], [b]) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    })
    .slice(0, 4)
    .map(([k, v]) => `${v} ${k}`)
    .join(" • ");
};

const splitMatchTokens = (block = "", regex) => {
  const src = String(block || "").trim();
  if (!src) return [];
  const matches = [];
  let m;
  const re = new RegExp(regex.source, regex.flags.includes("g") ? regex.flags : `${regex.flags}g`);
  while ((m = re.exec(src)) !== null) {
    matches.push({ index: m.index, end: m.index + m[0].length, key: m[2] || m[1] });
  }
  if (matches.length < 2) return [];
  return matches.map((cur, i) => {
    const rawEnd = i + 1 < matches.length ? matches[i + 1].index : src.length;
    return { key: cur.key, text: src.slice(cur.end, rawEnd).replace(/[\s,;]+$/, "").trim() };
  });
};

const formatQuestionHtml = (rawText = "", escHtml) => {
  const text = String(rawText || "").trim();
  if (!text) return "";

  // 1. Assertion (A) / Reason (R)
  const arMatch = text.match(/^(?:([\s\S]*?)\s+)?Assertion\s*\(A\)\s*:\s*([\s\S]+?)\s*Reason\s*\(R\)\s*:\s*([\s\S]+)$/i);
  if (arMatch) {
    const intro = (arMatch[1] || "").trim();
    return `${intro ? `<div class="qprompt">${formatMathHtml(intro, escHtml)}</div>` : ""}<div class="ar-stack"><div class="ar-box ar-a"><span>ASSERTION (A)</span>${formatMathHtml(arMatch[2].trim(), escHtml)}</div><div class="ar-box ar-r"><span>REASON (R)</span>${formatMathHtml(arMatch[3].trim(), escHtml)}</div></div>`;
  }

  const getHeaders = (prompt) => {
    const hm = String(prompt).match(/Match\s+(Column\s+[A-Z0-9I]+(?:\s*\([^)]+\))?)\s+with\s+(Column\s+[A-Z0-9I]+(?:\s*\([^)]+\))?)/i);
    return hm ? [hm[1].trim(), hm[2].trim()] : ["Column A", "Column B"];
  };
  const renderTbl = (prompt, leftH, rightH, rows) =>
    `<div class="qprompt">${formatMathHtml(prompt, escHtml)}</div><table class="mtbl"><thead><tr><th>${formatMathHtml(leftH, escHtml)}</th><th>${formatMathHtml(rightH, escHtml)}</th></tr></thead><tbody>${rows
      .map(
        (r) =>
          `<tr><td>${r.lk ? `<strong class="mk-l">${escHtml(r.lk)}</strong> ` : ""}${formatMathHtml(r.lt, escHtml)}</td><td>${r.rk ? `<strong class="mk-r">${escHtml(r.rk)}</strong> ` : ""}${formatMathHtml(r.rt, escHtml)}</td></tr>`
      )
      .join("")}</tbody></table>`;

  const parsePairBlocks = (leftBlock, rightBlock) => {
    const leftItems = splitMatchTokens(leftBlock, /(?:^|[,;]\s*)([A-Za-z]|[ivxIVX]{1,4})\.\s+/);
    const hasParen = /\(\s*(?:i|ii|iii|iv|v|vi|I|II|III|IV|V|VI|[1-6])\s*\)/.test(rightBlock);
    let rightItems = hasParen
      ? splitMatchTokens(rightBlock, /(?:^|[,;\s]+)\(\s*(i{1,3}|iv|v|vi|I{1,3}|IV|V|VI|[1-6])\s*\)\s+/)
      : [];
    if (rightItems.length < 2) {
      rightItems = splitMatchTokens(rightBlock, /(?:^|[,;]\s*|\s+)(i{1,3}|iv|v|vi|I{1,3}|IV|V|VI|[1-6]|[a-z])\.\s+/);
    }
    return { leftItems, rightItems, hasParen };
  };

  // 2. Pipe-separated Match Columns
  if (/match/i.test(text) && text.includes("|")) {
    const ci = text.indexOf(":");
    const prompt = ci > -1 ? text.slice(0, ci + 1).trim() : "Match the following:";
    const [lp, rp] = (ci > -1 ? text.slice(ci + 1) : text).split("|");
    const { leftItems, rightItems, hasParen } = parsePairBlocks(lp, rp);
    if (leftItems.length >= 2 && rightItems.length >= 2) {
      const [lh, rh] = getHeaders(prompt);
      const max = Math.max(leftItems.length, rightItems.length);
      const rows = Array.from({ length: max }, (_, i) => ({
        lk: leftItems[i] ? `${leftItems[i].key}.` : "",
        lt: (leftItems[i]?.text || "").replace(/\.$/, ""),
        rk: rightItems[i] ? (hasParen ? `(${rightItems[i].key})` : `${rightItems[i].key}.`) : "",
        rt: (rightItems[i]?.text || "").replace(/\.$/, ""),
      }));
      return renderTbl(prompt, lh, rh, rows);
    }
  }

  // 3 & 4. Multi-line Match Columns (paired or 2-block)
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length >= 3 && /match/i.test(lines[0])) {
    const paired = [];
    for (const ln of lines.slice(1)) {
      const pm = ln.match(/^([A-Za-z0-9]+)\.\s+(.+?)\s+[—–]\s+([ivxIVX0-9]+)\.\s+(.+)$/);
      if (pm) paired.push({ lk: `${pm[1]}.`, lt: pm[2].trim(), rk: `${pm[3]}.`, rt: pm[4].trim() });
    }
    const [lh, rh] = getHeaders(lines[0]);
    if (paired.length >= 2) return renderTbl(lines[0], lh, rh, paired);

    const { leftItems, rightItems, hasParen } = parsePairBlocks(lines[1], lines.slice(2).join(" "));
    if (leftItems.length >= 2 && rightItems.length >= 2) {
      const max = Math.max(leftItems.length, rightItems.length);
      const rows = Array.from({ length: max }, (_, i) => ({
        lk: leftItems[i] ? `${leftItems[i].key}.` : "",
        lt: leftItems[i]?.text || "",
        rk: rightItems[i] ? (hasParen ? `(${rightItems[i].key})` : `${rightItems[i].key}.`) : "",
        rt: rightItems[i]?.text || "",
      }));
      return renderTbl(lines[0], lh, rh, rows);
    }
  }

  // 5. Bullet 2-col table
  const bRows = lines
    .filter((l) => /^•\s+/.test(l) && /\s+[—–]\s+/.test(l))
    .map((l) => {
      const parts = l.replace(/^•\s+/, "").split(/\s+[—–]\s+/);
      return { lk: "", lt: (parts[0] || "").trim(), rk: "", rt: parts.slice(1).join(" — ").trim() };
    });
  if (bRows.length >= 2) {
    const prompt = lines.filter((l) => !/^•\s+/.test(l)).join(" ").trim() || "Complete the table:";
    return renderTbl(prompt, "Column A", "Column B", bRows);
  }

  // 6. Multi-statement MCQs
  if (!/match/i.test(text) && !/\([ab]\)/i.test(text) && !/expand/i.test(text)) {
    const idx = text.search(/\(\s*i\s*\)\s+/i);
    if (idx > 10) {
      const items = splitMatchTokens(text.slice(idx), /(?:^|\s+)\(\s*(i{1,3}|iv|v|vi|[1-6])\s*\)\s+/i);
      if (items.length >= 3) {
        return `<div class="qprompt">${formatMathHtml(text.slice(0, idx).trim(), escHtml)}</div><div class="stmt-list">${items
          .map((it) => `<div class="stmt-it"><b>(${escHtml(it.key)})</b> ${formatMathHtml(it.text, escHtml)}</div>`)
          .join("")}</div>`;
      }
    }
  }

  return formatMathHtml(text, escHtml).replace(/\n/g, "<br/>");
};

const formatNcertPointer = (it = {}) => {
  if (it.ncertRef && (it.ncertPage || it.ncertLine)) {
    const extras = [];
    if (it.ncertPage && !String(it.ncertRef).toLowerCase().includes(String(it.ncertPage).toLowerCase())) {
      extras.push(`p. ${it.ncertPage}`);
    }
    if (it.ncertPara && !String(it.ncertRef).toLowerCase().includes("para")) {
      extras.push(`Para ${it.ncertPara}`);
    }
    if (it.ncertLine && !String(it.ncertRef).toLowerCase().includes("line")) {
      extras.push(`Line ${it.ncertLine}`);
    }
    if (it.ncertFig && !String(it.ncertRef).toLowerCase().includes("fig")) {
      extras.push(`Fig. ${it.ncertFig}`);
    }
    return [it.ncertRef, ...extras].filter(Boolean).join(" • ");
  }
  return it.ncertRef || "";
};

export const renderSabjabBookletHtml = ({
  docTitle,
  headline,
  items = [],
  totalMarks = 0,
  mode = "full",
  groupBy = "marks",
  branding = DEFAULT_EDU_BRANDING,
  staffLinksHtml = "",
  getGroupHeading,
  fmtExamYear,
  escHtml,
}) => {
  const solutionHtml = value => solutionLines(value).map(line => formatMathHtml(line, escHtml)).join("<br/>");
  const b = normalizeEduBranding(branding);
  const primary = b.primaryColor;
  const accent = b.accentColor;
  const cleanHost = b.website.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  const dateLabel = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const modeLabel =
    mode === "questions"
      ? "Question Paper"
      : mode === "answerkey"
        ? "Answer Key Only"
        : "Paper + Solutions";
  const typeSummary = summarizeQuestionTypes(items) || "Mixed PYQs";
  const estMins = Math.max(10, Math.round(totalMarks * 1.5));

  const logoInner = b.logoUrl
    ? `<img src="${escHtml(b.logoUrl)}" alt="${escHtml(b.brandName)} logo" class="logo-img" />`
    : DEFAULT_SABJAB_LOGO_SVG;

  const miniLogoInner = b.logoUrl
    ? `<img src="${escHtml(b.logoUrl)}" alt="${escHtml(b.brandName)}" class="mini-logo-img" />`
    : DEFAULT_SABJAB_LOGO_SVG;

  const groups = {};
  items.forEach((it, idx) => {
    const num = idx + 1;
    const gKey = getGroupHeading(it);
    if (!groups[gKey]) groups[gKey] = [];
    groups[gKey].push({ ...it, num });
  });

  const sectionsHtml =
    mode === "answerkey"
      ? ""
      : Object.entries(groups)
          .map(([heading, list], sIdx) => {
            const secMarks = list.reduce((s, x) => s + (Number(x.marks) || 1), 0);
            const rows = list
              .map((it) => {
                const styleMeta = getCardAccent(it);
                const opts =
                  Array.isArray(it.options) && it.options.length > 0
                    ? `<div class="opts">${it.options
                        .map(
                          (o, oi) =>
                            `<div class="opt-item"><span class="opt-ltr">${String.fromCharCode(65 + oi)}</span><span>${formatMathHtml(o, escHtml)}</span></div>`
                        )
                        .join("")}</div>`
                    : mode === "questions"
                      ? `<div class="write-lines"><div></div><div></div>${Number(it.marks) >= 3 ? "<div></div>" : ""}${Number(it.marks) >= 5 ? "<div></div>" : ""}</div>`
                      : "";
                const crumb = [it.topic, it.subtopic && it.subtopic !== it.topic ? it.subtopic : ""]
                  .filter(Boolean)
                  .join(" › ");
                const imgHtml = it.imageUrl
                  ? `<figure class="q-diagram"><img src="${escHtml(it.imageUrl)}" alt="${escHtml(it.imageAlt || "Question diagram")}" /></figure>`
                  : "";
                return `<div class="qcard" style="border-left-color:${styleMeta.color}">
                  <div class="qmeta">
                    <div class="qmeta-left">
                      <span class="qnum" style="background:${primary};color:${accent}">Q${it.num}</span>
                      <span class="type-pill" style="color:${styleMeta.color};background:${styleMeta.soft}">${escHtml(styleMeta.label)}</span>
                      <span class="crumb">${escHtml(crumb || it.chapter || "")}</span>
                    </div>
                    <div class="qmeta-right">
                      <span class="yr-pill">${escHtml(fmtExamYear(it))}</span>
                      <span class="m-pill">${it.marks || 1}M</span>
                    </div>
                  </div>
                  <div class="qtext">${formatQuestionHtml(it.question, escHtml)}</div>
                  ${imgHtml}
                  ${opts}
                </div>`;
              })
              .join("");
            return `<section class="sec-block">
              <div class="sec-bar">
                <div class="sec-bar-left">
                  <span class="sec-idx">${String(sIdx + 1).padStart(2, "0")}</span>
                  <span class="sec-name">${escHtml(heading)}</span>
                </div>
                <span class="sec-meta">${list.length} ${list.length === 1 ? "Q" : "Qs"} • ${secMarks}M</span>
              </div>
              ${rows}
            </section>`;
          })
          .join("");

  const keyGrid =
    mode === "questions"
      ? ""
      : `<div class="keybox">
          <div class="key-head">
            <span>Answer Key at a Glance</span>
            <small>${items.length} Questions • Quick Check</small>
          </div>
          <div class="kgrid">${items
            .map((it, i) => {
              const isMcq = it.type === "MCQ" && Array.isArray(it.options) && it.options.length > 0;
              const lbl = isMcq ? String.fromCharCode(65 + (it.correctOptionIndex ?? 0)) : "See Sol.";
              return `<div class="kcell ${isMcq ? "kcell-mcq" : ""}"><strong>Q${i + 1}</strong><span>${escHtml(lbl)}</span></div>`;
            })
            .join("")}</div>
        </div>`;

  const solHtml =
    mode === "full"
      ? `<div class="pb"></div>
        <div class="sol-banner">
          <div class="sol-banner-brand">${miniLogoInner}<span>${formatBrandWordmarkHtml(b.brandName, accent, escHtml)}</span></div>
          <div class="sol-banner-title">Detailed NCERT-Verified Solutions</div>
          <div class="sol-banner-sub">Stepwise Board Marking Scheme • Quick Tricks • Hinglish Recall • NCERT Line Pointers</div>
        </div>
        ${items
          .map((it, i) => {
            const styleMeta = getCardAccent(it);
            const steps = (it.steps || []).map((s) => `<li>${solutionHtml(s)}</li>`).join("");
            const crumb = [
              it.chapter,
              it.topic && it.topic !== it.chapter ? it.topic : "",
              it.subtopic && it.subtopic !== it.topic ? it.subtopic : "",
            ]
              .filter(Boolean)
              .join(" › ");
            const refStr = formatNcertPointer(it);
            return `<div class="scard" style="border-left-color:${styleMeta.color}">
              <div class="qmeta">
                <div class="qmeta-left">
                  <span class="qnum" style="background:${primary};color:${accent}">Q${i + 1}</span>
                  <span class="crumb">${escHtml(crumb)}</span>
                </div>
                <div class="qmeta-right">
                  <span class="yr-pill">${escHtml(fmtExamYear(it))}</span>
                  <span class="m-pill">${it.marks || 1}M</span>
                </div>
              </div>
              <div class="ans">
                <span class="ans-tag">FINAL ANSWER</span>
                <div class="ans-body">${solutionHtml(it.answer)}</div>
              </div>
              ${it.solutionImageUrl ? `<figure class="q-diagram"><img src="${escHtml(it.solutionImageUrl)}" alt="${escHtml(it.solutionImageAlt || "Solution explanation diagram")}" /></figure>` : ""}
              ${steps ? `<div class="steps-lbl">Board Marking Steps</div><ol>${steps}</ol>` : ""}
              ${it.solutions?.shortcut ? `<div class="tip"><strong>Quick Trick:</strong> ${solutionHtml(it.solutions.shortcut)}</div>` : ""}
              ${it.solutions?.hinglish ? `<div class="hing"><strong>Hinglish Recall:</strong> ${solutionHtml(it.solutions.hinglish)}</div>` : ""}
              ${refStr ? `<div class="ref">NCERT Pointer: ${escHtml(refStr)}</div>` : ""}
            </div>`;
          })
          .join("")}`
      : "";

  const watermarkHtml =
    b.showWatermark && b.watermarkText
      ? `<div class="wm" aria-hidden="true">${escHtml(b.watermarkText)}</div>`
      : "";

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escHtml(docTitle)}</title>
<style>
  @page { size: A4; margin: 12mm 11mm 14mm; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; background: #eef2f7; margin: 0; padding: 18px 14px 36px; line-height: 1.5; }
  .sheet { max-width: 840px; margin: 0 auto; background: #ffffff; border-radius: 16px; padding: 20px; box-shadow: 0 12px 36px rgba(3,16,46,0.12); position: relative; overflow: hidden; }
  .wm { display: none; position: fixed; top: 44%; left: 50%; transform: translate(-50%, -50%) rotate(-32deg); font-size: 68px; font-weight: 900; letter-spacing: 3px; color: ${primary}; opacity: 0.038; pointer-events: none; z-index: 0; white-space: nowrap; }
  .bar { max-width: 840px; margin: 0 auto 12px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
  .bar-hint { font-size: 11.5px; color: #475569; font-weight: 600; }
  .bar-actions { display: flex; flex-wrap: wrap; gap: 7px; justify-content: flex-end; }
  .btn { background: ${primary}; color: ${accent}; border: none; padding: 9px 15px; border-radius: 9px; font-weight: 800; cursor: pointer; font-size: 12.5px; text-decoration: none; box-shadow: 0 4px 12px rgba(3,16,46,0.18); }
  .btn-alt { background: #ffffff; color: ${primary}; border: 1px solid #cbd5e1; box-shadow: none; padding: 8px 12px; }
  /* Cover Banner */
  .cover { background: linear-gradient(135deg, ${primary} 0%, #0b2459 68%, #123678 100%); color: #ffffff; padding: 22px 24px 20px; border-radius: 14px; border-bottom: 5px solid ${accent}; position: relative; overflow: hidden; margin-bottom: 12px; }
  .cover::after { content: ""; position: absolute; right: -55px; top: -55px; width: 190px; height: 190px; border-radius: 50%; border: 26px solid rgba(255,179,0,0.10); pointer-events: none; }
  .cover-top { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; position: relative; z-index: 1; }
  .brand-row { display: flex; align-items: center; gap: 12px; }
  .logo-box { width: 52px; height: 52px; border-radius: 12px; overflow: hidden; background: #ffffff; border: 2px solid ${accent}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .logo-box svg, .logo-img { width: 100%; height: 100%; object-fit: contain; display: block; }
  .brand-name { font-size: 23px; font-weight: 900; letter-spacing: -0.3px; line-height: 1.05; }
  .brand-tag { font-size: 10.5px; color: #cbd5e1; font-weight: 700; letter-spacing: 0.4px; margin-top: 2px; }
  .cover-pill { background: ${accent}; color: ${primary}; font-size: 10.5px; font-weight: 900; padding: 5px 11px; border-radius: 999px; letter-spacing: 0.5px; text-transform: uppercase; white-space: nowrap; }
  .cover-date { font-size: 10.5px; color: #cbd5e1; text-align: right; margin-top: 4px; font-weight: 600; }
  .cover h1 { margin: 14px 0 12px; font-size: 21px; line-height: 1.25; font-weight: 900; position: relative; z-index: 1; }
  .stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; position: relative; z-index: 1; }
  .stat-tile { background: rgba(255,255,255,0.09); border: 1px solid rgba(255,255,255,0.16); border-radius: 10px; padding: 8px 10px; }
  .stat-lbl { font-size: 9px; font-weight: 800; color: ${accent}; letter-spacing: 0.6px; text-transform: uppercase; }
  .stat-val { font-size: 13.5px; font-weight: 900; color: #ffffff; margin-top: 2px; line-height: 1.2; }
  .inst-strip { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 10px; padding: 8px 12px; font-size: 11.5px; color: #78350f; font-weight: 600; margin-bottom: 16px; }
  .inst-strip a { color: ${primary}; font-weight: 800; text-decoration: none; }
  /* Section Bars */
  .sec-block { margin-bottom: 16px; }
  .sec-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: ${primary}; color: #ffffff; padding: 8px 12px; border-radius: 10px; border-bottom: 3px solid ${accent}; margin: 14px 0 10px; break-after: avoid; page-break-after: avoid; }
  .sec-bar-left { display: flex; align-items: center; gap: 9px; }
  .sec-idx { background: ${accent}; color: ${primary}; font-size: 11px; font-weight: 900; padding: 2px 7px; border-radius: 6px; }
  .sec-name { font-size: 14px; font-weight: 900; }
  .sec-meta { font-size: 11.5px; font-weight: 800; color: #e2e8f0; white-space: nowrap; }
  /* Question & Solution Cards */
  .qcard, .scard { position: relative; z-index: 1; background: #ffffff; border: 1px solid #dbe4f0; border-left-width: 4px; border-radius: 10px; padding: 11px 13px; margin-bottom: 9px; break-inside: avoid; page-break-inside: avoid; }
  .qmeta { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
  .qmeta-left { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
  .qmeta-right { display: flex; align-items: center; gap: 5px; }
  .qnum { font-size: 11px; font-weight: 900; padding: 2px 8px; border-radius: 6px; }
  .type-pill { font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 999px; }
  .crumb { font-size: 10.5px; color: #64748b; font-weight: 700; }
  .yr-pill { background: #fef3c7; color: #92400e; font-size: 10.5px; font-weight: 800; padding: 2px 8px; border-radius: 999px; white-space: nowrap; }
  .m-pill { background: #f1f5f9; color: #0f172a; font-size: 10.5px; font-weight: 900; padding: 2px 7px; border-radius: 6px; white-space: nowrap; }
  .qtext { font-size: 13.5px; font-weight: 600; color: #0f172a; line-height: 1.5; }
  .q-diagram { margin: 9px 0 4px; padding: 8px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; text-align: center; break-inside: avoid; page-break-inside: avoid; }
  .q-diagram img { max-width: 100%; max-height: 290px; height: auto; border-radius: 7px; display: block; margin: 0 auto; object-fit: contain; }
  .qprompt { font-weight: 700; color: #0f172a; margin-bottom: 6px; }
  .mtbl { width: 100%; border-collapse: collapse; margin: 4px 0 2px; border: 1.5px solid #cbd5e1; border-radius: 8px; overflow: hidden; font-size: 12.2px; }
  .mtbl th { background: ${primary}; color: ${accent}; text-align: left; padding: 6px 9px; font-size: 11px; font-weight: 900; border-bottom: 2px solid ${accent}; }
  .mtbl td { padding: 6px 9px; border-top: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; vertical-align: top; font-weight: 600; color: #1e293b; }
  .mtbl tr:nth-child(even) td { background: #f8fafc; }
  .mtbl td:last-child, .mtbl th:last-child { border-right: none; }
  .mk-l { color: ${primary}; } .mk-r { color: #1d4ed8; }
  .ar-stack { display: flex; flex-direction: column; gap: 5px; margin: 2px 0; }
  .ar-box { border-radius: 7px; padding: 6px 9px; font-size: 12.4px; font-weight: 600; border-left: 3.5px solid #4f46e5; background: #eef2ff; color: #0f172a; }
  .ar-box span { display: inline-block; font-size: 9px; font-weight: 900; color: #ffffff; background: #4f46e5; padding: 1px 6px; border-radius: 4px; margin-right: 6px; letter-spacing: 0.4px; }
  .ar-r { border-left-color: #d97706; background: #fffbeb; }
  .ar-r span { background: #d97706; }
  .stmt-list { display: flex; flex-direction: column; gap: 3px; }
  .stmt-it { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 4px 8px; font-size: 12.2px; }
  .stmt-it b { color: #1d4ed8; margin-right: 4px; }
  .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 12px; margin-top: 8px; }
  .opt-item { display: flex; align-items: flex-start; gap: 7px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 5px 8px; font-size: 12.2px; color: #1e293b; }
  .opt-ltr { width: 19px; height: 19px; border-radius: 50%; background: #e2e8f0; color: #0f172a; font-weight: 900; font-size: 10.5px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
  .write-lines { margin-top: 10px; }
  .write-lines div { height: 22px; border-bottom: 1px dashed #cbd5e1; }
  /* Answer Key */
  .keybox { position: relative; z-index: 1; background: #f8fafc; border: 1px solid #cbd5e1; border-top: 4px solid #16a34a; border-radius: 12px; padding: 14px; margin-top: 18px; break-inside: avoid; page-break-inside: avoid; }
  .key-head { display: flex; justify-content: space-between; align-items: center; font-size: 15px; font-weight: 900; color: ${primary}; margin-bottom: 10px; }
  .key-head small { font-size: 11px; color: #15803d; font-weight: 800; }
  .kgrid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
  .kcell { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 7px; padding: 5px 8px; font-size: 11.5px; display: flex; justify-content: space-between; align-items: center; }
  .kcell-mcq { background: #ecfdf5; border-color: #a7f3d0; }
  .kcell-mcq span { color: #15803d; font-weight: 900; }
  /* Solutions Banner & Cards */
  .sol-banner { background: linear-gradient(135deg, ${primary} 0%, #0f2c68 100%); color: #ffffff; padding: 14px 18px; border-radius: 12px; border-bottom: 4px solid ${accent}; margin-bottom: 14px; break-after: avoid; page-break-after: avoid; }
  .sol-banner-brand { display: flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 900; margin-bottom: 4px; }
  .mini-logo-img, .sol-banner-brand svg, .foot-brand svg { width: 22px; height: 22px; border-radius: 5px; object-fit: contain; display: block; flex-shrink: 0; }
  .sol-banner-title { font-size: 18px; font-weight: 900; }
  .sol-banner-sub { font-size: 11px; color: #cbd5e1; margin-top: 2px; font-weight: 600; }
  .ans { background: #ecfdf5; border-left: 3.5px solid #16a34a; color: #064e3b; padding: 7px 10px; border-radius: 7px; margin: 6px 0; }
  .ans-tag { display: inline-block; font-size: 9px; font-weight: 900; letter-spacing: 0.6px; color: #15803d; margin-bottom: 1px; }
  .ans-body { font-size: 12.8px; font-weight: 700; }
  .steps-lbl { font-size: 10px; font-weight: 900; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 7px; }
  .scard ol { margin: 4px 0 6px 18px; font-size: 12.3px; padding: 0; color: #1e293b; }
  .scard li { margin-bottom: 2px; }
  .tip { font-size: 11.8px; background: #fffbeb; border-left: 3px solid #f59e0b; color: #78350f; padding: 5px 9px; border-radius: 6px; margin-top: 5px; }
  .hing { font-size: 11.8px; background: #eff6ff; border-left: 3px solid #2563eb; color: #1e3a8a; padding: 5px 9px; border-radius: 6px; margin-top: 5px; }
  .ref { display: inline-block; font-size: 10.5px; background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; padding: 3px 8px; border-radius: 999px; font-weight: 800; margin-top: 7px; }
  .pb { page-break-before: always; break-before: page; }
  /* Branded Footer */
  .foot { margin-top: 22px; padding-top: 12px; border-top: 2px solid ${accent}; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; font-size: 11px; color: #475569; }
  .foot-brand { display: flex; align-items: center; gap: 7px; font-weight: 900; color: ${primary}; font-size: 12.5px; }
  .foot a { color: ${primary}; font-weight: 800; text-decoration: none; }
  @media (max-width: 640px) {
    .opts { grid-template-columns: 1fr; }
    .kgrid { grid-template-columns: repeat(3, 1fr); }
    .stat-grid { grid-template-columns: repeat(2, 1fr); }
    .sheet { padding: 13px; border-radius: 12px; }
  }
  @media print {
    body { background: #ffffff; padding: 0; }
    .bar { display: none !important; }
    .sheet { max-width: 100%; border-radius: 0; box-shadow: none; padding: 0; overflow: visible; }
    .wm { display: block; }
  }
  ${MATH_HTML_CSS}
</style></head>
<body>
  <div class="bar">
    <span class="bar-hint">Tip: Enable <strong>Background graphics</strong> in Print dialog for navy &amp; gold PDF colors</span>
    <div class="bar-actions">
      ${staffLinksHtml}
      <button class="btn" onclick="window.print()">Print / Save as PDF (Paper + Answer Key)</button>
    </div>
  </div>
  <div class="sheet">
    ${watermarkHtml}
    <div class="cover">
      <div class="cover-top">
        <div class="brand-row">
          <div class="logo-box">${logoInner}</div>
          <div>
            <div class="brand-name">${formatBrandWordmarkHtml(b.brandName, accent, escHtml)}</div>
            <div class="brand-tag">${escHtml(b.tagline)}</div>
          </div>
        </div>
        <div>
          <div class="cover-pill">${escHtml(modeLabel)}</div>
          <div class="cover-date">${escHtml(dateLabel)}</div>
        </div>
      </div>
      <h1>${escHtml(headline)}</h1>
      <div class="stat-grid">
        <div class="stat-tile"><div class="stat-lbl">Questions</div><div class="stat-val">${items.length} Solved</div></div>
        <div class="stat-tile"><div class="stat-lbl">Total Marks</div><div class="stat-val">${totalMarks} Marks</div></div>
        <div class="stat-tile"><div class="stat-lbl">Grouped By</div><div class="stat-val">${escHtml(groupBy.toUpperCase())}</div></div>
        <div class="stat-tile"><div class="stat-lbl">Breakdown</div><div class="stat-val">${escHtml(typeSummary)}</div></div>
      </div>
    </div>
    <div class="inst-strip">
      <span><strong>Suggested Time:</strong> ~${estMins} mins &nbsp;•&nbsp; NCERT-aligned board marking scheme</span>
      <a href="${escHtml(b.website)}" target="_blank" rel="noopener">${escHtml(cleanHost)} ↗</a>
    </div>
    ${sectionsHtml}
    ${keyGrid}
    ${solHtml}
    <div class="foot">
      <div class="foot-brand">${miniLogoInner}<span>${escHtml(b.brandName)}</span></div>
      <div>${escHtml(b.footerNote)}</div>
      <a href="${escHtml(b.website)}" target="_blank" rel="noopener">${escHtml(cleanHost)}</a>
    </div>
  </div>
</body></html>`;
};
