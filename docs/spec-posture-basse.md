# Spec — la posture du couple : plus bas, sans rebond, la suiveuse sur l'avant-pied, le guideur à plat (#230, #231)

Issues : #230 (danser plus bas), #231 (talons de la suiveuse, guideur à plat). Demandes du propriétaire du 28 novembre,
après les films du quart de tour en deux temps (#211, fusionné). Règles touchées : R3, R12, R30, R43
([`regles-proprietaire.md`](regles-proprietaire.md)).

## Les demandes

1. **Plus bas** (#230) : le bassin qui garde sa hauteur est le bon principe, mais les jambes doivent fléchir davantage,
   et les danseurs descendre d'un niveau.
2. **Sans rebond** : le petit rebond du pas de base (1,4 cm, #157) est enlevé. Le rebond se sent dans les hanches
   (bascule du bassin, hanche qui s'assied), pas dans la hauteur : rien ne se voit monter ni descendre au-dessus du
   nombril.
3. **Les talons** (#231) : pour représenter les talons, la suiveuse danse en permanence sur l'avant-pied. Le guideur
   garde les pieds à plat en permanence. Seule exception : la figure « sur les pointes » (#232), où il monte aussi.

## Portée

Le couple : le mode jeu et le comparateur en couple (deux danseurs). Le danseur seul (comparaison des styles) ne change
pas ici : il n'a pas de rôle, et la question de ses pieds est posée au propriétaire (#231).

## Ce qui devient le comportement, sans vote

Ces points sont décidés par le propriétaire ; il ne reste rien à élire.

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

Sans candidat, la portée des jambes laisse encore le bassin descendre de 1 à 1,3 cm dans la marche arrière et de 0,7 cm
dans l'ida e volta ; avec `plusBas4`, 1 mm au plus : c'est la réserve que donne le niveau plus bas.

## Les candidats à élire (`?essai=`, rien ne change sans le paramètre)

Filmés dans le pas de base et le quart de tour, puis élus (procédure #148, [`spec-elections-variantes.md`](spec-elections-variantes.md)).

### Le niveau (#230)

La variable choisie : la profondeur du bassin sous la portée des genoux au plus droit (30°, R43), et non le plancher des
genoux lui-même. Aujourd'hui, au pas de base, le bassin n'est que 0,5 à 2 cm sous cette portée : les jambes n'ont presque
pas de réserve, et un grand pas fait descendre le bassin (le quart, son D à plat derrière sa virgula : 2,6 à 2,9 cm). En
pliant davantage sous le même plancher, les genoux sont plus fléchis au repos et gardent de quoi s'allonger sur un grand
pas sans que le bassin bouge. Relever le plancher, au contraire, plierait autant les genoux mais sans cette réserve.

Candidats : `plusBas4`, `plusBas6`, `plusBas8` : le couple entier 4, 6 ou 8 cm plus bas, dans toutes ses figures.

À surveiller : la distance du couple (`COUPLE_DZ`, `KNEE_ROOM` : genoux plus en avant), les croisements d'os, R4 (plexus),
R9 (pieds D dans la sortie garçon), R33 (buste au-dessus des genoux).

### La hauteur des talons de la suiveuse (#231)

Ses deux pieds sur l'avant-pied, talons levés, dans le pas de base et dans toutes les figures, sur le pied d'appui comme
sur le pied libre ; le déroulé propre d'une figure (talon qui se lève davantage pour pousser) s'y ajoute. Avec la hauteur
tenue, ce sont ses genoux qui compensent : son bassin reste au niveau de celui du guideur (`talonsSuiveuse`,
`src/essais.ts` ; dans `applyPose`, la cheville montée par le talon ne soulève pas le bassin).

Candidats : `talons5`, `talons7`, `talons9` : talons levés de 5, 7 ou 9 cm, soit le pied incliné de 19°, 28° ou 37° sur
le GLB (15 cm du talon à la plante). Au pas de base, son bassin reste à 1, 2 et 4 mm de celui du guideur.

Les deux familles se combinent : `?essai=plusBas6,talons7`. Elles dépendent l'une de l'autre : sur l'avant-pied, ses
chevilles avancent (le pied tourne autour de la plante), et sur un grand pas ses jambes manquent de réserve. Hauteur de
son bassin dans le quart de tour (kizomba ; le guideur : 3,0 cm sans niveau plus bas, 4 mm avec) :

| | sans niveau plus bas | `plusBas4` | `plusBas6` | `plusBas8` |
|---|---|---|---|---|
| à plat | 1,2 cm | 4 mm | 4 mm | 4 mm |
| `talons5` | 3,9 cm | 9 mm | 4 mm | 4 mm |
| `talons7` | 4,3 cm | 1,2 cm | 4 mm | 4 mm |
| `talons9` | 4,8 cm | 1,6 cm | 4 mm | 4 mm |

Les talons se filment donc avec `plusBas6` ou `plusBas8`.

**Deux lectures des talons, à filmer côte à côte.** La demande porte sur l'avant-pied en permanence ; la hauteur constante
porte sur le temps (pas de montée-descente), pas sur l'égalité des deux bassins.

- Par défaut avec `talons5|7|9` : ses genoux compensent, son bassin reste au niveau de celui du guideur. Ses genoux
  plient beaucoup plus (sur `plusBas6`, quart de tour : 60 à 77° avec `talons7`, au lieu de 52 à 62°).
- `talonsMontent` (avec `talons5|7|9`) : en talons elle est plus grande. Son bassin monte de ce que donne la portée de la
  jambe (5, 7 ou 9 cm environ), toujours constant dans le temps ; ses genoux suivent le niveau choisi, comme ceux du
  guideur (sur `plusBas6`, quart : 37 à 60° avec `talons7`). Sur `plusBas6`, son bassin à 85,8–86,1 cm avec `talons7`,
  87,5–87,9 avec `talons9`, celui du guideur à 78,7–79,0. Comme l'autre lecture, il faut le niveau plus bas pour que le
  quart reste plat (sans lui : 3,9 à 4,8 cm). À vérifier avec cet écart entre les bassins : le contact des plexus (R4)
  et le cadre des bras.

## Mesures et gardes

- Hauteur du bassin, du buste et de la tête (pas de base, quart) : écart proche de zéro, sans rebond.
- Croisements d'os entre partenaires (`scripts/sonde_croisements_couple.mjs`, `test_ginga_couple`, `test_guidage`).
- R4, R8, R21 (`test_ecarts_regles`) ; R33, R43.
- `scripts/test_ginga_couple.mjs` vérifiait le rebond (14 mm, commun aux deux danseurs, au plus bas sur le temps) : il
  vérifie désormais son absence.

## Hors périmètre

- La figure « sur les pointes » (#232), à part.
- Le creux de la suiveuse dans la sortie garçon et R9 (#228).
- Le danseur seul.
