import { DomUtils, parseDocument } from 'htmlparser2';
import { createHash } from 'node:crypto';
import { EduBulletin } from '../models/education.js';

const day = 86400000;
export const newsFeeds = [
  { name: 'CBSE', examTag: 'all', url: 'https://www.cbse.gov.in/cbsenew/examination_Circular.html' },
  { name: 'JEE Main', examTag: 'jee_main', url: 'https://jeemain.nta.nic.in/public-notices/' },
  { name: 'NEET UG', examTag: 'neet', url: 'https://neet.nta.nic.in/public-notices/' },
];

export const liveNews = () => ({
  status: 'published', archived: { $ne: true },
  $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }],
});

const elements = (node, tag) => DomUtils.findAll(el => el.name === tag, node.children);
const clean = node => DomUtils.textContent(node).replace(/\s+/g, ' ').trim();

export function parseNews(html, feed, now = Date.now()) {
  const doc = parseDocument(html);
  const cbse = feed.name === 'CBSE';
  const entries = [];
  let recognized = false;
  for (const row of elements(doc, cbse ? 'tr' : 'a')) {
    const cells = cbse ? elements(row, 'td') : [];
    const link = cbse ? cells[2] && elements(cells[2], 'a')[0] : row;
    if (!link?.attribs.href || (!cbse && !Object.hasOwn(link.attribs, 'download'))) continue;
    let target;
    try { target = new URL(link.attribs.href, feed.url); } catch { continue; }
    if (target.origin !== (cbse ? 'https://www.cbse.gov.in' : 'https://cdnbbsr.s3waas.gov.in') ||
        target.username || target.password || !/\.pdf$/i.test(target.pathname)) continue;
    const title = clean(cbse ? cells[1] : row);
    const date = cbse ? clean(cells[0]).replace(/^(\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1')
      : target.pathname.match(/\/(\d{4})(\d{2})(\d{2})\d*\.pdf$/)?.slice(1).join('-');
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    recognized = true;
    const published = Date.parse(date + 'T00:00:00+05:30');
    if (!Number.isFinite(published) || published > now || now - published >= 7 * day || title.length < 12) continue;
    if (cbse && !/\b(class|classes|board exam|practical exam|students|candidates|date sheet|results?)\b/i.test(title)) continue;
    if (!cbse && !/JEE|NEET|joint entrance|eligibility cum entrance/i.test(title)) continue;
    target.hash = '';
    const officialUrl = target.href;
    entries.push({
      bulletinId: 'auto-' + createHash('sha256').update(officialUrl).digest('hex').slice(0, 24),
      title: title.slice(0, 320), board: cbse ? 'CBSE' : 'NTA', examTag: feed.examTag,
      dateLabel: new Date(published).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric' }),
      category: /admit card/i.test(title) ? 'admit_card' : /result/i.test(title) ? 'result' : 'news',
      officialUrl, badge: feed.name, imported: true, status: 'published', targetPlatform: 'all',
      expiresAt: new Date(published + 7 * day), priority: 12, createdAt: new Date(published),
    });
  }
  if (!recognized) throw Error('Notice format not recognized');
  return entries.slice(0, 12);
}

async function download(feed) {
  const res = await fetch(feed.url, { signal: AbortSignal.timeout(12000), redirect: 'error' });
  if (!res.ok) throw Error('Source unavailable');
  const chunks = [];
  let bytes = 0;
  for await (const chunk of res.body) {
    bytes += chunk.length;
    if (bytes > 2500000) throw Error('Page too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

let running;
export function refreshEducationNews() {
  if (running) return running;
  running = Promise.all(newsFeeds.map(async feed => {
    let added = 0;
    try {
      const entries = parseNews(await download(feed), feed);
      for (const entry of entries) {
        // Leave manually edited, drafted and archived notices untouched.
        const result = await EduBulletin.updateOne(
          { $or: [{ bulletinId: entry.bulletinId }, { officialUrl: entry.officialUrl }] },
          { $setOnInsert: entry }, { upsert: true, timestamps: false });
        added += result.upsertedCount;
      }
      return { source: feed.name, added, ok: true };
    } catch {
      return { source: feed.name, added, ok: false };
    }
  })).finally(() => { running = null; });
  return running;
}

export function scheduleEducationNews(log) {
  const check = async () => log.info({ feeds: await refreshEducationNews() }, 'Education news refresh');
  check();
  setInterval(check, 6 * 3600000).unref();
}
