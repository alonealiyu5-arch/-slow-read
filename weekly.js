// Shared by the scheduled build and the browser. Read directory metadata only.
// Never follow download_url or any other URL supplied by the upstream response.
export const upstream = 'https://api.github.com/repos/hehonghui/awesome-english-ebooks/contents/01_economist';
const DAY = 86400000;
const stamp = value => new Date(value).toISOString().slice(0, 10);

export function validDate(s) {
  return typeof s === 'string' && /^20\d\d-\d\d-\d\d$/.test(s) &&
    Number.isFinite(Date.parse(s)) && stamp(s) === s;
}

export function dateZH(d) {
  if (!validDate(d)) return '';
  const [year, month, day] = d.split('-').map(Number);
  return year + ' 年 ' + month + ' 月 ' + day + ' 日';
}

export function issueInName(name) {
  const m = /(?:^|[^0-9])(20\d{2})[._-](\d{2})[._-](\d{2})(?!\d)/.exec(name);
  const s = m ? m.slice(1).join('-') : '';
  return validDate(s) ? s : '';
}

export function mergeIssues(...sources) {
  return [...new Set(sources.flat().filter(validDate))].sort().reverse().slice(0, 104);
}

export function issueDates(list, now = Date.now()) {
  if (!Array.isArray(list)) throw new Error('目录格式不正确');
  // The Saturday cover date is commonly visible on Friday, Beijing time.
  const ceiling = stamp(now + DAY + 8 * 3600000);
  const dates = list.filter(x => x?.type === 'dir' && /^te_20\d\d[.-]\d\d[.-]\d\d$/i.test(x.name))
    .map(x => issueInName(x.name)).filter(d => d && d <= ceiling);
  return mergeIssues(dates);
}

export async function fetchIssues(get = fetch, now = Date.now()) {
  const read = async (suffix = '') => {
    const response = await get(upstream + suffix + '?ref=master', {
      headers: { Accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout(13500), credentials: 'omit',
      redirect: 'error', cache: 'no-store', referrerPolicy: 'no-referrer'
    });
    if (!response.ok) throw new Error('GitHub HTTP ' + response.status);
    return response.json();
  };
  const list = await read();
  let dates = issueDates(list, now);
  const year = Number(stamp(now + 8 * 3600000).slice(0, 4));
  for (const y of [year, year - 1]) {
    if (dates.length >= 48 && y < year) break;
    if (list.some(v => v?.type === 'dir' && v.name === String(y))) {
      try {
        dates = mergeIssues(dates, issueDates(await read('/' + y), now));
      } catch (err) {
        if (!dates.length || y === year) throw err;
      }
    }
  }
  if (!dates.length) throw new Error('没有识别到有效期号，保留上次的内容');
  return { checkedAt: new Date(now).toISOString(), dates };
}

export function needsCheck(checkedAt, now = Date.now()) {
  const last = Date.parse(checkedAt);
  if (!Number.isFinite(last)) return true;
  // Friday and Saturday at 11:37 Asia/Shanghai, with a six-hour minimum gap.
  const cutoff = new Date(now);
  cutoff.setUTCHours(3, 37, 0, 0);
  if (+cutoff > now) cutoff.setUTCDate(cutoff.getUTCDate() - 1);
  while (![5, 6].includes(cutoff.getUTCDay())) cutoff.setUTCDate(cutoff.getUTCDate() - 1);
  return last < +cutoff && now - last > 6 * 3600000;
}

export function officialLink(d) {
  if (!validDate(d)) throw new Error('无效期号');
  return 'https://www.economist.com/weeklyedition/' + d;
}

// A reader's own imports never enter the public catalogue.
export function attachIssue(doc, date) {
  if (!validDate(date) || !doc?.wholeDocument) throw new Error('无效的周刊或期号');
  return {...doc, issueDate: date, kind: '我的周刊'};
}

export function publicArticles(edition) {
  if (!edition || !validDate(edition.date) || !Array.isArray(edition.articles)) return [];
  const seen = new Set();
  return edition.articles.flatMap(a => {
    if (!Number.isInteger(a?.start) || a.start < 1 || seen.has(a.start) ||
        !Number.isInteger(a.end) || a.end < a.start || typeof a.title !== 'string' ||
        !a.title.trim() || typeof a.text !== 'string' || !a.text.trim()) return [];
    seen.add(a.start);
    return [{
      id: 'pub-' + edition.date + '-p' + a.start, publicDate: edition.date,
      cat: 'The Economist', kind: '授权阅读 · ' + edition.date,
      title: a.title.trim().slice(0, 240), start: a.start, end: a.end,
      blocks: a.text.trim().split(/\n+/).map(t => ({ t: t.trim() })).filter(b => b.t),
      count: a.text.trim().split(/\s+/).length, added: Date.parse(edition.date)
    }];
  });
}
