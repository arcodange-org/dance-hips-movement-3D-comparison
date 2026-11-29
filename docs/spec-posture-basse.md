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
- R4, R8, R21 (`test_ecarts_regles`) ; R33, R43.
- `scripts/test_ginga_couple.mjs` vérifiait le rebond (14 mm, commun aux deux danseurs, au plus bas sur le temps) : il
  vérifie désormais son absence.

## Hors périmètre

- La figure « sur les pointes » (#232), à part.
- Les talons de la suiveuse (abandonnés, voir plus haut).
- Le creux de la suiveuse dans la sortie garçon et R9 (#228).
- Le danseur seul.
