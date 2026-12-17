import { validDate, upstream } from './weekly.js';

// Reader-contributed official links, grouped by the printed cover date.
const libraryLinks = {
  '2026-12-12': [
    ["/the-world-this-week/2026/12/10/politics", "全球政局一周速览"],
    ["/the-world-this-week/2026/12/10/business", "商业与市场一周速览"],
    ["/the-world-this-week/2026/12/10/cartoon-donald-trumps-ballroom", "白宫宴会厅漫画"],
    ["/leaders/2026/12/10/how-putins-war-is-wrecking-russia", "战争给俄罗斯带来的代价"],
    ["/leaders/2026/12/10/how-to-stave-off-a-cryptographic-crisis", "数字安全与加密技术的未来"],
    ["/leaders/2026/12/10/what-to-do-about-the-increasing-risk-of-war-in-space", "太空冲突与风险管控"],
    ["/leaders/2026/12/10/a-surprising-welcome-shift-in-chinas-justice-system", "中国司法制度的变化"],
    ["/leaders/2026/12/08/a-modest-proposal-for-an-immodest-president", "总统权力与政治风格"],
    ["/letters/2026/12/10/should-the-european-unions-cohesion-policy-be-phased-out", "欧盟的地区发展政策"],
    ["/by-invitation/2026/12/08/india-is-building-the-electronics-stack-from-the-ground-up", "印度的电子产业链"],
    ["/briefing/2026/12/10/russia-is-responding-to-a-souring-economy-with-greater-repression", "俄罗斯经济与国内治理"],
    ["/asia/2026/12/07/k-pop-diplomacy-japan-and-south-korea-are-becoming-friends", "流行音乐与日韩外交"],
    ["/asia/2026/12/10/the-nvidia-scandal-might-be-good-for-south-east-asia", "英伟达风波与东南亚科技业"],
    ["/asia/2026/12/09/why-karachi-one-of-the-worlds-least-liveable-cities-keeps-growing", "卡拉奇的人口与城市扩张"],
    ["/asia/2026/12/06/indias-lawmakers-have-just-made-things-worse", "印度立法动向"],
    ["/china/2026/12/08/reforms-are-making-chinas-courts-more-just-ai-is-helping-too", "人工智能在中国法院的应用"],
    ["/china/2026/12/10/china-shelters-its-universities-and-their-staff-from-outsiders", "大学校园与对外交流"],
    ["/china/2026/12/10/chinese-officials-are-taking-a-swing-at-golf", "高尔夫与公职人员"],
    ["/china/2026/12/07/china-is-opening-up-to-the-world-30-days-at-a-time", "短期入境与中国旅游"],
    ["/united-states/2026/12/10/with-the-race-for-2028-wide-open-gavin-newsom-prepares-his-case", "纽森与美国总统选举"],
    ["/united-states/2026/12/10/hollywood-wants-a-handout-from-congress", "好莱坞与公共补贴"],
    ["/united-states/2026/12/10/the-millionaires-v-zohran-mamdani", "纽约富人与市政政策"],
    ["/united-states/2026/12/06/americans-anxious-about-costs-are-spending-as-if-they-arent", "消费支出与美国人的生活成本焦虑"],
    ["/united-states/2026/12/10/seeking-limits-on-deportations", "遣返政策的法律边界"],
    ["/united-states/2026/12/10/congressional-democrats-want-to-shake-up-relations-with-israel", "民主党与美以关系"],
    ["/united-states/2026/12/10/why-does-congress-need-to-protect-college-sports", "大学体育与国会立法"],
    ["/the-americas/2026/12/09/latin-americas-new-right-wing-leaders-are-finding-the-going-tough", "拉美新政府的执政考验"],
    ["/the-americas/2026/12/10/can-a-deal-with-donald-trump-save-canadas-carmakers", "加拿大汽车业的贸易谈判"],
    ["/the-americas/2026/12/10/brazil-promises-new-cuts-investors-want-a-lot-more", "巴西削减开支与投资者预期"],
    ["/middle-east-and-africa/2026/12/10/gadi-eisenkot-has-a-bulging-intray", "以色列政坛的艾森科特"],
    ["/middle-east-and-africa/2026/12/10/hizbullah-is-refusing-to-give-up-its-arms", "黎巴嫩真主党与武装问题"],
    ["/middle-east-and-africa/2026/12/10/is-qatars-soft-power-going-soft", "卡塔尔的软实力"],
    ["/middle-east-and-africa/2026/12/10/how-rural-land-markets-challenge-the-power-of-chiefs", "农村土地交易与地方权力"],
    ["/middle-east-and-africa/2026/12/10/the-bus-barons-who-rule-the-streets-of-lagos", "拉各斯的公交生意"],
    ["/europe/2026/12/08/the-afd-is-turning-german-politics-upside-down", "德国选择党与政坛重组"],
    ["/europe/2026/12/06/why-a-president-marine-le-pen-could-cripple-the-eu", "勒庞的政治主张与欧盟"],
    ["/europe/2026/12/10/the-irish-are-turning-against-immigration", "爱尔兰的移民争论"],
    ["/europe/2026/12/10/to-escape-wartime-angst-ukrainians-go-mushroom-picking", "乌克兰人采蘑菇的日常"],
    ["/europe/2026/12/10/a-haven-for-dissenting-russians-is-turning-against-them", "俄罗斯异议人士的海外处境"],
    ["/europe/2026/12/10/how-to-win-friends-and-influence-policymakers-in-brussels", "布鲁塞尔的政策游说"],
    ["/britain/2026/12/09/british-ai-has-benefited-from-brexit", "英国脱欧与人工智能产业"],
    ["/britain/2026/12/10/british-business-is-divided-on-whether-to-rejoin-the-eu", "英国商界对重返欧盟的分歧"],
    ["/britain/2026/12/08/westminster-is-falling-down", "英国议会大厦的修缮"],
    ["/britain/2026/12/10/the-long-awaited-fury-joshua-showdown-closes-a-golden-chapter", "富里与约书亚的拳击对决"],
    ["/britain/2026/12/10/low-paid-migrants-are-the-latest-liability-on-britains-balance-sheet", "低薪移民与英国公共财政"],
    ["/britain/2026/12/10/british-politicians-are-still-in-a-mess-over-transgender-matters", "英国政界的跨性别议题"],
    ["/britain/2026/12/10/zoe-bread-and-the-future-of-politics", "Zoe Bread 与网络时代的政治"],
    ["/international/2026/12/10/space-the-final-frontier-of-war", "太空军事化"],
    ["/international/2026/12/08/gulf-allies-are-angry-with-donald-trump-and-democrats-alike", "海湾盟友与美国两党"],
    ["/business/2026/12/06/chinas-oil-giants-are-winning-big-from-the-gulf-crisis", "中国石油企业与海湾局势"],
    ["/business/2026/12/10/china-may-have-found-a-new-way-to-steal-american-ai", "中美人工智能技术争议"],
    ["/business/2026/12/09/should-america-steal-technology-from-foreign-firms", "美国与海外技术获取"],
    ["/business/2026/12/10/the-danger-of-giving-your-boss-feedback", "给上司提意见的职场风险"],
    ["/business/2026/12/10/the-boss-of-germanys-warship-champion-has-big-ambitions", "德国军舰制造企业的扩张计划"],
    ["/business/2026/12/08/can-a-rudderless-substack-thrive-in-the-ai-era", "Substack 与人工智能时代的写作"],
    ["/business/2026/12/09/americas-packaging-giant-is-back-in-its-box", "美国包装行业的竞争"],
    ["/business/2026/12/09/america-needs-more-buffett-less-bitcoin", "巴菲特的投资方式与比特币"],
    ["/finance-and-economics/2026/12/09/do-blacklisted-russian-firms-still-channel-a-vital-alloy-to-america", "俄企制裁与合金供应链"],
    ["/finance-and-economics/2026/12/06/the-stock-market-has-become-impossible-to-value", "股票市场的估值难题"],
    ["/finance-and-economics/2026/12/07/stock-markets-are-tuning-out-trump-on-tariffs", "投资者对关税消息的反应"],
    ["/finance-and-economics/2026/12/10/war-or-no-war-abu-dhabi-wants-to-be-the-capital-of-capital", "阿布扎比的金融中心计划"],
    ["/finance-and-economics/2026/12/08/is-bitcoin-dead-for-real-this-time", "比特币的市场前景"],
    ["/finance-and-economics/2026/12/10/a-research-fraud-scandal-rattles-economics", "经济学研究中的学术诚信"],
    ["/science-and-technology/2026/12/10/ai-has-weakened-the-cryptography-underpinning-the-digital-economy", "人工智能与数字经济的加密基础"],
    ["/science-and-technology/2026/12/09/people-prefer-films-that-mirror-their-personalities", "性格与观影偏好"],
    ["/science-and-technology/2026/12/04/can-ultra-processed-foods-be-healthy", "超加工食品和健康"],
    ["/culture/2026/12/10/where-can-you-find-the-worlds-most-underrated-museum", "容易被忽略的博物馆"],
    ["/culture/2026/12/08/the-price-of-princess-dianas-revenge", "戴安娜王妃与时尚文化"],
    ["/culture/2026/12/07/letterboxd-has-transformed-how-people-watch-movies", "Letterboxd 与影迷社区"],
    ["/culture/2026/12/10/why-jrr-tolkien-never-goes-out-of-date", "托尔金作品的长期吸引力"],
    ["/culture/2026/12/03/does-the-world-really-need-another-pride-and-prejudice", "《傲慢与偏见》的再改编"],
    ["/culture/2026/12/10/the-best-films-of-2026-as-picked-by-the-economist", "年度电影推荐"],
    ["/economic-and-financial-indicators/2026/12/10/economic-data-commodities-and-markets", "经济指标、大宗商品与市场"],
    ["/obituary/2026/12/10/michael-caine-rose-from-poor-boy-to-star", "演员迈克尔·凯恩的银幕人生"]
  ]
};

