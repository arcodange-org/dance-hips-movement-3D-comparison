# Page principale : la scène toujours visible, les réglages dans un panneau (#192)

La page principale (un danseur, la comparaison, la vue en couple) montre la scène dès l'ouverture et range
ses commandes dans un panneau. Interface seulement : le mouvement ne change pas.

Deuxième lot de la simplification de la page, après le jeu et la vitrine sur téléphone
([spec](spec-jeu-telephone.md), #186). Le propriétaire a choisi le 24 novembre 2026 l'organisation A du
canevas d'audit : la scène et un panneau.

## Constat

Mesuré sur `main` (cd3dc24) le 23 novembre, dans un navigateur.

| Vue | Écran | Début de la scène | Commandes | Mots |
| --- | --- | --- | --- | --- |
| Un danseur | 1280 × 800 | 640 px | 43 | 398 |
| Un danseur | téléphone, 664 px visibles | 2,3 écrans plus bas | 43 | 398 |
| Comparaison | 1280 × 800 | 712 px | 46 | 461 |
| En couple | 1280 × 800 | 910 px | 51 | 629 |
| En couple, sortie garçon | 1280 × 800 | 1 134 px | 55 | 770 |
| En couple, sortie garçon | téléphone, 664 px visibles | 3,6 écrans plus bas | 55 | 770 |

- La scène est sous les commandes : à l'ouverture on ne voit pas les hanches à l'ordinateur, et aucun
  danseur au téléphone.
- Les commandes sont à plat, dans l'ordre où elles ont été ajoutées. Les réglages de mise au point (pieds
  plantés, isolation basse, cadre de bras, contraposition, plexus) sont au même niveau que le style et le tempo.
- Les mêmes mots désignent des choses différentes : « Déplacement » (un curseur et la liste des figures),
  « Isolation » (le buste, et un seul corps affiché), « Vue » (les muscles, et la caméra du jeu), leader et
  guideur, partenaire, suiveur et suiveuse.
- Des libellés sont techniques : « (dir=-1) », « (URL) », « (WebM) », « (options exclusives) »,
  « Style B (inactif) ».
- Des commandes s'affichent où elles ne servent pas : le style B hors comparaison, le curseur de
  déplacement et des cases grisées pendant une sortie, la boussole sans son repère.
- « Observation hanche » est un préréglage (tempo 32, buste masqué, appuis) rangé parmi les modes ; il ne
  remet rien en place quand on le quitte.
- Au téléphone, un doigt posé sur la scène la fait tourner et ne fait pas défiler la page ; la scène
  prenait 538 des 664 px visibles : il restait peu de place où poser le doigt pour faire défiler.

## Décisions

### Trois dispositions

La disposition suit la taille de la fenêtre, par la même règle que le jeu (`hudLayout`, `src/jeuHud.ts`).

| Disposition | Condition | La page |
| --- | --- | --- |
| `large` | tablette, ordinateur | Un bandeau (titre, onglets, « Partager », « À propos »). Dessous, la scène à gauche avec sa barre de lecture, le panneau à droite (360 px). La page tient dans la fenêtre ; seul le panneau défile. |
| `couche` | téléphone couché | Pas de bandeau. La scène à gauche sur toute la hauteur, sa barre de lecture réduite à une rangée ; le panneau à droite, qui défile et commence par les onglets et le tempo. |
| `droit` | téléphone tenu droit | Le bandeau, les onglets, puis la scène (45 % de la hauteur visible, entre 240 et 420 px), la barre de lecture et les réglages. La page défile ; la scène reste collée en haut de l'écran. |

- La scène est un seul et même élément dans les trois dispositions : tourner le téléphone ne recharge pas
  les corps et garde la caméra.
- Sur un écran tactile, quelle que soit la disposition, chaque commande fait au moins 44 px (`TOUCH_MIN`).
  À la souris, la disposition `large` est plus serrée (32 à 40 px).
