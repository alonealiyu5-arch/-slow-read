// Original bilingual mini-lessons for the public desk. These do not come from the magazine.
import { translations } from './lessons.js';
const drills = [
  {
    id: 'primer-price', cat:'经济', title:'When Prices Rise More Slowly', zh:'涨得慢，东西就便宜了吗？',
    term:'go down', defn:'下降，降低',
    why:'When 引出条件或背景。主句里的 may 表示可能，still 强调一种容易被忽略的结果。把 inflation 和 prices 分别画成两条线，看看哪一条可以下降。',
    easy:'Prices can keep rising even if inflation falls.',
    pairs:[
      ['When inflation starts to go down, prices may still be going up.', '通胀率开始下降时，物价仍可能上涨。'],
      ['Imagine a loaf of bread that costs ten dollars.', '假设一条面包卖十美元。'],
      ['A year later, the same loaf costs eleven dollars.', '一年后，同样的面包卖十一美元。'],
      ['The price has risen by ten percent.', '价格上涨了百分之十。'],
      ['The following year, the shop adds just eleven cents.', '第二年，商店只涨了十一美分。'],
      ['The rate of increase has fallen to one percent.', '涨幅已经降至百分之一。'],
      ['Yet the bread is more expensive than ever.', '然而，面包比以往任何时候都贵。'],
      ['In a news story, look closely at what is falling.', '阅读新闻时，要看清楚到底是什么在下降。']
    ]
  },
  {
    id:'primer-shipping', cat:'商业', title:'The Long Trip Inside a Phone', zh:'一部手机里的漫长旅程',
    term:'put together',defn:'把各个部件组装起来',
    why:'where 引导从句，说明手机在哪里组装。is put together 是被动结构，强调手机经历的过程。读完再想想，包装上的地名告诉了你哪些信息？',
    easy:'The label tells you where people assembled the phone.',
    pairs:[
      ['A label may tell you where a phone is put together.', '标签也许会告诉你一部手机是在哪里组装的。'],
      ['It says little about the journey of each part.', '至于每个零件走过的路，标签几乎没有提及。'],
      ['The glass may cross an ocean before it meets the screen.', '玻璃可能横渡大洋，才和屏幕装到一起。'],
      ['A tiny screw may come from a factory next door.', '一颗小小的螺丝可能就来自隔壁工厂。'],
      ['Now imagine that the factory stops for a week.', '现在假设这座工厂停工一周。'],
      ['Thousands of screens are ready, but no phones can leave.', '成千上万块屏幕已经备好，却没有一部手机可以出厂。'],
      ['Sometimes the cheapest part is the one worth watching.', '有时最便宜的零件反而最值得关注。']
    ]
  },
  {
    id:'primer-forecast', cat:'数据', title:'A Forecast Is a Moving Target', zh:'预测为什么会变？',
    term:'as long as',defn:'只要，在……的条件下',
    why:'as long as 在这里提出条件。先读主句，再把条件遮住。预测看起来是否变成了一句承诺？阅读预测时，别漏掉这些限定词。',
    easy:'The estimate only works if the weather stays dry.',
    pairs:[
      ['The estimate holds as long as the weather stays dry.', '只要天气保持干燥，这个估算就成立。'],
      ['A farmer expects to fill a hundred boxes with fruit.', '一位农户预计能收获一百箱水果。'],
      ['Then a storm knocks half the fruit off the trees.', '接着，一场暴风雨把树上一半的水果打落了。'],
      ['The next morning, she orders fifty boxes instead.', '第二天早晨，她改订了五十个箱子。'],
      ['Her new order tells us something about the storm.', '她的新订单透露了这场风暴的影响。'],
      ['It also tells us how forecasts work.', '这也说明了预测是怎么一回事。'],
      ['When a number changes, ask which assumption changed first.', '当数字发生变化时，先问一问哪条假设最先变了。']
    ]
  }
];
export const primers = drills.map(({pairs, term, defn, why, easy, ...meta}) => {
  const blocks = [];
  for (let i=0; i<pairs.length; i+=2) {
    blocks.push({t: pairs.slice(i, i+2).map(([s]) => s).join(' ')});
  }
  for (const [s,z] of pairs) translations[s.toLowerCase()] = z;
  const [s,z] = pairs[0];
  return {...meta, blocks, publicLesson:true, kind:'慢读原创 · 读刊练习',
    count:pairs.map(([s]) => s).join(' ').split(/\s+/).length,
    lesson:{s,z,term,defn,why,easy,c:meta.zh}};
});
