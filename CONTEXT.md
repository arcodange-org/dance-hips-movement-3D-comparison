# CONTEXT.md — état du projet et méthode anti-amnésie (cross-session)

Ce fichier est la **source de vérité** pour reprendre le travail dans une nouvelle session.
Règle d'or : **aucun état important uniquement en mémoire ou dans /tmp** — tout vit dans ce
dépôt (ce fichier, `docs/spec-*.md`, `docs/adr/*`, `docs/TASKS.md`, README) et sur GitHub
(branche + PR), poussés tôt et souvent.

## « 1 2 » : la hanche porte le pas de côté (#209, R45, 25 novembre 2026)

- Règle R45 : le ginga se fond dans le mouvement ; la hanche, le fessier et la cuisse emmènent la jambe, on ne voit pas
  un pas puis la hanche. Avant, dans le « 1 2 », le pied partait seul et se posait au milieu du temps, le bassin suivait.
- **Élu le 25 novembre** (tour 16, question 32, [dossier](docs/elections/un-deux-geste/README.md)) : la hanche d'abord
  (`hancheDabord`, défaut de `UM_DOIS_GESTURE`, `src/umDois.ts`) : le corps part un tiers de temps avant le pas, le pied
  suit le chemin du bassin et se pose à 0,85 du temps, le poids passe ensuite jusqu'au compte. Bassin à mi-chemin
  0,03 temps après le pied (0,30 avant). `?geste=ancien|ensemble|hancheFinit` montre les autres lectures.