- Téléphone tenu droit : le doigt sur la scène la fait tourner ; partout ailleurs, il fait défiler les
  réglages, et la scène reste visible pendant qu'on règle.

### Onglets

« Seul · Comparer · En couple · Jeu ».

| Onglet | `mode=` | |
| --- | --- | --- |
| Seul | `solo`, `observe` | un danseur |
| Comparer | `compare` | deux styles côte à côte |
| En couple | `pair` | le guideur et la suiveuse |
| Jeu | lien vers `?mode=pair&guidage=1&style=…` | le mode jeu, inchangé (#186) ; son bouton de retour ramène à la vue en couple |

### Barre de lecture, contre la scène

- Lecture ou pause, et « Rejouer » (revient au début et lance la lecture), pour toute figure.
- Pour une figure en cinq actions (sortie garçon, sortie fille, en couple) : « Départ » et les pas 1 à 5.
  Un pas choisi arrête la lecture sur sa pose, comme la liste « Pose de la sortie » d'avant. Au
  téléphone, et sous 1 024 px de large : pas précédent, « Pas 4 sur 5 », pas suivant (« 4 / 5 » sous 360 px ;
  téléphone couché, les deux flèches seules : le pas est écrit juste au-dessus, sur la scène).
- Ce qui se danse : le numéro et le nom du pas pour une figure en cinq actions ; sinon le compte de 1 à 8 et
  le nom de la figure. En disposition `large`, la barre dit aussi ce que fait le guideur et ce que fait la
  suiveuse (les textes de `src/transitions.ts`), une ligne chacun, coupée si elle est trop longue : la barre
  garde la même hauteur d'un pas à l'autre, et la scène ne change pas de taille. Le texte entier, les contacts
  et les sources sont dans le tiroir « Ce pas en détail ».
- Tempo (24 à 140 bpm), et à côté « Tempo de la piste » ou « Tempo conseillé » quand il diffère. Sous
  1 280 px de large, le tempo a sa propre rangée.
- Son : un bouton. Ses réglages sont dans le tiroir « Son ».

### Pendant un exercice d'isolation (#234)

Un exercice (`isolation=`, [spec](spec-isolations.md), et `pointes=1`, [spec](spec-pointes-talons.md)) n'appartient à
aucun style et n'est pas une figure :

- aucune pastille de style sur la scène, ni à gauche ni à droite en comparaison ;
- la barre de lecture garde le compte de 1 à 8 et écrit l'exercice : son nom (« Le cercle de la tête », « Les
  talons »), puis, en disposition `large`, ce qu'il fait (« Devant, à droite, derrière, à gauche ») et la vitesse
  jouée (« Deux temps par mouvement », « Un temps par mouvement », « Un demi-temps par mouvement »), suivie de « sur
  la pointe des pieds » avec `pointes=1`. Au téléphone, le nom et la vitesse ;
- avec `miroir=1`, la gauche et la droite sont échangées dans le texte comme dans le mouvement ;
- la mesure du poids sur chaque pied, en comparaison, nomme « Gauche » et « Droite », sans style.

Le texte vient du catalogue des exercices (`ISOLATIONS`, leur `nom` : le nom avant les deux-points, ce qu'il fait
après) ; `exerciceAffiche(id, temps, réglages)` dans `src/page.ts` le compose. Hors exercice, rien ne change.

### Panneau

1. **Style** : les six styles (« Zouk » pour « Zouk brésilien », dont le nom entier reste sur la scène). Dans
   « Comparer », deux rangées : « Style de gauche » et « Style de droite ». La seconde n'existe pas ailleurs.
