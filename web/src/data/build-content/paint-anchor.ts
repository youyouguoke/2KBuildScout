// Per-direction expansion content for /nba-2k27/builds/paint-anchor.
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
    'This page covers only the Paint Anchor direction in NBA 2K27 — when a paint anchor 2k27 build is the right call, which attribute priorities survive patch changes, what it gives up on spacing and switches, and how to turn the answer into a concrete build with the Build Planner. The verified mechanics, evidence, and confidence data below the guide apply to every direction.',
  sections: [
    {
      heading: 'Answer first: when a Paint Anchor is the right direction',
      paragraphs: [
        'One-line answer: a paint anchor build 2k27 is the right direction when your games are decided in the paint — you want to protect the rim, own defensive rebounds, and win contact possessions instead of creating shots. It fits centers and five-out-averse bigs who rank Defense and Rebounding as their top two priorities and accept a narrow offensive role.',
        'The honest flip side: if you want self-created shots, perimeter gravity, or end-of-play ownership, this is not your direction — look at the Two-Way Wing or a scoring guard instead. Forcing offensive budget into a paint anchor produces a big who neither protects the rim nor scores.',
      ],
    },
    {
      heading: 'Attribute priorities that survive patch changes',
      paragraphs: [
        'Patch notes move thresholds; they rarely move roles. The priority order below is structural under the official six-discipline builder, so it outlives number tweaks.',
      ],
      bullets: [
        { label: '1. Interior Defense', body: 'Vertical contests, blocks, and forced passes all flow from this discipline — it is the reason a rebounding center 2k27 exists, and every other allocation serves it.' },
        { label: '2. Rebounding', body: 'One defensive rebound erases an entire opponent possession; one offensive rebound is a free second chance. This is the only channel that converts defense into possession, so it is the last place to cut.' },
        { label: '3. Strength and physicals', body: 'You must hold boxes, absorb contact, and win verticality. Physicals are budgeted separately from attributes in the 2K27 builder, which makes them the cheapest reliable upgrade on a paint anchor.' },
        { label: '4. Just enough finishing', body: 'Putbacks and dump-offs only need to stay honest enough that defenses must keep a body on you. We publish no numbers we cannot trace to a source — exact thresholds stay on the evidence below.' },
      ],
    },
    {
      heading: 'Pro-Am team context vs solo queue',
      paragraphs: [
        'In Pro-Am, a paint anchor is the cleanest pro am center build 2k27: a coordinated five knows the anchor protects its mistakes, spaces the floor around it, and lets it screen and lob on offense. The role compounds because teammates fill the weaknesses the anchor deliberately has.',
        'Solo Rec and solo queue flip the weighting: nobody rotates behind you, so rim protection and defensive rebounding become even more valuable, while any coordination-dependent offense disappears. The same priority order holds, but expect fewer touches and judge your games by stops and boards, not points. If you mostly queue alone, the best build direction for solo Rec guide ranks this direction against teammate-proof alternatives.',
      ],
    },
    {
      heading: 'Trade-offs with counterplay: spacing, switches',
      paragraphs: [
        'Opponents counter a paint anchor with spacing: five-out lineups drag you to the perimeter, where you can neither chase guards nor answer with shooting. Expect the hockey pass — the ball swings to the weak corner the moment you hint at helping.',
        'The second counter is switching. Once the offense forces a switch, every possession becomes a guard attacking you off the dribble in space. Your counterplay budget is the physicals line above: enough speed and lateral mobility to survive one switch per possession, and discipline to drop rather than gamble. Accepting these two concessions — no perimeter answer, limited switch survival — is the cost of owning the paint.',
      ],
    },
    {
      heading: 'Build shape and badge pairing, per the 3 cited sources',
      paragraphs: [
        'The build shape follows the priority order: maximum height and wingspan the position allows, the attribute budget concentrated in interior defense and rebounding, physicals covering strength first, and finishing kept at a functional floor. The three cited sources below on this page (the official MyPLAYER Builder announcement plus two independent creator breakdowns) agree on the skeleton and diverge only on exact thresholds, which we leave to the evidence section.',
      ],
      bullets: [
        { label: 'Badge group 1 — rim protection', body: 'Take the interior-defense badge tokens first; the official builder announcement confirms badges are organized through Badge Loadouts and Synergy, so load defensive emphasis before tip-off.' },
        { label: 'Badge group 2 — glass work', body: 'Rebounding badges convert position into possession. Both creator sources treat these as non-negotiable for any paint anchor build 2k27.' },
        { label: 'Badge group 3 — finishing floor', body: 'One or two putback/dunk badges keep help defense honest. This is where the budget ends — deep shooting badges belong to wing directions, not to a rebounding center 2k27.' },
      ],
    },
    {
      heading: 'Checked example: a planner input and its output for a paint anchor',
      paragraphs: [
        'Here is a real run through the site\u2019s three-question Build Planner, checked against the recommendation logic this page links to.',
      ],
      bullets: [
        { label: 'Planner input', body: 'Position: C. Mode: Rec. Priorities: Defense + Rebounding. (Open the preset link in the final section to load exactly this input.)' },
        { label: 'Planner output', body: 'Result type: Exact Recommendation — Defensive Anchor (the Paint Anchor direction on this page), with the card\u2019s who-it-is-for summary, strengths (rim protection, defensive rebounding, contact durability), and trade-offs (no perimeter threat, minimal self-creation, lowest offensive usage of the four directions) listed under the tool.' },
        { label: 'How to read it', body: 'If the same input returns Two-Way Wing instead, your real first priority is shooting, not defense — that result is the planner telling you this page\u2019s direction is not yours, which is a useful answer too.' },
      ],
    },
    {
      heading: 'FAQ',
      bullets: [
        { label: 'Is a paint anchor build good in NBA 2K27?', body: 'Yes, in paint-decided games: it converts defense and rebounding into wins on every possession regardless of teammates. It is weakest when opponents space and switch you out of the game.' },
        { label: 'Can a paint anchor work in Park / 3v3?', body: 'Only as a role player. Small-sided play rewards switching and spacing, so pure anchors get targeted; a Two-Way Wing handles 3v3 better.' },
        { label: 'What are the exact attribute thresholds for a paint anchor 2k27 build?', body: 'We do not publish numbers we cannot trace. The official builder mechanics are documented in the evidence below, and thresholds are updated as testing data arrives.' },
        { label: 'Does a patch change the paint anchor direction?', body: 'Patches move numbers, not roles. Rim protection and rebounding stay the two things only this direction guarantees; re-run the planner after major patches to confirm the recommendation still holds.' },
      ],
    },
    {
      heading: 'Open the Planner with this direction',
      paragraphs: [
        'You have read the conclusion and the trade-offs — now turn them into your own build direction. The preset below loads the Build Planner with Position C, Mode Rec, and Priorities Defense + Rebounding already filled in, so the paint anchor recommendation (or the alternative that exposes your real priorities) appears immediately, with its strengths and trade-offs spelled out below the tool. The inputs stay visible on a 320 × 568 screen and on desktop, and you can change any of the three answers to test other directions.',
      ],
      cta: {
        href: '/nba-2k27/planner?position=C&mode=Rec&priorities=Defense%2BRebounding',
        label: 'Open the Build Planner with this paint anchor preset',
        note: 'Free to use. Results are directional references, not guarantees — change the preset inputs to compare other directions.',
      },
    },
    {
      heading: 'Related directions and decisions',
      bullets: [
        { label: 'Undecided between defense and shooting', body: 'Read the shooting vs defense decision guide — it is the sharpest boundary between this direction and the wing directions that keep a shot.' },
        { label: 'Want paint presence but keep mobility', body: 'See the Two-Way Wing direction page: one tier less rim protection, traded back for perimeter switching and catch-and-shoot value.' },
        { label: 'Choosing for solo Rec', body: 'The best build direction for solo Rec guide compares this direction against teammate-proof options for solo queue.' },
        { label: 'From direction to numbers', body: 'The NBA 2K27 center build guide turns the paint anchor trade-offs into height, wingspan, and attribute allocations.' },
      ],
    },
    {
      heading: 'Compare with the Defensive Anchor direction',
      paragraphs: [
        'A paint anchor and the Defensive Anchor direction share the same defensive-first skeleton — rim protection and defensive rebounding above everything — but they diverge in role width and matchrun context. If you want the anchor identity with a different on-court wrapper (or the planner keeps returning Defensive Anchor for your inputs), read the sibling direction page before locking the budget:',
      ],
      cta: {
        href: '/nba-2k27/builds/defensive-anchor',
        label: 'Open the Defensive Anchor build direction',
        note: 'Compare the two anchor-type directions side by side, then re-run the planner with your own priorities to confirm which one fits.',
      },
    },
  ],
};