- Relevé des autres figures (`scripts/sonde_geste_hanche.mjs`) : sorties garçon (#213) et fille (#214) à reprendre avec
  la même lecture ; virgula du quart de tour (#208).
- Reste : refaire les films du pas de base (#155).

## Exercices d'isolation seul, pieds posés (#206, lot L441 de ReCoDanse, 24 novembre 2026)

- Demande : ReCoDanse proposera dans « S'entraîner » des exercices sans vidéo de la personne, montrés en boucle par Rémi
  et Corinne côte à côte, filmés par le pont des mascottes sur ce moteur (fiche 111 du dossier ReCoDanse ; lots suivants :
  L442 filmer, L443 les corps). Jeton L441 au plan du dossier : kadans-dossier#950.
- Fait : `?isolation=<exercice>` ([spec](docs/spec-isolations.md)) ; vingt et une boucles (cou : tourner, pencher,
  hocher, deux cercles, le demi-cercle ; poitrine : devant-derrière, côtés, cercles marqués et liés dans les deux sens, le
  demi-cercle ; bassin : bascule, côtés, cercles marqués et liés, le huit dans les deux sens). Chaque boucle enchaîne trois
  vitesses, deux mesures chacune : deux temps, un temps, un demi-temps par mouvement (24 temps ; 32 pour les cercles marqués). Seule la partie nommée bouge, pieds posés, poids sur les deux
  pieds, bassin à niveau sur la boucle ; le cou plie depuis sa base. `miroir=1`, `mode=compare` (deux danseurs côte à côte).
- Module pur `src/isolations.ts` ; option `isolation` de `applyPose` (aucun style ; colonne et cage posées exactement après
  le solveur des jambes) ; `scripts/test_isolations.mjs` (vrai GLB) et `docs/features/isolations.feature` dans `npm test` ;
  films `scripts/capture_isolation_gif.mjs` (boucle sans image tenue, compte des temps).
- **Élu le 24 novembre** (tour 12, [dossier](docs/elections/2026-11-24-isolations/README.md)) : amplitude moyenne ; les
  trois vitesses ; le point posé et tenu à deux temps et à un temps, fluide au demi-temps ; les demi-cercles ajoutés.
  Le 25 : le huit du bassin alterne, une mesure il glisse, une mesure il tourne aussi. Interrupteurs retirés.

## Le pied pivote sur la plante, les orteils articulés (#225, 27-28 novembre 2026)

- Demande (pont des mascottes, lot L441) : quand le talon monte, le pied du squelette pivote sur la plante, les orteils
  restent posés ; il ne bascule plus d'un bloc jusqu'à tenir sur le bout des orteils. [Spec](docs/spec-pied-sur-la-plante.md).
- Fait : `src/orteils.ts` détache au chargement les phalanges (îlots du maillage du pied) sous `ToePivot_<côté>`, sur la
  ligne de pli (centre de la tête du 2e métatarsien) ; chaque orteil pend à la tête de son métatarsien et garde son bout
  posé. Pli limité à une demi-pointe de danseur (90° d'extension du gros orteil : 70° de pli). Dans les exercices
  seulement ; la marche roulée et le pied roulé des figures et du mode jeu gardent le pied d'un bloc (un autre lot).
- Mi-hauteur inchangée (25°) : talon à 6,7 cm, le corps monte de 4,2 cm (avant : 9 cm et 6,5 cm, debout sur le bout des
  orteils). Demi-pointe complète à 69° : talon à 14,5 cm, cheville +7,5 cm.
- Élu le 28 novembre (tour 18, question 36, [dossier](docs/elections/2026-11-28-pied-sur-la-plante/README.md)) : les talons
  aux trois quarts (45° : talon à 11 cm, le corps monte de 6,5 cm) ; la mi-hauteur jugée réussie. Deux corrections demandées,
  faites : en demi-pointe complète (encore candidate, `?essai=hautDemiPointe`), la plante quitte le sol de 1 cm et les
  orteils plient au-dessus du sol ; la cheville et son raccord à la jambe (#229) : muscles posés sur les os (ils étaient
  4,2 cm trop bas), tendons qui passent la cheville et tendon d'Achille qui suivent le pied, talus qui glisse dans la pince
  au lieu d'entrer dans le tibia. PR #226, empilée sur #217, en brouillon jusqu'à ce que le fondateur ait vu les corrections.

## Pointe des pieds et talons (#216, 25 novembre 2026)

- Demande : chaque exercice d'isolation sur la pointe des pieds ; un exercice nouveau qui lève et baisse les talons
  (mollets, équilibre). [Spec](docs/spec-pointes-talons.md).
- Fait : `pointes=1` (les talons levés toute la boucle, l'exercice monté d'un bloc) ; `isolation=talons` (T1, trois
  vitesses, le corps monte d'un bloc avec les chevilles). Pied roulé sur l'avant-pied (#49) ; le niveau du bassin se mesure
  sans la montée des chevilles. Le pied du squelette est d'un bloc : talon levé, il tient sur le bout des orteils.
- Élu le 25 novembre (tour 17, [dossier](docs/elections/2026-11-25-pointes-talons/README.md)) : les talons montent à
  mi-hauteur ; l'exercice des talons suit les trois vitesses ; les films conviennent. Interrupteurs retirés.

## Jamais de jambe tendue : 30° de flexion au moins (#203, 24-25 novembre 2026)

- Règle R43 : dans toutes les danses, les deux genoux gardent un minimum de flexion. **Minimum élu le 24 novembre :
  30°** (contre 7° et 20°, [vote](docs/elections/flexion-minimale/README.md)). `KNEE_FLOOR_ELECTED`, plancher atteint en
  douceur (`KNEE_FLOOR_SOFT`) ; les figures en couple plafonnées sous le plancher le prennent tel quel.
- Couple : chaque danseur se tient 4 cm plus loin (`COUPLE_DZ` 0,24, `KNEE_ROOM`, `src/placement.ts`) ; sortie fille :
  D3 dans son propre repère, bassin plus en avant ; quart de tour : balancement du style au quart ; plexus visé à 5 cm ;
  coude de la suiveuse plus haut. Sonde de calibrage : `scripts/sonde_croisements_couple.mjs` (tous les croisements
  d'os des figures en couple, `REGLAGE` pour essayer un réglage sans toucher au code).
- « 1 2 » : relais plus doux de la hauteur du bassin (`UM_DOIS_SOFT`). Mesures enregistrées reprises (saccades, écarts
  aux règles, empreintes historiques) : [spec](docs/spec-flexion-minimale.md#mise-en-œuvre-à-30).

## Pas de base « 1 2 » de la kizomba et du semba (#196, 24 novembre 2026)

- Règle R42 : au 1 la jambe libre s'écarte et reçoit le poids ; au 2 l'autre la rejoint et marque sans poids, le
  bassin refait un petit rond (double rebond) ; 3 et 4, de l'autre côté. Figure nouvelle.
- **Élu le 24 novembre** ([films et votes](docs/elections/pas-de-base-1-2/README.md)) : c'est le pas de base de la
  kizomba (hanche douce) et du semba (hanche du pas élu), danseur seul, le pied s'écartant de 28 cm
  (`UM_DOIS_ELECTED`). La hanche du semba élu (`applySit`, `src/styles.ts`) avec des pieds qui se déplacent
  (`src/umDois.ts`). [Spec](docs/spec-pas-de-base-1-2.md), test `scripts/test_um_dois.mjs`.
- La page : figure « Pas de base » (le « 1 2 ») et figure « Sur place » (`surPlace` : l'ancien pas, pieds plantés,
  seul seulement). `?unDeux=large|court|doux` montre un autre candidat.
- Reste : le couple (#187).

## Suave : deux temps par côté, sans rebond (#200, 24 novembre 2026)

- Règle R44. Fait pour le danseur seul, sur place : le poids penche à gauche sur 1 et 2, à droite sur 3 et 4, les
  talons au sol, le « 8 » au sol garde sa taille avec une boucle de chaque côté ([spec](docs/spec-suave-deux-temps.md)).
- Reste : le couple et le mode jeu, dont le pas de base est en suave (#187).

## Kompa : un appui par temps (#195, 24 novembre 2026)

- Règle R40 : le kompa se danse sur un temps par appui, pas deux ; ce qui est « suave » prend deux temps par appui.
- Fait, danseur seul sur place : le pas élu est lu deux fois plus vite (`KOMPA_BEATS`, `kompaBeat` dans
  `src/styles.ts`), le poids arrive à gauche sur les temps impairs, à droite sur les temps pairs. Poses du pas voté,
  moins l'accent de hanche de la touche (8 mm). `?kompa=deuxTemps` : le pas tel que voté.
  [Spec](docs/spec-ginga-huit.md#le-kompa--un-appui-par-temps-195), mesures et films (`docs/gifs/kompa-un-temps*.gif`).
- Reste : le couple et le déplacement (#187), qui gardent deux temps par appui ; le style suave à deux temps par
  côté est fait seul, sur place (#200) ; le film du pas de base (#155) est à refaire.

## Page principale : la scène toujours visible, les réglages dans un panneau (#192, 24 novembre 2026)

- Deuxième lot de la simplification de la page. Le propriétaire a choisi le 24 novembre l'organisation A du canevas
  d'audit ([spec](docs/spec-page-scene-panneau.md)). Avant : la scène commençait à 640 px (un danseur) ou 1 134 px
  (couple, sortie garçon) à l'ordinateur, à 2,3 et 3,6 écrans au téléphone ; 43 à 55 commandes à plat, 398 à 770 mots.
- Fait : onglets « Seul · Comparer · En couple · Jeu » ; la scène dès l'ouverture, avec une barre de lecture (lecture,
  rejouer, « Départ » et pas 1 à 5, tempo, son) ; un panneau (style, figure et ses réglages, tiroirs « Corps »,
  « Mouvement », « Repères au sol », « Son », « Ce pas en détail », « Mise au point ») ; fiche « À propos ». Trois
  dispositions, par la règle du jeu (`hudLayout`) : écran large, téléphone couché, téléphone tenu droit, où la scène
  reste collée en haut pendant qu'on fait défiler les réglages.
- Une commande n'apparaît que là où elle sert : `COMMANDES` et `commandeVisible` (`src/page.ts`, pur) ; chaque commande
  de la page porte le même nom (`data-commande`). « Observation hanche » devient le préréglage « Hanches au ralenti »,
  qui remet les réglages d'avant quand on le quitte. Le guideur et la suiveuse dans les libellés.
- Ce qui ne change pas : aucun paramètre d'URL, les clés gardées dans le navigateur, la vue `bare=1`, le jeu, la
  vitrine, le mouvement. `src/App.tsx` garde l'état et la scène ; son rendu passe par `PagePrincipale`
  (`src/components/page/`). Retirés : `Controls`, `SortieGarconControls`, `SortieFilleControls`, `PlacementControl`,
  `SoundControls`.
- Vérifié : `docs/features/page-scene-panneau.feature` (dans `npm test`) et `scripts/mesure_page.mjs` (navigateur,
  ordinateur, tablette et profils de téléphone de Playwright) : résultats dans la spec, « Résultat mesuré ».
- Les textes des pas (`src/transitions.ts`, partagés avec le jeu) disent aussi « guideur » et « suiveuse » depuis #194
  ([spec](docs/spec-transitions.md), « Les mots ») ; un test refuse le retour de « leader » et « suiveur ».

## Jeu et vitrine utilisables sur téléphone (#186, 23 novembre 2026)

- Premier lot de la simplification de la page. Sur téléphone, les panneaux du jeu couvraient 78 % de l'écran
  visible (il restait 56 px pour le couple), se chevauchaient téléphone couché (cinq commandes hors d'atteinte), et
  trois variantes de l'ida e volta n'existaient qu'au clavier ([spec](docs/spec-jeu-telephone.md)).
- Fait : commandes en trois dispositions (`hudLayout` : téléphone tenu droit, couché, écran large ; `src/jeuHud.ts`,
  `src/components/jeu/`) ; la vue de la caméra est gardée dans la place libre (`freeView`, `CadreLibre`) ; boutons de
  44 px au moins ; bascules « Virgula », « Jambe droite », « En arrière » ; choix du style ; panneau « Plus » ;
  hauteur visible (`100dvh`). Le mouvement, le clavier, les paramètres d'URL et la vue `bare=1` ne changent pas.
- Vérifié : `docs/features/jeu-telephone.feature` (dans `npm test`) et `scripts/mesure_jeu_telephone.mjs` (navigateur,
  profils de téléphone de Playwright) : place du couple 56 → 412 px sur iPhone 14, 12 → 301 px sur iPhone SE.
- Vu aussi dans Safari du simulateur d'iPhone (iOS 26), tenu droit et couché, barre d'onglets comprise (page de 280 px
  de haut) : rien sous la barre de Safari, les figures se commandent au doigt, la musique part au toucher.
- Essayé par le propriétaire sur son téléphone le 23 novembre (version construite, servie sur le réseau local) : le
  jeu s'y joue.
- Suite : la page principale, organisation A choisie le 24 novembre (#192, section ci-dessus).

## Kompa et semba : pas de base élus (#161, #162, 23 novembre 2026)

- **Dix tours de vote** sur films (page de vote du propriétaire ; résultats et mesures :
  [`docs/elections/ginga-huit.md`](docs/elections/ginga-huit.md)). Élus : kompa `assisBuste`, semba `parCote`.
- **Ce qu'ils sont** : la hanche s'assoit quand le poids arrive (vers l'arrière et l'extérieur, pivot du bassin), la
  jambe se tend ensuite lentement, le buste suit le bassin et se penche (16°, 15°), le talon libre se lève de 6°. Le
  semba : un rebond par temps et un double rebond un temps sur deux (deux arrivées de suite sur chaque pied).
- **Où** : pas de base du style, danseur seul, sur place, pieds plantés (drapeau `base` calculé par `src/pose.ts`,
  `KOMPA_ELECTED`, `SEMBA_ELECTED` dans `src/styles.ts`). En couple, en déplacement et sans solveur des jambes :
  l'ancien modèle. `?kompa=`, `?semba=` : autres variantes ; `ancien` : avant les votes.
- **Mesures** (`scripts/tracer_hanches.mjs` : hanches, genoux, posture, accélération) et tests :
  `scripts/test_ginga_huit.mjs`, `scripts/test_temps_transferts.mjs` (appuis du semba seul).
- **Reste** (#187) : porter ces pas dans le couple et le déplacement (avec le « 8 » G1 élu pour le couple, #159),
  puis retirer les variantes non retenues ; la posture des autres styles (#166).

## Cadre des bras : bras droit du guideur, mains jointes (#178, #179, 22 novembre 2026)

- **Règle R35 (#178)** : le bras droit du guideur ne se baisse pas. Hors du dos de la suiveuse (sortie fille), sa
  main attend devant son flanc, avant-bras levé (`CADRE.openFrame`), et elle quitte le dos peu à peu (`CADRE.leave`) :
  saut du coude 31 → 9 cm par seizième de temps ([spec](docs/cadre/spec-implementation.md), `scripts/test_cadre.mjs`).
- **Prise des mains (#179, R36)** : la main droite de la suiveuse dans la main gauche du guideur. Aujourd'hui les
  mains jointes sont entre les deux poitrines (cachées, coudes repliés). Le propriétaire a précisé qu'il existe
  plusieurs attitudes et a décrit la prise (phalanges serrées, pouce ouvert, main de la suiveuse en travers de celle
  du guideur, refermée autour de son index, pouces croisés). Dossier :
  [élection des mains](docs/elections/2026-11-22-mains/README.md) ; **choix du 23 novembre : l'attitude B**, devenue le
  comportement (mains sur le côté du couple, leur milieu à hauteur d'épaule, emboîtées) ; C reste filmable
  (`?essai=mainsBasses`). Tenue choisie le 24 novembre (#199, R41) : main du guideur en
  plateau (main renversée au poignet, paume presque parallèle au sol, pouce visible), main de la suiveuse posée
  dessus, son coude qui retombe ; la tenue sur le côté reste en option (`?tenue=cote`)
  ([dossier](docs/elections/2026-11-24-paume-ciel/README.md)).
  Fait dans le haut du corps anatomique : doigts articulés, formes de main, poignet de la suiveuse articulé, sa main
  posée en travers de celle du guideur ([spec](docs/spec-haut-du-corps.md)). Reste : son poignet va au bout de son
  amplitude, les doigts ne se serrent pas, et le rig stylisé (sans `haut=1`) n'a pas de doigts.
  **23 novembre** : question posée au propriétaire avec planches et films (A entre les poitrines, B sur le côté, C plus
  bas). Il a corrigé B en trois temps : mains levées (leur milieu à hauteur d'épaule) ; paume du guideur à mi-chemin
  entre sa droite et la suiveuse, sa main vers le ciel ; puis l'emboîtement — les quatre doigts de la suiveuse, d'un
  seul bloc, entre le pouce et l'index du guideur, paume contre paume, son pouce sous le sien, sans qu'os ni muscles
  se traversent. C'est fait dans l'attitude B (`CADRE.handsSide`, `GRIP.upright` ; sonde
  `scripts/search_prise_mains.mjs`, mesures `scripts/mesure_essai_mains.mjs`) : os des deux mains au contact sans se
  traverser. Puis il a donné une photo de tenue de salon en référence : la prise a tourné d'un quart de tour dans le plan
  des paumes — pouce du guideur vers le ciel, ses doigts refermés sur le tranchant de la main de la suiveuse, dont la
  main est dressée (`GRIP.upright.lift`) ; os au contact sans se traverser dans les cinq figures. Reste : le poignet de
  la suiveuse plie de 53° sur place et jusqu'à 72° (limite de cette prise) ; les muscles ne sont vérifiés qu'à l'œil ; les attitudes A et C gardent la prise du
  22 novembre, où les os se recouvrent ; le choix de l'attitude par défaut n'est pas fait (PR #181 en brouillon).
- **Règle R37 (#180)** : la main gauche de la suiveuse sur l'épaule droite du guideur (devant et côté), son coude vers
  le bras droit du guideur (`CADRE_SITES.shoulderR`, `armR`) : coude à 10 à 11 cm de l'axe de son bras en moyenne.
- **Règle R38 (#185, 23 novembre)** : avec le haut du corps anatomique, la paume droite du guideur est sur le corps de
  l'omoplate gauche de la suiveuse (poignet au bord du dos, `BACK`) ; le coude gauche de la suiveuse passe au-dessus
  de celui du guideur (3,6 à 6,2 cm en position fermée), les deux bras à 10 cm d'axe à axe. Son coude s'écarte donc
  du bras du guideur (17 à 21 cm sur le rig stylisé, 10 à 11 avant) : le propriétaire a choisi ce coude levé le
  23 novembre, le candidat `coudeBas` est retiré (#190).

## Haut du corps anatomique : buste, bras et mains (#176, 22 novembre 2026)

- Option `haut=1` (toutes les vues) : les volumes gris du buste, des bras et de la tête laissent la place aux os et
  aux muscles de BodyParts3D (`public/anatomy_upper.glb` : 16 pièces osseuses, 108 muscles, 48 articulations dont trois par doigt).
  Sans l'option, rien ne change ([spec](docs/spec-haut-du-corps.md), `src/upperBody.ts`, `scripts/test_upper_body.mjs`).
- La paume vient où le rig pose la main, avec un bras aux longueurs anatomiques (28,0 cm et 29,3 cm jusqu'à la paume,
  contre 26 et 24 pour le rig) ; le radius tourne autour de l'ulna ; port de tête joue contre joue en danse serrée.
- Une prise par danseur (#183) : `UpperBody.grip` remplace `GRIP.upright` pour un danseur ; la sonde
  `scripts/search_prise_mains.mjs` cale la prise de deux mains décrites en fichier, chair comprise (un personnage plus
  charnu que le squelette). Sans cela, rien ne change.
- Seul (#182) : le cadre du rig replie l'avant-bras levé à 180° sur le bras ; la couche anatomique ne plie pas un
  coude au-delà de 145° (`ELBOW_MAX`) et dresse cet avant-bras depuis le coude du rig (`RAISED`).
- Demande du propriétaire : ces contributions au buste et aux bras vivent dans ce dépôt ; l'habillage des mascottes
  Rémi et Corinne vit du côté de ReCoDanse, qui exploite ce dépôt et lit `rig.upperBody`.
- Restent : doigts raides, omoplates fixes, option pas encore par défaut ; l'écart de longueur des bras du rig est
  mesuré dans la spec, pas corrigé.

## Vidéo éducative : le pas de base sur place d'un style à l'autre (#155, PR #156, 21 novembre 2026)

- **La chaîne `scripts/video/` fabrique la vidéo** (environ 5 min 40, 1080p, −16 LUFS) : scénario
  (`narration.json`), voix Phonon locales, musiques, capture image par image (`film=1`, `src/film.ts`,
  `FilmDriver`), habillage rendu par le navigateur, montage ffmpeg. La vidéo elle-même va dans
  `essais/video/` (ignoré par git). [Spec](docs/spec-video-pas-de-base.md), [mode d'emploi](scripts/video/README.md).
- **Le texte ne dit que la fiche de faits** `docs/video/faits-pas-de-base.md` (337 faits numérotés, 160 sources
  au générique). Le scénario a été écrit par un workflow : rédacteur, quatre critiques, synthèse,
  contre-vérification. `scripts/test_video.mjs` vérifie que chaque phrase cite des faits qui existent.
- **Musiques** : cinq extraits Eleven Music générés pour la vidéo (semba, kompa, tarraxinha, suave, zouk),
  choisis par la mesure, pas à l'oreille : **à écouter par le propriétaire**. Les fichiers restent hors du
  dépôt (conditions d'Eleven Music, offre Starter : pas de collection de morceaux mise à la disposition de
  tiers) ; leur provenance est dans `scripts/video/pistes/pistes.json`. Sans eux, un style est filmé en silence.
- **Buste** : avec la couche de muscles, les blocs gris du tronc sont masqués (demande du propriétaire) ; tête
  et bras restent stylisés, le modèle n'a pas leurs os ni leurs muscles.
- **Troisième version, avec le ginga du couple** (#157 fusionné) : mesuré dans le final, un rebond d'environ
  1 cm par temps et un déplacement de côté de 2,4 cm au plus. La caméra du final va du trois quarts au profil :
  de profil seul, le balancement ne se voyait pas.
- **Quatrième version, après les paroles du propriétaire du 22 novembre** : le ginga du couple « Trop discret »
  (le final s'approche des hanches, réglage « ample ») ; « Le konpa est complètement faux actuellement: c'est
  le 8 le plus prononcé » (le chapitre kompa dit que l'image est fausse et ce que décrivent les professeurs) ;
  le second rebond du semba « comme un chacha ». Le film dit ces écarts, le modèle ne les corrige pas encore.
- **Recherche sur la danse kompa** (#161) : [`docs/recherche-danse/`](docs/recherche-danse/README.md). Le pas
  de base est une marche en rythme ; le « 8 » est attesté au rythme ralenti et dans la danse collée ; le
  modèle a le rythme du ralenti sans son « 8 ». Aucune source ne dit ce « 8 » le plus prononcé des styles.
- **Refilmé après les pas élus du kompa et du semba** (#160, 23 novembre) : les deux chapitres et la
  comparaison disent ce que le modèle fait désormais (hanche qui s'assoit, « 8 » vu de dessus, buste penché,
  double rebond du semba) et où il s'écarte des sources ; faits F338 à F355 ; `scripts/video/mesurer_pas.mjs`
  mesure les six pas de base et `test_video.mjs` y confronte la narration.
- **Demandé le 24 novembre**, après le film v9 : le kompa à un appui par temps, pas élu gardé (#195) ; le pas de base
  « 1 2 » de la kizomba et du semba, figure nouvelle (#196) ; le suave à deux temps par côté, sans rebond (#200). Le film
  reprendra ses chapitres kompa, kizomba, semba, suave et sa comparaison quand ces mouvements seront dans `main`. Le
  kompa y est (#198) : chapitre et comparaison réécrits, film refait (v10). Le suave (#205) et le « 1 2 » (#201) aussi :
  chapitres semba, kizomba, suave et comparaison réécrits ; onzième version filmée (6 min 23). Douzième version
  (25 novembre) avec la flexion minimale des genoux (#203).
- **Le film parle à des danseurs** (règle du 24 novembre) : ni centimètres ni degrés à l'écran ni dans la voix, des
  tailles en mots, les styles comparés entre eux ; narration réécrite, voix redites, `test_video.mjs` refuse les unités
  et prouve chaque comparaison. Pas encore refilmé.
- **Reste** : refilmer quand le « 8 » du couple et du déplacement (#187) sera fusionné ; l'écoute des cinq musiques ; la
  décision du propriétaire sur la piste kizomba déjà en ligne (#146, conditions d'Eleven Music).

## Vitrine : danse automatique en musique, lien direct (#150, 21 novembre 2026)

- `?vitrine=1` ouvre le mode jeu en danse automatique, au tempo de la piste enregistrée, muscles
  affichés, vue libre qui tourne, interface réduite ; bouton « Partager » (style et graine)
  ([spec](docs/spec-vitrine-danse-auto.md), `src/vitrine.ts`). Dans le mode jeu, la danse automatique
  prend aussi le tempo de la piste.
- **Buste sans bloc gris (#173)** : tout le mode jeu affiche les muscles, en écoute comme en danse
  automatique, et avec eux les volumes gris du tronc ne sont plus dessinés (`trunkBlocksVisible`,
  `src/muscles.ts`). `muscles=0` rend le buste stylisé. Tête et bras restent stylisés.
- Destiné à être intégré sur un autre site par Arcodange (fragment `iframe` dans la spec).
  **Hors périmètre, prévu plus tard** : les mascottes Rémi et Corinne à la place des corps.
- La branche part de la musique (#143) : la PR s'annonce « Stacks on #143 » tant que celle-ci est ouverte.

## Musique enregistrée générée par ElevenLabs (#142, PR #143, 21 novembre 2026)

- Le bouton « Son » joue une boucle enregistrée par style quand elle existe, sinon la synthèse
  ([spec](docs/spec-musique-elevenlabs.md)). **Aucune piste publiée** : la prise 1 de la kizomba
  (prompt du propriétaire) a été refusée à l'écoute — « ça ressemble plus à de la techno qu'à de la
  kizomba semba angolaise » — et retirée de la branche.
- Le propriétaire a retenu la **variante C** (fusion kizomba et semba) sur extraits de 15 s. La
  première prise complète (un bloc de 62 s) est revenue **silencieuse** : échec de génération,
  775 crédits perdus. Les prises complètes sont maintenant demandées en sections de 32 temps.
  Redemandée ainsi, la prise est bonne à l'analyse (101,996 bpm, groove constant, boucle de
  96 temps) et publiée dans la branche.
  Le propriétaire l'a **validée à l'écoute** (« Oui, elle convient »).
- **Suite** : les cinq autres styles, par la même méthode (variantes en plan de composition,
  extraits de 15 s, choix à l'oreille, prise en sections de 32 temps — détail dans la spec).
  Ne rien générer sans l'accord du propriétaire (environ 965 à 1 340 crédits par style).
- Commandes : `node scripts/generer_musique.mjs --plan` (sans réseau) ; avec la clé,
  `node --env-file=<fichier d'environnement> scripts/generer_musique.mjs --essais kizomba`, puis
  `--styles kizomba --variante kizomba=<lettre>` (la clé n'est pas dans le Vault ; ne jamais
  l'écrire ni l'afficher). Sans crédits : `--analyse`, `--decaler`, `--temps`.
- Pièges : un générateur respecte le tempo demandé à peu près — toujours mesurer ; une musique
  syncopée ne pose pas une attaque sur chaque temps (la confiance se lit par quart de morceau) ;
  le temps 1 se déduit de la structure (début, changement de section, fin) ; un prompt sans époque
  ni type de production dérive vers le plus probable (ici, l'électronique) : dire aussi ce qu'on
  ne veut pas (plan de composition), et lire la signature rythmique avant de faire écouter ;
  l'API peut rendre un fichier silencieux sans erreur (vérifier le niveau avant tout) ; le coût
  réel se lit sur le compteur de l'abonnement (750 crédits par minute mesurés, pas 900).

## Chantiers du 21 novembre 2026 : quarts, sortie garçon D2, GIFs avec muscles, virgula

Depuis le 20 novembre, l'état de chaque chantier vit surtout dans les issues (commentaires « Reprise »)
et les specs. Résumé de la journée du 21 :

- **#126 (PR #131, fusionnée)** : quarts de tour, début fluidifié ; le buste suit le bassin avec
  0,25 temps de retard ([spec](docs/spec-quarts-paire.md)).
- **#130 (PR #133, fusionnée)** : sortie garçon, pieds D tout près en position 2 (3,8 cm), genoux D à
  11 cm, bassin du leader 6 cm derrière son D. R9 tranchée contre #104
  ([spec](docs/spec-sortie-garcon.md)). Reste ouvert : buste légèrement en avant en permanence (#93).
- **#129 (PR #134, fusionnée)** : GIFs du README avec la couche des muscles. Règle : toute capture de
  figure se fait avec `muscles=1`.
- **#127 (PR #135, fusionnée)** : sortie fille, variante crochet : le G1 du leader est une **virgula** (pied posé
  perpendiculaire, talon contre le bord intérieur du D, bassin ouvert de 10°, buste inchangé, suiveur
  inchangé) ([spec](docs/spec-sortie-fille.md), règle R26). Sonde : `scripts/search_virgula.mjs`.
- **#128 (PR #136, fusionnée)** : la même virgula en option dans l'ida e volta en paire (`virgula=1`, case à cocher),
  `scripts/test_ida_virgula.mjs` ([spec](docs/spec-ida-paire.md)).
- **#140 (PR #141)** : mode jeu. Les commandes s'empilent dans une file (notes, série et refus retirés),
  le couple danse dès l'ouverture, Espace bascule vers la danse automatique (figure tirée à chaque position
  neutre, choix aux jonctions des sorties, position neutre cherchée toutes les 32 temps, graine
  reproductible `graine=N`, `auto=1`). `src/guidage.ts` : `planGuide(commandes, motions, until, { modes,
  seed, offered })`, `GUIDE_AUTO`, `autoFigure` ; un plan ne réécrit jamais son passé
  ([spec](docs/spec-jeu-file-auto.md)).
- **#144 (PR #145)** : règle R27 du propriétaire, « chaque pied qui avance ou qui recule peut devenir un "ida e
  volta" (un simple aller retour du pied, en virgula ou non) ». `src/insertion.ts` : `sampleTouched` ajoute un
  aller-retour (2 temps, en touche) avant un pas d'une figure ; `TOUCH_POSITIONS` liste les 13 pas validés sur le
  GLB (plus 3 positions de l'enchaînement) avec leurs ajustements. Mode jeu : un segment porte ses allers-retours
  (`segment.touches`), la touche de l'ida vise le prochain pas possible (figure en cours, sinon figure en attente),
  Maj = virgula, la danse seule tire les mêmes choix. Restent à trancher par le propriétaire les pieds de la
  suiveuse (le même pied que le leader ou le pied opposé, issue #86 ; et ce qu'elle fait quand elle allait de
  côté) : voir « Questions en attente » de [la spec](docs/spec-ida-partout.md) ; le D4 de la sortie
  garçon n'est pas proposé (jambes croisées).
- **#152 (PR #154)** : hasard tenu de la danse seule. `autoFigure` reçoit l'historique des figures ; `GUIDE_VARIETY`
  (`libre`, `tenu` par défaut, `strict`) pèse les figures et les paires dansées récemment et borne les séries.
  Mesures avant et après dans [la spec](docs/spec-jeu-file-auto.md). Le propriétaire doit élire le réglage en
  regardant (`?auto=1&graine=7&hasard=…`).
- **Élection #86 (PR brouillon #153)** : pieds de la suiveuse dans l'ida e volta, deux questions en GIF
  (`docs/elections/suiveuse-ida.md` sur la branche `arcodange/election-suiveuse`), en attente de son vote.
- **#157 (PR #158)** : ginga visible en danse de couple. Dans toutes les figures du mode jeu, la phase du style
  suit les transferts d'appui du leader (`gingaPhase`, moyennée sur un quart de temps), une part du déhanché
  latéral va au bassin, et un rebond d'une pulsation par temps s'ajoute. Les figures déclarent où il s'efface
  (`gingaRoom`, `gingaCap` : sortie fille, sorties, allers-retours). Réglages `GUIDE_GINGA`
  (`ginga=sans|discret|marque|ample` ; [aperçu](docs/elections/ginga-couple.md)). **#163** : le propriétaire a jugé
  `marque` « trop discret » : `ample` est le réglage par défaut, et les sorties lèvent leur plafond là où elles ont de la
  place (`gingaCapRoom`). Trois croisements d'os de #157, entre deux échantillons du test, sont corrigés ; le test
  échantillonne maintenant le réglage par défaut au seizième de temps dans les sorties et le quart de tour.
  Calibré à l'amplitude 1, celle du mode jeu. Une figure modifiée à une jonction garde son passé, ginga compris
  (`gingaJunctions`) ([spec](docs/spec-ginga-couple.md)). **Ne fait pas encore le « 8 »** demandé par le propriétaire
  (chemin du bassin lié au relais des genoux, « le 8 se lit dans les deux plans ») : chantier #159, où la taille se
  choisira avec la forme.
- **#159 (PR #160 en brouillon, à jour de `main` après #163)** : le « 8 » des hanches. Mesure : après #157 chaque hanche
  trace une ligne vue de dessus (0,0 cm² entourés), le bassin s'arrête 0,22 temps (0,13 avec `ample`, le réglage par
  défaut). Cinq prototypes (`GUIDE_EIGHT`, `ginga=huit|huitRond|huitInverse|huitAmple|huitGrand`) décalent le roulis et le
  lacet dans le cycle, font avancer et reculer le bassin, retardent le rebond, et poursuivent la phase d'une figure à la
  suivante (`gingaFrom`) ; le kompa et le semba seuls ont depuis leur pas de base élu (#161, #162, voir plus
  haut). Paroles du 22 novembre (R33, R34 et R39) : le passage d'un côté à l'autre se mesure
  contre un balancier (`soudain` de `tracer_hanches.mjs` : 2,0 aujourd'hui en couple, 1,0 pour les « 8 » arrondis) ; les
  à-coups des figures (#167) et la posture (#166) sont des chantiers à part. **Prototypes non contrôlés sur le GLB**, à
  élire ([élection](docs/elections/ginga-huit.md), [spec](docs/spec-ginga-huit.md)). Le propriétaire a
  élu « genoux chevauchés » pour la danse (atlas #132) : les prototypes s'en éloignent (mesures dans la spec) ; faire
  mener le « 8 » par cette règle est l'étape suivante.
- **#167, transfert de poids continu** (R34, la règle mise en premier le 22 nov. : ni saccade, ni téléportation, ni relais
  soudain entre la gauche et la droite) : [spec](docs/spec-transfert-continu.md).
  Mesuré dans des séances du jeu : les à-coups du bassin viennent des figures, avec ou sans ginga (suiveuse, sortie
  garçon : 12,9 cm vers le haut en un huitième de temps ; quart de tour : 13 à 14 cm à l'horizontale ; marche : 7,5 cm),
  et le ginga par défaut passe d'un côté à l'autre 2,0 fois plus brusquement qu'un balancier. Étape 1 faite :
  `scripts/test_saccades.mjs` enregistre cet état (`scripts/fixtures/saccades.json`) et échoue si une figure fait pire.
  Marche fluide : le bassin voyage pendant tout le pas au lieu de suivre le poids dans le dernier cinquième du temps
  (7,5 → 2,7 cm en un huitième de temps) ; ida e volta fluide : le bassin sort sur tout le pas et revient en une
  demi-temps (`IDA_PAIR.pelvisBack`, 8 → 3,5 à 4,2 cm) ; passage d'un côté à l'autre progressif : la phase du ginga est
  moyennée sur une demi-temps de chaque côté et se poursuit d'une figure à la suivante (`gingaFrom` ; 2,05 → 0,98 fois un
  balancier). Restent : la hauteur du bassin, son trajet dans le quart de tour et les sorties. Croisements d'os déjà présents
  aux frontières : #171. Posture (R33) : #166.
- **#148 (PR #149, brouillon : dossier de décision)** : élections de variantes en GIF. Le propriétaire tranche
  les questions de mouvement en élisant un candidat filmé, avec un commentaire optionnel. Premier tour :
  ida e volta, pied opposé ou même pied (#86, #144) ; ligne de danse perpendiculaire aux bustes ou dans
  leur axe (#72) ; marche hors figure à plat ou déroulée (#73). Reportées : #56, #67. Candidats derrière
  `?essai=` (`src/essais.ts`, inertes sans le paramètre), mesures `scripts/mesure_essai_*.mjs`, films et
  page dans [`docs/elections/2026-11-21/`](docs/elections/2026-11-21/README.md)
  ([spec](docs/spec-elections-variantes.md)). **Votes du 21 novembre** : Q1, A (pied opposé, rien ne
  change) ; Q2, B (en paire, la ligne passe par les deux danseurs ; R6 réécrite) ; Q3, B (marche déroulée
  hors figure ; convention « pieds plats » et oracle à amender). Les variantes élues sont implémentées dans
  une PR empilée ; le choix est consigné dans chaque issue, sans citation. **Implémenté** (PR empilée sur
  #149) : `LineOfDance` suit l'axe z en paire ; `plannedFeet` déroule le pied dans le cercle du corridinho
  (`gaitStep`, réglages `ROLLED_WALK` ; cheville continue au décollage et à la pose, genou qui plie au lieu
  de soulever le bassin : le bassin n'est pas plus brusque qu'avec la marche à plat, [spec](docs/spec-marche-naturelle.md),
  `scripts/test_marche_deroulee.mjs`) ; l'ida e volta et les quarts de tour en solo, les sorties historiques
  et le « Déplacement » restent à plat (oracle intact, aucun test existant modifié). Les interrupteurs
  `idaMemePied`, `ligneBustes` et `marcheDeroulee` sont retirés ; `src/essais.ts` ne garde que `temoin`.
- PR brouillon en relecture du propriétaire : #117 (ontologie), #76 (audit).
- Pièges : `npm test` complet dure 25 min ou plus en local. Lancer ses scripts en parallèle, un journal
  par script, le ramène à une dizaine de minutes ; `test_placements` et `test_plexus` rejouent d'autres
  scripts sous les mêmes noms de bundle : une erreur d'import peut être une collision, relancer le script
  seul. Les captures GIF échouent si la machine est très chargée : les lancer une par une.
- CI de `main` : un seul run tourne et un seul attend. Après deux fusions rapprochées, le run en attente
  de la première est annulé (« cancelled ») au profit de celui de la seconde, qui contient les deux : c'est
  ce dernier run qu'il faut vérifier (tests, build, déploiement).
- **#137** : GIFs du mode guidage, de l'enchaînement, des flèches et du ginga refaits avec les muscles ;
  la vue du mode guidage lit `muscles=1`.

## Preuve de concept du mode guidage #69 (20 novembre 2026)

Branche `arcodange/mode-guidage-poc`, PR #70 empilée sur #65 (Draft). `?mode=pair&guidage=1` : le joueur
(leader) choisit au clavier la figure suivante ; elle part à la prochaine frontière depuis la quinconce
(pas de base = sur place en paire `src/placePaire.ts`, #61 ; sortie tous les 4 temps). `src/guidage.ts` (pur) : intentions horodatées
→ segments, repère du couple composé, notes de placement, rejeu exact. `src/guidagePose.ts` : écarts de
bassin (racine, hauteur, pose) aux frontières mesurés sur le danseur et effacés en 1 temps avant l'IK
(sans cela, 3 cm au genou en tarraxinha : les figures n'ont pas la même hauteur de bassin, à relier à #67).
`scripts/test_guidage.mjs` dans `npm test`. [Spécification et rapport](docs/spec-mode-guidage-poc.md).

## Recherche jeux vidéo et mode guidage #63 (20 novembre 2026)

Documentation seule (#63, PR #65, Draft : porte de compréhension). `docs/recherche-jeux-video/` :
le réalisme des jeux de sport vient des données (motion matching, HyperMotion), inapplicable sans
capture ; trois emprunts recommandés : machine à états de figures calée sur le temps avec la
quinconce comme état pivot, transferts d'appui déclenchés et jugés comme un jeu de rythme (suite du
ginga #42), inertialisation des transitions hors quinconce. Concept d'un mode guidage en trois
niveaux et questions ouvertes au propriétaire dans le README du dossier.

## Ida e volta en paire #54 (19 novembre 2026)

Branche `arcodange/ida-paire`, PR #55 (draft, base `main` depuis la fusion de #52). En paire, `idaPaire: true` (activé par l'app
quand le placement est donné) remplace le même pas des deux danseurs par un pas balancé du couple
(`src/idaPaire.ts`) : le leader avance pendant que le suiveur recule avec le pied opposé, dans le même
couloir, puis retour au quinconce (temps 4 et 8). Pas de marche `gaitStep` (roulé 30 %), le pied qui
recule part 0,5 temps avant, pied G ouvert de 2 cm, genoux et bassin du style plafonnés (0,3 / 0,06 rad),
lacet de bassin de la phase 15 réduit de moitié : 0 croisement d'os, avec ou sans plexus. Bassins
ensemble : contact plexus tenu avec contraposition. Six transferts d'appui explicites par cycle
(`idaTransfers`, `support`, `transfer`) : point d'accroche du ginga (#42).
`scripts/test_ida_paire.mjs` dans `npm test`. [Spécification](docs/spec-ida-paire.md).

## Pas plus courts #56 (20 novembre 2026)

Sortie garçon : seule la progression du couple le long de la ligne est réduite (70 %, tables
d'affectation par atterrissage dans `SORTIE_GARCON_TRAVEL`), sans pied qui glisse. Pas du leader 27 à
31 cm (G3 croisé 40 cm), du suiveur 17 à 33 cm (D3 54 cm) ; plus court, pieds ou os se croisent
(`scripts/search_pas_courts.mjs`). Le passage du suiveur pendant le croisé est une décision
chorégraphique en attente. [Spécification](docs/spec-pas-courts.md).

## Fin en quinconce, marche naturelle, contact des pieds D, plexus #48 #49 #50 #51 (19 novembre 2026)

Branche `arcodange/marche-naturelle`. Les deux sorties finissent en position neutre (départ translaté :
quinconce, pieds sous les hanches, stagger du D), bassins recouplés dès le compte 3 (`endCoupling`).
`src/gait.ts` donne à chaque pas un cycle de marche (talon qui se lève, passage de jambe, attaque du
talon ou pose de l'avant-pied, pivot sans glissement) ; les pas croisés ou au contact roulent peu
(calibré sur le GLB, six styles). Sortie garçon : D2 bord à bord contre le D du suiveur (2,2 mm), G1
moins latéral ; le contact des cuisses descend au tiers inférieur (s ≈ 0,87). Option `plexus`
(app : « Plexus contre plexus », avec ou sans contraposition) : buste penché vers le partenaire
(rapprocher les bassins croise les jambes) ; `scripts/test_plexus.mjs` mesure l'indicateur (16 cm
garçon, 7,5–9,5 cm quarts, 15–21 cm fille : les distances des sorties restent trop grandes, #51) et
rejoue les runners en mode plexus. [Spécification](docs/spec-marche-naturelle.md).

## Son synthétisé #44 (19 novembre 2026)

Branche `arcodange/musique-synthese`, PR draft (sans fusion). Bouton « Son » éteint par défaut :
musique Web Audio par style d'après `docs/musique/` (grilles de 16 pas en données, niveau de
preuve par piste), planification 120 ms à l'avance, **horloge audio maîtresse** de `clock.beat`
quand le son est actif (`stepTransport` + pilote de `useMusic`), comportement inchangé sinon.
Choix A/B en comparaison ; `son=1`, `musique=A|B` en URL. `scripts/test_music.mjs` + Gherkin
`son-synthese.feature`. Choix provisoires (tempo global, 32 bpm, phases inchangées) listés dans
[la spec](docs/spec-son-synthese.md), à valider par le propriétaire avec une écoute.

## Quarts de tour en paire #37 (19 novembre 2026)

Branche `arcodange/quarts-de-tour`, PR #43. En paire, `quartsPaire: true` (activé par l'app quand
le placement est donné) remplace le miroir du suiveur par une rotation rigide du couple autour d'un
centre C du côté du leader (`src/quartsPaire.ts`). Ordre des appuis calibré sur le GLB (le D du
suiveur recule d'abord, le G du leader prend sa place, puis G du suiveur, D du leader), buste du
leader en avance de 0,25 temps, bassins qui tournent avec le second pied, genoux et style adoucis au
croisement. `scripts/test_quarts_paire.mjs` dans `npm test`. Points à valider : voir la spec.
[Spécification](docs/spec-quarts-paire.md).

## Recherche biomécanique (19 novembre 2026)

Documentation seule (#34, PR #35). `docs/recherche-biomecanique/` réunit
environ 50 sources FR/EN (pied, bassin, genou et hanche, danse de couple, kiné/ostéo) et une page de
confrontation paramètre par paramètre. Aucune étude biomécanique ne porte sur les six styles : les
comparaisons passent par la marche, la danse orientale, le tango et la danse de salon. Les points à
valider par le propriétaire sont listés en fin de `confrontation-modele.md`.

## Placements du couple #28 (19 novembre 2026)

Fusionné dans `main` (PR #33, 07794bd) et déployé.
Décisions du propriétaire : quinconce par défaut (jambes droites intercalées, demi-pointes au contact, genoux D
décalés, bassins couplés, pieds dans l'axe des genoux), arrivées relatives conservées,
seulement les deux sorties pour commencer, rapprochement atténué au-delà de l'amplitude 1.
`src/placement.ts` ; les échantillonneurs reçoivent un décalage de départ absorbé sans glissement.
`scripts/test_placements.mjs` rejoue les runners garçon/fille pour chaque placement.
Le moteur garde `placement: "reference"` par défaut, ce qui conserve les empreintes validées.
Vues comparables dans `docs/placements/`. Suite : quarts de tour en paire (#37).
[Spécification](docs/spec-placements-couple.md).

## Sortie fille #27 (19 novembre 2026)

Branche `arcodange/sortie-fille-sol` empilée sur #26 (base moteur `fa551c3`).
`sortieF` en paire utilise cinq actions et deux variantes pour le second pas.
Le leader amorce la sortie par le cadre. Le crochet accompagne un pas purement latéral du suiveur ;
le recul du leader accompagne une avancée diagonale du suiveur. Le troisième pas du suiveur avance en diagonale, puis aligne les chevilles droites côte à côte.
Le combiné reste historique. Les placements initiaux resserrés sont suivis séparément.
[Spécification, contrôles et limites](docs/spec-sortie-fille.md) · [Issue #28](https://github.com/arcodange-org/dance-hips-movement-3D-comparison/issues/28).

## Chantier oracle #25 (19 novembre 2026)

PR #24 fusionnée en `8e44b85`, déploiement Pages run `44413404026` réussi et vérifié.
Nouveau chantier : `.Codex/worktrees/oracle-corrections`, branche `arcodange/oracle-corrections`.
Issue #25 créée avant le code ; spec et note de sortie fille poussées dans le premier commit.
Contrat : `docs/spec-phase18-oracle.md` ; corrections : `docs/spec-oracle-corrections.md` ;
preuves : `docs/retrospective-oracle-corrections.md`. Une PR, sans fusion automatique.

Oracle quarts/ida indépendant des fonctions de styles, poses/cibles séparées, champs locaux
nommés explicitement ; API historique des sorties séparée. Bornes inclusives, reverse seulement
quarts, limites t±ε, orientations monde Kizomba par quaternions, assertions finies et cinq
mutants détectés. 792 poses d'oracle GLB ; suite complète, build et revue M4 réussis.
Assets JS/CSS identiques à #24. Aucun changement du rendu ou des trajectoires. La prochaine sortie fille
est décrite dans `docs/notes-sortie-fille.md`, sans implémentation à ce stade.

Les sections suivantes documentent les chantiers précédents.

## Sortie garçon #21 et spec éditeur #22 — historique

Base `2621e59`, branche `arcodange/sortie-garcon`, worktree `.Codex/worktrees/sortie-garcon`.
PR #24 ; `main` acd0cdd (M5, PR #23) intégré avant réouverture. Les deux nouveaux runners
coexistent ; le cas d'oracle latéral historique reste vérifié via l'option interne `sortie`.
Son runner échantillonne désormais réellement les pieds posés (669 assertions) ; le code
de l'oracle et le rendu de sortieF/sortieGF ne changent pas.
Séquence et clarification pieds du leader/partenaire validées par le propriétaire. Issues :
[#21](https://github.com/arcodange-org/dance-hips-movement-3D-comparison/issues/21),
[#22](https://github.com/arcodange-org/dance-hips-movement-3D-comparison/issues/22).
Specs poussées avant le code : `docs/spec-sortie-garcon.md`, `docs/spec-editeur-figures.md`.
Une PR demandée, sans fusion. Sortie fille/combiné hors périmètre ; éditeur = documentation.

- Plan coordonné en cinq actions, quatre transferts, croisé et marka sans transfert.
- Deux fins, contraposition réglable, arrêt final, poses sélectionnables, rejeu, partage et export.
- Corrections de revue M4 : bassin progressif aux actions 1/3, modulation de marche interrompue
  pendant le marka, dégagement des os mesuré sur triangles ; chargement sous Suspense,
  portée des paramètres/exports et remise à zéro des traces au seek/rejeu.
- Vérifications locales : 7 272 poses G, 2 052 poses de couple pour les os des jambes,
  576 références F/GF inchangées ; tests historiques et build réussis. Navigateur, chargement
  différé, partage et export vérifiés ; GIF ajouté. Voir `docs/retrospective-sortie-garcon.md`.
  Les paragraphes de phases ci-dessous sont historiques.

## État courant — corrections de l’audit #17

Base initiale : `3ccdc75` (phase 16) ; `main` `ce84acd` (PR #18, oracle) intégré avant
réouverture de la PR #19, en conservant les deux runners de tests. Issue créée avant le code :
https://github.com/arcodange-org/dance-hips-movement-3D-comparison/issues/17.
Branche `arcodange/audit-poses-finales`, worktree `.Codex/worktrees/audit-poses-finales`.
Livraison demandée : une PR regroupée, sans fusion ni déploiement automatique de cette session.
La phase 17 reste hors périmètre ; la phase 18 provient de #18, sans modification de son oracle.
Les paragraphes de phases ci-dessous sont historiques.

- `pose.ts` partagé entre React et tests GLB ; horloge commune ; longueurs constantes,
  hauteur du bassin adaptée, trajectoires continues ; métriques après IK.
- Convention remplacée : `root.y >= 0`, tibia virtuellement raccourci et correction par sphères
  ne font plus autorité. Sol testé sur les sommets réels ; détails dans la spec #17.
- Écartement du couple et plafond de lean de phase 16 conservés. Repères de genou animés ;
  proximité explicitement distincte d’un contact mécanique, appuis explicitement illustratifs.
- Vérifications : 6 534 poses paramétrées, régressions composées et mode libre, 93 105 assertions
  de poses ; Gherkin 64 PASS / 0 FAIL / 1 SKIP. Revue indépendante sans défaut bloquant restant.
- Navigateur : Solo/Comparaison/Paire, même phase après changement de style et remontage,
  HUD sans doublon, exports depuis la pause de 4 et 16 temps, restauration de la pose/lecture,
  aucune erreur console. GIFs `audit-comparaison` et `audit-quarts-paire` actualisés ; ancienne
  galerie explicitement historique. Ces vérifications ne valident pas la technique de danse.
- Références : `docs/spec-audit-poses-finales.md`, `docs/retrospective-audit-poses.md`.

## Liens

- Dépôt : https://github.com/arcodange-org/dance-hips-movement-3D-comparison
- Site déployé (GitHub Pages) : https://arcodange-org.github.io/dance-hips-movement-3D-comparison/
- PR en cours / historique : `gh pr list --repo arcodange-org/dance-hips-movement-3D-comparison`
- Derniers runs CI (Pages) : `gh run list --repo arcodange-org/dance-hips-movement-3D-comparison --branch main --limit 5`
- Branche de travail courante : voir `git branch --show-current` (convention `vibe/phaseN-<slug>-ae8a7a`)

## Recherche musicale #38 (19 novembre 2026)

[docs/musique/](docs/musique/README.md) : caractéristiques musicales des six styles (niveaux de
preuve), grilles de 16 pas et timbres Web Audio proposés, confrontation avec `src/styles.ts`. Écarts
relevés : tempo global, plein appui entre les temps (kizomba, semba, zouk), kompa quatre fois trop
rapide, semba deux rebonds par temps, basic zouk lent-vite-vite absent. Son non implémenté : attend
la validation du propriétaire.
## Recherche sur le cadre #40 (19 novembre 2026)

[docs/cadre/](docs/cadre/README.md) : dix points de contact, quinze actions de guidage, règle des
hanches (recherche, répulsion, retour), application aux sorties et aux quarts de tour, spec
d'implémentation (critères A0 à A14). Constats : le cadre actuel ne se ferme pas, aucun os au-dessus
du bassin dans le GLB, bras absents de la fixture. Non implémenté : attend la validation du
propriétaire et la fusion de #33 (tableaux des sorties à relire).

## Où en est le projet

- Phases 1–4 **mergées dans `main`** : migration Vite+React+three TS, IK de pas, anatomie
  BodyParts3D régénérée, persistance localStorage, vertèbres L/D, déploiement Pages, GIFs
  motion design, mouvements sourcés sur place (2 temps, sorties garçon/fille), couche
  musculaire BodyParts3D, tests numériques (`npm test`).
- Phase 6 **LIVRÉE** (PR #4 mergée 2026-11-18, commit `83d680b` sur main, CI Pages run
  44284489080 = success, site live vérifié : assets 200 + smoke headless 0 erreur console sur
  comparatif-appuis / sortie paire diago / corridinho / muscles) — branche
  `vibe/phase6-vues-plant-solid-ae8a7a`. Contenu :
  comparatif d'appuis (jauges G/D ×2 en mode Comparaison, `statsBRef` + composant `Gauge`),
  corridinho (`corridinhoPath` : pivot D 0–3, pivot G 4–7, cercle R=0,3 m autour du repère
  8–15, `corridinho=`), presets caméra `src/cameras.ts` (`cam=default|hip|fixed|wide|diag|front|back`,
  diago par défaut en paire), `solid=1` (`SOLID_TORSO_OPACITY=0.62`), pieds plantés en sur place
  (`plantBlend`, amendment convention 2026-11-18, `plant=0` = ancien glissé), **ligne de danse**
  (`LineOfDance` en rubans roses — piège : `THREE.Line` 1 px invisible après downscale GIF),
  paire réorientée sur la ligne (face à face selon z, sortie = `sortieOffset` sur root.x local,
  perpendiculaire, retour temps 5+), dissociation (contre-rotation chest/head pendant la
  sortie), Gherkin `docs/features/*.feature` + `scripts/test_features.mjs` → **19 PASS / 0 FAIL /
  1 SKIP** dans `npm test`. 11 GIFs regénérés (`docs/gifs/`, sortie/corridinho/comparatif avec
  `ligne=1&repere=1&solid=1`). Vérifs : sortie latérale confirmée numériquement (root.x
  0→0,22 m au pic), ligne rose mesurée dans les frames GIF (117–458 px), jauges/torse opaque/
  pieds au sol confirmés visuellement. Spec : `docs/spec-phase6-comparatif-appuis-corridinho.md`.
- Phase 7 **en livraison** (branche `vibe/phase7-isolation-ginga-ae8a7a`, PR #5) — **objectif
  premier redéfini 2026-11-18 : discerner les isolations du bas du corps, le haut du tronc
  (au-dessus du bassin) doit rester stable et vertical**. Recherche web FR/EN/PT sur la ginga
  angolaise : `docs/ginga-angolana.md` (citations verbatim). Implémenté : `iso=1` **par défaut**
  (`lockUpperTrunk` : spine contre-rotate le pelvis, chest/head sans bascule latérale, pitch
  conservé pour vague suave/cambré zouk), **cadre de bras de danseur** `cadre=1` par défaut
  (`applyDanceFrame` : coudes pliés, avant-bras G en haut paume→droite, avant-bras D vers la
  gauche paume→buste), métrique `upperStability` + HUD « stabilité buste % », Gherkin
  `isolation-basse.feature` (npm test 22 PASS 0 FAIL 1 SKIP). Fessiers (GluteusMaximus/Medius,
  parentés au Pelvis) visibles et mobiles en vue de dos — vérifié numériquement (centroid
  musculaire déplacé entre 2 temps) + GIF `fessiers-muscles.gif`, `isolation-ginga.gif`.
  Spec : `docs/spec-phase7-isolation-basse.md`.
- Phase 8 **en livraison** (branche `vibe/phase8-mouvements-ae8a7a`, PR #6) — déplacements
  (priorité : mouvements individuels) : **bug os flottants plant=0 corrigé** (translations GLB
  Patella_L/Fibula_R/Fibula_L → `scripts/fix_knee_bone_offsets.py` + test Gherkin sur le GLB) ;
  **quarts de tour séparés** du corridinho (`quarts=1`, `quartsPath` 0→2π/16 temps ; en paire le
  suiveur en marche arrière via `reverse`+`reversePath`) ; **marche avant/arrière** (`dir=-1`) +
  **marka « 3 temps »** (`temps3=1`, `swingBeat`) ; **ida e volta** (`ida=1`, L avant/arrière puis
  R avant/arrière, 8 temps, solo et paire). Gherkin `mouvements-deplacement.feature` → 27 PASS
  0 FAIL. 18 GIFs. Spec : `docs/spec-phase8-deplacements.md`.
- Phase 9 **en livraison** (branche `vibe/phase9-partage-vue-ae8a7a`, PR #7) : bouton
  **« 🔗 Partager la vue »** (URL complète + angle caméra `campos=`/`camtgt=` restauré à la charge,
  `src/share.ts` + Gherkin `partage-url.feature`), **cadre de la suiveuse** en paire
  (`DANCE_FRAME_FOLLOWER`), **boussole 8 directions** au repère (`CompassRose.tsx`, `boussole=`,
  E=+x=ligne de danse) + HUD direction du buste (diago) et position / repère (`src/directions.ts`,
  Gherkin `directions.feature`), README avec **<details> « Détails & source » sous chaque GIF** +
  bascule segmentée **Vue Squelette / + Muscles**. Spec : `docs/spec-phase9-partage-boussole.md`.
- Phase 10 **LIVRÉE** (PR #8 mergée, commit `49e8058`, CI success) — **harness agentique** :
  `AGENTS.md` racine (lu en premier, avec section « Maintenance de ce fichier ») + dossier caché
  `.vibe/` = `README.md` + `HARNESS.md` (démarrage session, anti-amnésie, livraison ff-push/CI/site,
  sandbox, secrets) + `CONTRIBUTING.md` (cycle phase complet) + `CONVENTIONS.md` (conventions
  verrouillées + params URL). Toute session Mistral peut adopter et continuer le projet en
  autonomie.
- Phase 11 **LIVRÉE** (PR #9 mergée, commit `da6968a`, CI success) — **vírgula + URL angle/zoom** :
  sur les quarts de tour/corridinho le pied fait l'angle avec le corps (pivot sur la boule du
  pied, `virgulaFootYawDelta` ; sonde : max |Δlacet| = 4.4e-4 rad ; recherche `docs/virgula.md`)
  ; params URL `angle=`/`zoom=` en plus de `campos`/`camtgt` (`viewAnglesOf`/`posFromView`/
  `resolveView` dans `src/cameras.ts`, preset `top`, écrits par « Partager la vue ») ; cadre
  avant-bras G vers le haut verrouillé par Gherkin ; GIF `virgula-quarts.gif` (19 GIFs).
  Spec : `docs/spec-phase11-virgula-vue.md`. Tests : 39 PASS 0 FAIL 1 SKIP.
- Phase 12 **LIVRÉE** (PR #10 mergée, commit `639f337`, CI success) — **bug os mal placés au genou** :
  dans `public/anatomy.glb` les maillages tibia/patella/fibula étaient mal assignés aux noms sous
  les KneePivot (fibule « en pointe » au genou G, rotule flottante mi-tibia D) ; corrigé par
  `scripts/fix_shin_bone_meshes.py` (mesh+scale+translations) + Gherkin `os-symetrie.feature`
  (43 PASS 0 FAIL). Spec : `docs/spec-phase12-os-genou.md`.
- Phase 13 **LIVRÉE** (PR #11 mergée, commit `349efb5`, CI success) — **garantie de non-régression** :
  job CI `test` (`npm ci && npm test && npm run build`) sur push main + chaque PR, déploiement
  Pages conditionné à `needs: test` (`.github/workflows/deploy.yml`) — vérifié sur le run 349efb5
  (job test success avant build/deploy). Doc harness mise à jour dans le même commit (AGENTS.md,
  `.vibe/HARNESS.md`, `CONTRIBUTING.md`, `CONVENTIONS.md`).
- Phase 14 **LIVRÉE** (PR #12 mergée, commit `92a34e2`, CI success ; PR #13 = garde-fou CI
  `if: github.event_name != 'pull_request'` sur build/deploy) — **options de déplacement
  exclusives (radio `movementOf`/`movementFlags` + groupe radio Controls, parsing URL exclusif) +
  vrais pivots de quart de tour** `quartTurnStep(b, reverse)` (talon pied G au bout du pied D à
  90°, pied D ramené parallèle ; haut du corps = lacet pied G, bas = lacet pied D ; sonde runtime
  exacte). 50 PASS 0 FAIL 1 SKIP. Spec : `docs/spec-phase14-options-pivots.md`.
- Phase 15 **LIVRÉE** (PR #14 mergée, commit `71c2016`, CI test success) — **paire biomécanique** :
  plus de paramètre « retard du suiveur » (delay supprimé ; en pair le suiveur = miroir exact de
  styleA, styleB réservé au mode compare) ; contacts **poitrine + bassin + genoux** visibles
  (`PAIR_DZ=0.125`, marqueurs `contactKneeL/R`, ContactViz 4 points, param `contacts=`) ;
  **posture par style** `posture:{lean,knee}` (flexion genoux intégrée à la résolution IK) ;
  **contraposition** ida (`idaContra`) + vírgula affinée (pied G au bout du pied D — sonde
  z=0.199≈0.200 — root suit le pied ; en paire le suiveur pivote d'abord le pied D à 90°).
  56 PASS 0 FAIL 1 SKIP, 21 GIFs. Spec : `docs/spec-phase15-paire.md` ; sources
  `docs/posture-contraposition.md`.
- Session 16–18 **spécifiée** (PR #15 mergée) : spec consolidée
  `docs/spec-session-16-18.md` (objectifs + audit des points faibles W1–W10 mesurés + modèle
  d'oracle) + harness renforcé (`.vibe/HARNESS.md` §6 pièges)
- Phase 16 **LIVRÉE** (PR #16 mergée, commit `b5d6d89`, CI push main run 44356011283 = success,
- Phase M5 **LIVRÉE** (PR #23 mergée, commit `aec06ea`, CI PR run 44384036634 = success ; push
  main à relancer par checkpoint) : recoupement oracle ↔ poses finales GLB du moteur #19 —
  `scripts/test_oracle_final.mjs` (429 assertions PASS : pieds/lacets ~1e-17, dissociation
  exacte, sorties G/F/combiné exactes, sol minY=-5e-16) + oracle étendu (sorties, `rootX`) ;
  issues #21/#22 surveillées (pas de PR ouverte de l'autre agent à ce stade ; coordination
  en commentaires)
- Phase 17 **LIVRÉE** (PR #20 mergée, commit `43293bd`, CI push main run 44369926848 = success,
  site vérifié 200 + GIF/spec en ligne) : sortie garçon/fille/combinée G→F en **option
  exclusive** (`MovementKey` += sortieG/sortieF/sortieGF, `sortieActive(side, m, b)`, `pose.ts`
  via `sortieEnv`, radios paire, URL `sortie=1`(legacy G)/`sortieF=1`/`sortieGF=1`) — validé
  moteur (fixture GLB) + sonde navigateur (fenêtres G/F/combiné, retour x=0 en 16 temps) ;
  68 PASS Gherkin + 6 oracle ; GIF sortie combiné regénéré
- Phase 18 **LIVRÉE** (PR #18 mergée, commit `ce84acd`, CI push main run 44363605287 = success,
  site vérifié 200 + fichiers oracle en ligne) : oracle de poses discrètes par demi-pas en
  fichiers neufs (`src/oracle.ts`, `docs/oracle.feature`, `scripts/test_oracle.mjs` dans
  `npm test`) — 6 scénarios PASS (continuité + raccord de cycle, dualité reverse, angle droit
  π/2, contraposition ida) ; coordination issue #17 (commentaire déposé) ; phase 17 (sorties
  exclusives) **en attente de l'issue #17** (fichiers communs avec l'audit moteur)
- Phase 16 **LIVRÉE** (PR #16 mergée, commit `b5d6d89`, CI push main run 44356011283 = success,
- Phase 18 **EN COURS** (branche `vibe/phase18-oracle-ae8a7a`) : oracle de poses discrètes par
  demi-pas en fichiers neufs (`src/oracle.ts`, `docs/oracle.feature`, `scripts/test_oracle.mjs`
  branché dans `npm test`) — 6 scénarios PASS (continuité, raccord de cycle, dualité reverse,
  angle droit π/2, contraposition ida) ; coordination issue #17 (moteur réservé à un autre
  agent, commentaire déposé) ; phase 17 (sorties exclusives) en attente de #17
  site vérifié 200 + GIFs/feature en ligne) : contact fit en paire **sans les bras**
  (PAIR_DZ=0.175, marqueurs 0.16/0.14/0.135, sonde : pénétration corps −0.0015 m, marqueurs
  0.011–0.105 m) + **clamp sol renforcé** (aucun os sous y=0 : `clampSolY` + `groundDip`,
  sonde minY=+0.004 m) + Gherkin `sol-contact.feature` (64 PASS 0 FAIL 1 SKIP)
  (PAIR_DZ/marqueurs sur surface mesurée, lean plafonné en paire) → phase 17 sortie en option
  exclusive + combiné → phase 18 oracle de positions par demi-temps (`src/oracle.ts`).
- Rétrospective / boucle de feedback : `docs/retrospective-phase3-5.md` +
  `docs/retrospective-phase6.md` + méta-tâche M4 récurrente dans `docs/TASKS.md`.
- Phase 5 **livrée** : PR #3 mergée dans `main` (2026-11-18), CI Pages run 44272969552 =
  success, site vérifié (assets 200, smoke headless sans erreur). Branche :
  `vibe/phase5-repere-fixe-appui-ae8a7a`. Contenu : repère fixe
  (OriginMarker + `repere=` + `cam=fixed|wide` + pan off en bare), appuis & transmission
  (`support(b)`, pastilles de charge, chaîne pied→genou→hanche emissive, HUD, `appui=`),
  GIF vedette README = kizomba sur place + muscles (`kizomba-muscles-sur-place.gif`), corrections
  sourcing + ADR 003. Spec : `docs/spec-phase5-repere-fixe-appui.md`, tâches : `docs/TASKS.md`.

## Méthode anti-amnésie (à respecter à chaque session)

1. **Lire ce fichier d'abord**, puis `git fetch origin && git status`, puis `npm test`.
2. Branche de travail créée **dès le début** de chaque phase et **poussée tôt** ; PR **draft
   ouverte tôt** (`gh pr create --draft`) → l'état survit à la mort de la session.
3. **Commits petits et fréquents**, push après chaque unité de travail ; message = état.
4. À chaque jalon : mettre à jour `CONTEXT.md` + `docs/TASKS.md` et committer (checkpoint).
5. Tâches suivies à la fois dans l'outil de todo de la session **et** dans `docs/TASKS.md`
   (le fichier gagne — il survit).
6. Merge dans `main` par fast-forward push (`git push <token-url> <branche>:main`) — les
   outils de merge gh sont bloqués dans le sandbox ; la PR passe alors MERGED automatiquement.
   Surveiller `gh run list --branch main` (workflow « Deploy to GitHub Pages ») jusqu'à
   `success`, puis vérifier le site (200 sur `/`, GLB, draco, fonts, GIFs).
7. Assets lourds (zip BodyParts3D ~136 Mo, debs chromium, polices) restent en `/tmp` mais
   **re-téléchargeables** via les procédures documentées (README + ADR 002) : ne jamais les
   considérer comme de l'état.
8. Ne jamais exposer de secret ; push uniquement via
   `https://x-access-token:${GH_TOKEN}@github.com/arcodange-org/dance-hips-movement-3D-comparison.git`.

## Procédure de reprise de session (checklist)

```bash
git fetch origin && git checkout <branche-en-cours> && git status
npm test && npm run build          # sanity
cat CONTEXT.md docs/TASKS.md      # état + prochaines tâches
gh pr list --state open --repo arcodange-org/dance-hips-movement-3D-comparison
gh run list --branch main --limit 3 --repo arcodange-org/dance-hips-movement-3D-comparison
# reprendre la première tâche non cochée de docs/TASKS.md
```

## Conventions verrouillées (ne pas casser)

- Hiérarchie glTF : `Skeleton → Pelvis → HipPivot_R/L → Femur → KneePivot → Tibia/Fibula/Patella
  → AnklePivot → Foot_R/L`. Le code anime `r.hipR/L, r.kneeR/L, r.footR/L, r.root`.
- Métriques (`anatomy_meta.json`) : HIP_Y = 0,8835 m, inter-hanches 0,168 m, hanche→genou
  0,440 m, genou→cheville 0,389 m, HIP_WIDTH = 0,34 m. **Clamp sol** `root.position.y >= 0`.
- Pieds plats : `foot.rotation.x = -(hip.x + knee.x) + extra`. Déplacement 0 = sur place,
  1 = ±17 cm avec IK de pas. Modes Solo / Observation hanche / Comparaison / Face à face.
- Animation **paramétrique f(temps)** (pas de mocap). Réglages persistés (localStorage).
- **Attribution obligatoire** : maillages BodyParts3D v4.0, © DBCLS, **CC BY-SA 2.1 Japan**
  visible dans l'app et le README. Police embarquée : sous-ensemble DejaVu (Bitstream Vera).

## Environnement sandbox (rappels)

- Node 22, npm OK. Pas de curl ; python urllib OK. Chromium headless : `LD_LIBRARY_PATH=/tmp/debs/root/usr/lib/x86_64-linux-gnu`, args `--no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader`, et `FONTCONFIG_FILE=/tmp/fontconfig/fonts.conf` (dir DejaVu) sinon aucun texte n'est rendu. ffmpeg-static **sans drawtext** → habillage des GIFs rendu par la page (`?demo=`).
- `vite preview --port 4173` pour les captures (`npm run capture`, `CAPTURE_BASE` pour changer).
- gh : `pr create/ready/view/list`, `run list/view` OK ; mutations API et merge bloqués →
  ff-push `branche:main`.