2. **Figure** : Pas de base, Sur place, Corridinho, Quarts de tour, 3 temps, Ida e volta ; en couple s'ajoutent
   Sortie garçon et Sortie fille, et « Sur place » disparaît (#196 : seul, la kizomba et le semba ont pour pas de
   base le « 1 2 » ; « Sur place » est leur pas d'avant, pieds plantés). Une figure qu'un style n'offre pas reste visible, grisée, avec la raison.
3. **Réglages de la figure choisie**, juste sous elle : la fin de la sortie garçon, le deuxième pas du
   guideur dans la sortie fille, la virgula du guideur dans l'ida e volta en couple, le placement du couple.
4. **Tiroirs**, fermés à l'ouverture :
   - **Corps** : Squelette ou Muscles (visible sans ouvrir le tiroir), buste, poids sur chaque pied, corps
     montrés, « Hanches au ralenti ».
   - **Mouvement** : amplitude, largeur du pas, reculer.
   - **Repères au sol** : ligne de danse, repère au centre (masqué, point, boussole), repères de proximité.
   - **Son** : source, volume, musique de gauche ou de droite en comparaison, instruments.
   - **Ce pas en détail** : pendant une figure en cinq actions.
   - **Mise au point** : pieds plantés, isolation basse, cadre de bras, contraposition de la sortie garçon,
     plexus contre plexus, sortie combinée.
   - « Exporter une vidéo ».
5. L'attribution, en bas du panneau : « Anatomie : BodyParts3D © DBCLS, licence CC BY-SA 2.1 Japan. »

« À propos » (bandeau, ou haut du panneau téléphone couché) ouvre une fiche : ce que la page montre, la
figure choisie, les styles affichés, les réserves, l'attribution complète (BodyParts3D, CC BY-SA 2.1 Japan
© DBCLS, avec son adresse), le crédit de la musique, et le fait que les réglages sont gardés dans le
navigateur.

Une commande n'apparaît que là où elle sert (`commandeVisible`, `src/page.ts`) : pas de style de droite
hors comparaison, pas de largeur du pas ni de « Reculer » pendant une sortie, pas de repères de proximité
hors couple.

### « Hanches au ralenti »

L'ancien mode « Observation hanche » devient un préréglage du tiroir « Corps », dans l'onglet « Seul ».

- L'activer : tempo 32, buste masqué, largeur du pas à zéro, poids sur chaque pied affiché (comme avant),
  et `mode=observe`.
- Le quitter remet le tempo, le buste, la largeur du pas et le poids sur chaque pied comme ils étaient
  avant de l'activer. Si la page a été ouverte déjà au ralenti (lien, visite précédente) : buste affiché,
  poids masqué, le tempo et la largeur du pas restent.

### Les mots

Le guideur et la suiveuse, partout sur la page ; les textes des transitions (`src/transitions.ts`),
partagés avec le jeu, les disent aussi depuis #194.

