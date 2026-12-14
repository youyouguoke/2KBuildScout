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
    'This expansion covers only what is unique to the paint anchor direction in NBA 2K27 — the interior defender who owns the restricted area, ends pick-and-rolls and turns misses into extra possessions. Everything else on this page (verified facts, evidence, uncertainty) applies to all directions.',
  sections: [
    {
      heading: 'What the paint anchor gives up on the perimeter',
      paragraphs: [
        'A 2k27 paint anchor is not a slightly slower two-way big — it is a specialist built around the restricted area. The two-way wing and the stretch defender spread their budget so they can survive a switch onto the perimeter; the anchor concentrates its budget so that nothing easy happens at the rim, every single possession.',
        'The honest cost is this: when the opponent plays five-out offense, you will be asked to guard space, and this build is not designed to win that fight. You give up on-ball perimeter defense, closeout speed and switchability in exchange for being the last line of defense your team never has to help. If your games are decided in the paint, this is the direction for you.',
      ],
    },
    {
      heading: 'Attributes the anchor must keep',
      bullets: [
        { label: 'Interior defense', body: 'The core of a paint anchor build 2k27. Blocks, vertical contests and the contests that force kick-outs all flow from this attribute — everything else in the build exists to keep it honest.' },
        { label: 'Rebounding', body: 'Ending a possession is the anchor\'s second job. Defensive rebounds cancel second chances; offensive rebounds create them. Do not shave this to buy offense.' },
        { label: 'Strength and enough finishing', body: 'You will absorb contact in the post and finish put-backs through it. You do not need a deep bag — you need the strength to hold position and the finishing to cash the looks the offense creates for you.' },
      ],
    },
    {
      heading: 'Badges: rim protection vs finishing',
      paragraphs: [
        'Take the rim protection group first: shot-blocking and contest badges, and the badges that keep your contests vertical instead of foul-prone. Those are the badges your role lives on every possession — a contest that does not end in free throws is worth more than any dunk package.',
        'Spend the remainder on finishing badges that reward catches near the rim: put-backs, contact finishes and standing dunks. Skip the ball-handling, shot-creation and deep shooting badges — they are the first things to cut when the budget tightens, and the best paint anchor build 2k27 does not miss them.',
      ],
    },
    {
      heading: 'When a stretch defender is the better pick',
      paragraphs: [
        'If your league or queue lives behind the three-point line — constant five-out spacing, bigs who only shoot — a pure anchor becomes a liability who gets dragged to the perimeter. A stretch defender keeps enough interior presence to protect the paint while carrying the mobility and closeout tools to survive out there.',
        'Be honest with yourself about the lineup you actually face. The anchor wins games where the ball goes inside; the stretch defender wins games where it never does. If you keep wishing you could switch onto guards, the anchor is the wrong specialist and the more mobile direction fits better.',
      ],
    },
    {
      heading: 'Load the anchor preset in the planner',
      paragraphs: [
        'The fastest way to apply this page is to open the site\'s own build planner with the anchor preset already loaded: Center position, Rec mode, defense and rebounding as priorities. The planner will rank the directions for that exact combination and show the anchor\'s attribute and badge trade-offs next to the alternatives, so you can confirm the direction before spending the budget.',
      ],
      cta: {
        href: '/nba-2k27/planner?position=C&mode=Rec&priorities=Defense%2BRebounding',
        label: 'Open the anchor preset in the planner',
        note: 'The planner runs the same recommendation logic used across the site; recommendations are directional, not guarantees.',
      },
    },
    {
      heading: 'Mistakes that turn an anchor into a slow wing',
      bullets: [
        { label: 'Trading interior defense for shooting', body: 'The moment you shave the rim protection core to buy a jump shot, you are no longer an anchor — you are a big who cannot protect the rim or create off the dribble. The defense budget is the build.' },
        { label: 'Skipping strength and physicals', body: 'A light anchor gets backed down and boxed out, which erases the whole reason the build exists. Hold your position before you chase anything else.' },
        { label: 'Chasing blocks instead of contests', body: 'Leaping for every shot inflates your highlight reel and sends you to the bench with fouls. The anchor\'s job is to make shots hard; blocks are a bonus, not the plan.' },
        { label: 'Building for perimeter offense anyway', body: 'If you keep sneaking handle and shot-creation badges into the build, what you actually want is a stretch defender or two-way wing. Build that instead and be honest about the trade-off.' },
      ],
    },
  ],
};
