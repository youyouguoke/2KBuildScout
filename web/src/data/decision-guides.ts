// 2KBuildScout Decision Guides — V2.0 Track B (Day 6 Decision SEO)
// Rules: decision intent only, no unverified numbers, every guide funnels
// Search Intent → Decision Question → Directions → Trade-offs → Planner.

export interface DecisionGuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: { label: string; body: string }[];
}

export interface DecisionGuideDirectionRef {
  name: string;
  slug: string;
  angle: string;
}

export interface DecisionGuideFaq {
  q: string;
  a: string;
}

export interface DecisionGuide {
  slug: string;
  title: string; // <title> + og
  description: string;
  h1: string;
  intro: string;
  sections: DecisionGuideSection[];
  directions: DecisionGuideDirectionRef[];
  decisionPoints: { question: string; guidance: string }[];
  plannerPreset: { position: string; mode: string; priorities: string };
  faq: DecisionGuideFaq[];
  relatedGuides: string[];
  /** When true, the shared tail template blocks are replaced by a link to the four-question hub guide. */
  useTailHubLink?: boolean;
}

export const OFFICIAL_BUILDER_NOTE =
  'Direction mechanics on 2KBuildScout are grounded in the official NBA 2K27 MyPLAYER Builder announcement (August 18, 2026). Exact attribute thresholds, badge requirements, and animation requirements remain pending until more hands-on testing data is available.';

