// Per-direction expansion content for /nba-2k27/builds/shot-creating-guard.
// Rendered by web/src/pages/nba-2k27/builds/[...slug].astro when the module's
// exported `content.slug` matches the page slug. No prices, no paywalls,
// and no attribute numbers we cannot trace to a source.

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
  slug: 'shot-creating-guard',
  intro:
    '公园单打可以照着下面这套完整示例做：位置为投篮后卫，模式为 Park，优先事项含投篮与控球。建议方向是 Shot-Creating Guard，置信度为中等，权衡是投射创造要花掉防守。三个答案到规划器里都可以改；这里不新造属性数字。',
  sections: [
    {
      heading: '可编辑的公园单打示例',
      paragraphs: [
        '这是一套可照做、也可编辑的完整示例，不是新的数值引擎。把位置、模式和优先事项按下面填写，规划器会把本方向作为建议方向返回，并标出置信度与权衡。它是起点：改任意一项后，规划器会用同一套推荐逻辑重算。',
      ],
      bullets: [
        {
          label: '位置',
          body: '投篮后卫（Shooting Guard）。公园单打由你自己持球创造出手，不把预算分给组织。',
        },
        {
          label: '模式',
          body: 'Park。小场地、少传导，自创出手是这套打法的主场。',
        },
        {
          label: '优先事项',
          body: '含投篮与控球（Shooting + Ball Handling）。两项都要留在预算里，缺一就不再是这个方向。',
        },
        {
          label: '建议方向',
          body: 'Shot-Creating Guard。上述组合应对应本页这个方向，而不是得分组织者。',
        },
        {
          label: '置信度',
          body: '中等（medium）。现有证据足以指出方向；具体属性阈值仍待更多测试，结果只作方向性参考。',
        },
        {
          label: '权衡',
          body: '投射创造要花掉防守。预算集中在投篮和控球之后，防守端几乎没有余量，对位后卫会持续针对你。',
        },
      ],
      cta: {
        href: '/nba-2k27/planner',
        label: '打开规划器，按这套示例填写或修改',
        note: '三个答案都可以改。规划器免费，结果只说明方向和取舍，不保证具体属性数值。',
      },
    },
  ],
};
