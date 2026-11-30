/** Initial couple placements for the five-action figures. See docs/spec-placements-couple.md.
 * An offset is the same for both roles, in each dancer's own frame (+x left, +z forward):
 * each dancer moves to their own left and towards the partner, keeping the couple centred. */
export interface PlacementOffset {
  x: number; z: number;
  /** Quinconce: each right foot starts `stagger / 2` further towards the partner, so the two right
   * knees pass each other (the leader's between the follower's knees) instead of meeting side by side. */
  stagger?: number;
}
export type CouplePlacement = "quinconce" | "face";
/** Half the distance (m) between the two partners' frames, the same in every pair figure (the game mode chains them):
 * the placements below shift the feet from there. 0.20 with the nearly straight legs the figures were calibrated
 * with (12° of knee flexion at most in the close couple); #203 (rule R43, minimum knee flexion of 30°, elected on 24
 * Nov. 2026): the bent knees stand about 6 cm further forward, each dancer stands 4 cm further back (0.24). #230 (the
 * couple 6 cm lower, `PAIR_LOWER`, elected on 28 Nov. 2026): the knees, bent about 55° in the basic step, stand about
 * 7 cm further forward again, each dancer 5 cm further back: at the D/D arrival of the sortie garçon the two right
 * knees side by side again (R9: 11.4 cm, 17 cm at 0.24), not past each other. The steps keep their length in each
 * dancer's own frame and the D/D arrivals of the sorties, computed from this spacing, their contacts; measured
 * bone-clear by `scripts/sonde_croisements_couple.mjs`. */
export const COUPLE_DZ = 0.29;
/** #203, #230: how much further back (m) each dancer stands than in the figures as calibrated (0.20). */
export const KNEE_ROOM = COUPLE_DZ - 0.20;
export const DEFAULT_PLACEMENT: CouplePlacement = "quinconce";
export const PLACEMENT_OFFSETS: Record<CouplePlacement | "reference", PlacementOffset> = {
  // The validated figures, unchanged (roots at ±SORTIE_*_PAIR_DZ).
  reference: { x: 0, z: 0 },
  // Patellae cross beyond 1 cm per dancer as soon as a style flexes the knees (measured on the GLB).
  face: { x: 0, z: 0.010 },
  // Owner's quinconce (19 Nov.), feet forward and under the hips: the outer edge of the leader's
  // right forefoot touches the inner edge of the follower's left forefoot, and the inner edge of the
  // leader's left forefoot touches the outer edge of the follower's right forefoot (first third of
  // the foot, ≈1 mm on the GLB soles). The right feet start 5 cm further towards the partner so the
  // right knees pass each other (bone-clear up to amplitude 1 with coupled pelvises).
  quinconce: { x: 0.0405, z: 0.060, stagger: 0.10 },
};
/** Full approach up to amplitude 1, fading linearly to the validated spacing at amplitude 2,
 * where deep knee flexion leaves no bone-clear approach. */
export function placementScale(amp: number): number {
  return Number.isFinite(amp) ? Math.max(0, Math.min(1, 2 - amp)) : 0;
}
export const PLACEMENT_LABELS: Record<CouplePlacement, string> = {
  quinconce: "Quinconce (demi-pointes au contact)",
  face: "Face à face (pointes rapprochées)",
};

export function placementOf(value: string | null | undefined): CouplePlacement {
  return value === "face" ? "face" : "quinconce";
}
/** Offset of a placement at a style amplitude; a non-finite override falls back to the reference. */
export function placementOffset(placement: CouplePlacement | "reference" | PlacementOffset = DEFAULT_PLACEMENT, amp = 1): PlacementOffset {
  const o = typeof placement === "string" ? PLACEMENT_OFFSETS[placement] ?? PLACEMENT_OFFSETS[DEFAULT_PLACEMENT] : placement;
  const scale = typeof placement === "string" ? placementScale(amp) : 1;
  // The approach and the knee stagger fade first; the lateral interleave stays complete until half
  // the fade, so interleaved feet never face each other while still close.
  const lateral = Math.min(1, 2 * scale);
  const stagger = Number.isFinite(o.stagger) ? (o.stagger as number) * scale : 0;
  return Number.isFinite(o.x) && Number.isFinite(o.z) ? { x: o.x * lateral, z: o.z * scale, stagger } : { x: 0, z: 0, stagger: 0 };
}

/** Weight of the coupled pelvises (0..1): full during the first action, while feet from the close
 * start are still interleaved, then fading out over the second action as the position opens.
 * Proportional to the approach, so the validated spacing (no approach) keeps independent pelvises. */
export function startCoupling(beat: number, offset: PlacementOffset): number {
  const closeness = Math.min(1, Math.hypot(offset.x, offset.z) / 0.05);
  const t = Math.max(0, Math.min(1, beat - 1));
  return closeness * (1 - t * t * (3 - 2 * t));
}

/** #48: the figures end in the neutral quinconce; the pelvises couple again as the couple closes in
 * on the line (fully coupled from beat 3.8, before the neutral landings). Proportional to the approach,
 * like the start. */
export function endCoupling(beat: number, offset: PlacementOffset): number {
  const closeness = Math.min(1, Math.hypot(offset.x, offset.z) / 0.05);
  // From action 4 (count 3 → 3.8): the pelvises are coupled again before the neutral landings close
  // the couple (the quinconce interleaves the knees, as at the start).
  const t = Math.max(0, Math.min(1, (beat - 3) / 0.8));
  return closeness * t * t * (3 - 2 * t);
}

/** #211, #230 (owner, 28 Nov. 2026: the pelvis keeps its height, no bounce): a pair figure that holds the pelvis at the
 * level of the basic step (`holdLevel`, src/pose.ts): the style's level floored at `dip` (m), the legs' reach from where
 * the feet stand lowering it through a smooth minimum of `soft` (m). The basic step, the walks, the ida e volta and the
 * quarter turn hold it; the sorties do not yet (#228). */
export const PAIR_HOLD = { dip: -0.03, soft: 0.01 };
/** #230 (owner, 28 Nov. 2026, chosen among 4, 6 and 8 cm): the couple dances this much lower (m) in all its figures, the
 * knees bending more under the same floor (R43); it gives the held figures their reach when the steps are long. */
export const PAIR_LOWER = -0.06;
/** #230 (owner, 30 Nov. 2026: lower by sitting back, the chest coming back towards the partner): in its pair figures each
 * dancer's pelvis tips forward on the hip joints by this much (rad), the trunk with it: the seat goes back, the chest comes
 * forward, the legs stay where they were (the hip joints do not move, the knees stay clear of the partner's). The plexus
 * lean (`PLEXUS`, src/pose.ts) keeps its own room on top. Moving the pelvis itself back instead brought the bent knees
 * back by only about 0.6 cm per cm, the chests parting by 1 cm for each: 4 cm back cost about 10° more lean for the same
 * plexus (measured on the GLB). 0.13 (7.4°): at 0.12 the thigh, turning a little on itself with the pelvis, brushed the
 * partner's kneecap in the double (tarraxinha, one sample, within a millimetre); 0.10 to 0.14 otherwise alike. */
export const PAIR_HINGE = 0.13;
