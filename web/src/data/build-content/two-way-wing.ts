// Per-direction expansion content for /nba-2k27/builds/two-way-wing.
// Rendered by web/src/pages/nba-2k27/builds/[...slug].astro when the module's
// exported `content.slug` matches the page slug. No prices, no paywalls,
// and no attribute numbers we cannot trace to a source.
//
// Content note: strat-2026-12-31-eb43bdff
// Wing-specific headings replace subheadings shared with the shot-creating
// guard page. The editable Rec example hands off to the existing planner.
// URL and title unchanged.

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
  slug: 'two-way-wing',
  intro:
    '这一页只写双向锋线自己的说法。two way wing 不是投篮后卫换个名字：娱乐赛里它要两边都做，防守和投篮一起留在预算里。下面按顺序讲清和投篮后卫页的差别、娱乐赛的取舍、一套可改示例、怎么交给现有规划器，以及仍不能确定的部分。这里不新算属性点。',
  sections: [
    {
      heading: '这页和投篮后卫页差在哪',
      paragraphs: [
        '投篮后卫页讲的是单职责：球权在你手里，预算集中在为自己造出手，防守几乎让位。这条锋线不是那一页的改写。two-way wing 在娱乐赛里经常不持球，价值来自对位能守住，同时接球投篮让防线不敢收缩。后卫页那些自创出手的说法，描述的不是这条锋线。',
        '判断标准也不同。战术跑挂时，投篮后卫的第一反应是给自己造一个出手；two way wing 的第一反应是留在对位上，并在空位时把投篮投实。一个吃球权，一个吃回合两端。把后卫页的角色写成锋线，会把两边都做的预算错当成持球得分。',
      ],
    },
    {
      heading: '娱乐赛锋线要两边都做的取舍',
      paragraphs: [
        '娱乐赛是 5v5。锋线如果只做一边，阵容会露出洞：只投不守，对位会持续针对你；只守不投，帮忙防守会收缩进禁区，空间没了。two-way wing 的取舍就是两边都做——防守加投篮都要留预算，所以没有任何一项是极限版。',
        '你放弃的是单项封顶和持球创造。你不是纯锁，也不是纯射手，更不是那个靠运球摆脱吃饭的后卫。换来的是每回合都在场上有用：没球时能守、能拉开，有球时不必承担整套进攻。若你其实只想要一边，这条方向不适合你，硬凑两边只会两头都浅。',
      ],
    },
    {
      heading: '一套可改的娱乐赛示例',
      paragraphs: [
        '下面是一套可照填、也可改的娱乐赛示例，只按防守加投篮的双向锋线方向写。它不是新的数值表，也不附属性点。现有规划器只按位置、模式和优先事项推荐方向；具体属性怎么分配，本页不新算、不编造。',
      ],
      bullets: [
        {
          label: '位置',
          body: '小前锋（SF）。娱乐赛锋线站在侧翼，而不是把预算做成持球后卫。',
        },
        {
          label: '模式',
          body: '娱乐赛（Rec）。5v5 里没球回合多，两边都做才站得住。',
        },
        {
          label: '优先事项',
          body: '防守 + 投篮（Defense + Shooting）。两项都留在预算里；拿掉投篮就不再是这条锋线，拿掉防守也一样。',
        },
        {
          label: '建议方向',
          body: 'two-way wing。上述组合应对应本页这个方向，而不是投篮后卫。',
        },
        {
          label: '怎么改',
          body: '三个答案都可以改。改位置、模式或优先事项之后，交给现有规划器，用同一套推荐逻辑重算，不要在这页另算一套属性点。',
        },
      ],
    },
    {
      heading: '交给现有规划器',
      paragraphs: [
        '示例写完就交给站上已有的规划器，不在这页新开工具，也不改规划器怎么提问、怎么推荐。打开后按上面的娱乐赛示例填写：位置选小前锋，模式选娱乐赛，优先事项选防守和投篮。若它把你导向别的方向，说明你的真实优先级不是防守加投篮——那也是验证，不是失败。',
        '规划器免费使用，结果只说明方向和取舍，不保证属性数值，也不在这里补一列属性点。two way wing 这一方向的置信度和权衡，以规划器返回的标签为准。',
      ],
      cta: {
        href: '/nba-2k27/planner',
        label: '打开现有规划器',
        note: '进入 /nba-2k27/planner。三个答案都可以改；不新算属性点，结果仅作方向性参考。',
      },
    },
    {
      heading: '仍不能确定的部分',
      paragraphs: [
        '属性阈值、徽章要求、动画要求和最优分配，目前都没有可核对的来源，所以这页不写这些数字。官方建造器公布的是预算和徽章机制的结构，没有写明双向锋线每一项要推到多少。空着并标出来，比编一个看起来完整的属性点更诚实。',
        '测试数据以后若能核对，会先记在本页的证据列表里，而不是悄悄补上无法溯源的点数。在那之前，two-way wing 只作为方向使用：防守加投篮、娱乐赛锋线、可改的示例交给现有规划器。',
      ],
    },
  ],
};
