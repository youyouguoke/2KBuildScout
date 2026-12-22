// Per-direction expansion content for /nba-2k27/builds/stretch-defender.
// Rendered by web/src/pages/nba-2k27/builds/[...slug].astro when the module's
// exported `content.slug` matches the page slug. No prices, no paywalls.
// The planner CTA deep-links the runnable preset registered in
// web/src/lib/planner.ts (PLANNER_PRESETS['stretch-defender']) so the link
// and the planner stay in sync from one source of truth.

import { PLANNER_PRESETS } from '../../lib/planner';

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

const preset = PLANNER_PRESETS['stretch-defender'];

export const content: BuildContent = {
  slug: 'stretch-defender',
  intro:
    'Short version: a stretch defender is the stretch-four direction in NBA 2K27 Rec — a power forward who spaces the floor and still carries a defensive assignment. The five sections below cover when to pick it, a sourced Rec lineup example, the honest cost if the shot does not hold up, a planner preset you can run yourself, and the numbers we still cannot verify.',
  sections: [
    {
      heading: 'When to pick Stretch Defender',
      paragraphs: [
        'Pick the stretch defender direction when your Rec lineup needs spacing from the power forward spot but cannot afford to drop a defensive job: you hit open looks often enough that defenses must guard you, you take the forward assignment a pure rim protector cannot chase, and somebody else already owns the paint and the glass. That two-job ask is exactly what the stretch four means here — shooting and defense sharing one build budget, neither one elite.',
        'It is the wrong pick if you want to run the offense (the Scoring Playmaker direction covers that) or to be the sole rim protector and rebounder (that is the researched defensive anchor direction). A stretch defender trades an elite version of either job for an adequate version of both.',
      ],
    },
    {
      heading: 'One checked Rec lineup',
      paragraphs: [
        'Sourced example first (2K Newsroom, the official NBA 2K27 MyPLAYER Builder announcement of August 18, 2026, linked under Supporting Evidence below): in a Rec lineup built around this direction, the stretch defender starts at power forward, spaces the corner and short corner so the lane stays open for the center, and takes the opposing forward so the anchor can stay home; the center owns rim protection and defensive rebounds; the guards handle creation and finish the catch-and-shoot looks the spacing produces.',
        'That example is role-level and sourced only to the official builder mechanics — the six-discipline budget, Badge Loadouts, and the Synergy System named in that announcement. It is not an attribute template: this page publishes no attribute numbers for any lineup, because none of them are traceable to a verifiable source yet.',
      ],
    },
    {
      heading: 'If the shot is not reliable',
      paragraphs: [
        'The direction only works while defenses respect the shooting investment. If the shot does not hold up, a stretch four collapses into a tweener big: not enough spacing to open the lane, and a defensive budget already shaved to pay for the shooting — so the build stops delivering either job.',
        'That is the structural cost, not a tuning mistake: the shooting spend has to come out of defense, rebounding, finishing, or physical tools. Be honest about your shot before committing; the planner preset below exists precisely to show this trade-off next to the alternatives.',
      ],
    },
    {
      heading: 'Planner preset for this direction',
      paragraphs: [
        'The site\'s own Build Planner carries a runnable preset for this direction: Position PF, Mode Rec, Priorities Shooting + Defense. Opening it fills those three answers and runs the same recommendation logic used across the site. For that combination the planner returns a Closest Direction result for the stretch defender with the confidence tradeoff spelled out next to the tool — why the direction fits (floor spacing plus a kept defensive job) and what you give up (a pure interior big and a pure shooter, because shooting and defense share the build), labeled low confidence because attribute ratings and badge counts for this direction stay unverified. The result renders below the tool, the inputs stay visible on a 320 × 568 screen and on desktop, and you can change any answer to compare other directions.',
      ],
      cta: {
        href: preset.deepLink,
        label: 'Open the planner with the stretch-defender preset',
        note: 'Free to use. You get the direction with its confidence and trade-offs, not a guarantee; change the preset inputs to test other directions.',
      },
    },
    {
      heading: 'Numbers we still cannot verify',
      paragraphs: [
        'We do not publish attribute ratings, badge requirements, or height and wingspan thresholds for the stretch defender direction, because none of them can be traced to a verifiable source yet. What is verifiable today is the builder structure itself — the six-discipline budget, Badge Loadouts, and the Synergy System described in the official 2K Newsroom announcement linked under Supporting Evidence.',
        'When independent testing data lands, this section will gain sourced numbers or stay empty. It will not be filled with estimates, so treat any attribute figure for this direction that you see elsewhere as unverified until it appears here with a source.',
      ],
    },
  ],
};
