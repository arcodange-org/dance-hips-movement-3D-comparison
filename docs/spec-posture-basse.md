# Spec — la posture du couple : plus bas, sans rebond, le guideur à plat (#230, #231)

Issues : #230 (danser plus bas), #231 (le guideur pieds à plat en permanence ; les talons de la suiveuse sont
abandonnés). Demandes du propriétaire du 28 novembre, après les films du quart de tour en deux temps (#211, fusionné). Règles touchées : R3, R12, R30, R43
([`regles-proprietaire.md`](regles-proprietaire.md)).

## Les demandes

1. **Plus bas** (#230) : le bassin qui garde sa hauteur est le bon principe, mais les jambes doivent fléchir davantage,
   et les danseurs descendre d'un niveau.
2. **Sans rebond** : le petit rebond du pas de base (1,4 cm, #157) est enlevé. Le rebond se sent dans les hanches
   (bascule du bassin, hanche qui s'assied), pas dans la hauteur : rien ne se voit monter ni descendre au-dessus du
   nombril.
3. **Le guideur à plat** (#231) : il garde les pieds à plat en permanence. Seule exception : la figure « sur les
   pointes » (#232), où il monte aussi.
4. **Les talons de la suiveuse, abandonnés.** Pour représenter ses talons, elle a été filmée sur l'avant-pied en
   permanence (talons à 5, 7 et 9 cm ; ses genoux qui compensent, ou son bassin qui monte avec les talons). Le 28
   novembre le propriétaire a renoncé à l'idée, le rendu ne valant pas la peine : elle garde ses pieds comme avant, son
   pied déroule dans les figures.

## Portée

Le couple : le mode jeu et le comparateur en couple (deux danseurs). Le danseur seul (comparaison des styles) ne change
pas ici : il n'a pas de rôle, et la question de son niveau et de ses pieds reste posée au propriétaire.

## Ce qui devient le comportement, sans vote

Ces points sont décidés par le propriétaire ; il ne reste rien à élire (le niveau a été élu, voir plus bas).

- **Sans rebond.** En couple, la hauteur du bassin ne suit plus le rythme du style ni le rebond du ginga (`bounce` à 0
  dans `GUIDE_GINGA` et `GUIDE_EIGHT`). Le balancement du ginga (de côté, dans les hanches) reste.
- **Le bassin tenu au niveau du pas de base** (`holdLevel` de `applyPose`, réglage commun `PAIR_HOLD` de
  `src/placement.ts`) : le pas de base, la marche (avance, recule, double), l'ida e volta et le quart de tour (#211). Le
  niveau est celui du style, la portée des jambes ne l'abaissant que là où le pied est trop loin. Les sorties gardent pour
  l'instant la variation que leur imposent leurs grands pas (la sortie garçon de la suiveuse : 15 cm au « 3 », à reprendre
  avec #228).
- **Le guideur pieds à plat**, dans toutes les figures : plus de talon levé ni de pied qui roule (la marche, les sorties,
  l'ida e volta, la virgula). Mesuré sur le GLB : 0,1° au plus dans les douze figures du mode jeu (avant : jusqu'à 20°
  dans la sortie fille).
- **Le couple 6 cm plus bas** (`PAIR_LOWER` de `src/placement.ts`), dans toutes ses figures, le pas de base compris :
  les genoux plus fléchis sous le même plancher (R43). Dans les films des niveaux, le bassin à 78,7 cm au lieu de 84,1 à
  84,3, les genoux à 55–57° au lieu de 35–38°.
- **Le couple plus écarté** : chaque danseur se tient 5 cm plus loin (`COUPLE_DZ` 0,29 m au lieu de 0,24,
  `src/placement.ts`), comme pour le plancher des genoux (#203). Les genoux plus fléchis avancent d'environ 7 cm : au
  « 2 » de la sortie garçon, les deux genoux D se dépassaient (17 cm l'un de l'autre, R9 en demande moins de 12). Écartés,
  ils reviennent côte à côte : semelles D à 3,0 cm, genoux D à 11,4 cm, bassin du guideur 6,1 cm derrière son D, aucun
  croisement d'os. Les pas gardent leur longueur ; allonger ceux de la suiveuse aurait cassé R8 et R22, reculer
  davantage le bassin du guideur ne rapprochait les genoux que de 2 cm.
- **Dans la sortie fille, le bassin de la suiveuse s'arrête 6 cm plus en arrière** au-dessus de son D3 (`PAIR_LOWER`,
  `src/sortieFille.ts`) : plus fléchi, son genou avance d'autant, et à l'arrivée D/D les cuisses droites ne se touchaient
  plus, elles s'enfonçaient l'une dans l'autre (12 mm dans le crochet, 8 mm dans la variante en arrière ; le contact
  demandé est entre 6 mm d'enfoncement et 3 mm d'écart). Corrigé : 4,4 mm dans le crochet, 0,6 mm en arrière, toujours
  sur le haut des cuisses.
- **Assis vers l'arrière, la poitrine qui revient vers le partenaire** (choix du propriétaire, 30 novembre ;
  `PAIR_HINGE` de `src/placement.ts`, voir plus bas) : écarté, le couple perdait le contact plexus contre plexus (R4).

## Assis vers l'arrière, la poitrine vers le partenaire (30 novembre)

Plus bas de 6 cm, les pieds aux mêmes places, les genoux plus fléchis (55° au lieu de 37°) avancent d'environ 7 cm vers
le partenaire : à l'écart d'avant (0,24), les os des jambes des deux danseurs se croisaient dans presque toutes les
figures, et R9 cassait. Écartés de 5 cm chacun (0,29), plus aucun croisement, mais les poitrines restaient à 11 à 18 cm
au repos (R4 : 6 cm au plus), l'inclinaison vers le partenaire étant plafonnée depuis #93 (8° du tronc). Trois mouvements
ont été proposés au propriétaire (s'asseoir en arrière, ouvrir les genoux, n'être plus bas que dans les figures
ouvertes) ; il a choisi le premier.

**Le mouvement.** Dans les figures en couple, le bassin bascule vers l'avant sur les articulations des hanches, de 0,13 rad
(7,4°), et le buste avec lui : les fesses partent en arrière, la poitrine avance. La bascule se fait vers le partenaire, et
non selon l'orientation du bassin : dans le quart de tour les hanches tournent, et la poitrine doit revenir quand même
(11,6 cm au plus fort sinon) : le bassin prend la part qui va selon l'avant de la racine, le buste seul (`torso`) la part
de côté. Les hanches ne bougent pas : les genoux restent où ils étaient (à un millimètre près). L'inclinaison vers le
partenaire (#51) garde sa marge de #93 au-dessus de la bascule. 0,13 plutôt que 0,12 : à 0,12, la cuisse, qui tourne un
peu sur elle-même avec le bassin, frôlait la rotule de la suiveuse dans le double (tarraxinha, un instant, au millimètre) ;
de 0,10 à 0,14 la danse est la même.

**Ce qui a été écarté.** Reculer le bassin lui-même, en gardant les pieds : les genoux ne reculent que d'environ 0,6 cm par
centimètre, et les poitrines s'écartent d'autant que le bassin recule ; 4 cm en arrière coûtaient environ 10° d'inclinaison
de plus pour le même plexus. Incliner seulement le buste à partir de la taille : le repère de poitrine, 16 cm devant
l'articulation, descend plus qu'il n'avance (12,6° ne rapprochaient les poitrines qu'à 8 cm). Viser les genoux depuis le
bassin non basculé (la cuisse ne tournerait pas sur elle-même) : essayé ; la danse ne change qu'au millimètre, et le contact
des cuisses D au « 2 » de la sortie garçon passait juste sous le genou (à 1e-16 de sa limite).

**Mesures** (mode jeu, sur le GLB ; distance des repères de poitrine, avant → assis) :

| | kizomba | kompa | tarraxinha | zouk |
|---|---|---|---|---|
| pas de base | 9,0–17,8 → 3,3–8,1 cm | 11,3 → 5,2–5,7 cm | 11,4–12,0 → 5,2–6,3 cm | 10,9–14,6 → 5,1 cm |
| marche (avance, recule, double) | 10,7–13,5 → 5,2–5,4 cm | 11,3 → 5,2–5,6 cm | 11,0–12,0 → 5,3–6,3 cm | 12,3–14,0 → 5,1–5,2 cm |

Kizomba : ida e volta 10,7–13,5 → 5,2–5,5 cm ; quart de tour 7,9–13,7 → 3,8–9,1 cm ; sorties, au plus ouvert, 37,9–40,2 →
30,1–32,9 cm. Le tronc (bassin → tête) va jusqu'à 14,8° de la verticale dans les figures en couple (8° avant ; le kompa
seul se danse à 16°, choisi le 23 novembre) ; le buste tourne de 17,5° au plus contre le bassin, comme avant. R33 se
rapproche sans être tenue : au pas de base, le buste est 12 à 18 cm derrière les genoux (16 à 23 cm avant).

**Ce qui reste plus loin qu'avant #230** (mesure de `test_ecarts_regles`, tous les styles, cliquet réenregistré) : R4 au
plus fort du quart de tour 9,6 cm (7,6 avant ; 16,8 écarté sans s'asseoir) et de l'ida e volta 7,2 cm (6,6 ; 16,0), en
suave, dont la posture penchée laisse moins de place à l'inclinaison ; la sortie garçon au plus ouvert 38,0 cm (36,8 ;
46). Une bascule plus forte ne rattrape que le suave, son tronc passant à 16,6° (9° de bascule) ; dans le quart de tour en
kizomba les poitrines s'écartent de côté et restent vers 8,2 cm. Les pas de la suiveuse dans le quart de tour, mesurés
d'un temps à l'autre, passent de 52,7 à 62,7 cm (R8) : elle tourne 5 cm plus loin du guideur. À-coup du bassin de la
suiveuse dans le quart de tour : 9,4 cm en un huitième de temps (8,7 avant). Mieux qu'avant : les sorties fille (R4 38,9
et 26,8 cm au lieu de 43,9 et 29,9), et toutes les hauteurs (à-coups verticaux de 0,5 à 3,2 cm avant, 0,1 sans rebond).

**Deux passages au millimètre.** Écarté de 5 cm, deux passages des genoux D restaient au millimètre près, avec ou sans
la bascule : la marche arrière (le pied D de la suiveuse s'écarte de 2 cm en avançant, [flèches](spec-jeu-fleches.md)) et
l'aller-retour du D du guideur dans la marche arrière (2 cm à sa droite, [ida partout](spec-ida-partout.md)).

**Le guideur à plat et R24 dans la sortie fille.** Sans talon qui se lève (#231), le G1 du guideur ne quitte le sol qu'à
la fin de sa poussée ; le D1 de la suiveuse, au vol plus court, partait en même temps et décollait avant lui (son talon
montait dès le départ). Il part maintenant quand le pied du guideur quitte le sol, et se pose au même instant qu'avant.
Le contrôle de R24 de `test_sortie_fille` ne passait plus que par l'arrondi du calcul (3e-17 m) : il compte désormais un
pied immobile à un nanomètre près.

Le « 8 » des hanches (#159, prototypes à élire) : sans rebond, aucun ne fait plus de boucle vu de profil (0,2 à 0,4 cm²) ;
de dessus et de face ils restent des « 8 ». Le « 8 » mené par les genoux n'est plus plus fluide que celui mené par le
bassin (2,65 m/s² l'un et l'autre) : leur différence tenait au rebond.

## Le niveau, élu le 28 novembre (#230)

La variable choisie : la profondeur du bassin sous la portée des genoux au plus droit (30°, R43), et non le plancher des
genoux lui-même. Au niveau d'avant, au pas de base, le bassin n'était que 0,5 à 2 cm sous cette portée : les jambes
n'avaient presque pas de réserve, et un grand pas faisait descendre le bassin. En pliant davantage sous le même plancher,
les genoux sont plus fléchis au repos et gardent de quoi s'allonger sur un grand pas sans que le bassin bouge. Relever
le plancher, au contraire, plierait autant les genoux mais sans cette réserve.

Trois candidats ont été filmés dans le pas de base et le quart de tour (`?essai=plusBas4|6|8` : 4, 6 ou 8 cm plus bas) ;
le propriétaire a choisi 6 cm. Les interrupteurs sont retirés.

Ce que donne la réserve (bassin, écart sur la figure, six styles ; mesuré sur le GLB) :

| | au niveau d'avant | 6 cm plus bas |
|---|---|---|
| pas de base | 2 à 4 mm | 0 |
| marche (avance, recule, double), ida e volta | jusqu'à 1,3 cm (marche arrière) et 0,7 cm (ida) | 0,1 mm au plus |
| quart de tour | 3,0 cm (guideur) et 1,2 cm (suiveuse) | 0,7 mm (guideur) et 0,1 mm (suiveuse) |

À surveiller : la distance du couple (`COUPLE_DZ`, `KNEE_ROOM` : genoux plus en avant), les croisements d'os, R4 (plexus),
R9 (pieds D dans la sortie garçon), R33 (buste au-dessus des genoux).

## Mesures et gardes

- Hauteur du bassin, du buste et de la tête (pas de base, quart) : écart proche de zéro, sans rebond.
- Croisements d'os entre partenaires (`scripts/sonde_croisements_couple.mjs`, `test_ginga_couple`, `test_guidage`).
- Plexus et tronc : `test_plexus` (le tronc à 8° au plus au-dessus de la bascule `PAIR_HINGE` ; la torsion du buste
  contre le bassin mesurée autour de l'axe du tronc, que la bascule incline : 17,5° au plus, comme sans la bascule).
- R4, R8, R21 (`test_ecarts_regles`) ; R33, R43.
- `scripts/test_ginga_couple.mjs` vérifiait le rebond (14 mm, commun aux deux danseurs, au plus bas sur le temps) : il
  vérifie désormais son absence.

## Hors périmètre

- La figure « sur les pointes » (#232), à part.
- Les talons de la suiveuse (abandonnés, voir plus haut).
- Le creux de la suiveuse dans la sortie garçon et R9 (#228).
- Le danseur seul.
