// Sentence boundaries for study explanations. Keep the stored question and answer untouched.
const abbreviation = /\b(?:e\.g|i\.e|viz|vs|approx|Dr|Prof|Mr|Mrs|Ms|Sr|Jr|Eqn?s?|Figs?|Ch|Secs?|Nos?|Vol|Ref|pp)\.$/i;

function continuesSentence(before, after) {
    if (abbreviation.test(before) || (/\bp\.$/i.test(before) && /^\d/.test(after))) return true;
    // A numbered step, an initial in a name, or a species such as E. coli.
    if (/^(?:\d+|[a-zA-Z]|[ivxIVX]+)\.$/.test(before)) return true;
    if (/\b[A-Z]\.$/.test(before) && (/^[A-Z]\.\s/.test(after) || /^(?:coli|sapiens|sativum)\b/.test(after))) return true;
    if (/\b[A-Z]\.\s*[A-Z]\.$/.test(before) && /^[A-Z][a-z]/.test(after)) return true;
    // Factorials and dotted products are part of the same expression.
    if (/\w!$/.test(before) && /^[a-z]/.test(after)) return true;
    return /^(?:[=×÷+−*/^·<>≈≤≥⇒]|[A-Za-z]\s*=)/.test(after) && /(?:\s\.|!)$/.test(before);
}

export function solutionLines(value) {
    const rows = [];
    const input = String(value ?? '')
        .replace(/([.!?;।])\s*(?=Assertion\s*\(A\)|Reason\s*\(R\)|Statement\s+(?:I{1,3}|IV|\d+)\b|(?:Correct (?:option|answer)|Final answer|Conclusion|Step\s+\d+)\s*[:：–-])/gi, '$1\n')
        .replace(/,\s*(?=Reason\s*\(R\)\s*(?:is\b|[:：]))/gi, ',\n');
    for (const raw of input.split(/\r\n?|\n/)) {
        const line = raw.trim();
        if (!line) continue;
        let start = 0;
        const boundary = /[.!?।。！？]+["'’”)\]}]*\s+/g;
        while (boundary.exec(line)) {
            const end = boundary.lastIndex;
            const sentence = line.slice(start, end).trimEnd();
            if (continuesSentence(sentence, line.slice(end))) continue;
            rows.push(sentence);
            start = end;
        }
        if (start < line.length) rows.push(line.slice(start));
    }
    return rows;
}
