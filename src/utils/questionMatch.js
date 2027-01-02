// Shared by the API and offline bank. Generic stems need option evidence.
const noise = new Set(('of is to in an on as it by be at if or we do so no not all has its also about ' +
  'what why how when where which whom whose who are was were the and for that given this these those following from into each any two one with explain describe state write give name identify choose correct incorrect answer option options question questions find define list draw mention between does can their have would will should marks mark using shown below above statement statements true false').split(' '));
const clean = value => String(value || '').normalize('NFKC').toLowerCase()
  .replace(/^(?:q(?:uestion)?\s*\d+\s*[.:)]|\d+[.)]\s+)\s*/i, '').replace(/\s+/g, ' ').trim();
const tokens = value => [...new Set((clean(value).match(/[\p{L}\p{M}\d]+/gu) || [])
  .filter(word => word.length > 1 && word.length < 65 && !noise.has(word)))];
const split = text => text.trim().split(/\n\s*(?:\(?[a-d1-4][.)]|ans(?:wer)?\s*:)|\s+\([a-d]\)\s+/i);
const canonical = term => term.replace(/isation(s?)$/, 'ization$1').replace(/ise(d|s)?$/, 'ize$1');
const overlap = (terms, words) => terms.reduce((n, term) => n + Number(words.has(term)), 0);

export function searchTerms(query) {
  const [stem, ...choices] = split(query);
  return [...new Set([...tokens(stem), ...tokens(choices.join(' ')).slice(0, 12)])].slice(0, 48);
}

export function rankQuestions(rows, query, limit = 8) {
  const [stem, ...choices] = split(query);
  const phrase = clean(stem);
  const terms = tokens(stem).slice(0, 48).map(canonical);
  const options = tokens(choices.join(' ')).slice(0, 60).map(canonical);
  if (!phrase || (!terms.length && !options.length)) return [];
  const ranked = [];
  for (const row of rows) {
    if (!row.question || !row.answer) continue;
    const question = clean(row.question);
    const exact = question === phrase;
    const words = new Set(tokens(question).map(canonical));
    const direct = overlap(terms, words);
    const choiceHits = options.length ? overlap(options, new Set(tokens((row.options || []).join(' ')).map(canonical))) : 0;
    const optionScore = choiceHits / Math.max(1, options.length);
    const coverage = direct / Math.max(1, terms.length);
    if (terms.length === 0 && (choiceHits < 2 || optionScore < 0.5)) continue;
    if (exact && row.options?.length && options.length >= 3 && optionScore < 0.3) continue;
    const topicMatch = terms.length === 1 && !direct &&
      tokens([row.topic, row.subtopic, row.chapter, ...(row.keywords || [])].join(' ')).map(canonical).includes(terms[0]);
    if (!exact && !topicMatch && coverage < 0.6 && !(choiceHits >= 3 && optionScore >= 0.7)) continue;
    if (!exact && /\b(not|except|incorrect)\b/.test(phrase) !== /\b(not|except|incorrect)\b/.test(question) && terms.length > 2) continue;
    const score = (exact ? 10 : 0) + (question.includes(phrase) ? 2 : 0) + optionScore +
      coverage + direct / Math.max(words.size, 1);
    ranked.push({ row, score, exact });
  }
  return ranked.sort((a,b) => b.score - a.score || Number(b.row.year || 0) - Number(a.row.year || 0))
    .slice(0,limit).map(({row,exact}) => ({ ...row, matchKind: exact ? 'same-stem' : 'related' }));
}
