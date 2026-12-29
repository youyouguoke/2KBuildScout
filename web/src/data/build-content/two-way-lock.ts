// Per-direction expansion content for /nba-2k27/builds/<slug>.
// Rendered by web/src/pages/nba-2k27/builds/[...slug].astro when the module's
// exported `content.slug` matches the page slug. No prices, no paywalls.
//
// Content note: strat-2026-12-29-81358717
// Duplicate subheadings shared with stretch-defender were removed. Lock-specific
// facts and the existing editable two-way lock preset remain. URL and title unchanged.

export interface BuildContentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: { label: string; body: string }[];
  cta?: { href: string; label: string; note: string };
}

export interface BuildContent {
  slug: string;
  intro: string;
  /** Editorial content note. Not rendered as a visitor heading. */
  note?: string;
  sections: BuildContentSection[];
}

export const content: BuildContent = {
  slug: 'two-way-lock',
  note: 'strat-2026-12-29-81358717',
  intro:
    'This expansion covers only what is unique to the two way lock direction in NBA 2K27 — the perimeter defender who guards the opponent\'s best player and still makes the offense honest. A two-way lock is a specialist, not a balanced wing with the offense turned down. Everything else on this page (verified facts, evidence, uncertainty) applies to all directions.',
  sections: [
    {
      heading: '双向锁适合什么打法',
      paragraphs: [
        'Pick the two way lock when you judge your games by how uncomfortable you made your matchup. The two-way lock is not a balanced wing with the offense turned down — it concentrates the budget so one job is elite: stopping the other team\'s best perimeter player every single possession. The two-way wing spreads its budget so nothing has a hole; the lock does not.',
        'The honest comparison is this: the wing fits any lineup, while the lock decides any matchup. In solo queue, where nobody else will chase the opponent\'s creator around screens, the two way lock\'s value is the most teammate-proof currency on the perimeter. Stops belong entirely to you. A forced miss or a steal is value no teammate has to finish, and nobody covers for a light defender in random lineups.',
        'In a full squad, the two-way lock becomes a role player with a clear job: take the hardest assignment, space the corner, and hit the open shot. That is valuable, but be honest with yourself — if your squad needs you to create offense, the lock is the wrong specialist and a two-way wing or scoring direction fits better.',
      ],
    },
    {
      heading: '页上已有预设怎么落到这个方向',
      paragraphs: [
        'The preset already on this page is the editable example, and it is the one the planner already loads for this direction: perimeter position (SG), Rec mode, priorities Defense + Shooting. It is not a new attribute table. Those three answers are how the on-site two-way lock preset lands here — a perimeter defender in 5v5 whose first priority is defense and whose shooting exists so the defense cannot ignore him.',
        'Treat it as a starting point you can edit, not a locked answer. Change the mode or swap a priority and the planner re-runs the same recommendation logic against the researched directions, with this direction\'s trade-offs beside the alternatives. No attribute numbers are attached, because no verifiable source states them.',
      ],
    },
    {
      heading: '你多得到的防守专精',
      paragraphs: [
        'What you gain is defensive specialization: the two way lock build 2k27 is built to stay in front of the best perimeter player, contest without gambling, and still be on the floor for the next possession. That concentration is the point. It is not a published attribute target.',
      ],
      bullets: [
        {
          label: 'Perimeter defense',
          body: 'The core of a two way lock build 2k27. Everything else in the build exists to keep this attribute honest — steals, contests, and staying in front all flow from it.',
        },
        {
          label: 'Lateral quickness and physicals',
          body: 'You will fight through screens and switch onto bigger players. Speed with the ball matters less; moving without it matters most.',
        },
        {
          label: 'Defensive badges first',
          body: 'Take on-ball containment, chase-down and contest badges, and the badges that keep you attached through contact. Those are the badges your role lives on every possession.',
        },
        {
          label: 'Stops before steals',
          body: 'Reach-in attempts and gambles inflate your highlight reel and deflate your value. The lock\'s job is containment first, steals as a bonus.',
        },
      ],
    },
    {
      heading: '你放弃的投射与组织',
      paragraphs: [
        'You give up self-creation and playmaking, not every shot. A lock who shoots zero becomes a helper magnet and loses minutes, so the catch-and-shoot has to stay honest enough that defenses cannot ignore you. Spend what remains on catch-and-shoot badges that reward open looks rather than self-created ones.',
        'Iso creation, deep shooting off the dribble, and dunk packages are the first things to cut when the budget tightens, and the best two way lock build 2k27 does not miss them. Playmaking — the extra pass, the action you initiate — is someone else\'s job in this direction. If you keep sneaking handle and shot-creation badges into the build, what you actually want is a shot-creating guard. Build that instead and be honest about the trade-off.',
      ],
      bullets: [
        {
          label: 'Trading defense for shooting',
          body: 'The moment you shave the defensive core to buy more offense, you are no longer a lock — you are a wing who cannot guard anyone. The defense budget is the build.',
        },
        {
          label: 'Skipping the shooting floor entirely',
          body: 'The opposite failure: a pure defender who gets ignored on offense. Keep the catch-and-shoot honest so you stay on the floor to do your job.',
        },
        {
          label: 'Chasing steals instead of stops',
          body: 'Gambling for the highlight is not the specialization you paid for. Containment is the job; the steal is a bonus.',
        },
        {
          label: 'Building for iso offense anyway',
          body: 'Handle and shot-creation badges smuggled into the build mean you wanted a creator. That is a different direction, with a different cost.',
        },
      ],
    },
    {
      heading: '和拉伸防守差在哪',
      paragraphs: [
        'If you want the same defense-first wing identity but would rather keep a spaced floor as a shooting threat instead of shadowing the opponent\'s best player, the neighboring direction is the stretch defender — it guards a tough wing assignment while staying respected in the corner.',
        'Same defense-and-shooting priorities, a different role shape. The stretch defender splits the budget between wing defense and corner spacing. The two-way lock concentrates it so one job is elite: stopping the other team\'s best perimeter player. Read the trade-off side by side before you commit the budget.',
      ],
      cta: {
        href: '/nba-2k27/builds/stretch-defender',
        label: 'See the stretch defender direction',
        note: 'Same defense-and-shooting priorities, a different role shape — compare the two directions\' trade-offs directly.',
      },
    },
    {
      heading: '用这个方向打开规划器',
      paragraphs: [
        '用本站规划器里已有的双向锁预设，看清收益和代价后再进入工具。',
        'Use the two-way lock preset already on this site: see the defensive specialization you gain and the shooting and playmaking you give up, then open the planner with that editable example loaded. The link is the existing preset — SG, Rec, Defense + Shooting — not a new attribute build. The planner runs the same recommendation logic used across the site and shows the lock\'s trade-offs next to the alternatives. You can change any answer after you arrive. Recommendations are directional, not guarantees.',
      ],
      cta: {
        href: '/nba-2k27/planner?position=SG&mode=Rec&priorities=Defense%2BShooting',
        label: 'Open the lock preset in the planner',
        note: 'The planner runs the same recommendation logic used across the site; recommendations are directional, not guarantees.',
      },
    },
  ],
};
