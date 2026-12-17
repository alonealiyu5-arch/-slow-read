// 每个 paragraphs 元素代表一段。段内按 [英文句子, 中文译文] 成对编写。
// 首句是精讲例句。term 应当能在首句中原样找到，用于高亮和填空。
const lessons = [
  {
    id: 'coast',
    cat: 'City Life',
    category: '城市生活',
    title: 'The Longer Way Home',
    zh: '绕远路回家',
    art: 1,
    alt: '海边的黄墙下停着一辆绿色单车，车篮里装满了白花',
    term: 'take the long way home',
    defn: '绕远路回家',
    why: '主句 I take the long way home 交代选择。even when 引出一种本来会让人改变主意的情况。试着去掉 even，比较“天快黑时”和“即使天快黑了”两种语气。',
    easy: 'I ride home by a longer road, even if it is almost dark.',
    paragraphs: [
      [
        ['I take the long way home even when it is almost dark.', '即使天快黑了，我也会绕远路回家。'],
        ['The short road saves me ten minutes.', '走近路能省十分钟。'],
        ['The long one takes me past a little flower shop by the sea.', '走远路会经过海边的一家小花店。']
      ],
      [
        ['On Friday, a woman outside the shop waved me over.', '星期五，店外一位女士招手叫我过去。'],
        ['She had one bunch of white flowers left.', '她还剩最后一束白花。'],
        ['She put it in my basket and asked me to ride slowly.', '她把花放进我的车篮，嘱咐我慢点骑。']
      ],
      [
        ['At the next corner, I saw why.', '到了下一个街角，我才明白原因。'],
        ['Every time I hit a bump, it snowed a little.', '每颠一下，就落下一小阵雪。']
      ]
    ]
  },
  {
    id: 'train',
    cat: 'Travel',
    category: '旅途见闻',
    title: 'A Seat by the Window',
    zh: '靠窗的座位',
    art: 2,
    alt: '列车窗外是湖水和雪山，桌上放着一杯茶和一本书',
    term: 'by the time',
    defn: '到……的时候',
    why: '先找两个动作。火车到湖边用一般过去时 reached，茶变凉发生得更早，用过去完成时 had gone cold。这里 go 后面跟形容词 cold，表示状态的变化。',
    easy: 'My tea was already cold when the train reached the lake.',
    paragraphs: [
      [
        ['By the time the train reached the lake, my tea had gone cold.', '火车开到湖边时，我的茶早就凉了。'],
        ['I had spent the whole morning trying to draw a mountain.', '我花了整个上午，想把一座山画下来。']
      ],
      [
        ['Each time I looked up, the mountain had moved.', '每次抬头，那座山都挪了地方。'],
        ['A child across the table watched me turn the page again.', '桌对面的孩子看着我又翻了一页。'],
        ['He took my pencil and drew a small square around the mountain.', '他拿起我的铅笔，绕着山画了一个小方框。']
      ],
      [
        ['Then he added a cup in the corner.', '接着，他在角落添了一只杯子。'],
        ['For the first time, I could see the window.', '这下，我头一回看出了那扇车窗。']
      ]
    ]
  },
  {
    id: 'tea',
    cat: 'Home',
    category: '居家日常',
    title: 'One More Cup of Tea',
    zh: '再来一杯茶',
    art: 3,
    alt: '清晨的厨房里，红水壶旁放着两个条纹杯子',
    term: 'used to',
    defn: '过去常常做某事',
    why: 'used to 后面接动词原形 put，写的是过去的习惯。读到 but now 时，留意习惯发生了什么变化。对比 be used to doing，后者表示“习惯于做某事”。',
    easy: 'I often made tea for one before. Now I make tea for two.',
    paragraphs: [
      [
        ['I used to put one cup on the table, but now I put out two.', '我以前只往桌上放一个杯子，现在会摆两个。'],
        ['It started with a knock on the kitchen window.', '事情要从有人敲厨房窗户说起。']
      ],
      [
        ['My new neighbor was standing outside with a red kettle.', '新邻居拎着一把红水壶站在窗外。'],
        ['Her stove was broken.', '她家的炉子坏了。'],
        ['We boiled the water on mine and talked until lunch.', '我们用我家的炉子烧了水，一直聊到午饭时间。']
      ],
      [
        ['That was six months ago.', '那是半年前的事了。'],
        ['Her stove works now.', '她家的炉子早就修好了。'],
        ['We still have tea together every morning.', '我们每天早上还是一起喝茶。']
      ]
    ]
  }
];

export const translations = Object.create(null);
export const samples = lessons.map(({ paragraphs, term, defn, why, easy, ...meta }) => {
  const [s, z] = paragraphs[0][0];
  const blocks = paragraphs.map(lines => {
    for (const [en, zh] of lines) translations[en.toLowerCase()] = zh;
    return { t: lines.map(([en]) => en).join(' ') };
  });
  return {
    ...meta,
    n: meta.art,
    blocks,
    count: blocks.reduce((n, block) => n + block.t.split(/\s+/).length, 0),
    lesson: { c: meta.zh, s, z, term, defn, why, easy }
  };
});

Object.assign(translations, {
  'even when': '即使在……的时候',
  'the long way home': '回家的那条远路',
  'by the sea': '在海边',
  'waved me over': '招手示意我过去',
  'a bunch of': '一束，一串',
  'every time': '每次，每当',
  'had gone cold': '已经凉了',
  'looked up': '抬头看',
  'by the window': '在窗边',
  'for the first time': '第一次',
  'put out': '摆出，放好',
  'with a knock': '随着一阵敲击声',
  'six months ago': '六个月前'
});