// This file stores only publisher destinations and short navigation labels.
// Never render arbitrary HTML, scraped copy or a repository download URL.
const publisherBase = 'https://www.economist.com';
const sectionNames = {
  'the-world-this-week':'一周要闻', leaders:'社论', letters:'读者来信',
  'by-invitation':'客座观点', briefing:'深度报道', asia:'亚洲', china:'中国',
  'united-states':'美国', 'the-americas':'美洲', 'middle-east-and-africa':'中东与非洲',
  europe:'欧洲', britain:'英国', international:'国际', business:'商业',
  'finance-and-economics':'金融与经济', 'science-and-technology':'科学与技术',
  culture:'文化', 'economic-and-financial-indicators':'经济数据', obituary:'人物'
};

export function articleDestination(path) {
  if (typeof path !== 'string' || path.length > 360) return null;
  const m = /^\/([a-z0-9-]+)\/(20\d{2})\/(\d\d)\/(\d\d)\/([a-z0-9-]+)$/.exec(path);
  if (!m || !Object.hasOwn(sectionNames, m[1])) return null;
  const date = [m[2],m[3],m[4]].join('-');
  if (!validDate(date)) return null;
  return {path, date, url:publisherBase + path, section:sectionNames[m[1]],
    title:m[5].replaceAll('-', ' ').replace(/^[a-z]/, x => x.toUpperCase())};
}

