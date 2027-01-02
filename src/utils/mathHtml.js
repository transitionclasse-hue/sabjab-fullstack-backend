/**
 * Server-side math HTML formatter matching SabjabEducation/src/utils/richMath.js.
 * Renders stacked fractions, vector arrows, unit-vector hats, over-dots, subscripts,
 * and superscripts crisply in exported A4 PDF/HTML booklets.
 */

const SUB_MAP = {
  "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
  "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
  "ᵢ": "i", "ₐ": "a", "₊": "+", "₋": "−",
};

const QUICK_MATH_RE = /(?:epsilon|[αβεϵμµ]|\\(?:alpha|beta)(?![a-zA-Z])|&(?:alpha|beta);|[\u20D7\u0302\u0307_\^\/\u2080-\u2089\u1D62\u2090\u208A\u208B])/;
const URL_SPLIT_RE = /(https?:\/\/[^\s)]+|www\.[^\s)]+|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b)/g;
const UNICODE_SUB_RE = /[\u2080-\u2089\u1D62\u2090\u208A\u208B]/g;
const GREEK_CHAR_RE = /[α-ωΑ-ΩΦϕμενλρστωθΔ∇]/;
const ALLOWED_TWO_CHAR_BASE = new Set(["kq", "kQ", "qE", "eE", "dS", "dl", "dE", "dB", "dp"]);
const X_HEIGHT_RE = /^[acegjmnopqrsuvwxyzτ]$/;

const UNIT_FRAC_RE = /^(?:[kMμnpcm]?(?:N|V|C|J|A|W|m|s|kg|g|km|cm|mm|rad|eV|Hz|mol|L|Ω|T|Wb|H|F|cal|K)(?:·[A-Za-z0-9²³⁻⁺]+)*)\/(?:[kMμnpcm]?(?:N|V|C|J|A|W|m|s|kg|g|km|cm|mm|rad|eV|Hz|mol|L|Ω|T|Wb|H|F|hr|h|min|L|day|yr|year|unit|charge|mass|area|vol|volume|length|time)[²³¹⁰⁴⁵⁶⁷⁸⁹⁻⁺]*(?:·[A-Za-z0-9²³⁻⁺]+)*)$/i;
const DERIV_OK_SET = new Set(["d/dt", "d/dx", "d/dy", "d/dz", "d/dr", "d/dq", "d/dθ"]);
const DIFF_VAR_RE = /^d[A-Za-zα-ωΑ-ΩΦφ](?:_[A-Za-z0-9]+)?$/;

const normalizeSubContent = (raw = "") =>
  String(raw).replace(UNICODE_SUB_RE, (ch) => SUB_MAP[ch] || ch);

