/**
 * Variantes d'ESSAI pour les élections de GIFs (docs/spec-elections-variantes.md).
 *
 * Une variante n'est active que si l'URL la demande : `?essai=cle1,cle2`. Sans ce paramètre — et dans
 * les tests en node, qui ne posent jamais la variable ESSAI — rien ne change. Ces interrupteurs servent à FILMER des
 * candidats pour que le propriétaire en élise un ; ils ne sont pas des options de l'app. Une fois la
 * question tranchée, la variante élue devient le comportement et son interrupteur disparaît.
 *
 * Premier tour (votes du 21 novembre 2026) : `idaMemePied` (#86), `ligneBustes` (#72) et `marcheDeroulee`
 * (#73) ont été retirés ; le témoin reste, pour les prochains tours.
 * Tour des mains (#179) : `mainsCote` choisie le 23 novembre 2026, devenue le comportement et retirée ;
 * `mainsBasses` reste filmable.
 * Bras du cadre (#185) : le coude levé de la suiveuse choisi le 23 novembre 2026 ; `coudeBas` retiré (#190).
 * Tenue des mains (#199) : `paumeCiel` choisie le 24 novembre 2026, devenue la tenue des mains jointes et retirée ;
 * la tenue sur le côté reste une option de l'app (`?tenue=cote`, `TENUE` dans src/upperBody.ts).
 * Exercices d'isolation (#206) : votes des 24 et 25 novembre 2026 (amplitude moyenne ; trois vitesses, posé puis fluide ;
 * le huit qui alterne glisse et tourne, une mesure chacun) devenus le comportement ; leurs interrupteurs retirés.
 */
export const ESSAIS = {
  /** Témoin : ne change rien. Sert à filmer le comportement actuel image par image hors du mode paire. */
  temoin: "témoin : comportement actuel",
  /** #179 : les mains jointes sur le côté du couple, plus bas et plus près, coudes détendus, avec la prise du
   * 22 novembre (l'attitude choisie les tient au niveau des épaules, emboîtées). */
  mainsBasses: "mains jointes sur le côté du couple, plus bas",
  /** #230 : le couple plus bas, genoux plus fléchis sous le même plancher (R43), dans toutes ses figures. */
  plusBas4: "couple 4 cm plus bas",
  plusBas6: "couple 6 cm plus bas",
  plusBas8: "couple 8 cm plus bas",
  /** #231 : en couple, la suiveuse sur l'avant-pied dans toutes les figures, talons levés de 5, 7 ou 9 cm. */
  talons5: "suiveuse sur l'avant-pied, talons à 5 cm",
  talons7: "suiveuse sur l'avant-pied, talons à 7 cm",
  talons9: "suiveuse sur l'avant-pied, talons à 9 cm",
  /** #231, autre lecture, avec `talons5|7|9` : les talons la grandissent, son bassin monte avec eux, ses genoux pliés comme ceux du guideur. */
  talonsMontent: "talons : son bassin monte avec eux, genoux pliés comme ceux du guideur",
} as const;
export type Essai = keyof typeof ESSAIS;

// Dans le navigateur : `?essai=`. En node (mesures d'un candidat) : variable d'environnement ESSAI,
// que les tests ne posent jamais.
const demande = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("essai")
  : (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.ESSAI;
const actifs: ReadonlySet<string> = new Set((demande ?? "").split(",").filter(Boolean));

export const essai = (cle: Essai): boolean => actifs.has(cle);
/** Une capture d'élection est en cours : l'avance image par image (`sortieBeat`) vaut dans tous les modes. */
export const essaiEnCours = (): boolean => actifs.size > 0;

/** #230 : de combien le niveau du couple descend (m, négatif), selon le candidat demandé (0 sans `?essai=`). */
export const niveauCouple = (): number => (essai("plusBas8") ? -0.08 : essai("plusBas6") ? -0.06 : essai("plusBas4") ? -0.04 : 0);
/** #231 : hauteur des talons de la suiveuse en couple (m), selon le candidat demandé (0 sans `?essai=`). */
export const talonsSuiveuse = (): number => (essai("talons9") ? 0.09 : essai("talons7") ? 0.07 : essai("talons5") ? 0.05 : 0);
/** #231 : avec des talons, son bassin monte avec eux au lieu que ses genoux compensent (autre lecture, à élire). */
export const talonsMontent = (): boolean => essai("talonsMontent");