| Avant | Maintenant |
| --- | --- |
| Solo, Observation hanche, Comparaison côte à côte, Face à face | Seul, Comparer, En couple ; « Hanches au ralenti » |
| Style A (gauche), Style B (droite), Style B (inactif) | Style ; « Style de gauche », « Style de droite » en comparaison |
| Déplacement (options exclusives) | Figure |
| Déplacement (le curseur) | Largeur du pas |
| Marche arrière (dir=-1) | Reculer |
| Vue : Squelette / + Muscles (tissus) | Corps : Squelette / Muscles |
| Buste stylisé | Buste |
| Appuis indicatifs | Poids sur chaque pied |
| Isolation : les deux corps, A seul, B seul | Montrer : les deux, un seul |
| Repère fixe (origine), Boussole 8 directions | Repère au centre : masqué, point, boussole |
| Pose de la sortie garçon, de la sortie fille | Départ, pas 1 à 5 |
| Rejouer la sortie garçon, la sortie fille | Rejouer |
| Fin de la sortie garçon | Fin |
| Deuxième pas du leader | Deuxième pas du guideur |
| Virgula du leader | Virgula du guideur |
| Exporter un cycle (WebM) | Exporter une vidéo |
| Partager la vue (URL) | Partager |
| Essayer le mode guidage | onglet « Jeu » |
| Leader, Suiveur (fiche d'un pas) | Guideur, Suiveuse |

### Inventaire : chaque commande et sa place

Chaque commande de la page porte un nom stable (`data-commande`), le même que dans `COMMANDES`
(`src/page.ts`). La mesure dans le navigateur compare, pour chaque vue, les commandes attendues et celles
de la page.

| Commande | Dans l'adresse | Place | Affichée |
| --- | --- | --- | --- |
| `onglets` | `mode=` | bandeau | toujours |
| `jeu` | `guidage=` | bandeau | toujours |
| `partager` | écrit tous les réglages | bandeau | toujours |
| `apropos` | | bandeau | toujours |
| `lecture` | `playing=` | barre de lecture | toujours |
| `rejouer` | | barre de lecture | toujours |
| `pas` | `sortieBeat=` | barre de lecture | figure en cinq actions |
| `tempo` | `bpm=` | barre de lecture | toujours |
| `tempoConseille` | | barre de lecture | quand le tempo diffère |
| `son` | `son=` | barre de lecture | toujours |
| `style` | `style=` | panneau | toujours |
| `styleB` | `styleB=` | panneau | Comparer |
| `figure` | `corridinho=` `quarts=` `temps3=` `ida=` `sortieG=` `sortieF=` | panneau | toujours |
| `fin` | `sortieVariant=` | sous la figure | sortie garçon en couple |
| `deuxiemePas` | `sortieFilleVariant=` | sous la figure | sortie fille en couple |
| `virgula` | `virgula=` | sous la figure | ida e volta en couple |
| `placement` | `placement=` | sous la figure | en couple, sauf sortie combinée |
| `muscles` | `muscles=` | Corps | toujours |
| `buste` | `torso=` | Corps | toujours |
| `poids` | `appui=` | Corps | toujours |
| `montrer` | `ghost=` | Corps | Comparer, En couple |
| `ralenti` | `mode=observe` | Corps | Seul |
| `amplitude` | `amp=` | Mouvement | toujours |
| `largeurPas` | `travel=` | Mouvement | hors figure en cinq actions, styles qui se déplacent |
| `reculer` | `dir=` | Mouvement | hors figure en cinq actions |
| `ligne` | `ligne=` | Repères au sol | Comparer, En couple |
| `repere` | `repere=` `boussole=` | Repères au sol | toujours |
| `proximite` | `contacts=` | Repères au sol | En couple |
| `source` | `source=` | Son | styles qui ont une piste enregistrée |
| `volume` | | Son | toujours |
| `musiqueCote` | `musique=` | Son | Comparer |
| `instruments` | | Son | musique de synthèse |
| `detailPas` | | Ce pas en détail | figure en cinq actions |
| `export` | | panneau | toujours |
| `piedsPlantes` | `plant=` | Mise au point | hors figure en cinq actions |
| `isolationBasse` | `iso=` | Mise au point | toujours |
| `cadre` | `cadre=` | Mise au point | toujours |
| `contraSortie` | `sortieContra=` | Mise au point | sortie garçon en couple |
| `plexus` | `contra=` | Mise au point | en couple, sauf sortie combinée |
| `sortieCombinee` | `sortieGF=` | Mise au point | En couple |

Par l'adresse seulement, inchangé : `cam`, `angle`, `zoom`, `campos`, `camtgt`, `bare`, `demo`, `solid`,
`haut`, `essai`, `kompa`, `semba`, `sortieBeat` hors figure, et ceux du jeu et de la vitrine (`graine`,
`hasard`, `ginga`, `beat`, `vitrine`, `auto`, `vue`).

## Ce qui ne change pas

- Aucun paramètre d'URL n'est renommé ni retiré ; leur lecture (`parseShareParams`) et l'écriture du lien
  partagé (`buildShareUrl`) sont les mêmes.
- Les réglages gardés dans le navigateur gardent leurs clés.
- La vue `bare=1` des captures, le jeu, la vitrine.
- Le mouvement : aucun de `src/pose.ts`, `src/guidage.ts`, `src/styles.ts`, `src/cadre.ts`,
  `src/upperBody.ts`, `src/gait.ts` n'est modifié.
- La musique, l'export vidéo, l'horloge.

## Code

- `src/page.ts` (pur) : onglets, figures offertes par onglet, inventaire `COMMANDES` et `commandeVisible`,
  pas affiché et pas voisin, compte, repère au centre, préréglage « Hanches au ralenti » ; ce qu'écrit la barre
  pendant un exercice (`exerciceAffiche`, #234).
- `src/components/page/` : `PagePrincipale` (disposition, bandeau, scène), `BarreLecture`, `Panneau` (style,
  figure, tiroirs), `APropos`, `commun` (boutons, choix, interrupteurs, curseurs, tiroir), `types`.
- `src/components/credit.ts` : l'attribution, la même dans le jeu, la vitrine et la page.
- `src/App.tsx` : seul le rendu de la page change (un appel à `PagePrincipale`) ; l'état, la lecture de
  l'adresse, la scène et la vue `bare=1` restent.
- Retirés, remplacés par le panneau : `Controls`, `SortieGarconControls`, `SortieFilleControls`,
  `PlacementControl`, `SoundControls`.

## Vérification

- `docs/features/page-scene-panneau.feature`, dans `npm test` : onglets et modes, figures par onglet,
  commandes affichées selon la vue, pas affiché et pas voisin, repère au centre, « Hanches au ralenti »
  et son retour, chaque paramètre du lien partagé a sa commande ; pendant un exercice, le nom, ce qu'il fait et la
  vitesse jouée, le miroir (#234).
- `scripts/mesure_page.mjs <adresse> [dossier]` (navigateur, hors `npm test`), à l'ordinateur et avec les
  profils de téléphone de Playwright, pour les vues « Seul », « Comparer », « En couple » et « En couple,
  sortie garçon ». Critères :
  - la scène est entière dans le premier écran, et fait au moins 40 % de sa hauteur ;
  - les commandes de la page sont exactement celles de l'inventaire pour la vue, tiroirs ouverts ;
  - aucune commande ne dépasse de l'écran en largeur ; pas de défilement horizontal ;
  - sur un profil tactile, chaque commande fait au moins 44 px ;
  - téléphone tenu droit : la page défile sous le doigt posé hors de la scène, et la scène reste à l'écran ;
  - l'attribution est dans la page ;
  - #234 : vues « seul-exercice » (`isolation=cou-cercle&pointes=1`) et « comparer-exercice » (`isolation=talons`) :
    aucune pastille de style, la barre écrit le nom de l'exercice ; dans les autres vues, la pastille du style et
    aucun nom d'exercice. `VUES=` ne mesure que les vues nommées.

## Résultat mesuré

`scripts/mesure_page.mjs` sur le serveur de dev, le 24 novembre 2026 : neuf profils (ordinateur 1280 × 800 et
1024 × 640, tablette 768 × 1024, iPhone 14, iPhone SE et Pixel 7 tenus droits, iPhone 14 et iPhone SE couchés,
iPhone couché avec la barre d'onglets de Safari, 750 × 280) et cinq vues, soit 38 couples vue × profil.
**Tous les critères sont tenus.**

À l'ouverture, avant et après :

| Vue | Écran | Début de la scène | Scène à l'écran | Commandes cliquables | Mots |
| --- | --- | --- | --- | --- | --- |
| Un danseur | 1280 × 800 | 640 → 56 px | 79 % de la hauteur | 43 → 30 | 398 → 88 |
| Comparaison | 1280 × 800 | 712 → 56 px | 79 % | 46 → 36 | 461 → 101 |
| En couple | 1280 × 800 | 910 → 56 px | 79 % | 51 → 34 | 629 → 98 |
| En couple, sortie garçon | 1280 × 800 | 1 134 → 56 px | 74 % | 55 → 43 | 770 → 162 |
| Un danseur | iPhone 14, 664 px visibles | 2,3 écrans → 104 px | 45 % | 43 → 30 | 398 → 71 |
| En couple, sortie garçon | iPhone 14, 664 px visibles | 3,6 écrans → 104 px | 45 % | 55 → 39 | 770 → 101 |

- Scène à l'ouverture sur les autres profils : 67 % de la hauteur à 1024 × 640 (62 % en sortie garçon), 78 % sur la
  tablette, 45 % sur l'iPhone SE et le Pixel 7 tenus droits, 81 à 82 % téléphone couché, 78 % avec la barre d'onglets.
- Tiroirs ouverts, la page montre 24 à 31 des 40 commandes de l'inventaire, exactement celles attendues pour la vue.
- Téléphone tenu droit : un doigt posé sous la scène fait défiler la page, et la scène reste en haut de l'écran.
- Défauts trouvés par la mesure et corrigés avant la livraison : le curseur du tempo écrasé à zéro sur les écrans
  étroits ; « Partager » et « À propos » à 40 px sur la tablette ; la barre plus large que la scène sur la tablette ;
  une scène de 300 px seulement sur un grand téléphone (36 % de l'écran) ; sur le plus petit téléphone couché, un
  onglet de 34 px et le bouton du son recouvert par le panneau ; le choix « Musique » plus large que le panneau.

### Dans Safari, sur le simulateur d'iPhone

Vu le 24 novembre dans Safari du simulateur (iPhone 16e, iOS 26), sur le serveur de dev :

- tenu droit, la vue en couple, sortie garçon, tient dans le premier écran : onglets, scène, pas en cours, barre de
  lecture, tempo, styles et figures ;
- le doigt posé sous la scène fait défiler les réglages jusqu'à l'attribution ; la scène reste collée en haut ;
- couché, la scène est à gauche et le panneau à droite ; la scène est la même (ni rechargement ni saut de caméra).

Non vérifié : un téléphone réel, et un navigateur Android réel (seulement émulé).

### Captures

Dans `docs/captures/page-scene-panneau/`.

| Avant | Après |
| --- | --- |
| `avant-seul-ordinateur.jpg` | `seul-ordinateur.jpg` |
| `avant-couple-sortie-ordinateur.jpg` | `couple-sortie-ordinateur.jpg`, `couple-sortie-ordinateur-tiroirs.jpg` |
| `avant-couple-sortie-telephone.jpg` | `couple-sortie-iphone14-droit.jpg`, `couple-sortie-iphone14-droit-defile.jpg` |

Aussi : `comparer-ordinateur.jpg`, `couple-sortie-tablette.jpg`, `seul-iphone14-droit.jpg`,
`couple-sortie-iphone14-couche.jpg`, `couple-sortie-iphone-couche-onglets.jpg`, et dans Safari du simulateur
`safari-couple-sortie-droit.jpg`, `safari-couple-sortie-droit-defile.jpg`, `safari-couple-sortie-couche.jpg`.

Pendant un exercice (#234) : `avant-seul-exercice-ordinateur.jpg` (le site avant : « Kizomba », « Pas de base ») ;
après, `seul-exercice-ordinateur.jpg`, `comparer-exercice-ordinateur.jpg`, `seul-exercice-iphone14-droit.jpg`,
`seul-exercice-iphone-couche-onglets.jpg`.

## Hors périmètre

- Les textes des transitions (`src/transitions.ts`), partagés avec le jeu, disaient encore « leader » et
  « suiveur » à la livraison de ce lot ; ils ont été réécrits ensuite ([spec](spec-transitions.md), #194).
- Des onglets communs dans le jeu : le jeu garde son bouton de retour (#186).
- Les GIF du README ne sont pas refaits : ils viennent de la vue `bare=1`, inchangée.