const isAsciiLetter = (ch) => !!ch && ((ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z"));

const canStartUnderscoreSub = (str, idx) => {
  if (idx <= 0) return false;
  const prev = str[idx - 1];
  if (prev === "\u20D7" || prev === "\u0302" || prev === "\u0307") return true;
  if (GREEK_CHAR_RE.test(prev)) return true;
  if (prev === ")" || prev === "]") {
    const next = str[idx + 1];
    return next === "(" || next === "{";
  }
  if (!isAsciiLetter(prev)) return false;
  let start = idx - 1;
  while (start > 0 && isAsciiLetter(str[start - 1])) start -= 1;
  const run = str.slice(start, idx);
  if (run.length === 1) {
    const before = start > 0 ? str[start - 1] : "";
    if (before === "/" && str[start - 2] === "/") return false;
    return true;
  }
  return ALLOWED_TWO_CHAR_BASE.has(run) || run === "dPhi";
};

const readScriptArg = (str, startIdx, isSub) => {
  const ch = str[startIdx];
  if (!ch) return null;
  if (ch === "{") {
    const close = str.indexOf("}", startIdx + 1);
    if (close > startIdx + 1) return { value: str.slice(startIdx + 1, close), end: close + 1 };
    return null;
  }
  if (ch === "(") {
    const close = str.indexOf(")", startIdx + 1);
    if (close > startIdx + 1 && close - startIdx <= 18) {
      return { value: str.slice(startIdx + 1, close), end: close + 1 };
    }
    return null;
  }
  if (isSub && (ch === "+" || ch === "-" || ch === "−")) {
    const after = str[startIdx + 1];
    if (!after || !/[A-Za-z0-9]/.test(after)) {
      return { value: ch === "-" ? "−" : ch, end: startIdx + 1 };
    }
  }
  const xray = str.slice(startIdx).match(/^X-rays?(?![A-Za-z0-9_])/);
  if (isSub && xray) return { value: xray[0], end: startIdx + xray[0].length };
  const re = isSub ? /^[A-Za-z0-9∞⊥∥\u2080-\u2089\u1D62\u2090\u208A\u208B]+/ : /^[+\-−]?[A-Za-z0-9]+/;
  const m = str.slice(startIdx).match(re);
  if (!m) return null;
  const end = startIdx + m[0].length;
  if (isSub && str[end] === "_") return null;
  if (!isSub && m[0].length > 6) return null;
  return { value: m[0], end };
};

const readAtomScripts = (str, pos) => {
  let sub = null;
  let sup = null;
  let i = pos;
  while (i < str.length) {
    const ch = str[i];
    if (ch === "_" && sub === null) {
      const arg = readScriptArg(str, i + 1, true);
      if (!arg) break;
      sub = normalizeSubContent(arg.value);
      i = arg.end;
    } else if (ch === "^" && sup === null) {
      const arg = readScriptArg(str, i + 1, false);
      if (!arg) break;
      sup = normalizeSubContent(arg.value);
      i = arg.end;
    } else if (/[\u2080-\u2089\u1D62\u2090\u208A\u208B]/.test(ch) && sub === null) {
      let u = "";
      while (i < str.length && /[\u2080-\u2089\u1D62\u2090\u208A\u208B]/.test(str[i])) {
        u += SUB_MAP[str[i]] || str[i];
        i += 1;
      }
      sub = u;
    } else {
      break;
    }
  }
  return { sub, sup, next: i };
};

const tokenizeInlineMath = (str) => {
  if (!QUICK_MATH_RE.test(str)) return [{ type: "text", value: str }];
  const tokens = [];
  let buf = "";
  const flush = () => {
    if (buf) {
      tokens.push({ type: "text", value: buf });
      buf = "";
    }
  };
  let i = 0;
  while (i < str.length) {
    const ch = str[i];
    const next = str[i + 1];
    if (next === "\u20D7" || next === "\u0302" || next === "\u0307") {
      flush();
      const accent = next === "\u20D7" ? "vec" : next === "\u0302" ? "hat" : "dot";
      const { sub, sup, next: end } = readAtomScripts(str, i + 2);
      tokens.push({ type: "accent", accent, base: ch, sub, sup });
      i = end;
      continue;
    }
    if (ch === "α" || ch === "β") {
      flush();
      // Keep products like αz and βt together, with operators and functions upright.
      const factor = next && /[xyzt]/.test(next) && !/[a-zA-Z\u20D7\u0302\u0307]/.test(str[i + 2] || "");
      tokens.push({ type: "variable", value: factor ? ch + next : ch });
      i += factor ? 2 : 1;
      continue;
    }
    if (ch === "_" && canStartUnderscoreSub(str, i)) {
      const arg = readScriptArg(str, i + 1, true);
      if (arg) {
        const subVal = normalizeSubContent(arg.value);
        let supVal = null;
        let end = arg.end;
        if (str[end] === "^") {
          const supArg = readScriptArg(str, end + 1, false);
          if (supArg) {
            supVal = normalizeSubContent(supArg.value);
            end = supArg.end;
          }
        }
        flush();
        tokens.push({ type: "script", sub: subVal, sup: supVal });
        i = end;
        continue;
      }
    }
    if (ch === "^" && i > 0 && !/\s/.test(str[i - 1])) {
      const arg = readScriptArg(str, i + 1, false);
      if (arg) {
        flush();
        tokens.push({ type: "script", sub: null, sup: normalizeSubContent(arg.value) });
        i = arg.end;
        continue;
      }
    }
    if (/[\u2080-\u2089\u1D62\u2090\u208A\u208B]/.test(ch) && i > 0 && !/\s/.test(str[i - 1])) {
      let u = "";
      let j = i;
      while (j < str.length && /[\u2080-\u2089\u1D62\u2090\u208A\u208B]/.test(str[j])) {
        u += SUB_MAP[str[j]] || str[j];
        j += 1;
      }
      let supVal = null;
      if (str[j] === "^") {
        const supArg = readScriptArg(str, j + 1, false);
        if (supArg) {
          supVal = normalizeSubContent(supArg.value);
          j = supArg.end;
        }
      }
      flush();
      tokens.push({ type: "script", sub: u, sup: supVal });
      i = j;
      continue;
    }
    buf += ch;
    i += 1;
  }
  flush();
  return tokens;
};

const FRAC_ATOM_CHAR_RE = /[A-Za-z0-9α-ωΑ-ΩΦϕμενλρστωθΔ∇\u20D7\u0302\u0307_′∞⊥∥⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀-₉ᵢₐ₊₋√|{}^]/;
const SUP_UNI_RE = /^[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/;
const OPEN_TO_CLOSE = { "(": ")", "[": "]" };
const CLOSE_TO_OPEN = { ")": "(", "]": "[" };

const findMatchingOpen = (str, closeIdx) => {
  const closeCh = str[closeIdx];
  const openCh = CLOSE_TO_OPEN[closeCh];
  if (!openCh) return -1;
  let depth = 0;
  for (let i = closeIdx; i >= 0; i -= 1) {
    if (str[i] === closeCh) depth += 1;
    else if (str[i] === openCh) {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
};

const findMatchingClose = (str, openIdx) => {
  const openCh = str[openIdx];
  const closeCh = OPEN_TO_CLOSE[openCh];
  if (!closeCh) return -1;
  let depth = 0;
  for (let i = openIdx; i < str.length; i += 1) {
    if (str[i] === openCh) depth += 1;
    else if (str[i] === closeCh) {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
};

const isPlainProseWord = (s) => /^[A-Za-z]{2,}$/.test(s) && !DIFF_VAR_RE.test(s) && !/^(?:mv|qa|qE|qB|mP|mQ|PE|kP|kp|kq|kQ|rE|nE|CV|QV|IR|UV|EM|cR|xR|gR)$/.test(s);

// Lowercase n is a variable here. Keep the SI unit N/m inline.
const isVariableRatio = (num, den) => (num === "m" && den === "n") || (num === "n" && den === "m");

const isValidMathFraction = (rawNum, rawDen, fullStr, startIdx, endIdx) => {
  const num = rawNum.trim();
  const den = rawDen.trim();
  if (!num || !den) return false;
  if (num.length > 26 || den.length > 28) return false;
  if (/^\d{4}$/.test(num) && /^\d{2,4}$/.test(den)) return false;
  if (fullStr[startIdx - 1] === "/" || fullStr[endIdx] === "/") return false;
  if (/^\d{1,2}$/.test(num) && /^\d{1,2}$/.test(den) && fullStr[endIdx] === "/") return false;
  const compact = `${num}/${den}`;
  if (DERIV_OK_SET.has(compact.toLowerCase())) return true;
  if (UNIT_FRAC_RE.test(compact) && !isVariableRatio(num, den)) return false;
  if (/^(?:a\/an|an\/a|A\/P|pH\/pOH|true\/false|yes\/no)$/i.test(compact)) return false;
  if (/^[A-Za-z]$/.test(num) && num.toLowerCase() === den.toLowerCase()) return false;
  if (/^(?:[⁰¹²³⁴⁵⁶⁷⁸⁹]{1,2}[A-Z][A-Za-z0-9₀-₉]*|[A-Z][A-Za-z0-9]*[⁰¹²³⁴⁵⁶⁷⁸⁹]{2})\/(?:[⁰¹²³⁴⁵⁶⁷⁸⁹]{1,2}[A-Z][A-Za-z0-9₀-₉]*|[A-Z][A-Za-z0-9]*[⁰¹²³⁴⁵⁶⁷⁸⁹]{2})$/.test(compact)) return false;
  if (/^HB[A-Z0-9]+\/HB[A-Z0-9]+$/i.test(compact)) return false;
  if (isPlainProseWord(num) && isPlainProseWord(den)) return false;
  if (isPlainProseWord(num) && num.length >= 3 && !/^[A-Za-z]_[A-Za-z0-9]+$/.test(num) && !/sin|cos|tan|cot|log|ln/.test(num)) return false;
  if (isPlainProseWord(den) && den.length >= 3 && !/sin|cos|tan|cot|log|ln|max|min|eq/.test(den)) return false;
  if (/^[A-Z]{2,4}$/.test(num) && /^[A-Z]{1,4}$/.test(den)) return false;
  if (num === "N" && den === "A") return false;
  if (num === "a" && den === "c") return false;
  if (/^(?:N\/C|V\/m|C\/m|J\/C|A\/m|W\/m|m\/s|kg\/m|C\/m²|C\/m³|N·m²\/C|V\/s|A\/s|T\/s|Wb\/s|Wb\/m²|J\/m³|s\/m)$/.test(compact)) return false;
  if (fullStr.slice(Math.max(0, startIdx - 4), startIdx).match(/\d\/$/)) return false;
  const mathy = (s) => /[0-9α-ωΑ-ΩΦϕμενλρστωθΔ∇\u20D7\u0302\u0307_²³⁰¹⁴⁵⁶⁷⁸⁹₀-₉ᵢₐ₊₋+\-−()[\]√]|^[A-Za-z](?:[A-Za-z0-9])?$/.test(s);
  return mathy(num) && mathy(den);
};

const extractFractionAt = (str, slashIdx) => {
  let leftEnd = slashIdx;
  if (leftEnd > 0 && str[leftEnd - 1] === " ") {
    if (str[slashIdx + 1] !== " ") return null;
    leftEnd -= 1;
  }
  let rightStart = slashIdx + 1;
  if (rightStart < str.length && str[rightStart] === " ") {
    if (str[slashIdx - 1] !== " ") return null;
    rightStart += 1;
  }
  if (leftEnd <= 0 || rightStart >= str.length) return null;

  let numStart = leftEnd;
  let numText = "";
  if (str[leftEnd - 1] === ")" || str[leftEnd - 1] === "]") {
    const openIdx = findMatchingOpen(str, leftEnd - 1);
    if (openIdx === -1) return null;
    numStart = openIdx;
    numText = str.slice(openIdx + 1, leftEnd - 1);
  } else {
    let i = leftEnd - 1;
    while (i >= 0 && FRAC_ATOM_CHAR_RE.test(str[i])) i -= 1;
    numStart = i + 1;
    numText = str.slice(numStart, leftEnd);
    if (numText.startsWith("|") && !numText.endsWith("|")) {
      numStart += 1;
      numText = numText.slice(1);
    }
  }

  let denEnd = rightStart;
  let denText = "";
  if (str[rightStart] === "(" || str[rightStart] === "[") {
    const closeIdx = findMatchingClose(str, rightStart);
    if (closeIdx === -1) return null;
    denEnd = closeIdx + 1;
    const supMatch = str.slice(denEnd).match(SUP_UNI_RE);
    if (supMatch) {
      denEnd += supMatch[0].length;
      denText = str.slice(rightStart, denEnd);
    } else {
      denText = str.slice(rightStart + 1, closeIdx);
    }
  } else {
    let j = rightStart;
    while (j < str.length && FRAC_ATOM_CHAR_RE.test(str[j])) {
      if (str[j] === "|" && !denText.includes("|")) break;
      j += 1;
    }
    denEnd = j;
    denText = str.slice(rightStart, denEnd);
    if (denText.endsWith("|") && !denText.startsWith("|")) {
      denEnd -= 1;
      denText = denText.slice(0, -1);
    }
  }

  // Pull a short math coefficient inside matching parens/brackets, e.g. "(√2 Q/d²)" -> delim paren, num "√2 Q", den "d²"
  if (numStart >= 3 && str[numStart - 1] === " " && (str[denEnd] === ")" || str[denEnd] === "]")) {
    const expectedOpen = str[denEnd] === ")" ? "(" : "[";
    let k = numStart - 2;
    while (k >= 0 && (FRAC_ATOM_CHAR_RE.test(str[k]) || str[k] === "−" || str[k] === "-")) k -= 1;
    if (k >= 0 && str[k] === expectedOpen) {
      const coeff = str.slice(k + 1, numStart - 1).trim();
      if (
        coeff &&
        coeff.length <= 5 &&
        !isPlainProseWord(coeff) &&
        /^[+\-−]?(?:[0-9]+|√[0-9A-Za-z]+|[0-9]*√[0-9A-Za-z]+|[A-Za-zα-ωΑ-Ωπkqmne₀-₉²³]+)$/.test(coeff)
      ) {
        numStart = k + 1;
        numText = `${coeff} ${numText}`;
      }
    }
  }

  if (!isValidMathFraction(numText, denText, str, numStart, denEnd)) return null;

  let delim = null;
  let wrapStart = numStart;
  let wrapEnd = denEnd;
  let wrapSup = null;
  const beforeCh = numStart > 0 ? str[numStart - 1] : "";
  const afterCh = denEnd < str.length ? str[denEnd] : "";
  if ((beforeCh === "(" && afterCh === ")") || (beforeCh === "[" && afterCh === "]")) {
    delim = beforeCh === "(" ? "paren" : "bracket";
    wrapStart = numStart - 1;
    wrapEnd = denEnd + 1;
    const supMatch = str.slice(wrapEnd).match(SUP_UNI_RE);
    if (supMatch) {
      wrapSup = supMatch[0];
      wrapEnd += supMatch[0].length;
    }
  }

  return { start: wrapStart, end: wrapEnd, num: numText.trim(), den: denText.trim(), delim, sup: wrapSup };
};

// Normalize only explicit zero indices, before scanning fractions. Otherwise
// ε_0Er² can swallow E and r into the subscript. URLs are split out first.
const normalizeConstants = text => text
  .replace(/\\alpha(?![a-zA-Z])|&alpha;/g, "α")
  .replace(/\\beta(?![a-zA-Z])|&beta;/g, "β")
  .replace(/(?:\\(?:var)?epsilon|\bepsilon|&epsilon;|ϵ|ε)(?:[ \t]*_[ \t]*(?:\{0\}|0(?![\d_]))|0(?![\d_])|₀)/g, 'ε₀')
  .replace(/[μµ](?:[ \t]*_[ \t]*(?:\{0\}|0(?![\d_]))|0(?![\d_])|₀)/g, 'μ₀');

const tokenizeSegment = (raw) => {
  const str = normalizeConstants(raw);
  if (!QUICK_MATH_RE.test(str)) return [{ type: "text", value: str }];
  if (!str.includes("/")) return tokenizeInlineMath(str);

  const out = [];
  let cursor = 0;
  let searchFrom = 0;
  while (searchFrom < str.length) {
    const slashIdx = str.indexOf("/", searchFrom);
    if (slashIdx === -1) break;
    const frac = extractFractionAt(str, slashIdx);
    if (!frac || frac.start < cursor) {
      searchFrom = slashIdx + 1;
      continue;
    }
    if (frac.start > cursor) {
      out.push(...tokenizeInlineMath(str.slice(cursor, frac.start)));
    }
    const variableRatio = isVariableRatio(frac.num, frac.den);
    out.push({
      type: "frac",
      numTokens: variableRatio ? [{ type: "variable", value: frac.num }] : tokenizeInlineMath(frac.num),
      denTokens: variableRatio ? [{ type: "variable", value: frac.den }] : tokenizeInlineMath(frac.den),
      delim: frac.delim,
      sup: frac.sup,
    });
    cursor = frac.end;
    searchFrom = frac.end;
  }
  if (cursor < str.length) out.push(...tokenizeInlineMath(str.slice(cursor)));
  return out;
};

const parseMathTokens = (input = "") => {
  const str = String(input ?? "");
  if (!str || !QUICK_MATH_RE.test(str)) return [{ type: "text", value: str }];
  const out = [];
  let last = 0;
  URL_SPLIT_RE.lastIndex = 0;
  let m;
  while ((m = URL_SPLIT_RE.exec(str)) !== null) {
    if (m.index > last) out.push(...tokenizeSegment(str.slice(last, m.index)));
    out.push({ type: "text", value: m[0] });
    last = m.index + m[0].length;
  }
  if (last < str.length) out.push(...tokenizeSegment(str.slice(last)));
  return out;
};

export const MATH_HTML_CSS = `
.sj-math-var{font-family:"STIX Two Text","Times New Roman",serif;font-style:italic;font-weight:400;font-size:1.08em;line-height:inherit;}
.sj-math-atom{display:inline;white-space:nowrap;}
.sj-math-sym{position:relative;display:inline-block;line-height:1.05;padding-top:0.22em;vertical-align:baseline;}
.sj-math-base{font-style:italic;line-height:1;display:inline-block;}
.sj-math-mark{position:absolute;top:0.03em;left:54%;transform:translateX(-50%);pointer-events:none;display:block;overflow:visible;}
.sj-math-vec{width:1.02em;min-width:11px;height:0.32em;min-height:4.5px;top:0.02em;}
.sj-math-hat{width:0.78em;min-width:8px;height:0.28em;min-height:4px;top:0.03em;}
.sj-math-dot{width:0.19em;height:0.19em;border-radius:999px;background:currentColor;top:0.08em;}
.sj-math-low .sj-math-vec{top:0.15em;}
.sj-math-low .sj-math-hat{top:0.16em;}
.sj-math-low .sj-math-dot{top:0.2em;}
sub.sj-math-sub,sup.sj-math-sup{font-size:0.72em;line-height:0;position:relative;vertical-align:baseline;font-weight:inherit;}
sub.sj-math-sub{vertical-align:-0.29em;}
sup.sj-math-sup{vertical-align:0.46em;}
.sj-math-ss{display:inline-flex;flex-direction:column;justify-content:center;gap:0.12em;line-height:0.95;vertical-align:-0.12em;margin-left:0.05em;}
.sj-math-ss sub.sj-math-sub,.sj-math-ss sup.sj-math-sup{position:static;display:block;line-height:0.95;font-size:0.66em;}
.sj-frac-outer{display:inline-flex;align-items:center;vertical-align:middle;margin:0.12em 0.14em;}
.sj-frac{display:inline-flex;flex-direction:column;align-items:stretch;justify-content:center;vertical-align:middle;line-height:1.12;font-size:0.86em;white-space:nowrap;}
.sj-frac-num,.sj-frac-den{display:block;padding:0.06em 0.28em;text-align:center;line-height:1.18;}
.sj-frac-num{border-bottom:1.3px solid currentColor;padding-bottom:0.18em;}
.sj-frac-den{padding-top:0.1em;}
.sj-delim-wrap{display:inline-flex;align-items:stretch;vertical-align:middle;margin:0.14em 0.12em;}
.sj-delim{display:inline-block;flex-shrink:0;align-self:stretch;margin:0.04em 0;}
.sj-pr-l{width:0.38em;border-left:1.35px solid currentColor;border-top-left-radius:0.55em 1.15em;border-bottom-left-radius:0.55em 1.15em;margin-right:0.04em;}
.sj-pr-r{width:0.38em;border-right:1.35px solid currentColor;border-top-right-radius:0.55em 1.15em;border-bottom-right-radius:0.55em 1.15em;margin-left:0.04em;}
.sj-br-l{width:0.32em;border-left:1.35px solid currentColor;border-top:1.35px solid currentColor;border-bottom:1.35px solid currentColor;margin-right:0.04em;}
.sj-br-r{width:0.32em;border-right:1.35px solid currentColor;border-top:1.35px solid currentColor;border-bottom:1.35px solid currentColor;margin-left:0.04em;}
.sj-delim-sup{align-self:flex-start;font-size:0.9em;line-height:0.85;margin-top:-0.04em;margin-left:0.08em;}
`;

const defaultEsc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const formatHtmlTokens = (tokens, esc) => {
  const renderScripts = (sub, sup) => {
    if (sub && sup) {
      return `<span class="sj-math-ss"><sup class="sj-math-sup">${esc(sup)}</sup><sub class="sj-math-sub">${esc(sub)}</sub></span>`;
    }
    if (sub) return `<sub class="sj-math-sub">${esc(sub)}</sub>`;
    if (sup) return `<sup class="sj-math-sup">${esc(sup)}</sup>`;
    return "";
  };
  return tokens
    .map((tok) => {
      if (tok.type === "text") return esc(tok.value);
      if (tok.type === "variable") return `<span class="sj-math-var">${esc(tok.value)}</span>`;
      if (tok.type === "frac") {
        const frac = `<span class="sj-frac"><span class="sj-frac-num">${formatHtmlTokens(tok.numTokens, esc)}</span><span class="sj-frac-den">${formatHtmlTokens(tok.denTokens, esc)}</span></span>`;
        if (!tok.delim && !tok.sup) return `<span class="sj-frac-outer">${frac}</span>`;
        const lc = tok.delim === "bracket" ? "sj-delim sj-br-l" : "sj-delim sj-pr-l";
        const rc = tok.delim === "bracket" ? "sj-delim sj-br-r" : "sj-delim sj-pr-r";
        return `<span class="sj-delim-wrap">${tok.delim ? `<span class="${lc}" aria-hidden="true"></span>` : ""}${frac}${tok.delim ? `<span class="${rc}" aria-hidden="true"></span>` : ""}${tok.sup ? `<span class="sj-delim-sup">${esc(tok.sup)}</span>` : ""}</span>`;
      }
      if (tok.type === "accent") {
        const mark =
          tok.accent === "vec"
            ? '<svg class="sj-math-mark sj-math-vec" viewBox="0 0 22 8" aria-hidden="true"><path d="M1 4.2 H19.2 M15.6 1.2 L20.4 4.2 L15.6 7.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            : tok.accent === "hat"
              ? '<svg class="sj-math-mark sj-math-hat" viewBox="0 0 16 6" aria-hidden="true"><path d="M1.5 5 L8 1.2 L14.5 5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>'
              : '<span class="sj-math-mark sj-math-dot" aria-hidden="true"></span>';
        const symCls = X_HEIGHT_RE.test(tok.base) ? "sj-math-sym sj-math-low" : "sj-math-sym";
        const sym = `<span class="${symCls}">${mark}<span class="sj-math-base">${esc(tok.base)}</span></span>`;
        return `<span class="sj-math-atom">${sym}${renderScripts(tok.sub, tok.sup)}</span>`;
      }
      return renderScripts(tok.sub, tok.sup);
    })
    .join("");
};

export const formatMathHtml = (raw = "", esc = defaultEsc) =>
  formatHtmlTokens(parseMathTokens(raw), esc);
