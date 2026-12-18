// Per-direction expansion content for /nba-2k27/builds/<slug>.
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
  slug: 'paint-anchor',
  intro:
    '本节只讲 Defensive Anchor（防守锚点）这一个方向独有的取舍与用法：一句话答案、核心预算、真实代价、模式适配，以及如何带预设进 Planner 验证。页面下方的官方机制、证据与置信度数据对所有方向通用。',
  sections: [
    {
      heading: '答案先行：defensive anchor build 2k27 适合谁',
      paragraphs: [
        '一句话答案：如果你的比赛在 Rec 里由禁区决定胜负，defensive anchor build 2k27 是四个方向中最不依赖队友的选择——盖帽、垂直干扰和防守篮板是每晚由你自己兑现的价值，不需要任何人配合。它适合把 Defense 和 Rebounding 排在前两位优先级的中锋玩家。',
        '一句话讲清反面：如果你想要持球、投射或自己创造进攻，这不是你的方向——去看 two-way wing 或得分型后卫。硬把进攻预算塞进防守锚点，只会得到一个既护不住框也投不进球的大个子。',
      ],
    },
    {
      heading: '护住什么：防守锚点的核心预算',
      bullets: [
        { label: '护框（Interior Defense）', body: 'defensive anchor build 2k27 的立身之本：垂直干扰、封盖和迫使对手分球的干扰全部来自这里，其余预算都是为它服务的。' },
        { label: '篮板（Rebounding）', body: '抢下一个防守篮板等于直接没收对手一整次进攻，进攻篮板则白送二次机会。这是锚点把防守转化为球权的唯一通道，别为了买投篮砍这里。' },
        { label: '力量与终结（Strength & Finishing）', body: '你要在对抗中卡住位置、顶着碰撞完成补篮和补扣。不需要运球包，只需要站得住的力量，以及把队友创造的空位放进筐的终结。' },
      ],
    },
    {
      heading: '换掉什么：这笔预算的真实代价',
      bullets: [
        { label: '外线机动性', body: '五外阵容会持续把你拖到三分线，closeout 速度和换防后卫的能力是第一个被牺牲的——这是结构性取舍，不是操作问题。' },
        { label: '进攻参与度', body: '没有持球、没有自创出手徽章、没有战术终结权。你的得分来自补篮和吃饼，触球次数是四个方向里最少的，要接受这一点再选它。' },
        { label: '对位容错', body: '被拉出禁区后，你既追不上后卫，也无法用投篮回应对手。选防守锚点等于接受“比分在禁区内解决”的比赛方式。' },
      ],
    },
    {
      heading: '哪种模式：Rec、Park 还是 MyCareer',
      paragraphs: [
        'Rec / 5v5 是防守锚点的主场：回合数多、禁区攻防频繁，护框和篮板的价值每个回合都在结算。solo Rec 里尤其保值——没人替你补防，而你自己就是最后一道防线。',
        'Park / 3v3 是逆风局：小场地靠换防和外线决定胜负，纯锚点会被无限针对；想主打 Park 应考虑 two-way wing 这类可换防方向。MyCareer 里它最舒服，体系会把你的护框和卡位稳定转化成上场时间与评分。',
      ],
    },
    {
      heading: '进 Planner 定方向：带预设直接验证',
      paragraphs: [
        '读完成本与收益，最快的验证方式是带预设打开站内 Build Planner：位置 C、模式 Rec、优先级 Defense + Rebounding。工具会用与全站同一套推荐逻辑为这组输入排序方向，并把防守锚点与备选方向的取舍并排展示。如果返回结果不是本方向，说明你的真实优先级并不在禁区——那也是一次有价值的验证。',
      ],
      cta: {
        href: '/nba-2k27/planner?position=C&mode=Rec&priorities=Defense%2BRebounding',
        label: '带预设打开 Planner 验证方向',
        note: '结果为方向性参考，不构成保证；工具免费使用。',
      },
    },
    {
      heading: '相关方向与决策：下一步读什么',
      bullets: [
        { label: '拿不准防守还是投篮优先', body: '看 shooting vs defense 决策指南——这是防守锚点与保留投射的侧翼方向之间最核心的分界。' },
        { label: '想要禁区存在感但保留机动', body: '看 Two-Way Wing 方向页：把护框降一档，换回外线换防和接球投篮能力。' },
        { label: '纠结 solo Rec 该建什么', body: '看 best build direction for solo Rec 指南，里面有防守锚点与队友保险型方向的完整对比。' },
      ],
      cta: {
        href: '/nba-2k27/decision/shooting-vs-defense',
        label: '读 shooting vs defense 决策指南',
        note: '所有决策指南与本页共享同一套证据与置信度标注。',
      },
    },
  ],
};
