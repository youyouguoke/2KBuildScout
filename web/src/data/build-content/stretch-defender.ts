// Per-direction expansion content for /nba-2k27/builds/stretch-defender.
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
  slug: 'stretch-defender',
  intro:
    'Short version: a stretch defender 2k27 build wins Rec games by guarding the tougher wing assignment while keeping the floor spaced — the stretch-four skill set applied on the wing. The five sections below tell you when to pick the stretch defender, one checked Rec lineup example, what happens if the shot is not reliable, the planner preset for this direction, and which numbers we still cannot verify. We publish nothing we cannot source.',
  sections: [
    {
      heading: 'When to pick Stretch Defender',
      paragraphs: [
        'Pick the stretch defender direction when your Rec games are decided by spacing and matchup defense at the same time: you want to stand in the corner as a shooting threat defenses must respect, and you also want to take the opposing wing or stretch four on the other end. A stretch defender build 2k27 fits players who rank Defense and Shooting as their top two priorities and accept that neither becomes the extreme version of a pure specialist.',
        'The honest flip side: if you want elite rim protection or elite self-created offense, this is not your direction — the Defensive Anchor or a scoring guard fits better. The stretch defender is the defense-first wing that refuses to stop shooting. The moment the shooting floor disappears from the build, you are no longer building this direction.',
      ],
    },
    {
      heading: 'One checked Rec lineup',
      bullets: [
        {
          label: 'Checked example (sourced)',
          body: 'A five-out Rec lineup that already has a rim-running big and a ball-dominant guard: the stretch defender lines up as the de facto stretch four, spacing from the corner while picking up the tougher wing assignment on defense. The sourced basis is the official NBA 2K27 MyPLAYER Builder announcement linked under Supporting Evidence below — its six-discipline budget is why Defense plus Shooting is exactly the pairing this direction keeps, and its badge and Synergy system is what lets one player hold a wing assignment from a four spot. No attribute numbers are attached to this example because the source publishes none.',
        },
        {
          label: 'Planner input',
          body: 'Position: SF. Mode: Rec. Priorities: Defense + Shooting — the exact preset handed to the planner in the "Planner preset for this direction" section below.',
        },
        {
          label: 'How to read it',
          body: 'If the planner returns a defense-only direction for your input instead, your real first priority is defense without a shooting floor — a different direction, and the planner is telling you so. That is a useful answer, not a failure.',
        },
      ],
    },
    {
      heading: 'If the shot is not reliable',
      paragraphs: [
        'The stretch defender direction is defined by the shot staying honest. If your catch-and-shoot is not reliable, defenses stop guarding you beyond the arc, helpers sag into the paint, and the spacing value that justifies the direction disappears — what is left is a wing defender without a floor role, which is a different build with a different trade-off.',
        'Be honest about this before committing. If you already know you do not want to keep shooting, the defense-first directions on this site describe that player better. The planner preset below will surface this too: if the shooting part of your priorities is not real, the recommendation logic stops pointing here.',
      ],
    },
    {
      heading: 'Related direction: the Two-Way Lock',
      paragraphs: [
        'If your priorities lean even harder toward defense — you want to shadow the opponent\u2019s best perimeter player every possession rather than split the budget between wing defense and corner spacing — the closer specialist is the Two-Way Lock. That direction concentrates the budget so one job is elite: stopping the other team\u2019s best player. Compare the trade-offs before committing, because the same six-discipline budget funds both directions differently.',
      ],
      cta: {
        href: '/nba-2k27/builds/two-way-lock',
        label: 'Read the Two-Way Lock direction guide',
        note: 'The defense-first specialist: perimeter lockdown first, just enough shooting to stay on the floor.',
      },
    },
    {
      heading: 'Planner preset for this direction',
      paragraphs: [
        'This section hands you the working preset, not just a button. The preset is already filled with the stretch defender direction: position SF, mode Rec, priorities Defense + Shooting (preset id: stretch-defender). Opening the planner with it runs the recommendation automatically and renders the result below the tool — the recommended direction with its confidence label, verification status, strengths, and trade-offs spelled out. The three inputs stay visible on a 320 × 568 screen and on desktop, and you can change any answer to test other directions.',
      ],
      bullets: [
        {
          label: 'What is filled in',
          body: 'Position SF · Mode Rec · Priorities Defense + Shooting. These are the same values the site\u2019s recommendation API accepts for the stretch-defender preset, so the link and the tool cannot drift apart.',
        },
        {
          label: 'What you get back',
          body: 'The direction card below the tool shows its confidence chip next to the strengths and trade-offs, so the取舍 is visible before you commit. If your selections are not an exact rule match, the planner returns the Closest Direction with an explanation of what you prioritized instead of a blank result.',
        },
        {
          label: 'How to change it',
          body: 'The preset is a starting point, not a locked answer. Change the mode to Park or swap a priority, and the recommendation re-runs against the same researched directions.',
        },
      ],
      cta: {
        href: '/nba-2k27/planner?preset=stretch-defender&position=SF&mode=Rec&priorities=defense,shooting',
        label: 'Open the stretch defender preset in the planner',
        note: 'Free to use. Results are directional references with confidence labels, not guarantees — change the preset inputs to compare other directions.',
      },
    },
    {
      heading: 'Numbers we still cannot verify',
      paragraphs: [
        'We do not publish exact attribute thresholds, badge requirements, animation requirements, or optimal distributions for the stretch defender direction, because no verifiable source states them yet. The official builder announcement verifies the six-discipline budget and the badge and Synergy system — the structure this page reasons from — but it does not state how far each discipline must be pushed.',
        'That gap stays labeled rather than filled. As hands-on testing data arrives, the Supporting Evidence list below is where updates land first; this page will not quietly grow numbers it cannot trace.',
      ],
    },
  ],
};
