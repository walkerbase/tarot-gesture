import type { DrawnTarotCard, ElementType } from '../data/tarotDeck';

export type SpreadMode =
  | 'FREE'
  | 'SINGLE_FIST'
  | 'LOVE_VICTORY'
  | 'TRINITY_THREE'
  | 'CHOICE_THREE'
  | 'MIND_BODY_SPIRIT'
  | 'PRAYER_ORACLE';

export interface DivinationSynthesis {
  spreadTitle: string;
  energySignature: string;
  dominantElement: { element: ElementType; label: string; desc: string };
  coreMessage: string;
  loveInsight: string;
  careerInsight: string;
  actionGuide: string[];
}

const ELEMENT_META: Record<ElementType, { label: string; desc: string }> = {
  Fire: {
    label: '火元素 · 意志与行动',
    desc: '能量炽热果断，象征突破、激情与主动创造。',
  },
  Water: {
    label: '水元素 · 情感与直觉',
    desc: '能量深邃流动，象征潜意识、共鸣与心灵疗愈。',
  },
  Air: {
    label: '风元素 · 思维与抉择',
    desc: '能量清澈敏锐，象征沟通、洞察与全新视角。',
  },
  Earth: {
    label: '土元素 · 现实与丰盛',
    desc: '能量沉稳厚重，象征落地执行、物质积累与秩序。',
  },
  Spirit: {
    label: '灵元素 · 命运之光',
    desc: '超越日常维度的宇宙指引。',
  },
};

export function synthesizeDivination(
  drawnCards: DrawnTarotCard[],
  spreadMode: SpreadMode,
  question: string
): DivinationSynthesis {
  const spreadTitleMap: Record<SpreadMode, string> = {
    FREE: '灵犀自由牌阵 · 潜意识投射',
    SINGLE_FIST: '拳印神谕 · 命运单牌决断',
    LOVE_VICTORY: '双生镜像 · 情感羁绊占卜',
    TRINITY_THREE: '圣三角 · 过去 / 现在 / 未来时间之流',
    CHOICE_THREE: '二选一决策牌阵 · 分岔路口指引',
    MIND_BODY_SPIRIT: '身心灵四牌阵 · 全维能量校准',
    PRAYER_ORACLE: '双手合十 · 灵魂共鸣神谕',
  };

  // Count dominant element
  const counts: Record<ElementType, number> = {
    Fire: 0,
    Water: 0,
    Air: 0,
    Earth: 0,
    Spirit: 0,
  };
  let reversedCount = 0;

  drawnCards.forEach((d) => {
    counts[d.card.element] = (counts[d.card.element] || 0) + 1;
    if (d.isReversed) reversedCount += 1;
  });

  let topElement: ElementType = drawnCards[0]?.card.element || 'Spirit';
  let maxCount = 0;
  (Object.keys(counts) as ElementType[]).forEach((el) => {
    if (counts[el] > maxCount) {
      maxCount = counts[el];
      topElement = el;
    }
  });

  const uprightRatio =
    drawnCards.length > 0 ? (drawnCards.length - reversedCount) / drawnCards.length : 1;

  const energySignature =
    uprightRatio >= 0.7
      ? '顺流显化 · 能量通畅明亮'
      : uprightRatio >= 0.4
        ? '阴阳交织 · 转折与校准并存'
        : '内省蓄力 · 破局前的深度沉淀';

  const qPrefix = question.trim()
    ? `针对你所询问的「${question.trim()}」，`
    : '就你当前所处的生命频率而言，';

  const cardNames = drawnCards
    .map((d) => `【${d.card.name}（${d.isReversed ? '逆位' : '正位'}）】`)
    .join('、');

  const first = drawnCards[0];
  const last = drawnCards[drawnCards.length - 1];

  let coreMessage = '';
  if (drawnCards.length === 1 && first) {
    const detail = first.isReversed ? first.card.reversed : first.card.upright;
    coreMessage = `${qPrefix}宇宙为你亮起了${cardNames}。${detail.summary}`;
  } else if (drawnCards.length === 2 && first && last) {
    const d1 = first.isReversed ? first.card.reversed : first.card.upright;
    const d2 = last.isReversed ? last.card.reversed : last.card.upright;
    coreMessage = `${qPrefix}牌阵呈现出从「${first.card.name}」到「${last.card.name}」的镜像张力。表层能量指向${d1.keywords.slice(0, 2).join('与')}，而深层共振则提醒你留意${d2.keywords.slice(0, 2).join('与')}的课题。`;
  } else if (spreadMode === 'CHOICE_THREE' && drawnCards.length === 3 && first && last) {
    const mid = drawnCards[1];
    coreMessage = `${qPrefix}二选一牌阵已展开：若走【方案 A · ${first.card.name}】，能量偏向「${
      (first.isReversed ? first.card.reversed : first.card.upright).keywords[0]
    }」；若选【方案 B · ${mid.card.name}】，则指向「${
      (mid.isReversed ? mid.card.reversed : mid.card.upright).keywords[0]
    }」。而核心建议牌「${last.card.name}」提醒你：${
      (last.isReversed ? last.card.reversed : last.card.upright).advice
    }`;
  } else if (spreadMode === 'MIND_BODY_SPIRIT' && drawnCards.length === 4 && first && last) {
    const body = first;
    const emotion = drawnCards[1];
    const mind = drawnCards[2];
    coreMessage = `${qPrefix}身心灵四维校准显示：身体层面（${body.card.name}）与情绪潜意识（${emotion.card.name}）正在呼应心智信念（${mind.card.name}），最终汇流向「${last.card.name}」所揭示的整合指引。`;
  } else if (drawnCards.length >= 3 && first && last) {
    const mid = drawnCards[Math.floor(drawnCards.length / 2)];
    coreMessage = `${qPrefix}时间之流由${cardNames}串联而成。过去「${first.card.name}」奠定了当前的因果底色，当下「${mid.card.name}」是你的核心破局点，而未来「${last.card.name}」预示着能量最终将走向「${
      last.isReversed ? last.card.reversed.keywords[0] : last.card.upright.keywords[0]
    }」的转化。`;
  }

  const majorCount = drawnCards.filter((d) => d.card.arcana !== 'minor').length;
  if (drawnCards.length >= 2 && majorCount >= Math.ceil(drawnCards.length * 0.6)) {
    coreMessage += '（本次大阿卡纳占比极高，提示此事带有较强的宿命感与阶段转折意义。）';
  }

  const loveInsight = drawnCards
    .map(
      (d) =>
        `• ${d.positionLabel}（${d.card.name}·${d.isReversed ? '逆位' : '正位'}）：${(d.isReversed ? d.card.reversed : d.card.upright).love}`
    )
    .join('\n');

  const careerInsight = drawnCards
    .map(
      (d) =>
        `• ${d.positionLabel}（${d.card.name}·${d.isReversed ? '逆位' : '正位'}）：${(d.isReversed ? d.card.reversed : d.card.upright).career}`
    )
    .join('\n');

  const actionGuide = drawnCards.map(
    (d) => `[${d.card.name}] ${(d.isReversed ? d.card.reversed : d.card.upright).advice}`
  );

  return {
    spreadTitle: spreadTitleMap[spreadMode],
    energySignature,
    dominantElement: {
      element: topElement,
      ...ELEMENT_META[topElement],
    },
    coreMessage,
    loveInsight,
    careerInsight,
    actionGuide,
  };
}
