import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EduBulletin } from '../src/models/education.js';
import { EDU_DEFAULT_BULLETINS } from '../data/homeBulletinSeed.js';
import { newsFeeds, parseNews, refreshEducationNews } from '../src/utils/educationNews.js';

test('seed notices have expiry dates and official links', async () => {
  for (const notice of EDU_DEFAULT_BULLETINS) {
    await new EduBulletin(notice).validate();
    assert.ok(notice.expiresAt && notice.officialUrl.startsWith('https://'));
  }
});

test('automatic news accepts recent dated official PDFs only', () => {
  const now = Date.parse('2027-01-02');
  const cbse = '<tr><td>01/01/2027</td><td>Class X board examinations</td><td><a href="documents/notice.pdf">English</a></td></tr>';
  assert.equal(parseNews(cbse, newsFeeds[0], now)[0].officialUrl, 'https://www.cbse.gov.in/cbsenew/documents/notice.pdf');
  assert.deepEqual(parseNews(cbse, newsFeeds[0], now + 7 * 86400000), []);
  const nta = '<a download href="https://cdnbbsr.s3waas.gov.in/202701010001.pdf">JEE Main 2027 &amp; admit cards</a>';
  const [notice] = parseNews(nta + nta.replace('cdnbbsr.s3waas.gov.in', 'untrusted.example'), newsFeeds[1], now);
  assert.equal(notice.title, 'JEE Main 2027 & admit cards');
  assert.equal(notice.category, 'admit_card');
  assert.deepEqual(parseNews(nta.replace('20270101', '20270103'), newsFeeds[1], now), []);
  assert.throws(() => parseNews('<html>Error</html>', newsFeeds[0], now));
});

test('feed refresh is idempotent, leaves archived notices alone and tolerates failed sources', async t => {
  const date = new Date().toISOString().slice(0, 10).replaceAll('-', '');
  t.mock.method(globalThis, 'fetch', async url => url.includes('jeemain')
    ? new Response('<a download href="https://cdnbbsr.s3waas.gov.in/' + date + '01.pdf">JEE Main admit cards</a>')
    : new Response('', { status: 503 }));
  const saved = new Map();
  t.mock.method(EduBulletin, 'updateOne', async (filter, update, options) => {
    assert.ok(options.upsert);
    assert.deepEqual(Object.keys(update), ['$setOnInsert']);
    const { bulletinId } = filter.$or[0];
    if (saved.has(bulletinId)) return { upsertedCount: 0 };
    saved.set(bulletinId, update.$setOnInsert);
    return { upsertedCount: 1 };
  });
  assert.deepEqual((await refreshEducationNews()).map(f => f.added), [0,1,0]);
  const [notice] = saved.values();
  notice.archived = true;
  assert.deepEqual((await refreshEducationNews()).map(f => f.added), [0,0,0]);
  assert.ok(notice.archived);
});

test('student and manager changes match across builds', () => {
  const read = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
  for (const name of ['EduCoursesScreen', 'EduBulletinsScreen']) {
    const path = '/src/screens/' + name + '.js';
    assert.equal(read('sabjab-Manager' + path), read('manager-website' + path));
  }
  for (const file of ['screens/CourseDetailScreen.js','api/courseApi.js','components/education/EduBulletinBoard.js','components/education/CourseList.js']) {
    const source = read('SabjabEducation/src/' + file);
    for (const dir of ['Frontend-website/src/','webview-sabjab/src/edu/']) assert.equal(read(dir + file), source);
  }
});
