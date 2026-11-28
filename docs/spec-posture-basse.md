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

- **Sans rebond.** En couple, la hauteur du bassin ne suit plus le rythme du style ni le rebond du ginga : le pas de base
  est plat, et le quart de tour, qui tient son bassin au niveau du pas de base (#211), l'est aussi. Le balancement du
  ginga (de côté, dans les hanches) reste. Les autres figures gardent pour l'instant la variation que leur imposent leurs
  grands pas (la sortie garçon de la suiveuse : 15 cm au « 3 », à reprendre avec #228) ; elles perdent le rebond.
- **Le guideur pieds à plat**, dans toutes les figures : plus de talon levé ni de pied qui roule (la marche, les sorties,
  l'ida e volta, la virgula). Le quart de tour l'est depuis 667a84b.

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
sur le pied libre. Candidats : deux ou trois inclinaisons du pied (à chiffrer sur le pied du GLB). Avec la hauteur tenue,
ce sont ses genoux qui compensent : son bassin reste au niveau de celui du guideur.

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
