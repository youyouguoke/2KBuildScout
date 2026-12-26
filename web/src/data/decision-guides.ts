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
      'The best NBA 2K27 build direction for Rec, answered in the first sentence: Two-Way Wing, with Defensive Anchor as the guaranteed-impact alternative — sorted by position and by queue before you commit builder budget.',
    h1: 'Best NBA 2K27 Build Direction for Rec',
    intro:
      'Direct answer: the best build direction for Rec in NBA 2K27 is Two-Way Wing — a Small Forward whose shooting spaces the floor and whose defense lets you switch onto whoever the random draft hands you. If your queue keeps giving you lineups with no paint presence, flip to Defensive Anchor at Center and trade touches for guaranteed impact. Everything below justifies that call and re-runs it for each position and each queue, so you can confirm it against your own situation instead of taking one name on faith.',
    sections: [
      {
        heading: 'Why the Rec answer is different from the Park answer',
        paragraphs: [
          'Rec games are decided by possession math, not highlight plays. A random lineup misses assignments, loses rebounding battles, and leaves shooters open — so the direction that wins is the one whose contributions land on possessions nobody has to script for you: contesting shots, closing out, securing the board, and knocking down the kick-out.',
          'The six-discipline builder enforces the same conclusion from the other side. The budget never covers everything, and any discipline you starve gets exposed over four quarters of 5-on-5. Rec therefore favors a balanced two-discipline core — defense plus shooting — over a single spiked discipline that needs teammates to cover its hole.',
        ],
      },
      {
        heading: 'The call by position: PG, SG, SF, PF, C',
        bullets: [
          {
            label: 'PG — Scoring Playmaker, only if you trust the lobby',
            body: 'A playmaking point guard elevates a decent Rec lineup more than any other pick, because someone has to organize the chaos. Take it if you enjoy that burden; take the wing profile instead if your random teammates historically ignore everything you create.',
          },
          {
            label: 'SG — Two-Way Wing shape, priorities tilted toward Shooting',
            body: 'At shooting guard the Rec answer is the off-ball version of Two-Way Wing: keep your assignments honest, add enough perimeter scoring to punish closeouts, and let the ball-dominant players fight over touches you never needed.',
          },
          {
            label: 'SF — Two-Way Wing, the default answer',
            body: 'Small Forward is where the recommendation is cleanest. You guard positions two through four, space the floor without demanding sets, and never become the reason a lineup breaks. This is the preset this page ships with.',
          },
          {
            label: 'PF — a rebounding-leaning hybrid',
            body: 'Power Forwards in random Rec inherit the glass whenever the Center is a perimeter build. Tilt your priorities toward Defense plus Rebounding and you become the safety net that keeps possessions alive; the shooting can wait until your queue reliably gives you a real big.',
          },
          {
            label: 'C — Defensive Anchor, the safest pick on the board',
            body: 'Center is the one position where the guaranteed-impact direction beats the balanced one. Rim protection and defensive rebounding are the two jobs random teammates least want to do, so a Defensive Anchor never sits idle in Rec.',
          },
        ],
      },
      {
        heading: 'The call by queue: solo Rec, teamed Rec, Park, Pro-Am',
        bullets: [
          {
            label: 'Solo Rec queue',
            body: 'Weight defense up. Nothing you build depends on communication, and the anchor skills travel to every lineup. The solo-specific version of this decision lives in the <a href="/nba-2k27/decision/best-build-direction-for-solo-rec" class="text-primary underline">Solo Rec decision guide</a>.',
          },
          {
            label: 'Teamed Rec with a regular squad',
            body: 'Weight shooting up. If your squad already commits to defending, your budget buys more as floor spacing, and a Two-Way Wing becomes an offensive connector instead of a safety net.',
          },
          {
            label: 'Park (3v3)',
            body: 'The Rec ranking relaxes here. Half-court small-sided play rewards self-created offense, so a creation-first guard stops being a liability — this page is about 5-on-5, and the guard identity debate is covered in <a href="/nba-2k27/decision/scoring-vs-playmaking" class="text-primary underline">Scoring vs Playmaking</a>.',
          },
          {
            label: 'Pro-Am',
            body: 'Follow the role sheet. A coach assigns jobs, so pick the direction that matches yours — anchor if you are the defensive piece, wing scorer if you are a spacer, playmaker only if the offense is genuinely run through you.',
          },
        ],
      },
      {
        heading: 'What the Rec pick costs you',
        paragraphs: [
          'Choosing Two-Way Wing means accepting a ceiling: you will finish games influential rather than dominant, and on nights when every teammate goes cold you cannot drag the scoreboard alone. Choosing Defensive Anchor costs more — your offense becomes entirely other people\u0027s problem, and a cold-shooting lineup can turn your wall of stops into a loss anyway.',
          'The only direction we advise against for Rec is the creation-everything guard: its thin defense is a tax the whole lineup pays for four quarters, and it needs spacing and screening that random queues simply do not provide.',
        ],
      },
      {
        heading: 'Take the call into the planner',
        paragraphs: [
          'The recommendation is already loaded as a preset: open the <a href="/nba-2k27/planner?position=SF&mode=Rec&priorities=Defense%2BShooting" class="text-primary underline">planner with the SF · Rec · Defense + Shooting preset</a> and the direction with its trade-offs appears below the tool. Swap the position input to re-run the same question for PG, PF, or C using the per-position calls above — the planner controls stay usable on a 320 × 568 screen and on desktop.',
          'If your spot is the one that runs the offense, the per-position detail lives in the <a href="/guides/point-guard-build-2k27" class="text-primary underline">point guard build 2K27 guide</a> — it splits the playmaking vs shooting budget and compares the two guard directions side by side. And if your queue keeps lacking paint presence, the <a href="/nba-2k27/builds/defensive-anchor" class="text-primary underline">defensive anchor build guide</a> shows what the Center fallback costs and what it guarantees.',
        ],
      },
    ],
    directions: [
      {
        name: 'Two-Way Wing',
        slug: 'two-way-wing',
        angle: 'The Rec default — balanced defense and shooting that fits any random lineup.',
      },
      {
        name: 'Defensive Anchor',
        slug: 'defensive-anchor',
        angle: 'The guaranteed-impact alternative — rim protection and glass nobody has to feed.',
      },
      {
        name: 'Scoring Playmaker',
        slug: 'scoring-playmaker',
        angle: 'The high-ceiling exception — take it only if you want the offense on your shoulders.',
      },
    ],
    decisionPoints: [
      {
        question: 'Does your queue reliably give you teammates who defend?',
        guidance:
          'No → stay on the defense-heavy side of the answer (Two-Way Wing or Defensive Anchor). Yes → you can afford to tilt toward Shooting.',
      },
      {
        question: 'Which failure bothers you more in a Rec loss?',
        guidance:
          'Being scored on all game → anchor skills first. Watching open teammates miss your kicks → keep your shooting and accept lighter defense.',
      },
    ],
    plannerPreset: { position: 'SF', mode: 'Rec', priorities: 'Defense+Shooting' },
    faq: [
      {
        q: 'What is the best build direction for rec in NBA 2K27?',
        a: 'Two-Way Wing at Small Forward is the best build direction for rec for most players, because its defense and shooting both work in random lineups. Defensive Anchor at Center is the alternative when you want guaranteed impact, and Scoring Playmaker suits players who want to run the offense despite the defensive cost.',
      },
      {
        q: 'Does the best Rec direction change by position?',
        a: 'Yes. Small Forward is the cleanest Two-Way Wing fit, Center belongs to Defensive Anchor, Power Forward should lean into rebounding, and the guard spots depend on whether you trust your random teammates to finish what you create.',
      },
      {
        q: 'Should I copy this straight into the builder?',
        a: 'Take the direction, then adjust height and role details in the planner preset before committing. Exact attribute thresholds are still being validated by hands-on testing, so treat the direction as the decision and verify the numbers when you build.',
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
      'The best build direction for solo rec in one line: keep defense, rebounding, and off-ball spacing — the only values nobody can take from you. This page covers only the solo-queue call.',
    sections: [
      {
        heading: 'One-line answer for solo queue',
        paragraphs: [
          'The best build direction for solo rec 2k27 is Two-Way Wing as the default: shooting that spaces the floor and defense that travels, neither of which needs a single teammate\'s cooperation. If you would rather trade touches for guaranteed impact, Defensive Anchor is the safer solo alternative; if your shot creation is genuinely elite, Scoring Playmaker can work — but it is the highest-variance solo pick.',
          'Everything below explains why that ordering holds when you queue alone and what each direction costs you. This page deliberately does not repeat the squad-Rec ranking; that lives on the <a href="/nba-2k27/decision/best-build-direction-for-rec" class="text-primary underline">teamed Rec guide</a>.',
        ],
      },
      {
        heading: 'Why solo rec differs from teamed rec',
        paragraphs: [
          'In teamed Rec you can assume someone spaces, screens, and finishes what you create. In solo queue those assumptions vanish, so value splits into two kinds: value you produce entirely by yourself — contests, closeouts, rebounds, catch-and-shoot gravity — and value that only exists if strangers coordinate around you.',
          'Solo rec therefore weights the first kind up and the second kind down. A playmaker\'s assist assumes a teammate finishes; a shooter\'s spacing assumes nobody needs to be scripted into a set. If you cannot name who sets your screens before tip-off, build for the possessions you control alone — that is the entire solo rec build direction logic in one weighting decision.',
        ],
      },
      {
        heading: 'Direction 1 for solo: what it buys and its risk',
        paragraphs: [
          'Two-Way Wing is the solo default. What it buys: switchable defense and off-ball shooting — two currencies you spend every possession without asking anyone for the ball, which is exactly why it survives random lineups. It fits any of the five positions a solo queue draft hands you.',
          'Its risk is honest: nothing elite. You will not carry a broken offense alone, and in a game where all four teammates go cold, your steady-but-moderate profile may not be enough to drag the team over the line. Pick it if you can accept influence over dominance.',
        ],
      },
      {
        heading: 'Direction 2 for solo: what it buys and its risk',
        paragraphs: [
          'Defensive Anchor is the guaranteed-impact solo pick. What it buys: rim protection and defensive rebounding, the two jobs random teammates most reliably leave undone. Every miss becomes your possession, and your value never depends on a single designed touch.',
          'Its risk: offense runs through other people entirely. If your random teammates cannot score, your stops keep games close without ever closing them, and a bad shooting night from the lineup turns your quiet dominance into a loss anyway. Pick it if fewer touches do not bother you.',
        ],
      },
      {
        heading: 'What to avoid solo',
        paragraphs: [
          'Avoid centering your solo rec build on creation-heavy value: a Shot-Creating Guard profile concentrates the budget into self-created offense and pays with thin defense that nobody covers for you in solo queue. Avoid it unless your shot creation is genuinely elite — otherwise you spend the game watching strangers miss while donating points on the other end.',
          'Also avoid treating solo like a squad game: builds that assume set plays, called screens, or a designated creator multiply poorly without communication. Weight the currencies you spend alone — defense, rebounding, spacing — above everything that needs coordination.',
        ],
      },
      {
        heading: 'Decide and open the Planner',
        paragraphs: [
          'You have the solo answer: default to Two-Way Wing, take Defensive Anchor for guaranteed impact, and skip creation-first profiles unless your shot creation is elite. Open the <a href="/nba-2k27/planner?position=SF&mode=Rec&priorities=Defense%2BShooting" class="text-primary underline">Build Planner with the solo Rec preset</a>, enter your height-informed position, mode, and priorities, and the direction with its trade-offs appears below the tool — the inputs stay visible on a 320 × 568 screen and on desktop. Change any input to test other directions; the preset is a starting point, not a locked answer.',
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
            label: 'On-ball initiation',
            body: 'Guard directions like Scoring Playmaker and Shot-Creating Guard put the offense through you. You decide pace, you decide matchups, and your handle keeps working even when the set breaks down.',
          },
          {
            label: 'Pick-and-roll',
            body: 'Coming off a screen with a live dribble is the highest-leverage action in Rec and Park. It needs ball handling and playmaking together — budget that wing directions do not concentrate.',
          },
          {
            label: 'Pace control',
            body: 'A guard dictates when the game speeds up and slows down. Wings receive pace; guards create it. If controlling tempo sounds like fun rather than pressure, the guard vs wing answer is probably guard.',
          },
        ],
      },
      {
        heading: 'What the wing side adds: size, switching, off-ball finishing',
        bullets: [
          {
            label: 'Size and frame',
            body: 'Wing builds carry more height and physicality. That shows up as contest resistance, finishing through contact, and matchups you simply do not lose because of measurements.',
          },
          {
            label: 'Switch defense',
            body: 'A wing can slide across two or three positions without the scheme collapsing. <a href="/nba-2k27/builds/two-way-wing" class="text-primary underline">Two-Way Wing</a> is built exactly for this: enough defense and physicals to switch, enough shooting to stay on the floor.',
          },
          {
            label: 'Off-ball finishing',
            body: 'Catch-and-shoot, cutting, putbacks — value that exists with zero touches designed for you. In random lineups this is the most teammate-proof currency there is.',
          },
        ],
      },
      {
        heading: 'What each side gives up, side by side',
        bullets: [
          {
            label: 'What the guard side gives up',
            body: 'Defense and size. Concentrating the budget into creation leaves the point-of-attack assignments thin, and light defense gets exposed possession after possession in 5-on-5.',
          },
          {
            label: 'What the wing side gives up',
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
      'Shooting vs defense, answered up front: defense first unless a set group already defends for you. The three criteria — team role, matchmaker context, playstyle — that decide it for your NBA 2K27 build.',
    h1: 'NBA 2K27 Shooting vs Defense',
    intro:
      'Verdict: in the shooting vs defense decision for NBA 2K27, take defense as your first priority — it is the only investment in the builder that works on every possession without anyone\u0027s cooperation. Shooting becomes the better first pick in exactly one scenario: you play almost all your games with a set group that already commits to defending, and what your lineup lacks is spacing. The three criteria below — team role, matchmaker context, and playstyle honesty — tell you which side of that line you are on, and the hybrid option at the end covers the middle ground.',
    sections: [
      {
        heading: 'Why defense gets the default, and when the verdict flips',
        paragraphs: [
          'Defense is controllable; shooting is conditional. Your contest, your closeout, and your switch happen whether or not a teammate does anything right, while your catch-and-shoot value depends on someone generating a kick-out worth knocking down. Under a builder budget that cannot fund both fully, the priority that never goes idle is the safer first investment.',
          'The verdict flips only when your context removes the risk from shooting. If a set group already carries the defensive scheme and your role is to space the floor, defense becomes redundant spending and shooting turns into the missing piece. Random queues flip it right back: the moment teammates are unpredictable, underfunded defense is a tax you pay every game with nobody covering the bill.',
        ],
      },
      {
        heading: 'Criterion 1: your team role',
        bullets: [
          {
            label: 'Primary or secondary scorer',
            body: 'If your job is to end possessions, shooting-first is defensible even in random queues — but you must accept that your defensive assignment becomes the soft spot opponents hunt. Fund at least the defense that hides you.',
          },
          {
            label: 'Connector or glue role',
            body: 'If you take whatever job the lineup is missing, defense-first fits: switches, contests, and rebounds make every lineup functional, and your offense can be modest catch-and-shoot work funded second.',
          },
          {
            label: 'Designated rim protector',
            body: 'The role is the answer. Defense-first is not a debate at Center or rim-protecting Power Forward — it is the job description, and shooting is a luxury funded only after the paint is secured.',
          },
        ],
      },
      {
        heading: 'Criterion 2: matchmaker context — randoms vs a set group',
        bullets: [
          {
            label: 'Random queues (solo Rec, solo Park)',
            body: 'Defense first. You cannot pre-agree on schemes with strangers, so the only reliable contribution is one you make alone. The solo-queue weighting is expanded in the <a href="/nba-2k27/decision/best-build-direction-for-solo-rec" class="text-primary underline">Solo Rec decision guide</a>.',
          },
          {
            label: 'A regular squad or planned lineup',
            body: 'Shooting becomes viable first. When four other people already contest, close out, and hit the glass, your budget is free to buy the spacing the lineup lacks — and spacing is what turns a functional squad into a scoring one.',
          },
        ],
      },
      {
        heading: 'Criterion 3: playstyle honesty',
        bullets: [
          {
            label: 'You genuinely enjoy fixing defensive mistakes',
            body: 'Defense-first rewards you. If reading rotations and staying in front feels like the fun part, an anchor-lean build feels strong every night; if it feels like chores, you will underuse the investment.',
          },
          {
            label: 'You live for your own shot',
            body: 'Shooting-first, with eyes open. A shot-first budget produces its best basketball when your release is genuinely consistent — if it is not yet, the defense you skipped hurts twice: on the scoreboard and in your own confidence.',
          },
          {
            label: 'You are honestly undecided',
            body: 'That indecision is data. A player who cannot name their stronger suit is usually best served by the hybrid below rather than a spike in either direction.',
          },
        ],
      },
      {
        heading: 'The middle ground: fund both, moderately',
        paragraphs: [
          'There is a hybrid answer, and it has a clear price. Splitting the budget between shooting and defense — the Two-Way Wing profile linked below — gives you a build with no hole opponents can target and no attribute opponents fear. Random-queue lineups tend to reward that shape over a full year of games; set-group lineups tend to reward the sharper spike. Take the spike only when criteria one and two point the same way.',
        ],
      },
      {
        heading: 'Turn the verdict into a direction',
        paragraphs: [
          'This page\u0027s default lands on the balanced profile: open the <a href="/nba-2k27/planner?position=SF&mode=Rec&priorities=Defense%2BShooting" class="text-primary underline">planner with the SF · Rec preset loaded</a> to see the direction and its trade-offs immediately. If your criteria resolved to defense-first, swap the priorities input to defense plus rebounding; if they resolved to shooting-first with a set group, run shooting plus playmaking and keep whichever trade-off list you can actually live with.',
        ],
      },
    ],
    directions: [
      {
        name: 'Two-Way Wing',
        slug: 'two-way-wing',
        angle: 'The hybrid answer — both priorities funded at a workable level, nothing spiking.',
      },
      {
        name: 'Defensive Anchor',
        slug: 'defensive-anchor',
        angle: 'Defense-first taken to the end of the line — paint control and the glass.',
      },
      {
        name: 'Shot-Creating Guard',
        slug: 'shot-creating-guard',
        angle: 'Shooting-first at full commitment — self-created offense, thin defense.',
      },
    ],
    decisionPoints: [
      {
        question: 'Do four other people already defend in your main games?',
        guidance:
          'Yes → shooting can go first without the lineup collapsing. No → defense first; it is the only fully self-contained investment.',
      },
      {
        question: 'If you could fund only one side for a year, which gap would you regret more?',
        guidance:
          'A porous defense → defense-first. A stroke you never developed → shooting-first, and budget the defensive minimum that hides your weak side.',
      },
    ],
    plannerPreset: { position: 'SF', mode: 'Rec', priorities: 'Defense+Shooting' },
    faq: [
      {
        q: 'Which should you pick first in NBA 2K27, shooting or defense?',
        a: 'Defense, in most contexts — it works on every possession without teammate cooperation. Shooting overtakes it only when a set group already carries the defensive load and the lineup needs spacing.',
      },
      {
        q: 'Is the shooting vs defense trade-off avoidable?',
        a: 'Not fully. The six-discipline budget forces the two priorities to compete, and the hybrid Two-Way Wing path softens the trade-off only by keeping both at a moderate level instead of an elite one.',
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
      'Every guard build eventually faces the scoring vs playmaking 2k27 question: are you the one who ends possessions, or the one who sets them up? NBA 2K27 lets you blur the line — but blurring it is itself a decision with a real cost.',
    sections: [
      {
        heading: 'One-line answer',
        paragraphs: [
          'The scoring vs playmaking 2k27 answer in one line: if your first instinct when a set breaks down is to hunt your own shot, go scoring-first (Shot-Creating Guard); if it is to create for whoever is open, go playmaking-first; and carry both jobs in one build — Scoring Playmaker — only if you genuinely do both at a high level, because defense is what usually pays for the blur.',
        ],
      },
      {
        heading: 'What scoring buys in 2K27 (traceable evidence)',
        paragraphs: [
          'Scoring-first means the offense starts and ends with your own shot. What is verifiable today comes from the official NBA 2K27 MyPLAYER Builder announcement: the six-discipline budget forces a choice, and concentrating it into shooting and ball handling is what generates self-created offense — the highest creation ceiling of the four directions and the profile Park rewards most.',
          'The honest cost: a scoring-first budget leaves almost nothing for defense, and the role shrinks when teammates stop feeding you. It is a narrow, ball-dependent identity — powerful if your shot is genuinely elite, punishing if it is not.',
        ],
      },
      {
        heading: 'What playmaking buys',
        paragraphs: [
          'Playmaking-first means you read the whole floor — who is open, when the help comes, where the weak side is — and the offense runs through your decisions. The builder supports this through the Playmaking discipline, and Badge Loadouts let you shift badge emphasis toward facilitation before tip-off.',
          'The trade-off flips the other way: a facilitator who cannot score is easy to ignore. Defenses that go under every screen and duck into the paint make passing harder for everyone, so a playmaking-first build still has to keep its shooting honest enough to be respected.',
        ],
      },
      {
        heading: 'Three questions that decide it for you',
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
            label: 'Q3 — Do you actually do both at a high level?',
            body: 'Yes → Scoring Playmaker. No → a single-responsibility direction turns the same budget into a higher ceiling.',
          },
        ],
      },
      {
        heading: 'Mode split: Rec vs Park vs Pro-Am',
        paragraphs: [
          'Park rewards scoring-first creation — self-generated offense is the currency. Rec with random teammates rewards value that survives without the ball, so weight the playmaking side — or a wing direction — higher. In Pro-Am, with a coach and set roles, your answer should follow the role the team assigns: a designated creator absorbs scoring-first costs, a secondary handler does not.',
        ],
      },
      {
        heading: 'Take your answer into the Planner',
        paragraphs: [
          'Reading settles the question; the planner turns it into a direction. Answer the three questions above, then open the <a href="/nba-2k27/planner?position=PG&mode=Rec&priorities=Shooting%2BPlaymaking" class="text-primary underline">Planner with the PG · Rec · Shooting + Playmaking preset</a> — enter your position, mode, and priorities, and the recommendation with its trade-offs appears below the tool. Change any input to test other directions; the preset is a starting point, not a locked answer. For the ball-dominance axis behind this choice, see <a href="/nba-2k27/decision/guard-vs-wing" class="text-primary underline">guard vs wing</a>.',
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
