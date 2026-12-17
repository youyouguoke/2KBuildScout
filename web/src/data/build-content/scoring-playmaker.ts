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
  slug: 'scoring-playmaker',
  intro:
    '这一页只回答一个问题：scoring playmaker build 2k27 到底是什么、什么时候该选、什么时候不该选。它不重复纯得分手页面的通用框架——下方六节从区分、官方规则、加点、代价到工具入口，一条线讲完。想直接验证方向，可以在站内 build planner（/nba-2k27/planner）里按本页预设打开。',
  sections: [
    {
      heading: '一句话区分：组织型得分手 vs 纯得分手',
      paragraphs: [
        '一句话：战术跑挂的时候，你的第一反应是“给自己造一个出手，还是给别人造一个出手”。前者是纯得分手（Shot-Creating Guard），后者才是 2k27 scoring playmaker——组织型得分手既给自己创造机会，也给别人创造机会，进攻预算要同时覆盖两份工作。',
        '这条分界派生出所有其他差别：纯得分手把全部预算集中在运球、投篮和摆脱上，角色窄而深；playmaker build 2k27 则是双职责预算，属性和徽章都要兼顾发起与终结，深度必然被摊薄。混淆两者是选错方向最常见的原因。',
      ],
    },
    {
      heading: '官方已证实的规则（六个学科、53 徽章、Physicals 与 Cap Breakers）',
      bullets: [
        { label: '六个学科（six disciplines）', body: 'NBA 2K27 的 MyPLAYER Builder 把加点划分为六个学科，预算总量固定——你不可能全满。对 scoring playmaker build 2k27 来说，这意味着 Shooting 和 Playmaking 两边都要分配，必然从别的学科里扣。' },
        { label: '53 个徽章', body: '本作共有 53 个徽章，通过 Badge Loadouts 在开球前调整侧重。组织型得分手要把有限的徽章位分给投篮和组织两组，取舍比单职责方向更紧。' },
        { label: 'Physicals', body: '身体属性（速度、力量、体力等）与属性点分开计算，是组织型后卫最容易被忽略的一块——没有足够的速度和体力，双职责的打法撑不满全场。' },
        { label: 'Cap Breakers', body: 'Cap Breakers 允许在特定属性上突破常规上限。把它花在哪个学科，等于宣告你这个 build 的主身份——组织型得分手通常要面对“投还是传”的 Cap Breaker 抉择。' },
      ],
    },
    {
      heading: '加点方向：Shooting 和 Playmaking 怎么配',
      paragraphs: [
        '组织型得分手的核心矛盾是：Shooting 给你终结威胁，Playmaking 给你发起能力，两者缺一个身份就塌。一个实用的顺序是先把 Playmaking 拉到“能稳定发起挡拆、传球不失误”的水平，再用剩余预算把 Shooting 拉到“防守不敢放空”的水平——顺序反过来容易变成一个矮个纯得分手。',
        '徽章同理：优先拿奖励组织推进和传球的徽章组，再把余量投给接球投和急停类投篮徽章。深运球创造类的徽章是第一个该砍的——那是纯得分手的预算，不是 2k27 scoring playmaker 的。',
      ],
    },
    {
      heading: '什么时候别选它：防守与无球时的代价',
      bullets: [
        { label: '防守预算几乎被挤空', body: '双职责进攻占掉大部分预算后，防守端剩下的是结构性的薄。在 5v5 Rec 里，对位后卫会持续针对你，且随机队友不会替你补防。' },
        { label: '无球时价值缩水', body: '组织型得分手的价值建立在球权上。队友不传球的夜晚，你既没有纯得分手的自创出手高度，也没有侧翼的无球防守和空切贡献，存在感会明显下降。' },
        { label: '你不是真的两项都强', body: '如果你的实际情况是“投篮好、传球一般”或反过来，单职责方向会把同样的预算用出更高的上限。只有真的两项都在高水平时，playmaker build 2k27 才是正确答案，而不是拖延决定的借口。' },
      ],
    },
    {
      heading: '在规划器里试这个方向（工具入口）',
      paragraphs: [
        '读完取舍后，最可靠的下一步是用站内 build planner 验证：按本页预设（PG、Rec、Shooting + Playmaking）打开，规划器会把 scoring playmaker build 2k27 作为推荐结果返回，并列出它在你所选组合下的 strengths 与 trade-offs。如果它反复把你导向别的方向，说明你的真实优先级不是双职责——那也是一次有价值的验证。',
      ],
      cta: {
        href: '/nba-2k27/planner?position=PG&mode=Rec&priorities=Shooting%2BPlaymaking',
        label: '按本方向预设打开 Build Planner',
        note: '打开后工具会直接载入推荐结果，无需重新作答；结果仅作方向性参考。',
      },
    },
    {
      heading: '常见问题',
      bullets: [
        { label: '组织型得分手和纯得分手能互相替代吗？', body: '不能。一个是双职责预算（发起+终结），一个是把全部预算集中在自创出手上，预算形状完全不同。想清楚“跑挂时给谁造机会”再选。' },
        { label: '2k27 scoring playmaker 能打单排吗？', body: '能打但方差大。你的创造需要队友来终结，防守代价又没人补。单排更建议保留双能锋线；组排或车队才是这个方向的主场。' },
        { label: 'Shooting 和 Playmaking 该对半分吗？', body: '不建议机械对半。先把 Playmaking 拉到能稳定发起，再用余量把 Shooting 拉到不能被放空的水平；具体数值本页不发布无法溯源的数字。' },
        { label: 'Cap Breaker 该花在投还是传？', body: '花在你更接近上限的那一侧——它决定 build 的主身份。投篮是你的强项就补投篮，把组织的底线用普通预算保住即可。' },
      ],
    },
  ],
};