export const decisionGuides: DecisionGuide[] = [
  {
    slug: 'best-build-direction-for-rec',
    title: 'Best NBA 2K27 Build Direction for Rec — 2KBuildScout',
    description:
      'Which NBA 2K27 build direction delivers the most value in Rec? Compare Two-Way Wing, Defensive Anchor, and Scoring Playmaker by team fit, trade-offs, and evidence.',
    h1: 'Best NBA 2K27 Build Direction for Rec',
    intro:
      'Rec is a 5-on-5 mode with random teammates, constant switching, and real screen defense. The build that wins Rec is rarely the one with the highest individual ceiling — it is the one whose strengths still work when the lineup around you is a mess.',
    sections: [
      {
        heading: 'Why Rec changes the decision',
        paragraphs: [
          'In Park or iso modes, a shot creator can win games alone. In Rec, spacing, screen navigation, rebounding, and off-ball defense decide most possessions. That rewards builds whose value does not depend on having the ball or on teammates covering for them.',
          'NBA 2K27’s six-discipline builder makes this explicit: you cannot max everything, so Rec pushes you toward the disciplines that translate regardless of teammates — defense, rebounding, and reliable catch-and-shoot scoring.',
        ],
      },
      {
        heading: 'The three Rec contenders',
        bullets: [
          {
            label: 'Two-Way Wing (SF)',
            body: 'The most lineup-proof direction in Rec. Shooting keeps the floor spaced, defense and physicals let you switch across assignments. You will not top any single category, but you fit every lineup you land in.',
          },
          {
            label: 'Defensive Anchor (C)',
            body: 'Controls the two things random teammates most often fail at: rim protection and defensive rebounding. Your value shows up on every defensive possession, with or without the ball.',
          },
          {
            label: 'Scoring Playmaker (PG)',
            body: 'The right pick if you want the offense to run through you. You carry creation and scoring, but in solo Rec you are trusting four strangers to use what you create — and to cover for your lighter defensive investment.',
          },
        ],
      },
      {
        heading: 'What to give up',
        paragraphs: [
          'Shot-Creating Guard is a Park-first direction. Its self-created offense is real, but in Rec the defensive cost gets exposed over 5-on-5 possessions, and its value drops sharply when teammates do not space or screen for you.',
        ],
      },
    ],
    directions: [
      {
        name: 'Two-Way Wing',
        slug: 'two-way-wing',
        angle: 'Best overall team fit — works in any random lineup.',
      },
      {
        name: 'Defensive Anchor',
        slug: 'defensive-anchor',
        angle: 'Highest guaranteed value — defense and rebounding translate every possession.',
      },
      {
        name: 'Scoring Playmaker',
        slug: 'scoring-playmaker',
        angle: 'Best if you insist the offense runs through you.',
      },
    ],
    decisionPoints: [
      {
        question: 'Do you want the ball in your hands every possession?',
        guidance:
          'Yes → Scoring Playmaker. No → keep reading.',
      },
      {
        question: 'Are you willing to score less to guarantee impact?',
        guidance:
          'Yes → Defensive Anchor. You will touch the ball less, but you will decide more possessions.',
      },
      {
        question: 'Do you want one build that never feels wrong?',
        guidance:
          'Yes → Two-Way Wing. It is the compromise direction, and in Rec that is a compliment.',
      },
    ],
    plannerPreset: { position: 'SF', mode: 'Rec', priorities: 'Defense+Shooting' },
    faq: [
      {
        q: 'What is the best build direction for Rec in NBA 2K27?',
        a: 'For most players, Two-Way Wing is the strongest Rec direction because shooting and defense both translate in random lineups. Defensive Anchor is the safest high-impact pick, and Scoring Playmaker is best if you want to run the offense.',
      },
      {
        q: 'Is Shot-Creating Guard good for Rec?',
        a: 'It can work with a coordinated team, but it is a Park-first direction. In solo Rec its defensive cost is hard to cover, so we only recommend it if you accept that trade-off consciously.',
      },
      {
        q: 'Does the best Rec direction change after launch patches?',
        a: 'The decision logic — translate value, team fit, trade-offs — stays stable. Exact attribute thresholds may shift as more testing data becomes available, which we track on each direction page.',
      },
    ],
    relatedGuides: [
      'best-build-direction-for-solo-rec',
      'shooting-vs-defense',
      'which-build-direction-fits-you',
    ],
  },

  {
    slug: 'best-build-direction-for-solo-rec',
    title: 'Best NBA 2K27 Build Direction for Solo Rec — 2KBuildScout',
    description:
      'The best build direction for solo rec in NBA 2K27, conclusion first: the three values that stay yours in solo queue, when squad rankings stop applying, and a Solo Rec planner preset for your solo rec build 2k27.',
    h1: 'Best NBA 2K27 Build Direction for Solo Rec',
    intro:
      'The best build direction for solo rec, in one line: keep defense, rebounding, and off-ball spacing — they are the only values nobody can take from you. This solo rec build direction page covers only the solo-queue call, runs it through the three-question planner with the Solo Rec preset, and leaves the squad ranking on the Rec guide.',
    sections: [
      {
        heading: '结论先行：单排里仍归你的三类价值（防守/篮板/无球空间）',
        paragraphs: [
          'If you read only one section, read this one. A solo rec build 2k27 should be judged on exactly three currencies, because they are the only ones you produce without a single teammate\'s help: defense, rebounding, and off-ball spacing.',
        ],
        bullets: [
          {
            label: '防守 (Defense)',
            body: 'Your closeouts, contests, and switches are yours alone. In the 2k27 solo rec best build call, defense never depends on rotation — because solo queue has none.',
          },
          {
            label: '篮板 (Rebounding)',
            body: 'Every miss is a loose possession, and positioning plus physicals let you claim it without help. Rebounding is guaranteed solo rec build direction value: it converts even when the offense never runs through you.',
          },
          {
            label: '无球空间 (Off-ball spacing)',
            body: 'Standing where your defender cannot help is value you create with zero touches. Catch-and-shoot gravity keeps the floor usable for four strangers — and keeps you on it.',
          },
        ],
      },
      {
        heading: '什么时候组排排名不再适用',
        paragraphs: [
          'The shared ranking of Two-Way Wing, Defensive Anchor, and Scoring Playmaker was built for squad fit, and it stays valid as long as your teammates space, screen, and finish what you create. It stops applying the moment you queue alone: creation-heavy value assumes coordination, and solo queue removes coordination.',
          'The practical signal is simple. If you cannot name who will set your screens before tip-off, weight coordination-dependent value down and the three currencies above up. Everything else in that ranking — why shooting and defense translate — still holds for a solo rec build direction.',
        ],
      },
      {
        heading: '打开规划器：Solo Rec 预设',
        paragraphs: [
          'This page reuses the site\'s three-question planner instead of asking you to re-derive anything. The planner button on this page opens it with the Solo Rec preset already loaded: mode set to Solo Rec so the recommendation logic assumes random teammates and no communication. Enter your position and your priorities, and it returns a build direction with the trade-offs spelled out.',
          'Tool tips: the planner inputs are sized to fit a 320 × 568 screen and stay fully visible on desktop, and your answer is displayed below the tool. The preset is a starting point for a solo rec build, not a locked answer — change any of the three inputs to test other directions.',
        ],
      },
      {
        heading: '单排放弃什么',
        paragraphs: [
          'In one sentence: a teammate-proof solo rec build gives up offensive usage and creation ceiling — you live off catch-and-shoot looks, putbacks, and stops instead of designed touches — and the full trade-off breakdown stays on the Rec (squad) guide at /nba-2k27/decision/best-build-direction-for-rec rather than being repeated here.',
        ],
      },
      {
        heading: '下一步：把方向带进对应构筑指南',
        paragraphs: [
          'Once the planner hands you a direction, carry it into the matching build direction guide at /nba-2k27/guides. Each guide documents who the direction is for, its strengths, its trade-offs, and the evidence behind it — so your solo rec build direction becomes a concrete attribute budget instead of a hunch.',
        ],
      },
      {
        heading: '常见问题',
        bullets: [
          {
            label: 'What is the best build direction for solo rec in NBA 2K27?',
            body: 'Two-Way Wing is the default answer to the best build direction for solo rec: its shooting and defensive value does not depend on teammates. Defensive Anchor is the safest high-impact pick if you accept fewer touches.',
          },
          {
            label: 'Should a solo rec build 2k27 be a scoring build?',
            body: 'Only if your shot creation is genuinely elite. Otherwise you spend most of the game watching strangers miss while your thin defense donates points every possession.',
          },
          {
            label: 'Does the 2k27 solo rec best build change after patches?',
            body: 'The decision logic — value you control, team fit, trade-offs — stays stable. Exact attribute thresholds may shift as testing data arrives, and each direction guide on /nba-2k27/guides tracks that.',
          },
        ],
      },
    ],
    directions: [
      {
        name: 'Two-Way Wing',
        slug: 'two-way-wing',
        angle: 'Default solo Rec pick — value with zero coordination required.',
      },
      {
        name: 'Defensive Anchor',
        slug: 'defensive-anchor',
        angle: 'Maximum guaranteed impact if you accept fewer offensive touches.',
      },
      {
        name: 'Scoring Playmaker',
        slug: 'scoring-playmaker',
        angle: 'High variance — great if your creation is elite, punishing if it is not.',
      },
    ],
    decisionPoints: [
      {
        question: 'How often do you get the ball in your current solo games?',
        guidance:
          'If the honest answer is "when I bring it up myself", build for the possessions you can control — defense and rebounding.',
      },
      {
        question: 'Would you rather lose scoring or lose defense?',
        guidance:
          'In solo queue, losing defense loses games quietly. Most solo players should pick the direction that keeps their defense honest.',
      },
    ],
    plannerPreset: { position: 'SF', mode: 'Solo Rec', priorities: 'Defense+Shooting' },
    faq: [
      {
        q: 'What is the best build direction for solo rec in NBA 2K27?',
        a: 'Two-Way Wing is the default recommendation for the best build direction for solo rec — its shooting and defensive value does not depend on teammates. Defensive Anchor is the safest high-impact alternative if you accept fewer offensive touches.',
      },
      {
        q: 'Should a solo rec build 2k27 be a scoring build?',
        a: 'Only if your shot creation is genuinely your strongest skill. Otherwise you are spending most of the game watching teammates miss while your defensive liabilities cost you points.',
      },
      {
        q: 'Does the 2k27 solo rec best build change after patches?',
        a: 'The solo rec build direction logic — value you control, team fit, trade-offs — stays stable. Exact attribute thresholds may shift as more hands-on testing data becomes available, which each direction guide tracks.',
      },
    ],
    relatedGuides: [
      'best-build-direction-for-rec',
      'shooting-vs-defense',
      'which-build-direction-fits-you',
    ],
  },

  {
    slug: 'guard-vs-wing',
    title: 'NBA 2K27 Guard vs Wing: Which Build Direction Fits You? — 2KBuildScout',
    description:
      'Guard or wing in NBA 2K27? Compare ball dominance, defensive assignments, and resource shape across the four build directions.',
    h1: 'NBA 2K27 Guard vs Wing',
    intro:
      'This is the guard vs wing 2k27 decision, narrowed to one axis: how much of your value should depend on having the ball in your hands. We do not re-rank all four build directions here — the shared four-question walkthrough lives on the which-build-direction-fits-you guide. This page covers only what changes between the guard side and the wing side, and ends with a planner preset you can open directly.',
    sections: [
      {
        heading: 'One-line answer: do you have the ball?',
        paragraphs: [
          'One question settles most of the guard or wing 2k27 decision: do you reliably have the ball when it matters? If the answer is yes — you bring it up, run the pick-and-roll, close possessions — the guard side pays you back. If the answer is no, or you play mostly with random teammates, the wing side keeps your value alive without touches.',
          'Everything below unpacks that single judgement. For the broader four-question decision across all directions, see the which-build-direction-fits-you guide — this page does not repeat it.',
        ],
      },
      {
        heading: 'What the guard side adds: initiation, pick-and-roll, pace',
        bullets: [
          {
            label: '持球发起 (on-ball initiation)',
            body: 'Guard directions like Scoring Playmaker and Shot-Creating Guard put the offense through you. You decide pace, you decide matchups, and your handle keeps working even when the set breaks down.',
          },
          {
            label: '挡拆 (pick-and-roll)',
            body: 'Coming off a screen with a live dribble is the highest-leverage action in Rec and Park. It needs ball handling and playmaking together — budget that wing directions do not concentrate.',
          },
          {
            label: '节奏 (pace control)',
            body: 'A guard dictates when the game speeds up and slows down. Wings receive pace; guards create it. If controlling tempo sounds like fun rather than pressure, the guard vs wing answer is probably guard.',
          },
        ],
      },
      {
        heading: 'What the wing side adds: size, switching, off-ball finishing',
        bullets: [
          {
            label: '体型 (size)',
            body: 'Wing builds carry more height and physicality. That shows up as contest resistance, finishing through contact, and matchups you simply do not lose because of measurements.',
          },
          {
            label: '换防 (switching)',
            body: 'A wing can slide across two or three positions without the scheme collapsing. <a href="/nba-2k27/builds/two-way-wing" class="text-primary underline">Two-Way Wing</a> is built exactly for this: enough defense and physicals to switch, enough shooting to stay on the floor.',
          },
          {
            label: '无球终结 (off-ball finishing)',
            body: 'Catch-and-shoot, cutting, putbacks — value that exists with zero touches designed for you. In random lineups this is the most teammate-proof currency there is.',
          },
        ],
      },
      {
        heading: 'What each side gives up, side by side',
        bullets: [
          {
            label: '后卫放弃的',
            body: 'Defense and size. Concentrating the budget into creation leaves the point-of-attack assignments thin, and light defense gets exposed possession after possession in 5-on-5.',
          },
          {
            label: '侧翼放弃的',
            body: 'Offense runs through someone else. No designed isolation, fewer shot-creation touches, and a stat line that rewards team play over highlight play.',
          },
        ],
      },
      {
        heading: 'Solo queue vs a regular group',
        paragraphs: [
          'The guard vs wing answer shifts with your queue. In solo Rec, coordination-dependent value drops and teammate-proof value rises — that tilts the same priorities toward the wing side, because switching defense and off-ball finishing survive strangers. In squad Rec or Pro-Am, a guard who initiates pick-and-roll multiplies teammates who actually space, screen, and finish — so the identical priorities can justify the guard side.',
          'The priority list does not change between the two settings; only its weighting does. For the solo-specific weighting in detail, see the <a href="/nba-2k27/decision/best-build-direction-for-solo-rec" class="text-primary underline">best build direction for solo rec</a> guide.',
        ],
      },
      {
        heading: 'Same inputs, two directions: a worked example',
        paragraphs: [
          'Take one player: priorities of shooting plus playmaking, Rec as the main mode. Run it through a guard lens and the planner lands near Scoring Playmaker — you initiate, score off the ball screen, and accept thinner defense as the price. Run the same two priorities through a wing lens (Small Forward) and you land near Two-Way Wing territory — the shooting translates identically, the playmaking becomes secondary creation, and the saved budget goes into defense and physicals.',
          'That is the whole 2k27 guard vs wing answer in miniature — same inputs, two honest directions. Which one is right depends entirely on the first section: whether you will actually have the ball. Open the preset below and flip the position to see both results yourself.',
        ],
      },
      {
        heading: 'Open the planner with both presets',
        paragraphs: [
          'Either link below opens the build planner with this page’s inputs already loaded — Rec, shooting plus playmaking — so the recommendation shows immediately: the <a href="/nba-2k27/planner?position=PG&mode=Rec&priorities=Shooting%2BPlaymaking" class="text-primary underline">guard preset (PG)</a> and the <a href="/nba-2k27/planner?position=SF&mode=Rec&priorities=Shooting%2BPlaymaking" class="text-primary underline">wing preset (SF)</a> share the same input group, so you can compare both results side by side. If you are picking a guard or wing build 2k27, run both presets and keep the trade-off list you can actually live with. The preset is a starting point for the guard vs wing comparison, not a locked answer.',
        ],
      },
      {
        heading: 'FAQ',
        paragraphs: [
          'That is the guard-vs-wing axis in full. For the shared four-question ranking across all directions, see the <a href="/nba-2k27/decision/" class="text-primary underline">NBA 2K27 decision guides hub</a>; the two sibling head-to-head guides — <a href="/nba-2k27/decision/shooting-vs-defense" class="text-primary underline">Shooting vs Defense</a> and <a href="/nba-2k27/decision/scoring-vs-playmaking" class="text-primary underline">Scoring vs Playmaking</a> — cover the priority trade-offs this page deliberately leaves out.',
        ],
        bullets: [
          {
            label: 'Is guard or wing better in NBA 2K27?',
            body: 'Neither universally. Guards concentrate budget into creation and pay with defense; wings spread the budget and fit every lineup but rarely reach elite in one attribute.',
          },
          {
            label: 'Where do the four-question rankings live?',
            body: 'On the which-build-direction-fits-you guide. This page only covers the guard-vs-wing axis and links there for everything shared.',
          },
        ],
      },
    ],
    directions: [
      {
        name: 'Scoring Playmaker',
        slug: 'scoring-playmaker',
        angle: 'Guard side — you run the offense and score. Expect a complex, dual-responsibility budget.',
      },
      {
        name: 'Shot-Creating Guard',
        slug: 'shot-creating-guard',
        angle: 'Guard side — your own shot is the offense. Park-first, highest creation ceiling.',
      },
      {
        name: 'Two-Way Wing',
        slug: 'two-way-wing',
        angle: 'Wing side — contributes everywhere, depends on nobody. The lineup-proof compromise.',
      },
    ],
    decisionPoints: [
      {
        question: 'Do you get genuinely annoyed when a teammate brings the ball up?',
        guidance: 'Yes → you are a guard. No → wing life will make you happier.',
      },
      {
        question: 'Would you rather be the best player on offense, or never the worst player on the floor?',
        guidance: 'Best on offense → guard directions. Never the worst → Two-Way Wing.',
      },
    ],
    plannerPreset: { position: 'PG', mode: 'Rec', priorities: 'Shooting+Playmaking' },
    faq: [
      {
        q: 'Is guard or wing better in NBA 2K27?',
        a: 'Neither is universally better. Guards control the offense but concentrate their budget into creation, leaving defense thin. Wings spread the budget and fit every lineup, but no single attribute reaches elite level.',
      },
      {
        q: 'What is the difference between Scoring Playmaker and Shot-Creating Guard?',
        a: 'Scoring Playmaker carries creation and scoring together — it is a dual-responsibility guard. Shot-Creating Guard is focused purely on generating its own shot and is best suited to Park and isolation settings.',
      },
    ],
    useTailHubLink: true,
    relatedGuides: ['scoring-vs-playmaking', 'shooting-vs-defense', 'best-build-direction-for-rec'],
  },

  {
    slug: 'shooting-vs-defense',
    title: 'NBA 2K27 Shooting vs Defense: Picking Your First Priority — 2KBuildScout',
    description:
      'Shooting or defense as your first NBA 2K27 build priority? How the six-discipline system forces the trade-off, and which directions handle it.',
    h1: 'NBA 2K27 Shooting vs Defense',
    intro:
      'Shooting and defense are the two priorities that never feel wasted — and the two that most directly compete for the same budget. The six-discipline NBA 2K27 builder does not let you max both without giving up nearly everything else, so this trade-off is structural, not a mistake in your build.',
    sections: [
      {
        heading: 'What each priority buys you',
        bullets: [
          {
            label: 'Shooting first',
            body: 'Spacing for every lineup you join, off-ball value without needing touches, and the easiest scoring role to fill on random teams.',
          },
          {
            label: 'Defense first',
            body: 'Control over every defensive possession, the ability to switch without hiding, and value that never depends on teammates.',
          },
        ],
      },
      {
        heading: 'What each priority costs',
        bullets: [
          {
            label: 'Shooting-heavy',
            body: 'You donate defensive possessions. In solo queue, nobody covers for you, and the cost shows up every game.',
          },
          {
            label: 'Defense-heavy',
            body: 'You live off second chances and set plays. If your team cannot score, your defense keeps games close but cannot close them.',
          },
        ],
      },
      {
        heading: 'The third option: refuse to choose',
        paragraphs: [
          'Two-Way Wing is the direction for players who want both at a moderate level. The trade-off is honest: no elite shooting, no elite defense — but no glaring hole either. In Rec, that profile ages better than either extreme.',
        ],
      },
    ],
    directions: [
      {
        name: 'Two-Way Wing',
        slug: 'two-way-wing',
        angle: 'The "both, moderately" answer — defense + shooting without an elite version of either.',
      },
      {
        name: 'Defensive Anchor',
        slug: 'defensive-anchor',
        angle: 'Defense taken to its logical conclusion — the paint belongs to you.',
      },
      {
        name: 'Shot-Creating Guard',
        slug: 'shot-creating-guard',
        angle: 'The shooting-first extreme — creation and scoring at the price of defense.',
      },
    ],
    decisionPoints: [
      {
        question: 'Do you mostly play with a set group or with randoms?',
        guidance:
          'Randoms → lean defense, because it is the only thing fully in your control. Set group → you can afford to lean shooting and let your teammates carry the defensive scheme.',
      },
      {
        question: 'Which losses annoy you more — getting scored on, or scoring too little?',
        guidance:
          'Getting scored on → defense-first direction. Scoring too little → shooting-first, and accept the defensive work that remains.',
      },
    ],
    plannerPreset: { position: 'SF', mode: 'Rec', priorities: 'Defense+Shooting' },
    faq: [
      {
        q: 'Can a build be good at both shooting and defense in NBA 2K27?',
        a: 'Moderately, yes — that is exactly the Two-Way Wing direction. Elite at both is not realistic under the six-discipline budget without sacrificing everything else.',
      },
      {
        q: 'Which matters more in Rec, shooting or defense?',
        a: 'Defense translates more reliably in random lineups because it is fully within your control. Shooting is still valuable everywhere, but it depends more on teammates creating good looks.',
      },
    ],
    relatedGuides: [
      'best-build-direction-for-solo-rec',
      'guard-vs-wing',
      'best-build-direction-for-rec',
    ],
  },

  {
    slug: 'scoring-vs-playmaking',
    title: 'NBA 2K27 Scoring vs Playmaking: Choosing Your Guard Identity — 2KBuildScout',
    description:
      'Finish plays or create them? How to choose between scoring and playmaking priorities for your NBA 2K27 guard build.',
    h1: 'NBA 2K27 Scoring vs Playmaking',
    intro:
      'Every guard build eventually faces this question: are you the one who ends possessions, or the one who sets them up? NBA 2K27 lets you blur the line — but blurring it is itself a decision with a real cost.',
    sections: [
      {
        heading: '答案先行：scoring vs playmaking 2k27 的一句话结论',
        paragraphs: [
          'The scoring vs playmaking 2k27 answer in one line: if your first instinct when a set breaks down is to hunt your own shot, go scoring-first (Shot-Creating Guard); if it is to create for whoever is open, go playmaking-first; carry both jobs in one build — Scoring Playmaker — only if you genuinely do both at a high level. Blurring the line is itself a decision, and defense is what usually pays for it.',
          'You can act on that answer immediately: the link below opens the planner with this page\'s preset already loaded, so the recommendation — with its strengths and trade-offs — shows before you read another word. <a href="/nba-2k27/planner?position=PG&mode=Rec&priorities=Shooting%2BPlaymaking" class="text-primary underline">Open the Planner with the PG · Rec · Shooting + Playmaking preset</a>.',
        ],
      },
      {
        heading: '得分优先：Shot-Creating Guard 的收益与代价',
        paragraphs: [
          'Scoring-first means the offense starts and ends with your own shot. The Shot-Creating Guard budget concentrates on ball handling, shooting, and the separation tools that generate self-created offense — the highest creation ceiling of any direction, and the profile Park rewards most.',
          'The honest cost of going scoring-first in the scoring vs playmaking decision: almost nothing left for defense, and a role that shrinks when teammates stop feeding you or the whistle takes your jumper away. It is a narrow, ball-dependent identity — powerful if your shot is genuinely elite, punishing if it is not.',
        ],
      },
      {
        heading: '组织优先：把进攻交给组织者',
        paragraphs: [
          'Playmaking-first means you read the whole floor — who is open, when the double comes, where the weak side is — and the offense runs through your decisions. The NBA 2K27 builder supports this through the Playmaking discipline, and Badge Loadouts let you shift badge emphasis toward facilitation before tip-off.',
          'The trade-off flips the other way: a facilitator who cannot score is easy to ignore. Defenses that go under every screen and duck into the paint make passing harder for everyone, so a playmaking-first build still has to keep its shooting honest enough to be respected.',
        ],
      },
      {
        heading: '两者都要：Scoring Playmaker 的双职责预算',
        paragraphs: [
          'The Scoring Playmaker direction carries scoring and creation together — the most complex budget of the four directions. Attributes and badges must cover two offensive jobs, so each one is thinner than a specialist\'s, and defense is usually what pays for the difference.',
          'Choose it because you genuinely do both at a high level, not because you cannot decide between the two sides of scoring vs playmaking. If your honest profile is "great scorer, average passer" or the reverse, a single-responsibility direction turns the same budget into a higher ceiling.',
        ],
      },
      {
        heading: '三问自查：定位你的后卫身份',
        bullets: [
          {
            label: 'Q1 — When the set breaks down, what do you do?',
            body: 'Hunt your own shot → scoring-first, Shot-Creating Guard. Create for the open teammate → playmaking-first.',
          },
          {
            label: 'Q2 — Will you guard the other team\'s primary handler?',
            body: 'Yes → the Scoring Playmaker\'s thinner defense budget is workable. No → think carefully before carrying dual offensive responsibility.',
          },
          {
            label: 'Q3 — Which mode do you actually play?',
            body: 'Park → scoring-first creation is the currency. Rec with random teammates → value that survives without the ball matters more, so weight the playmaking side — or a wing direction — higher.',
          },
        ],
      },
      {
        heading: '在 Planner 里定方向',
        paragraphs: [
          'Reading settles the scoring vs playmaking 2k27 question; the planner turns it into a direction. The preset button in the Planner section below opens the three-question planner with PG, Rec, and Shooting + Playmaking already filled in, so the recommendation appears immediately with its strengths and trade-offs spelled out. Change the mode to Park to see how the same priorities answer differently — the preset is a starting point, not a locked answer.',
          'Tool tips: the planner fits a 320 × 568 screen and shows your answer below the tool. If it repeatedly steers you away from Scoring Playmaker, your real priority is not dual responsibility — that is a useful result too.',
        ],
      },
      {
        heading: '相关决策指南',
        bullets: [
          {
            label: 'Guard vs Wing',
            body: 'If the real question is whether you should be a guard at all, the <a href="/nba-2k27/decision/guard-vs-wing" class="text-primary underline">guard vs wing</a> guide covers ball dominance and positional fit first.',
          },
          {
            label: 'Which build direction fits you',
            body: 'The four-question <a href="/nba-2k27/decision/which-build-direction-fits-you" class="text-primary underline">direction walkthrough</a> sorts you across all four directions, including the two wing options.',
          },
          {
            label: 'Best build direction for Rec',
            body: 'Mode decides how these priorities translate — the <a href="/nba-2k27/decision/best-build-direction-for-rec" class="text-primary underline">Rec guide</a> ranks directions by team fit in random lineups.',
          },
        ],
      },
    ],
    directions: [
      {
        name: 'Shot-Creating Guard',
        slug: 'shot-creating-guard',
        angle: 'Scoring-first — self-created offense is the whole identity. Park-first profile.',
      },
      {
        name: 'Scoring Playmaker',
        slug: 'scoring-playmaker',
        angle: 'Both — dual offensive responsibility with the defense budget paying the difference.',
      },
    ],
    decisionPoints: [
      {
        question: 'When a play breaks down, what is your first move?',
        guidance:
          'Hunt your own shot → Shot-Creating Guard. Create for the open teammate → playmaking-first.',
      },
      {
        question: 'Will you guard the other team\'s primary handler?',
        guidance:
          'Yes → the Scoring Playmaker\'s thinner defense budget is workable. No → reconsider carrying dual offensive responsibility.',
      },
      {
        question: 'Which mode do you play most?',
        guidance:
          'Park → scoring-first creation is the currency. Rec with random teammates → weight value that survives without the ball higher.',
      },
    ],
    plannerPreset: { position: 'PG', mode: 'Rec', priorities: 'Shooting+Playmaking' },
    faq: [
      {
        q: 'Is Scoring Playmaker better than Shot-Creating Guard?',
        a: 'Not better — different. Scoring Playmaker covers creation and scoring but pays for it with a complex budget and lighter defense. Shot-Creating Guard maximizes self-created offense and accepts a narrower role.',
      },
      {
        q: 'Can I be a playmaker who does not score?',
        a: 'You can emphasize facilitation, but the four-direction model rewards guards who at least keep their shooting honest — defenses that ignore you make playmaking harder for everyone.',
      },
    ],
    relatedGuides: ['guard-vs-wing', 'best-build-direction-for-rec', 'which-build-direction-fits-you'],
  },

  {
    slug: 'which-build-direction-fits-you',
    title: 'Which NBA 2K27 Build Direction Fits You? — 2KBuildScout',
    description:
      'Four questions to find your NBA 2K27 build direction: Two-Way Wing, Defensive Anchor, Scoring Playmaker, or Shot-Creating Guard.',
    h1: 'Which NBA 2K27 Build Direction Fits You?',
    intro:
      'NBA 2K27 gives you six disciplines, 53 badges, and a budget that refuses to let you have everything. The four build directions we research each answer a different playstyle honestly — including what they give up. Answer these four questions and your direction is usually obvious.',
    sections: [
      {
        heading: 'Question 1 — Where does your value come from when you do not score?',
        bullets: [
          { label: 'Defense and positioning', body: '→ You lean Defensive Anchor or Two-Way Wing.' },
          { label: 'Setting up teammates', body: '→ You lean Scoring Playmaker.' },
          { label: 'Gravity and spacing', body: '→ You lean Shot-Creating Guard or Two-Way Wing.' },
        ],
      },
      {
        heading: 'Question 2 — How much do you need the ball?',
        bullets: [
          { label: 'Every possession', body: '→ Guard directions: Scoring Playmaker or Shot-Creating Guard.' },
          { label: 'I am fine off-ball', body: '→ Two-Way Wing. It contributes without touches.' },
          { label: 'I want the ball on defense only', body: '→ Defensive Anchor. Your touches come from rebounds.' },
        ],
      },
      {
        heading: 'Question 3 — Which trade-off can you actually live with?',
        paragraphs: [
          'Every direction has one. <a href="/nba-2k27/builds/two-way-wing" class="text-primary underline">Two-Way Wing</a>: nothing elite. Defensive Anchor: limited offense. Scoring Playmaker: thin defense. Shot-Creating Guard: a narrow, ball-dependent role. The right direction is the one whose trade-off annoys you least — because you will live with it for the whole year.',
        ],
      },
      {
        heading: 'Question 4 — What mode do you actually play?',
        paragraphs: [
          'Rec rewards translation and team fit; Park rewards self-creation. A direction that is wrong for your main mode will feel wrong no matter how good it looks on paper. Our guides on the best Rec directions break this down in detail, starting with the <a href="/nba-2k27/decision/best-build-direction-for-solo-rec" class="text-primary underline">best build direction for solo rec</a>.',
        ],
      },
    ],
    directions: [
      {
        name: 'Two-Way Wing',
        slug: 'two-way-wing',
        angle: 'For players who want to matter on every possession without needing the ball.',
      },
      {
        name: 'Defensive Anchor',
        slug: 'defensive-anchor',
        angle: 'For players who want the paint, the glass, and the game\'s hardest job.',
      },
      {
        name: 'Scoring Playmaker',
        slug: 'scoring-playmaker',
        angle: 'For players who genuinely do both — create and score — at a high level.',
      },
      {
        name: 'Shot-Creating Guard',
        slug: 'shot-creating-guard',
        angle: 'For players whose own shot is the offense, especially in Park.',
      },
    ],
    decisionPoints: [
      {
        question: 'Still split between two?',
        guidance:
          'Take the one whose trade-off you can name from memory. If you can recite what a direction gives up, you understand it well enough to build it.',
      },
    ],
    plannerPreset: { position: '', mode: '', priorities: '' },
    faq: [
      {
        q: 'How many build directions does 2KBuildScout cover?',
        a: 'Four research-backed directions for NBA 2K27: Two-Way Wing, Defensive Anchor, Scoring Playmaker, and Shot-Creating Guard. Each has documented strengths, trade-offs, and evidence.',
      },
      {
        q: 'Can I change my build direction later?',
        a: 'A direction is a decision framework, not a locked build. You can make a new MyPLAYER at any time — the point is knowing what trade-offs you are choosing before you spend the budget.',
      },
      {
        q: 'Where do these directions come from?',
        a: 'Each direction combines verified official NBA 2K27 builder mechanics with independent creator sources, and clearly separates verified facts from our interpretations. See any direction page for the full evidence list.',
      },
    ],
    relatedGuides: [
      'best-build-direction-for-rec',
      'guard-vs-wing',
      'shooting-vs-defense',
      'scoring-vs-playmaking',
    ],
  },
];

export function getGuide(slug: string): DecisionGuide | undefined {
  return decisionGuides.find((g) => g.slug === slug);
}
