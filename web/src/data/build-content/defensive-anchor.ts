// Per-direction expansion content for /nba-2k27/builds/defensive-anchor.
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
  slug: 'defensive-anchor',
  intro:
    'Short version: a defensive anchor 2k27 build wins Rec games by converting defense and rebounds into extra possessions — the nine sections below tell you when to anchor the paint, what to cut, and how to verify the direction in the Build Planner. All numbers on this page stay traceable; we publish nothing we cannot source.',
  sections: [
    {
      heading: 'Answer first: when to anchor the Rec paint',
      paragraphs: [
        'One-line answer: anchor the Rec paint when your games are decided at the rim and on the glass — you want to protect the basket, own defensive rebounds, and win contact possessions instead of creating shots. A center anchor build 2k27 fits players who rank Defense and Rebounding as their top two priorities and accept a narrow offensive role.',
        'The honest flip side: if you need self-created shots, perimeter gravity, or end-of-play ownership, this is not your direction — the Two-Way Wing or a scoring guard fits better. Forcing offense budget into an anchor build 2k27 produces a big who neither protects the rim nor scores.',
      ],
    },
    {
      heading: 'Defensive Anchor vs Paint Anchor vs Two-Way Wing',
      paragraphs: [
        'The Defensive Anchor direction on this page and the Paint Anchor direction share the same defensive-first skeleton: interior protection and defensive rebounding above everything else. They differ in wrapper and context — Paint Anchor is the pure five-out-averse big in Pro-Am-shaped lineups, while Defensive Anchor describes the same identity in Rec, where role width and rotation habits matter more.',
        'The Two-Way Wing is the boundary case: one tier less rim protection, traded back for perimeter switching and catch-and-shoot value. If your first priority is shooting rather than defense, the planner will usually return the wing for your inputs — that result is the answer, not a failure. The quick test: if you would rather erase an opponent possession than create one, the anchor side of the split is yours.',
      ],
    },
    {
      heading: 'Priority order that survives patch changes',
      paragraphs: [
        'Patch notes move thresholds; they rarely move roles. Under the official six-discipline builder, the order below is structural, so it outlives number tweaks — this is what makes a defensive anchor 2k27 build patch-resistant.',
      ],
      bullets: [
        { label: '1. Interior Defense', body: 'Vertical contests, blocks, and forced passes all flow from this discipline. It is the reason a center anchor build 2k27 exists, and every other allocation serves it.' },
        { label: '2. Rebounding', body: 'One defensive rebound erases an entire opponent possession; one offensive rebound is a free second chance. It is the only channel that converts defense into possession, so it is the last place to cut.' },
        { label: '3. Strength and physicals', body: 'You must hold boxes, absorb contact, and win verticality. Physicals are budgeted separately from attributes in the 2K27 builder, which makes them the cheapest reliable upgrade on an anchor build 2k27.' },
        { label: '4. Just enough finishing', body: 'Putbacks and dump-offs only need to stay honest enough that defenses keep a body on you. Exact thresholds are not published here because we do not publish numbers we cannot trace to a source.' },
      ],
    },
    {
      heading: 'Solo queue vs teamed Rec: what changes',
      paragraphs: [
        'In solo queue, nobody rotates behind you, so rim protection and defensive rebounding become even more valuable — stops and boards belong entirely to you and no teammate has to finish them. The same priority order holds, but expect fewer touches and judge your games by stops and boards, not points.',
        'In a teamed Rec game, the anchor compounds: a coordinated five knows you protect its mistakes, spaces around your lack of shooting, and lets you screen, lob, and set the defense. What changes is the offensive wrapper, not the defensive core. If your squad actually needs you to create, be honest — the wing directions fit that lineup better than forcing an anchor into it.',
      ],
    },
    {
      heading: 'Pro-Am context: the pure-big wrapper (merged from the Paint Anchor direction)',
      paragraphs: [
        'In Pro-Am, a paint anchor is the cleanest pro am center build 2k27: a coordinated five knows the anchor protects its mistakes, spaces the floor around it, and lets it screen and lob on offense. The role compounds because teammates fill the weaknesses the anchor deliberately has. This subsection preserves the Pro-Am guidance from the Paint Anchor direction page, which now redirects here — the pure-big wrapper shares this direction\u2019s defensive skeleton.',
        'The Pro-Am weighting is the mirror of the solo Rec section above: coordination that does not exist solo is guaranteed in Pro-Am, so the same priority order holds while the offensive wrapper changes. If your five runs through a coach and fixed roles, judge this direction by stops, boards, and the lobs and putbacks your spacing unlocks — not by usage.',
      ],
    },
    {
      heading: 'Checked example: planner input and output',
      paragraphs: [
        'Here is a real run through the site\u2019s three-question Build Planner, checked against the recommendation logic the planner links to, so you can reproduce it exactly.',
      ],
      bullets: [
        { label: 'Planner input', body: 'Position: C. Mode: Rec. Priorities: Defense + Rebounding. (The preset links on this page load exactly this input.)' },
        { label: 'Planner output', body: 'Result type: Exact Recommendation — Defensive Anchor (this page\u2019s direction), shown as a card under the tool with the who-it-is-for summary, strengths (rim protection, defensive rebounding, contact durability), and trade-offs (no perimeter threat, minimal self-creation, lowest offensive usage of the four directions).' },
        { label: 'How to read it', body: 'If the same input returns Two-Way Wing instead, your real first priority is shooting, not defense — the planner is telling you this page\u2019s direction is not yours, which is a useful answer too.' },
      ],
    },
    {
      heading: 'FAQ',
      bullets: [
        { label: 'Is a defensive anchor build good in NBA 2K27 Rec?', body: 'Yes, in paint-decided games: it converts defense and rebounding into wins on every possession regardless of teammates. It is weakest when opponents space you out and force switches.' },
        { label: 'Does an anchor build 2k27 work in Park / 3v3?', body: 'Only as a role player. Small-sided play rewards switching and spacing, so pure anchors get targeted; a Two-Way Wing handles 3v3 better.' },
        { label: 'What are the exact attribute thresholds for a center anchor build 2k27?', body: 'We do not publish numbers we cannot trace. The official builder mechanics are documented on the page, and thresholds update as testing data arrives.' },
        { label: 'Do patches change the defensive anchor direction?', body: 'Patches move numbers, not roles. Rim protection and rebounding stay the two things only this direction guarantees; re-run the planner after major patches to confirm the recommendation still holds.' },
      ],
    },
    {
      heading: 'Open the Planner with this direction',
      paragraphs: [
        'You have read the conclusion and the trade-offs — now turn them into your own build direction. The preset below loads the Build Planner with Position C, Mode Rec, and Priorities Defense + Rebounding already filled in, so the defensive anchor recommendation (or the alternative that exposes your real priorities) appears immediately below the tool, with its strengths and trade-offs spelled out. The inputs stay visible on a 320 \u00d7 568 screen and on desktop, and you can change any of the three answers to test other directions.',
      ],
      cta: {
        href: '/nba-2k27/planner?position=C&mode=Rec&priorities=Defense%2BRebounding',
        label: 'Open the Build Planner with this defensive anchor preset',
        note: 'Free to use. Results are directional references, not guarantees — change the preset inputs to compare other directions.',
      },
    },
    {
      heading: 'Related directions and decisions',
      bullets: [
        { label: 'Undecided between defense and shooting', body: 'Read the shooting vs defense decision guide — it is the sharpest boundary between this direction and the wing directions that keep a shot.' },
        { label: 'Want paint presence in Pro-Am-shaped lineups', body: 'The Pro-Am context subsection above covers the pure-big wrapper and team context that used to live on the Paint Anchor direction page, now merged into this one.' },
        { label: 'Choosing for solo Rec', body: 'The best build direction for solo Rec guide compares this direction against teammate-proof options for solo queue.' },
        { label: 'From direction to numbers', body: 'The NBA 2K27 center build guide turns the anchor trade-offs into height, wingspan, and attribute allocations.' },
      ],
    },
  ],
};
