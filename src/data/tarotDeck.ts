import { MINOR_ARCANA, type SuitType } from './minorArcana';

export type ElementType = 'Fire' | 'Water' | 'Air' | 'Earth' | 'Spirit';

export interface TarotCardData {
  id: number;
  numeral: string;
  name: string;
  nameEn: string;
  element: ElementType;
  astrology: string;
  archetype: string;
  accentColor: string;
  arcana?: 'major' | 'minor';
  suit?: SuitType;
  rank?: number;
  upright: {
    keywords: string[];
    summary: string;
    love: string;
    career: string;
    advice: string;
  };
  reversed: {
    keywords: string[];
    summary: string;
    love: string;
    career: string;
    advice: string;
  };
}

export interface DrawnTarotCard {
  card: TarotCardData;
  isReversed: boolean;
  positionLabel: string;
  isFlipped: boolean;
  drawnByGesture: string;
}

export const MAJOR_ARCANA: TarotCardData[] = [
  {
    id: 0,
    numeral: '0',
    name: '愚者',
    nameEn: 'THE FOOL',
    element: 'Air',
    astrology: '天王星 Uranus',
    archetype: '纯真与无限潜能',
    accentColor: '#fbbf24',
    upright: {
      keywords: ['新起点', '自由', '无畏信任', '未知冒险'],
      summary: '你正站在全新旅程的悬崖边缘，宇宙邀请你放下过往的包袱，以赤子之心迈出勇敢的第一步。',
      love: '一段意想不到的心动或无拘无束的邂逅正在靠近，保持真诚与开放，不要被过往经验束缚。',
      career: '非常适合开启新项目、跨界尝试或转换跑道，直觉与创意会带你找到意料之外的突破口。',
      advice: '相信直觉的指引，哪怕前方尚未完全明朗，迈出脚步的那一刻道路自会浮现。',
    },
    reversed: {
      keywords: ['鲁莽', '犹豫不决', '逃避现实', '盲目乐观'],
      summary: '你可能在关键决定前过度冲动，或因害怕未知而迟迟不敢行动，需要重新审视脚下的风险。',
      love: '关系中可能存在承诺恐惧或不够成熟的逃避态度，先理清自己真正想要的是什么。',
      career: '计划尚不周全，切忌盲目辞职或孤注一掷，先补齐信息与资源再出发。',
      advice: '放慢脚步，区分「勇敢」与「鲁莽」，为你的梦想加上一层务实的保护网。',
    },
  },
  {
    id: 1,
    numeral: 'I',
    name: '魔术师',
    nameEn: 'THE MAGICIAN',
    element: 'Air',
    astrology: '水星 Mercury',
    archetype: '显化与创造力',
    accentColor: '#f59e0b',
    upright: {
      keywords: ['显化', '行动力', '资源整合', '自信掌控'],
      summary:
        '你已经拥有实现目标所需的全部工具与天赋（火水风土四元素齐备），现在是将想法化为现实的时刻。',
      love: '你的个人魅力与表达力正处于巅峰，主动沟通与真诚展现自我将迅速拉近彼此距离。',
      career: '极佳的谈判、策划与执行期，善用你的人脉与专业技能，结果会比预期更出色。',
      advice: '不要只停留在构想阶段，立刻动手去创造，宇宙正在响应你的专注与意志。',
    },
    reversed: {
      keywords: ['自我怀疑', '操控', '能量分散', '空谈'],
      summary:
        '你可能低估了自己的能力，或者把精力分散在太多琐事上，甚至遇到言语华丽却缺乏实绩的人。',
      love: '警惕甜言蜜语背后的不真诚，或避免在关系中使用试探与心理博弈。',
      career: '创意受阻或缺乏落地执行力，先聚焦于最重要的一件事，戒掉拖延。',
      advice: '收回向外散逸的注意力，诚实面对自己的真实意图，脚踏实地重建信心。',
    },
  },
  {
    id: 2,
    numeral: 'II',
    name: '女祭司',
    nameEn: 'THE HIGH PRIESTESS',
    element: 'Water',
    astrology: '月亮 Moon',
    archetype: '直觉与潜意识智慧',
    accentColor: '#60a5fa',
    upright: {
      keywords: ['直觉', '神秘', '静观其变', '内在洞察'],
      summary:
        '答案不在喧嚣的外界，而在你安静下来的内心深处。此时适合观察、倾听与等待真相自然浮现。',
      love: '彼此之间有着微妙的精神共鸣或未说出口的情愫，不必急于追问，用心感受对方的真实频率。',
      career: '幕后研究、深度学习或保守机密比高调行动更有利，留心那些细微的线索与直觉预警。',
      advice: '保持静默与觉察，梦境、灵感或巧合往往藏着最精准的提示。',
    },
    reversed: {
      keywords: ['忽视直觉', '表面化', '秘密曝光', '情绪压抑'],
      summary: '你可能过度依赖理性分析而忽略了内心的警钟，或者因为压抑情绪而感到莫名的焦躁。',
      love: '缺乏深层沟通，双方各自保留秘密或猜忌，试着坦诚表达脆弱与真实感受。',
      career: '小心流言蜚语或信息不透明带来的误判，不要轻易泄露核心计划。',
      advice: '关掉外界的杂音，给自己一段独处时间，重新连接身体与直觉的信号。',
    },
  },
  {
    id: 3,
    numeral: 'III',
    name: '皇后',
    nameEn: 'THE EMPRESS',
    element: 'Earth',
    astrology: '金星 Venus',
    archetype: '丰盛与滋养创造',
    accentColor: '#34d399',
    upright: {
      keywords: ['丰盛', '魅力', '孕育', '感官享受'],
      summary:
        '生命力与丰盛能量正在向你涌来！无论是情感、创意还是物质层面，都处于温暖滋养与开花结果的时期。',
      love: '充满温柔、被爱与浪漫关怀的阶段，单身者魅力大增，有伴者适合共度质感生活。',
      career: '创意与审美相关工作大放异彩，团队氛围融洽，过往耕耘的项目开始带来稳定回报。',
      advice: '允许自己享受美好与富足，像照顾花园一样温柔地滋养你的身心与热爱的事物。',
    },
    reversed: {
      keywords: ['过度付出', '创意枯竭', '依赖', '自我忽视'],
      summary: '你可能把太多精力用于照顾他人或迎合期待，反而耗尽了自己的能量，导致内在匮乏感。',
      love: '关系中出现控制欲、过度黏腻或被忽略的失衡感，记得先爱自己再爱别人。',
      career: '灵感卡顿或资源浪费，需要重新整理节奏，停止无意义的消耗。',
      advice: '把关爱留给自己一半，回归自然、休息与感官放松，丰盛感才会重新流动。',
    },
  },
  {
    id: 4,
    numeral: 'IV',
    name: '皇帝',
    nameEn: 'THE EMPEROR',
    element: 'Fire',
    astrology: '白羊座 Aries',
    archetype: '秩序、权威与守护',
    accentColor: '#ef4444',
    upright: {
      keywords: ['稳固结构', '领导力', '边界感', '理性决断'],
      summary: '混乱需要秩序来收束。现在是建立规则、承担责任、用坚定意志守护领地与目标的时刻。',
      love: '关系趋向稳定与承诺，对方或你展现出可靠的保护欲，但别忘了在原则之外留一点温柔。',
      career: '极佳的升迁、掌权或独立创业信号，果断的决策与清晰的架构将为你赢得尊重。',
      advice: '用纪律与长远规划代替情绪化反应，成为自己人生稳固的掌舵者。',
    },
    reversed: {
      keywords: ['固执控制', '权威冲突', '缺乏自律', '逃避责任'],
      summary: '你可能面临僵化的规则或强势人物的压迫，或是自己陷入过度控制与焦虑中无法放松。',
      love: '双方在权力与主导权上暗自较劲，放下非黑即白的固执，学会倾听与妥协。',
      career: '管理混乱或与上司意见相左，此时硬碰硬不利，先稳住自己的专业基本盘。',
      advice: '真正的力量源于内在的稳定而非对他人的控制，试着灵活调整策略。',
    },
  },
  {
    id: 5,
    numeral: 'V',
    name: '教皇',
    nameEn: 'THE HIEROPHANT',
    element: 'Earth',
    astrology: '金牛座 Taurus',
    archetype: '传统、传承与精神指引',
    accentColor: '#eab308',
    upright: {
      keywords: ['智慧传承', '正统规范', '导师贵人', '信念契约'],
      summary: '遵循经过时间验证的方法与道德准则，或向经验丰富的导师求教，将为你带来稳健的支持。',
      love: '偏向传统、认真且以长久承诺为导向的关系，也可能得到家人或长辈的祝福。',
      career: '适合在成熟体系、大机构或学术领域深耕，考证、进修或听取前辈建议会非常有益。',
      advice: '尊重既有规则与智慧结晶，在稳固的根基上构建你的长期价值。',
    },
    reversed: {
      keywords: ['打破常规', '教条束缚', '独立思考', '叛逆革新'],
      summary: '旧有的规范或他人的期待已经不再适合你，是时候质疑盲从的观念，走一条属于自己的路。',
      love: '可能面临世俗眼光或家庭观念的差异，忠于内心真实的契合度更重要。',
      career: '不愿受制于繁文缛节，适合探索非传统路径、自由职业或创新方法。',
      advice: '打破限制并不是为了反叛而反叛，而是为了活出真正与你灵魂共振的真理。',
    },
  },
  {
    id: 6,
    numeral: 'VI',
    name: '恋人',
    nameEn: 'THE LOVERS',
    element: 'Air',
    astrology: '双子座 Gemini',
    archetype: '选择、契合与灵魂共振',
    accentColor: '#f472b6',
    upright: {
      keywords: ['深层契合', '重要抉择', '价值观共鸣', '爱与真诚'],
      summary:
        '这不仅代表浪漫的吸引，更指向一个关乎核心价值观的十字路口——选择你真正热爱与认同的方向。',
      love: '强烈的灵魂吸引与双向奔赴！单身者易遇良缘，有伴者感情升温，彼此坦诚相待。',
      career: '极佳的合伙、签约或跨界合作运势，选择与你理念一致的伙伴将事半功倍。',
      advice: '跟随你内心的真实渴望做选择，不要为了迎合恐惧而妥协。',
    },
    reversed: {
      keywords: ['犹豫摇摆', '价值观冲突', '失衡', '逃避选择'],
      summary: '你可能在两个选项间摇摆不定，或关系中出现了沟通错位与内在价值观的分歧。',
      love: '避免陷入三角纠葛或因为寂寞而将就，先修复自我认同才能吸引健康关系。',
      career: '合作方意见不合或合约细节存在隐患，暂缓拍板，重新核对双方底线。',
      advice: '不选择本身也是一种消耗，诚实地面对内心的矛盾，做出清晰的取舍。',
    },
  },
  {
    id: 7,
    numeral: 'VII',
    name: '战车',
    nameEn: 'THE CHARIOT',
    element: 'Water',
    astrology: '巨蟹座 Cancer',
    archetype: '意志凯旋与高速推进',
    accentColor: '#38bdf8',
    upright: {
      keywords: ['胜利突破', '坚定意志', '驾驭矛盾', '全速前进'],
      summary: '只要你明确方向并紧握缰绳，就能驾驭对立的力量冲破障碍，迎来势如破竹的胜利。',
      love: '主动出击能打破僵局，异地或远距离恋情也有望迎来突破性进展。',
      career: '竞争激烈但你胜算极高！适合冲刺业绩、出差开拓或拿下高难度项目。',
      advice: '保持专注，不要被路边的分心事物动摇，胜利属于意志最坚定的人。',
    },
    reversed: {
      keywords: ['失控偏航', '急躁受阻', '方向迷失', '内耗'],
      summary: '前进的速度太快却失去了方向感，或是内在相互矛盾的想法让你寸步难行。',
      love: '过于强势地推进关系反而让对方退缩，给彼此一点呼吸与缓和的空间。',
      career: '计划出现延误或交通/执行受阻，强行加速只会事倍功半，先停下来校准罗盘。',
      advice: '松开紧绷的双手，先统一内心的声音，再重新启动引擎。',
    },
  },
  {
    id: 8,
    numeral: 'VIII',
    name: '力量',
    nameEn: 'STRENGTH',
    element: 'Fire',
    astrology: '狮子座 Leo',
    archetype: '柔韧的勇气与内在驯服',
    accentColor: '#fb923c',
    upright: {
      keywords: ['以柔克刚', '内在勇气', '慈悲包容', '情绪掌控'],
      summary:
        '真正的强大不是硬碰硬的征服，而是用温柔、耐心与深沉的自信去化解内心的恐惧与外界的阻力。',
      love: '用包容与真诚融化冰山，你的温柔坚定会给关系带来极强的安全感与治愈力。',
      career: '面对棘手客户或高压任务时，保持优雅与耐心，你的韧性将赢得最终认可。',
      advice: '接纳自己内心的野兽与脆弱，温柔地与它们共处，你比想象中更有力量。',
    },
    reversed: {
      keywords: ['自我怀疑', '情绪失控', '能量低谷', '软弱退缩'],
      summary: '近期的疲惫让你容易自我否定或突然爆发脾气，内在的自信火光暂时变得微弱。',
      love: '容易因敏感而过度解读对方言行，或者在关系中委屈求全。',
      career: '抗压能力下降，别一个人硬扛，适当休息或寻求信任之人的支持。',
      advice: '允许自己有脆弱的时刻，好好吃饭睡觉，恢复元气后再重新出发。',
    },
  },
  {
    id: 9,
    numeral: 'IX',
    name: '隐士',
    nameEn: 'THE HERMIT',
    element: 'Earth',
    astrology: '处女座 Virgo',
    archetype: '独处求索与智慧之灯',
    accentColor: '#a78bfa',
    upright: {
      keywords: ['深度内省', '智慧指引', '抽离喧嚣', '精神成长'],
      summary:
        '暂时的退隐不是逃避，而是为了提炼智慧。提着自己的灯笼向内探索，你会看清真正重要的事。',
      love: '适合冷静思考这段关系的本质，给彼此独处空间反而能看清心意。',
      career: '适合独立钻研、复盘总结或制定长期战略，不适合盲目跟风社交。',
      advice: '别害怕短暂的孤独，那正是灵魂升级、听见真实自我的神圣时刻。',
    },
    reversed: {
      keywords: ['孤立封闭', '逃避社交', '钻牛角尖', '拒绝建议'],
      summary: '过度的自我封闭让你陷入孤独与胡思乱想的循环，或者抗拒外界善意的帮助。',
      love: '冷战或刻意疏离只会拉大鸿沟，试着向信任的人敞开心扉。',
      career: '闭门造车容易错失关键信息，主动向团队或前辈交流能打破僵局。',
      advice: '走出自己的象牙塔，世界的温暖与灵感往往藏在真实的连接里。',
    },
  },
  {
    id: 10,
    numeral: 'X',
    name: '命运之轮',
    nameEn: 'WHEEL OF FORTUNE',
    element: 'Fire',
    astrology: '木星 Jupiter',
    archetype: '周期流转与命运契机',
    accentColor: '#facc15',
    upright: {
      keywords: ['转折点', '好运降临', '顺势而为', '因果循环'],
      summary:
        '命运的齿轮已经开始转动！意想不到的契机、贵人或环境变化正在到来，带来全新的上升周期。',
      love: '宿命般的相遇或关系迎来重要转折，顺其自然地迎接变化会带来惊喜。',
      career: '行业风口或关键机遇出现，保持敏锐与行动力，及时搭上这班顺风车。',
      advice: '变化是宇宙唯一的永恒，站在轮轴中心保持定力，乘风而上。',
    },
    reversed: {
      keywords: ['暂时逆风', '抗拒变化', '重复旧模式', '时机未到'],
      summary: '外在环境出现波动或延迟，你可能正重复着过去熟悉的错误模式，试图对抗不可避免的改变。',
      love: '旧情反复或相处陷入固定瓶颈，不打破旧习惯就难以迎来新局面。',
      career: '项目推进遇到外部不可控阻力，此时宜守不宜攻，耐心等待低谷过去。',
      advice: '逆风期也是绝佳的蓄力期，觉察并跳出重复的循环，下一轮上升已在酝酿。',
    },
  },
  {
    id: 11,
    numeral: 'XI',
    name: '正义',
    nameEn: 'JUSTICE',
    element: 'Air',
    astrology: '天秤座 Libra',
    archetype: '因果平衡与客观真相',
    accentColor: '#38bdf8',
    upright: {
      keywords: ['公平裁决', '因果清算', '客观理性', '契约承诺'],
      summary: '天平正在恢复平衡。你过往的付出与选择都将得到公正的回应，此时需要绝对的诚实与客观。',
      love: '平等、坦诚的对话将决定关系走向，适合明确双方责任与未来承诺。',
      career: '合同签署、法律事务、绩效评估将获得公正结果，秉公行事无往不利。',
      advice: '剥离情绪滤镜，用事实与原则做判断，你所种下的善因必将回馈于你。',
    },
    reversed: {
      keywords: ['失衡偏颇', '逃避责任', '不公对待', '自我欺骗'],
      summary: '天平倾向了某一方，可能是你对自己或他人不够诚实，或者在某件事上感受到了不公平。',
      love: '付出与回报严重失衡，别再用借口掩盖明显的问题。',
      career: '小心合约漏洞或推卸责任带来的麻烦，保留书面凭证并核实细节。',
      advice: '先向内诚实，看清自己在局势中扮演的角色，才能真正找回平衡。',
    },
  },
  {
    id: 12,
    numeral: 'XII',
    name: '倒吊人',
    nameEn: 'THE HANGED MAN',
    element: 'Water',
    astrology: '海王星 Neptune',
    archetype: '换位思考与顿悟等待',
    accentColor: '#2dd4bf',
    upright: {
      keywords: ['颠覆视角', '主动暂停', '沉淀顿悟', '以退为进'],
      summary:
        '表面上的停滞其实是为了让你换一个完全不同的角度看世界。放下执念与强求，答案会在静待中闪耀。',
      love: '暂缓推进或换位理解对方的处境，退一步反而能看见更深层的爱与真相。',
      career: '项目暂时卡住并非坏事，利用这段空窗期重构思路，你会发现全新的解法。',
      advice: '不要用蛮力对抗暂停键，把视角倒转过来，你会看见隐藏的智慧光环。',
    },
    reversed: {
      keywords: ['无谓牺牲', '固执僵局', '拖延停滞', '抗拒放下'],
      summary: '你正在为不值得的人或事做无谓的消耗，或者明知该放手却在原地痛苦挣扎。',
      love: '单方面的委曲求全无法换来对等的爱，及时止损才是对自己负责。',
      career: '陷入低效忙碌的死胡同，别再重复无效努力，果断切换方案。',
      advice: '停下来问自己：这份坚持到底是在滋养你，还是在消耗你？',
    },
  },
  {
    id: 13,
    numeral: 'XIII',
    name: '死神',
    nameEn: 'DEATH',
    element: 'Water',
    astrology: '天蝎座 Scorpio',
    archetype: '彻底蜕变与新生序曲',
    accentColor: '#94a3b8',
    upright: {
      keywords: ['告别过去', '深度蜕变', '彻底清理', '黎明前夜'],
      summary: '一个旧阶段已经走到自然终点。不要害怕结束，只有清理掉枯萎的落叶，新芽才能破土而出。',
      love: '旧的关系模式彻底终结，或是结束一段消耗，为真正契合的灵魂腾出位置。',
      career: '果断告别不再成长的岗位或业务，转型的阵痛之后是全新的广阔天地。',
      advice: '优雅地放手让该走的事物离开，地平线上的第一缕曙光已经升起。',
    },
    reversed: {
      keywords: ['抗拒改变', '执迷不悟', '缓慢拖延', '害怕结束'],
      summary: '你紧抓着早该结束的过去不放，反而让蜕变的过程变得拖沓而痛苦。',
      love: '对旧人或旧伤耿耿于怀，阻碍了新能量的进入。',
      career: '明知旧方法已失效却不愿改革，越拖延成本越高。',
      advice: '你无法在紧握拳头的同时接住新的礼物，试着一点点松开手吧。',
    },
  },
  {
    id: 14,
    numeral: 'XIV',
    name: '节制',
    nameEn: 'TEMPERANCE',
    element: 'Fire',
    astrology: '射手座 Sagittarius',
    archetype: '炼金融合与平和治愈',
    accentColor: '#34d399',
    upright: {
      keywords: ['和谐调和', '耐心治愈', '中庸之道', '灵感融合'],
      summary:
        '不同的元素正在你手中优雅地融合成黄金。保持平和、耐心与适度的节奏，身心与局势都会自然回稳。',
      love: '细水长流、相互理解的温柔阶段，冲突逐渐化解，心灵更加贴近。',
      career: '跨部门协作顺畅，把两种看似不同的想法结合起来会诞生绝妙方案。',
      advice: '不急不躁，像炼金术士一样掌控好火候，时间会为你酿出最美的果实。',
    },
    reversed: {
      keywords: ['极端失衡', '缺乏耐心', '能量冲突', '过度透支'],
      summary: '生活或情绪近期走入了极端——不是过度紧绷就是彻底放纵，内在的节奏被打乱了。',
      love: '沟通节奏不同步，一方急于求成另一方想要退缩。',
      career: '工作与生活严重失衡，或者团队内部理念碰撞激烈难以调和。',
      advice: '深呼吸，把过激的情绪拉回中间地带，先恢复规律的作息与平静心态。',
    },
  },
  {
    id: 15,
    numeral: 'XV',
    name: '恶魔',
    nameEn: 'THE DEVIL',
    element: 'Earth',
    astrology: '摩羯座 Capricorn',
    archetype: '欲望、执念与自我解放',
    accentColor: '#f43f5e',
    upright: {
      keywords: ['欲望诱惑', '执念束缚', '隐秘野心', '直面阴影'],
      summary:
        '看清是什么锁链套住了你——往往不是外界的强迫，而是我们对物质、认可或某段关系的过度执着。',
      love: '强烈的激情与致命吸引，但需警惕占有欲、依赖或不明朗的纠缠。',
      career: '对财富与成功的渴望极强，能带来巨大驱动力，但别为了短期利益出卖底线。',
      advice: '仔细看看脖颈上的锁链，其实它是松的——只要你愿意，随时可以自己摘下。',
    },
    reversed: {
      keywords: ['挣脱束缚', '觉醒脱离', '重拾自由', '戒断执念'],
      summary:
        '觉醒的时刻到了！你开始看清幻象与消耗，并鼓起勇气切断不健康的关系、习惯或限制性信念。',
      love: '终于从内耗或有毒关系中抽身，重新拿回情感的主导权。',
      career: '摆脱高压或不合理的绑定，重塑更健康的职业边界。',
      advice: '坚定地走出去不要回头，真正的自由正在前方迎接你。',
    },
  },
  {
    id: 16,
    numeral: 'XVI',
    name: '高塔',
    nameEn: 'THE TOWER',
    element: 'Fire',
    astrology: '火星 Mars',
    archetype: '闪电破局与虚假坍塌',
    accentColor: '#fb7185',
    upright: {
      keywords: ['骤变破局', '真相揭露', '打破虚妄', '瞬间觉醒'],
      summary:
        '一道闪电劈开了建立在沙土上的高塔。虽然突如其来的变化令人震撼，但它摧毁的只是虚假与束缚，让你重获真实。',
      love: '隐藏的秘密或积压的矛盾突然爆发，虽有阵痛，却能彻底看清彼此真心。',
      career: '行业或团队可能发生突发变动，危机中往往藏着重新洗牌的巨大机会。',
      advice: '不要试图挽救已经注定坍塌的旧结构，顺势跃出，站在坚实的土地上重建。',
    },
    reversed: {
      keywords: ['延迟爆发', '险中求稳', '内在震荡', '害怕变革'],
      summary:
        '你可能已经预感到某些结构摇摇欲坠，却仍在勉强维持表面和平，把剧变转化成了内在的焦虑。',
      love: '回避核心矛盾虽暂时风平浪静，但问题依然存在，不如温柔而坦诚地摊牌。',
      career: '惊险避开一场重大危机，但必须立刻修补系统漏洞，不可心存侥幸。',
      advice: '主动进行小规模的自我革新，远比被动等待风暴降临更安全。',
    },
  },
  {
    id: 17,
    numeral: 'XVII',
    name: '星星',
    nameEn: 'THE STAR',
    element: 'Air',
    astrology: '水瓶座 Aquarius',
    archetype: '希望之光与灵魂疗愈',
    accentColor: '#38bdf8',
    upright: {
      keywords: ['希望治愈', '灵感泉涌', '纯净祝福', '宇宙指引'],
      summary:
        '暴风雨过后，夜空中最亮的星辰为你而亮。这是一张充满疗愈、希望与神圣祝福的牌，一切都在向好发展。',
      love: '真诚、透明且充满灵性滋养的爱，过往的情伤正在被温柔抚平。',
      career: '极具前瞻性的创意与远景规划将获得认可，保持理想主义与真诚，贵人自来。',
      advice: '请继续相信美好与未来，你此刻的愿望正在被星辰温柔地照亮与回应。',
    },
    reversed: {
      keywords: ['短暂迷茫', '信心动摇', '幻想落空', '疲惫失落'],
      summary: '乌云暂时遮住了星光，让你感到些许失望或怀疑努力的意义，但星辰其实从未消失。',
      love: '对关系抱有不切实际的滤镜导致小失落，回归真实相处会更踏实。',
      career: '灵感枯竭或觉得目标遥不可及，先把大愿景拆解成今天能做的一件小事。',
      advice: '黑夜不会永远持续，仰望星空的同时也温柔地照顾好当下的自己。',
    },
  },
  {
    id: 18,
    numeral: 'XVIII',
    name: '月亮',
    nameEn: 'THE MOON',
    element: 'Water',
    astrology: '双鱼座 Pisces',
    archetype: '迷雾幻境与潜意识探索',
    accentColor: '#818cf8',
    upright: {
      keywords: ['迷雾重重', '潜意识波动', '敏感多梦', '探寻真相'],
      summary:
        '月光下的道路真假难辨，恐惧与幻想容易被放大。此时不要急着下结论，沿着小径一步步看清真实。',
      love: '关系中存在猜疑、不安或未明朗的因素，别让脑补代替了真实的沟通。',
      career: '信息不够透明，小心隐藏条款或表面承诺，多做背调与核实。',
      advice: '恐惧大多来自未知的影子，点亮理性的微光，穿过迷雾便是黎明。',
    },
    reversed: {
      keywords: ['迷雾消散', '真相浮现', '走出焦虑', '直觉清晰'],
      summary: '笼罩心头的迷雾正在散去，误会得以澄清，隐藏在暗处的真相逐渐变得清晰可控。',
      love: '猜疑解除，双方看清了彼此的真实心意，情绪重归安稳。',
      career: '项目中的隐患被提前发现并排除，混沌期即将结束。',
      advice: '信任自己穿越黑夜的能力，最令人不安的时刻已经过去了。',
    },
  },
  {
    id: 19,
    numeral: 'XIX',
    name: '太阳',
    nameEn: 'THE SUN',
    element: 'Fire',
    astrology: '太阳 Sun',
    archetype: '光明喜悦与圆满成功',
    accentColor: '#fbbf24',
    upright: {
      keywords: ['灿烂成功', '纯粹喜悦', '活力充沛', '坦荡光明'],
      summary:
        '大阿卡纳中最温暖明亮的祝福！阴影尽散，真相大白，你将迎来实实在在的成功、喜悦与生命活力。',
      love: '阳光般灿烂的幸福感，感情明朗热烈，非常适合表白、约会或步入新阶段。',
      career: '才华被众人看见，项目大获成功、升职加薪或收获极高的赞誉。',
      advice: '尽情绽放你的光芒与热情，分享你的喜悦，好运会成倍放大！',
    },
    reversed: {
      keywords: ['光芒暂敛', '过度乐观', '小有延迟', '虚荣焦躁'],
      summary: '成功依然在路上，只是太阳暂时被薄云遮挡，或者你需要避免因盲目自信而忽略细节。',
      love: '别因为小事忽略了对方的感受，放下一点自我中心会更甜蜜。',
      career: '成果比预期晚一点到来，或者需要多一点耐心打磨细节。',
      advice: '保持内在的阳光，就算结果稍微迟到，也绝不会缺席。',
    },
  },
  {
    id: 20,
    numeral: 'XX',
    name: '审判',
    nameEn: 'JUDGEMENT',
    element: 'Fire',
    astrology: '冥王星 Pluto',
    archetype: '灵魂觉醒与召唤重生',
    accentColor: '#c084fc',
    upright: {
      keywords: ['觉醒召唤', '宽恕重生', '关键评估', '跃迁升级'],
      summary:
        '号角已经吹响，这是总结过去、宽恕自己与他人、回应内心真正使命并迈向更高人生阶段的时刻。',
      love: '关系迎来深层觉醒或破镜重圆的契机，看清真爱所在并做出坚定回应。',
      career: '长期努力迎来阶段性大考与丰厚回报，或突然听见真正热爱的人生召唤。',
      advice: '不要再用过去的错误定义自己，响应内心的号角，勇敢拥抱重生。',
    },
    reversed: {
      keywords: ['自我苛责', '逃避召唤', '犹豫后悔', '错失良机'],
      summary: '你可能因为过度自责或害怕改变，而对内心的召唤充耳不闻，迟迟不肯翻开新的一页。',
      love: '反复纠结过去的遗憾，难以真正投入当下。',
      career: '因为不自信而错过重要的展示或转型机会。',
      advice: '原谅过去的自己，你已经做得够好了，现在抬头向前看。',
    },
  },
  {
    id: 21,
    numeral: 'XXI',
    name: '世界',
    nameEn: 'THE WORLD',
    element: 'Earth',
    astrology: '土星 Saturn',
    archetype: '圆满达成与新纪元',
    accentColor: '#a855f7',
    upright: {
      keywords: ['圆满达成', '整合统一', '国际视野', '辉煌收官'],
      summary:
        '恭喜你！一个重要的生命循环已然圆满收官，你整合了所有经验与智慧，即将带着荣耀迈向更辽阔的舞台。',
      love: '修成正果的圆满感，彼此心灵高度契合，共同开启人生新篇章。',
      career: '大项目完美落地、跨界或海外机会降临，名利与成就感双丰收。',
      advice: '好好庆祝你一路走来的每一步，你已经准备好迎接更宏大的世界。',
    },
    reversed: {
      keywords: ['临门一脚', '未竟之事', '收尾延迟', '害怕完成'],
      summary:
        '距离真正的圆满只差最后一步！可能还有某个小细节尚未收尾，或者你潜意识里不舍得结束这个阶段。',
      love: '关系似乎差一点仪式感或坦诚的最后确认，主动补齐那块拼图吧。',
      career: '项目接近尾声却出现小收尾拖延，坚持完成最后10%就能完美闭环。',
      advice: '别在终点线前停下脚步，把最后一件未竟之事优雅地完成。',
    },
  },
];

export const FULL_TAROT_DECK: TarotCardData[] = [...MAJOR_ARCANA, ...MINOR_ARCANA];
