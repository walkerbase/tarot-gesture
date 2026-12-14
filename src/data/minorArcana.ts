import type { ElementType, TarotCardData } from './tarotDeck';

export type SuitType = 'Wands' | 'Cups' | 'Swords' | 'Pentacles';

interface SuitMeta {
  suit: SuitType;
  cnName: string;
  element: ElementType;
  astrology: string;
  accentColor: string;
  domain: string;
}

const SUITS: SuitMeta[] = [
  {
    suit: 'Wands',
    cnName: '权杖',
    element: 'Fire',
    astrology: '火象能量',
    accentColor: '#f97316',
    domain: '行动力、热情与创造',
  },
  {
    suit: 'Cups',
    cnName: '圣杯',
    element: 'Water',
    astrology: '水象能量',
    accentColor: '#38bdf8',
    domain: '情感、直觉与关系',
  },
  {
    suit: 'Swords',
    cnName: '宝剑',
    element: 'Air',
    astrology: '风象能量',
    accentColor: '#a78bfa',
    domain: '思维、沟通与抉择',
  },
  {
    suit: 'Pentacles',
    cnName: '星币',
    element: 'Earth',
    astrology: '土象能量',
    accentColor: '#34d399',
    domain: '财富、事业与落地',
  },
];

interface RankTemplate {
  rank: number;
  numeral: string;
  cnRank: string;
  enRank: string;
  archetype: string;
  upKeywords: string[];
  revKeywords: string[];
  upSummary: (s: SuitMeta) => string;
  revSummary: (s: SuitMeta) => string;
  upLove: (s: SuitMeta) => string;
  revLove: (s: SuitMeta) => string;
  upCareer: (s: SuitMeta) => string;
  revCareer: (s: SuitMeta) => string;
  upAdvice: (s: SuitMeta) => string;
  revAdvice: (s: SuitMeta) => string;
}