export function catalogRows(date, sources = []) {
  if (!validDate(date)) return [];
  const curated = libraryLinks[date] || [];
  const unique = new Map();
  const add = (path, label) => {
    const row = articleDestination(path);
    if (!row || unique.has(path)) return;
    const age = (Date.parse(date) - Date.parse(row.date)) / 86400000;
    if (age < -1 || age > 35) return;
    unique.set(path, {...row, title:label || row.title});
  };
  for (const [path, label] of curated) add(path,label);
  if (Array.isArray(sources)) for (const path of sources.slice(0,180)) add(path);
  return [...unique.values()];
}

// Only read an issue's public README. No PDF, EPUB, PDF mirror or third-party
// download link is consulted for the public catalogue.
export async function sourceLinks(date, get = fetch) {
  if (!validDate(date)) throw Error('无效的周刊日期');
  const filename = '/te_' + date.replaceAll('-', '.') + '/README.md?ref=master';
  const response = await get(upstream + filename, {
    headers:{Accept:'application/vnd.github.raw+json'}, signal:AbortSignal.timeout(10000),
    credentials:'omit',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer'
  });
  if (response.status === 404) return [];
  if (!response.ok) throw Error('目录不可用');
  const limit=256*1024;
  if (Number(response.headers?.get('content-length')) > limit) return [];
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength > limit) return [];
  const body = new TextDecoder().decode(bytes);
  const urls = body.match(/https:\/\/www\.economist\.com\/[a-z0-9/-]+(?=[\s)>#?"']|$)/g) || [];
  const rows = catalogRows(date,urls.map(url => url.slice(publisherBase.length)));
  return rows.map(r => r.path);
}

export function selectLinks(links, section, query) {
  const key = query.trim().toLowerCase();
  return links.filter(r => (!section || r.section === section) &&
    (!key || [r.section,r.title,r.path.replaceAll('-',' ')].join(' ').toLowerCase().includes(key)));
}
// Bound in local memory only. A matching bookmark is a jump in a single book,
// never a second copy of the article or a public upload.
export function localPositions(doc, rows) {
  const result = new Map();
  if (!doc?.wholeDocument || !doc.outline?.length || !rows.length) return result;
  const markers = [...new Set(doc.outline.map(b=>b.p))].sort((a,b)=>a-b);
  let block = 0;
  for (let i=0; i<markers.length; i++) {
    const at = markers[i], stop = markers[i+1] || Infinity;
    const lines=[];
    while (block < doc.blocks.length && doc.blocks[block].p < stop) {
      const item=doc.blocks[block++];
      if (item.p >= at) lines.push(item.t);
    }
    const raw=lines.join('').replace(/\s+/g,'');
    const marker=raw.match(/Thisarticlewasdownloaded.{0,100}?fromhttps:\/\/www\.economist\.com\//i);
    if (!marker) continue;
    const tail=raw.slice(marker.index+marker[0].length-1);
    const matches=rows.filter(r=>tail.startsWith(r.path)).sort((a,b)=>b.path.length-a.path.length);
    if (matches[0] && !result.has(matches[0].path)) result.set(matches[0].path, at);
  }
  return result;
}
