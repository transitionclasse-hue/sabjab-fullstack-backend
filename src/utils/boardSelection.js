import { boardOptions } from './educationBoards.js';
export { boardOptions };

export function normalizeBoards(value) {
    const ids = new Set();
    for (const key of Array.isArray(value) ? value : String(value || '').split(',')) {
        const match = boardOptions.find(b => b.id === key || b.state === key);
        if (match && key) ids.add(match.id);
    }
    return [...ids];
}

export function toggleBoard(ids, code) {
    if (!code) return [];
    return ids.includes(code) ? ids.filter(id => id !== code) : [...ids, code];
}

export function boardSummary(ids) {
    const states = boardOptions.filter(b => b.state && ids.includes(b.id)).map(b => b.state);
    return {
        label: ids.join(' · ') || 'All India',
        region: states.join(', ') || 'All India',
        states,
    };
}

const patterns = boardOptions.map(({ id, state, aliases = [], name }) => ({
    id, state,
    pattern: new RegExp('\\b(' + [id, state, name, ...aliases].filter(Boolean).join('|') + ')\\b', 'i'),
}));

export const entranceOptions = boardOptions.filter(option => option.exams);

// Exam codes take priority over the affiliation printed on a question.
export function matchesBoard(item, ids) {
    if (!ids?.length) return true;
    const exam = [item.exam, item.examTag, item.targetExam, item.category].join(' ').replace(/_/g, ' ');
    const entrance = patterns.filter(b => entranceOptions.some(o => o.id === b.id) && b.pattern.test(exam));
    if (entrance.length) return entrance.some(b => ids.includes(b.id));
    const school = ids.some(id => !entranceOptions.some(o => o.id === id));
    if (!school && /\b(class\s*\d+|boards|foundation)\b/i.test(exam)) return false;
    const tag = item.board || item.boardOrAffiliation || item.boards || item.boardCode;
    const text = String(tag || [item.state, item.title, item.subtitle].filter(Boolean).join(' ')).replace(/_/g, ' ');
    const matches = patterns.filter(b => b.pattern.test(text));
    if (matches.some(b => ids.includes(b.id))) return true;
    if (/\bstate boards?\b/i.test(text)) return patterns.some(b => b.state && ids.includes(b.id));
    return !matches.length;
}