const RANK_TEMPLATES: RankTemplate[] = [
  {
    rank: 1,
    numeral: 'I',
    cnRank: '王牌',
    enRank: 'ACE',
    archetype: '纯粹种子与新契机',
    upKeywords: ['新起点', '纯粹潜能', '灵感降临', '馈赠'],
    revKeywords: ['延迟启动', '错失火花', '能量阻塞', '犹豫'],
    upSummary: (s) =>
      `${s.cnName}王牌象征${s.domain}的纯粹种子破土而出，一个充满生命力的新机会正在向你敞开。`,
    revSummary: (s) => `在${s.domain}方面的新想法尚未完全成熟，或者你因犹豫而暂缓了第一步。`,
    upLove: (s) =>
      `一段充满${s.suit === 'Cups' ? '心动与温柔' : '新鲜感与火花'}的情感契机正在靠近。`,
    revLove: () => '感情节奏略显迟缓，先理清内心真实期待再做表达。',
    upCareer: (s) =>
      `极佳的新项目、新灵感或${s.suit === 'Pentacles' ? '实质收益' : '突破机会'}起点，适合果断承接。`,
    revCareer: () => '方案细节仍需打磨，暂不宜仓促投入全部资源。',
    upAdvice: () => '抓住此刻涌现的第一股冲动与灵感，勇敢接住宇宙递来的火种。',
    revAdvice: () => '先清理障碍与自我怀疑，时机成熟时火花自然会再度点燃。',
  },
  {
    rank: 2,
    numeral: 'II',
    cnRank: '二',
    enRank: 'TWO',
    archetype: '平衡、选择与对接',
    upKeywords: ['双向平衡', '合作规划', '抉择路口', '共鸣'],
    revKeywords: ['失衡摇摆', '沟通错位', '僵持不下', '分歧'],
    upSummary: (s) => `你在${s.domain}上面临两股力量的协调与规划，合作与平衡将带来双赢的局面。`,
    revSummary: (s) => `在${s.domain}的权衡中出现了失衡或内耗，两边都想兼顾反而难以推进。`,
    upLove: () => '彼此处于平等试探或温柔呼应的状态，适合坦诚交流未来计划。',
    revLove: () => '关系中出现步调不一致或小误会，需要主动把话说开。',
    upCareer: () => '合作对接顺畅，适合制定两手方案或与关键伙伴达成共识。',
    revCareer: () => '避免在两个方向间反复横跳，先锁定核心优先级。',
    upAdvice: () => '保持从容的节奏，在两极之间找到最优雅的支点。',
    revAdvice: () => '别再拖延决定，倾听内心更坚定的一侧。',
  },
  {
    rank: 3,
    numeral: 'III',
    cnRank: '三',
    enRank: 'THREE',
    archetype: '扩展、协作与初显成果',
    upKeywords: ['团队协作', '初步扩展', '成长交流', '喜悦'],
    revKeywords: ['配合受阻', '期望落差', '孤立感', '分散'],
    upSummary: (s) =>
      `${s.cnName}三代表着${s.domain}进入向外扩展与多人协作的阶段，初期的努力开始显现回响。`,
    revSummary: (s) => `在${s.domain}的合作或扩展中遇到小插曲，可能是沟通不到位或精力被分散。`,
    upLove: () => '社交氛围愉悦，适合与朋友聚会或共同庆祝，单身者易在圈子中遇缘。',
    revLove: () => '注意外界闲言或第三方干扰，把注意力拉回彼此真实的相处。',
    upCareer: () => '团队协作高效、跨界交流带来灵感，项目进入稳步扩张期。',
    revCareer: () => '分工不够清晰导致返工，及时对齐目标与边界。',
    upAdvice: () => '大方分享你的成果与想法，借助团队与外力会走得更远。',
    revAdvice: () => '收敛分散的注意力，先把眼前的核心配合理顺。',
  },
  {
    rank: 4,
    numeral: 'IV',
    cnRank: '四',
    enRank: 'FOUR',
    archetype: '稳固结构与阶段停驻',
    upKeywords: ['稳固根基', '暂歇守护', '安全感', '秩序'],
    revKeywords: ['墨守成规', '过度防备', '倦怠突破', '松动'],
    upSummary: (s) => `${s.cnName}四带来${s.domain}的阶段性稳定与防护，适合巩固成果、休养生息。`,
    revSummary: (_s) => `过度追求稳定反而变成了一种停滞或执念，提醒你适时打开边界。`,
    upLove: () => '关系安稳踏实，但别忘了在平淡日常中注入一点新鲜仪式感。',
    revLove: () => '过度防备或沉溺于过往情绪，试着放下心防迎接新的流动。',
    upCareer: () => '工作根基稳固，适合守成、复盘与规范流程。',
    revCareer: () => '一成不变的做法已遇到瓶颈，需要引入新工具或新思路。',
    upAdvice: () => '珍惜当下的安稳与积累，为下一阶段的跃升蓄足底气。',
    revAdvice: () => '松开紧抓不放的安全区，变化往往带来新的生机。',
  },
  {
    rank: 5,
    numeral: 'V',
    cnRank: '五',
    enRank: 'FIVE',
    archetype: '摩擦考验与突破契机',
    upKeywords: ['竞争摩擦', '短暂失落', '挑战磨砺', '破局前奏'],
    revKeywords: ['冲突缓和', '走出低谷', '止损和解', '释怀'],
    upSummary: (s) =>
      `${s.cnName}五提示${s.domain}正经历一场必要的摩擦或考验，表面压力实则推动你成长蜕变。`,
    revSummary: (_s) => `紧张的局势正在缓和，你开始从消耗性的竞争或失落中抽身恢复。`,
    upLove: () => '容易因小事产生拌嘴或心理落差，别在情绪上头时说重话。',
    revLove: () => '误会逐渐冰释，彼此学会了用更成熟的方式处理分歧。',
    upCareer: () => '面临同行竞争或资源紧张，把压力转化为打磨硬实力的动力。',
    revCareer: () => '无谓的消耗战结束，适合重新聚焦真正有价值的赛道。',
    upAdvice: () => '直面眼前的挑战而不陷入受害者心态，跨过去就是实力跃迁。',
    revAdvice: () => '允许自己翻篇，把精力留给值得的人与事。',
  },
  {
    rank: 6,
    numeral: 'VI',
    cnRank: '六',
    enRank: 'SIX',
    archetype: '流动和谐与胜利回馈',
    upKeywords: ['顺畅推进', '互惠馈赠', '荣耀认可', '疗愈'],
    revKeywords: ['单向付出', '虚荣羁绊', '滞留过去', '失衡'],
    upSummary: (s) =>
      `${s.cnName}六象征${s.domain}进入了流畅、互惠与收获认可的上升期，局势明显好转。`,
    revSummary: (_s) => `可能存在付出与回报不对等，或过于留恋过去而忽略了当下的机会。`,
    upLove: () => '关系温暖和谐，相互付出与关爱让感情进入甜蜜舒适区。',
    revLove: () => '别在关系中一味迁就或翻旧账，保持双向对等的尊重。',
    upCareer: () => '努力获得上级或客户认可，项目顺利推进并带来实质回报。',
    revCareer: () => '警惕表面赞誉背后的实际利益失衡，明确自身价值底线。',
    upAdvice: () => '大方接受赞美与馈赠，同时把善意继续流动出去。',
    revAdvice: () => '检查自己的付出是否得到了应有的珍惜，及时调整边界。',
  },
  {
    rank: 7,
    numeral: 'VII',
    cnRank: '七',
    enRank: 'SEVEN',
    archetype: '坚守立场与审慎评估',
    upKeywords: ['坚定守护', '策略思考', '长期耕耘', '耐力'],
    revKeywords: ['力不从心', '幻想破灭', '妥协退让', '焦虑'],
    upSummary: (s) =>
      `${s.cnName}七代表你在${s.domain}中处于以一敌多的考验或深度评估阶段，坚持立场至关重要。`,
    revSummary: (_s) => `你可能感到有些疲惫或对诸多选项眼花缭乱，需要精简战线避免透支。`,
    upLove: () => '面对外界干扰或考验时，坚定守护你们之间的信任与底线。',
    revLove: () => '别让过多不切实际的幻想或猜忌消耗了当下的真诚。',
    upCareer: () => '处于阶段性复盘与守擂期，稳住核心优势就能守住胜果。',
    revCareer: () => '战线拉得太长容易分散精力，砍掉低效事项集中火力。',
    upAdvice: () => '相信自己长期积累的判断力，不要轻易被外界杂音动摇。',
    revAdvice: () => '做减法比做加法更重要，先保住最核心的一件事。',
  },
  {
    rank: 8,
    numeral: 'VIII',
    cnRank: '八',
    enRank: 'EIGHT',
    archetype: '高速推进或深耕突破',
    upKeywords: ['快速进展', '专注精进', '突破限制', '讯息'],
    revKeywords: ['停滞受阻', '自我设限', '急躁失误', '倦怠'],
    upSummary: (s) =>
      `${s.cnName}八预示着${s.domain}正在加速运转，专注投入将带来令人惊喜的效率与突破。`,
    revSummary: (_s) => `进展速度暂时放缓，往往源于内在的自我设限或过于急躁引发的小失误。`,
    upLove: () => '好消息或密集的互动正在到来，感情有望快速升温。',
    revLove: () => '别自己把自己困在焦虑里，给关系一点自然呼吸与放松的空间。',
    upCareer: () => '执行力拉满、技能精进迅速，非常适合冲刺交付与推进关键节点。',
    revCareer: () => '遇到卡点时先停下来检查流程，盲目赶工反而容易出错。',
    upAdvice: () => '顺应这股快速流动的能量，保持专注与果断行动。',
    revAdvice: () => '打破脑海里的“我做不到”标签，其实你拥有随时破局的钥匙。',
  },
  {
    rank: 9,
    numeral: 'IX',
    cnRank: '九',
    enRank: 'NINE',
    archetype: '接近圆满与独立沉淀',
    upKeywords: ['丰盛满足', '最后冲刺', '独立自信', '愿望成真'],
    revKeywords: ['过度担忧', '孤军奋战', '差临门一脚', '疲惫'],
    upSummary: (s) =>
      `${s.cnName}九意味着你在${s.domain}的长期付出已接近丰收，内在充满独立与自信的光芒。`,
    revSummary: (_s) => `距离目标仅差最后一步，但近期的过度思虑或疲惫感让你有些紧绷。`,
    upLove: () => '情感状态充盈自足，即使独处也很自在，有伴者彼此欣赏且独立。',
    revLove: () => '别把过去的防备心带到当下，试着相信对方并放松享受爱。',
    upCareer: () => '个人专业能力备受肯定，独立负责的事务即将迎来丰厚成果。',
    revCareer: () => '精神压力偏大，别一个人硬扛所有细节，适当授权或休息。',
    upAdvice: () => '肯定自己一路走来的韧性，稳稳走完最后这一程。',
    revAdvice: () => '放下不必要的灾难化想象，好好睡一觉比胡思乱想更有用。',
  },
  {
    rank: 10,
    numeral: 'X',
    cnRank: '十',
    enRank: 'TEN',
    archetype: '周期极致与圆满承接',
    upKeywords: ['阶段圆满', '丰盛收官', '承前启后', '全力以赴'],
    revKeywords: ['卸下重担', '释放压力', '转型前夜', '不再强撑'],
    upSummary: (s) =>
      `${s.cnName}十代表${s.domain}达到一个完整周期的顶点——既是圆满成果，也提示你注意能量分配。`,
    revSummary: (_s) => `是时候卸下过度沉重的包袱了，允许旧周期自然落幕才能轻松迎新。`,
    upLove: () => '关系趋向稳定圆满与家庭感，适合共同规划长远生活。',
    revLove: () => '如果一段关系让你感到窒息与沉重，请诚实地重新评估彼此分工。',
    upCareer: () => '项目迎来大规模收官或长期财富积累显现，注意别让自己过劳。',
    revCareer: () => '学会拒绝不合理的额外任务，把精力聚焦在真正核心的产出上。',
    upAdvice: () => '庆祝阶段性的圆满，同时也优雅地为下一轮周期腾出空间。',
    revAdvice: () => '你不需要一个人背负全世界的重量，试着把担子分出去一点。',
  },
  {
    rank: 11,
    numeral: 'PAGE',
    cnRank: '侍从',
    enRank: 'PAGE',
    archetype: '好奇探索与好消息信使',
    upKeywords: ['好消息', '学习探索', '纯真热情', '新视角'],
    revKeywords: ['三分钟热度', '消息延迟', '不够成熟', '分心'],
    upSummary: (s) =>
      `${s.cnName}侍从带来${s.domain}的新讯息与学习契机，保持好奇与谦逊会收获意外惊喜。`,
    revSummary: (_s) => `想法很多但容易缺乏持续性，或者等待中的消息比预期晚一点到达。`,
    upLove: () => '充满青涩心动或真诚有趣的互动，收到对方主动示好的消息。',
    revLove: () => '沟通略显孩子气或不够坦率，少一点试探多一点真诚。',
    upCareer: () => '非常适合学习新技能、开启副业调研或接到令人振奋的新通知。',
    revCareer: () => '避免浅尝辄止，选定一个方向后至少坚持沉淀一段时间。',
    upAdvice: () => '像初学者一样保持开放与好奇，答案就藏在一次次尝试里。',
    revAdvice: () => '把飘在空中的点子落地成一条可执行的小清单。',
  },
  {
    rank: 12,
    numeral: 'KNIGHT',
    cnRank: '骑士',
    enRank: 'KNIGHT',
    archetype: '全速奔赴与行动力',
    upKeywords: ['果断出击', '浪漫奔赴', '锐意进取', '节奏加快'],
    revKeywords: ['冲动鲁莽', '方向摇摆', '停滞不前', '言过其实'],
    upSummary: (s) => `${s.cnName}骑士象征${s.domain}迎来快速推进的行动能量，目标明确、锐不可当。`,
    revSummary: (_s) => `速度太快容易忽略细节，或者因为缺乏耐心而中途换道。`,
    upLove: () => '热烈的追求或浪漫邀约正在发生，感情推进节奏明显加快。',
    revLove: () => '小心来得快去得也快的热度，观察对方的实际行动而非一时承诺。',
    upCareer: () => '极佳的攻坚、出差或竞标状态，敢想敢干就能抢占先机。',
    revCareer: () => '急于求成容易埋下隐患，出发前再核对一次关键数据。',
    upAdvice: () => '看准方向后就全速奔赴，行动力会为你扫清大部分顾虑。',
    revAdvice: () => '慢半拍看清路况，比盲目狂奔更能准时抵达终点。',
  },
  {
    rank: 13,
    numeral: 'QUEEN',
    cnRank: '王后',
    enRank: 'QUEEN',
    archetype: '阴柔掌控与内在丰盈',
    upKeywords: ['优雅从容', '深度共情', '成熟魅力', '滋养引领'],
    revKeywords: ['情绪内耗', '过度敏感', '自我怀疑', '控制欲'],
    upSummary: (s) => `${s.cnName}王后展现${s.domain}中温柔而坚定的掌控力，以智慧与包容吸引丰盛。`,
    revSummary: (_s) => `近期容易把外界压力内化为自我消耗，需要重新夺回内在的平静与边界。`,
    upLove: () => '散发温柔笃定的魅力，懂得倾听与滋养关系，深得对方信任与依恋。',
    revLove: () => '避免过度猜测对方心思或委屈自己迎合他人，先好好爱自己。',
    upCareer: () => '极佳的统筹、审美与人际协调力，团队因你的存在而更加稳健。',
    revCareer: () => '别被情绪牵着走，用清晰的边界保护自己的专注时间。',
    upAdvice: () => '相信你温柔而敏锐的直觉，从容不迫本身就是强大的力量。',
    revAdvice: () => '收回向外过度付出的能量，先把自己照顾得舒舒服服。',
  },
  {
    rank: 14,
    numeral: 'KING',
    cnRank: '国王',
    enRank: 'KING',
    archetype: '成熟权威与全局掌控',
    upKeywords: ['格局远见', '权威担当', '成熟稳健', '资源掌舵'],
    revKeywords: ['固执己见', '控制过强', '逃避责任', '情绪压抑'],
    upSummary: (s) =>
      `${s.cnName}国王代表${s.domain}的最高成熟度——格局宏大、决断果敢且能承担责任。`,
    revSummary: (_s) => `可能遇到强势固执的人，或自己因追求完美控制而显得不够灵活。`,
    upLove: () => '可靠、成熟且有担当的情感能量，适合谈婚论嫁或建立长期承诺。',
    revLove: () => '放下“必须听我的”的掌控感，温柔倾听同样是强者的表现。',
    upCareer: () => '极佳的领导力、战略眼光与商业谈判运势，适合掌舵大局或向资深前辈借力。',
    revCareer: () => '避免一言堂或过度保守，多听取一线反馈能让决策更精准。',
    upAdvice: () => '站在更高的维度审视全局，用稳健的格局赢得长期的胜利。',
    revAdvice: () => '真正的权威来自包容与远见，而非强硬压制。',
  },
];

export const MINOR_ARCANA: TarotCardData[] = SUITS.flatMap((s, suitIdx) =>
  RANK_TEMPLATES.map((r, rankIdx) => ({
    id: 22 + suitIdx * 14 + rankIdx,
    numeral: r.numeral,
    name: `${s.cnName}${r.cnRank}`,
    nameEn: `${r.enRank} OF ${s.suit.toUpperCase()}`,
    element: s.element,
    astrology: s.astrology,
    archetype: r.archetype,
    accentColor: s.accentColor,
    arcana: 'minor' as const,
    suit: s.suit,
    rank: r.rank,
    upright: {
      keywords: r.upKeywords,
      summary: r.upSummary(s),
      love: r.upLove(s),
      career: r.upCareer(s),
      advice: r.upAdvice(s),
    },
    reversed: {
      keywords: r.revKeywords,
      summary: r.revSummary(s),
      love: r.revLove(s),
      career: r.revCareer(s),
      advice: r.revAdvice(s),
    },
  }))
);
