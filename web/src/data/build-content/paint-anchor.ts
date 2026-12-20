// Per-direction expansion content for /nba-2k27/builds/defensive-anchor.
// Rendered by web/src/pages/nba-2k27/builds/[...slug].astro when the module's
// exported `content.slug` matches the page slug. No prices, no paywalls.

export interface BuildContentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: { label: string; body: string }[];
  cta?: { href: string; label: string; note: string };
}

export interface BuildContent {
  slug: string;
  intro: string;
  sections: BuildContentSection[];
}

export const content: BuildContent = {
  slug: 'defensive-anchor',
  intro:
    '这一页只讲 Defensive Anchor（防守锚点）这一个方向独有的取舍：适合谁、护住什么、换掉什么、在哪种模式里用，以及如何用站内工具定方向。页面下方的官方机制、证据与置信度数据对所有方向通用。',
  sections: [
    {
      heading: '答案先行：什么人适合 Defensive Anchor',
      paragraphs: [
        '一句话答案：如果你的比赛由禁区决定胜负——你要护框、收篮板、顶对抗，而不是持球和投射——defensive anchor build 2k27 就是为你准备的。它适合把 Defense 和 Rebounding 排在前两位、并且接受进攻端角色收窄的中锋与五号位玩家。',
        '一句话讲清反面：如果你想要自创出手、外线威胁或战术终结权，这不是你的方向，去看 two-way wing 或得分型后卫。硬把进攻预算塞进防守锚点，只会得到一个既护不住框也投不进球的大个子。',
      ],
    },
    {
      heading: '它护住什么：护框、篮板与对抗',
      bullets: [
        { label: '护框（Interior Defense）', body: '垂直干扰、封盖和迫使对手分球的威胁全部来自这一项，是 anchor build 2k27 的立身之本，其余预算都为它服务。' },
        { label: '篮板（Rebounding）', body: '抢下一个防守篮板等于直接没收对手一整次进攻，进攻篮板则白送二次机会。这是锚点把防守转化为球权的唯一通道，别为了买投篮砍这里。' },
        { label: '对抗与力量（Strength）', body: '你要在卡位、顶抢和垂直对抗中站得住。不需要运球包，只需要让对手在禁区里的每一次得分都付出代价的力量。' },
      ],
    },
    {
      heading: '它换掉什么：进攻端的代价',
      bullets: [
        { label: '自创出手', body: '没有持球威胁、没有自创出手徽章、没有战术终结权。你的得分来自补篮和吃饼，进攻参与度是各方向里最低的之一，要接受这一点再选它。' },
        { label: '外线威胁', body: '只有防守不敢放空的射手才有进攻价值；防守锚点主动放弃这部分预算，对手可以放心包夹你的持球队友。' },
        { label: '被拉出禁区后的回应能力', body: '五外阵容会持续把你拖到三分线，你既追不上后卫，也无法用投篮回应对手——选它等于接受“比分在禁区内解决”的比赛方式。' },
      ],
    },
    {
      heading: '哪种模式用它：Rec 与公园里的角色',
      paragraphs: [
        'Rec / 5v5 是防守锚点的主场：回合数多、禁区攻防频繁，护框和篮板的价值每个回合都在结算。solo Rec 里尤其保值——没人替你补防，而 defensive anchor build 2k27 自己就是最后一道防线。',
        'Park / 3v3 里它是明确的角色玩家：小场地靠换防和外线决定胜负，纯锚点会被针对，你的价值收窄为保护篮筐和拼关键篮板。想主打 Park 应考虑 two-way wing 这类可换防方向。',
      ],
    },
    {
      heading: '进 Planner 定方向',
      paragraphs: [
        '读者进入 Build Planner，答完位置、模式、优先级三个问题，工具会用与全站同一套推荐逻辑返回方向：如果防守锚点是你的最优解，你会得到它，以及一份它在你这组输入下的代价清单。如果返回的是别的方向，说明你的真实优先级不在禁区——那也是一次有价值的验证。',
      ],
      cta: {
        href: '/nba-2k27/planner',
        label: '进入 Build Planner 定方向',
        note: '答完位置 / 模式 / 优先级即可看到防守锚点方向与代价清单；结果为方向性参考，不构成保证，工具免费使用。',
      },
    },
    {
      heading: '锚点型构筑对比：纯锚点与可换防锚点',
      paragraphs: [
        '同为锚点型构筑，取舍可以再细分：本页讲的 defensive anchor 是把全部预算压在护框、篮板和对抗上的纯锚点；也了解防守锚点与偏机动侧翼之间的取舍后，再决定你的禁区存在感要做到多“纯”。',
      ],
      cta: {
        href: '/nba-2k27/builds/defensive-anchor',
        label: '查看防守锚点方向页',
        note: '对照纯锚点与可换防锚点的取舍，确认你的比赛方式属于哪一种。',
      },
    },
    {
      heading: '相关方向与决策',
      bullets: [
        { label: '拿不准防守还是投篮优先', body: '看 shooting vs defense 决策指南——这是防守锚点与保留投射的侧翼方向之间最核心的分界。' },
        { label: '想要禁区存在感但保留机动', body: '看 Two-Way Wing 方向页：把护框降一档，换回外线换防和接球投篮能力。' },
        { label: '纠结 solo Rec 该建什么', body: '看 best build direction for solo Rec 指南，里面有防守锚点与队友保险型方向的完整对比。' },
      ],
    },
  ],
};
