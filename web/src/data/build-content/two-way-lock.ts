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
  slug: 'two-way-lock',
  intro:
    'This expansion covers only what is unique to the two way lock direction in NBA 2K27 — the perimeter defender who guards the opponent\'s best player and still makes the offense honest. Everything else on this page (verified facts, evidence, uncertainty) applies to all directions.',
  sections: [
    {
      heading: 'Where the lock beats the two-way wing',
      paragraphs: [
        'A 2k27 two way lock is not a balanced wing with the offense turned down — it is a specialist. The two-way wing spreads its budget so nothing has a hole; the lock concentrates it so one job is elite: stopping the other team\'s best perimeter player every single possession. If you judge your games by how uncomfortable you made your matchup, this is the direction for you.',
        'The honest comparison is this: the wing fits any lineup, while the lock decides any matchup. In solo queue, where nobody else will chase the opponent\'s creator around screens, the lock\'s value is the most teammate-proof currency on the perimeter.',
      ],
    },
    {
      heading: 'Attributes the lock cannot drop',
      bullets: [
        { label: 'Perimeter defense', body: 'The core of a two way lock build 2k27. Everything else in the build exists to keep this attribute honest — steals, contests, and staying in front all flow from it.' },
        { label: 'Lateral quickness and physicals', body: 'You will fight through screens and switch onto bigger players. Speed with the ball matters less; moving without it matters most.' },
        { label: 'Enough shooting to be guarded', body: 'A lock who shoots zero becomes a helper magnet and loses minutes. Keep the catch-and-shoot honest so defenses cannot ignore you.' },
      ],
    },
    {
      heading: 'Badges to take and badges to skip',
      paragraphs: [
        'Take the defensive badge group first: on-ball containment, chase-down and contest badges, and the badges that keep you attached through contact. Those are the badges your role lives on every possession.',
        'Spend the remainder on catch-and-shoot badges — the ones that reward open looks rather than self-created ones. Skip the iso creation, deep shooting off the dribble, and dunk packages: they are the first things to cut when the budget tightens, and the best two way lock build 2k27 does not miss them.',
      ],
    },
    {
      heading: 'Solo queue vs full squads as a lock',
      paragraphs: [
        'In solo queue, the lock is one of the safest picks in the game. Stops belong entirely to you: a forced miss or a steal is value no teammate has to finish for you. Nobody covers for a light defender in random lineups — and you are the opposite of a light defender.',
        'In a full squad, the lock becomes a role player with a clear job: take the hardest assignment, space the corner, hit the open shot. That is valuable, but be honest with yourself — if your squad needs you to create offense, the lock is the wrong specialist and a two-way wing or scoring direction fits better.',
      ],
    },
    {
      heading: 'Load the lock preset in the planner',
      paragraphs: [
        'The fastest way to apply this page is to open the site\'s own build planner with the lock preset already loaded: perimeter position, Rec mode, defense and shooting as priorities. The planner will rank the directions for that exact combination and show the lock\'s attribute and badge trade-offs next to the alternatives, so you can confirm the direction before spending the budget.',
      ],
      cta: {
        href: '/nba-2k27/planner?position=SG&mode=Rec&priorities=Defense%2BShooting',
        label: 'Open the lock preset in the planner',
        note: 'The planner runs the same recommendation logic used across the site; recommendations are directional, not guarantees.',
      },
    },
    {
      heading: 'Mistakes that turn a lock into a spot-up wing',
      bullets: [
        { label: 'Trading defense for shooting', body: 'The moment you shave the defensive core to buy more offense, you are no longer a lock — you are a wing who cannot guard anyone. The defense budget is the build.' },
        { label: 'Skipping the shooting floor entirely', body: 'The opposite failure: a pure defender who gets ignored on offense. Keep the catch-and-shoot honest so you stay on the floor to do your job.' },
        { label: 'Chasing steals instead of stops', body: 'Reach-in attempts and gambles inflate your highlight reel and deflate your value. The lock\'s job is containment first, steals as a bonus.' },
        { label: 'Building for iso offense anyway', body: 'If you keep sneaking handle and shot-creation badges into the build, what you actually want is a shot-creating guard. Build that instead and be honest about the trade-off.' },
      ],
    },
    {
      heading: 'Related direction: the stretch defender',
      paragraphs: [
        'If you want the same defense-first wing identity but would rather keep a spaced floor as a shooting threat instead of shadowing the opponent\'s best player, the neighboring direction is the stretch defender — it guards a tough wing assignment while staying respected in the corner. Read the trade-off side by side before you commit the budget.',
      ],
      cta: {
        href: '/nba-2k27/builds/stretch-defender',
        label: 'See the stretch defender direction',
        note: 'Same defense-and-shooting priorities, a different role shape — compare the two directions\' trade-offs directly.',
      },
    },
  ],
};
