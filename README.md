# Fond de boîte

[**ZIP 1.2.0**](https://github.com/PliQuartz/fond-de-boite/releases/download/v1.2.0/fond-de-boite-1.2.0.zip) · [**Atelier en français**](https://pliquartz.github.io/fond-de-boite/) · [**Open in English**](https://pliquartz.github.io/fond-de-boite/#en) · [English quick start](#finish-the-tulip) · [Full English guide](README.en.md)

**Terminez une mosaïque avec les pièces qui vous restent.** Le haut est déjà collé et le rouge vient à manquer ? Entrez vos quantités. L’atelier adapte les cases libres, garde les réservations et indique où corriger la feuille.

*Plan a mosaic with the tiles you have left. Keep the rows you’ve already laid and mark any tiles that must stay in place. Choose **English** in the workshop or open the page with `#en`.*

![La tulipe. Deux rangs collés, 31 pièces pour 32 cases. Passer C de 8 à 9 permet de reprendre avec AABBBAAA. Le point indique le B réservé en colonne 3.](exemples/reprise.png)

## Démarrer

Extrayez le dossier entier puis ouvrez [index.html](index.html) avec JavaScript activé. L’atelier démarre en français et fonctionne hors ligne, sans installation ni compte. Les clémentines sont un exemple modifiable.

**English** et **Français** changent la langue sur place, même dans une fenêtre de confirmation. Les quantités, réservations, rangs, annulations et saisies restent en place. L’écran de départ et la liste des exemples proposent des noms dans la langue choisie. Une fois un projet choisi, ses propres textes restent tels quels. Les fichiers ouverts avec **Ouvrir** conservent toujours leurs noms de pots et leur titre.

### Il manque une pièce

[Ouvrir la tulipe](https://pliquartz.github.io/fond-de-boite/#tulipe) dans un nouvel onglet ou suivre la première étape hors ligne.

1. Dans **Exemples**, choisissez **La tulipe** et confirmez le remplacement. Les deux premiers rangs sont déjà collés. La case du rang 3, colonne 3, est réservée en B.
2. Il reste 32 cases et 31 pièces. La feuille et la validation sont bloquées. Vous pouvez déjà **Enregistrer** le brouillon.
3. Dans la colonne **En pot**, passez C de 8 à **9**. Le tableau doit annoncer 20 A, 3 B et 9 C à poser. Le reste vaut zéro. Passez à **Lettres** pour vérifier le rang 3, `AABBBAAA`.
4. Ouvrez **Feuille de pose**. Imprimez en A4 portrait ou téléchargez le SVG. Le trait sépare les rangs collés des suivants. Une lettre identifie chaque couleur, même sur papier monochrome.
5. Pour simuler la suite, choisissez **Valider la pose** puis **Déduire et valider** avec le rang 3. Les pots contiennent 15 A, 0 B et 9 C. La flèche Annuler permet de revenir en arrière.

## Avec votre propre dessin

**Mon image** accepte un PNG ou un JPEG fixe. Réglez colonnes, rangs, cadrage et nombre de pots. Vérifiez le petit aperçu avant de remplacer le projet. Vous pourrez renommer la mosaïque avec le crayon.

- **Dans les pots**, touchez une lettre pour choisir la couleur réelle et son nom. Ajustez les quantités. La proposition initiale est une estimation tirée du dessin. Comptez les pièces disponibles et confirmez les quantités.
- Pendant la saisie d’un pot, le motif donne un aperçu à chaque chiffre. Remettre le même nombre dans la même saisie conserve le plan. **Échap** rétablit le contenu initial du champ. **Entrée**, **Tab** ou un clic ailleurs terminent cette saisie. Une nouvelle quantité devient alors le point de départ de la suivante.
- **Rangs déjà collés** permet d’inscrire une pose commencée ailleurs. Faites-le avant toute validation. Entrez les rangs complets du haut, de gauche à droite, une ligne par rang. Les boutons des pots permettent de le faire sans taper. Ces pièces ont déjà quitté les pots. **Cette opération laisse les quantités inchangées.**
- **Choisir une case** permet de réserver une teinte à une position précise. Vous pouvez aussi cliquer sur la grille ou vous y déplacer avec les flèches et Entrée. Le coin supérieur gauche est au rang 1, colonne 1. Le point noir indique une réservation. Un manque pour cette couleur bloque la pose même si le total suffit.
- **Lettres** puis **Agrandir** facilite la lecture des petits carrés. **Modèle** ignore le stock. Pour coller, suivez les lettres de la **Feuille de pose**, rang après rang. Après avoir collé les pièces prévues, ouvrez **Valider la pose**. Comparez les lettres avec le rang réellement posé avant de le déduire des pots. Si vous validez plusieurs rangs, dépliez les suivants pour les contrôler.
- Si la répartition change, le lien sous les pots liste les cases libres modifiées depuis le plan d’ouverture ou le premier plan calculable. Chaque changement donne un rang, une colonne et les deux couleurs. Après avoir refait votre feuille, vous pouvez prendre le nouveau plan comme repère.

### Les 28 pièces sont là. Pourquoi la pose est-elle bloquée ?

[Ouvrir le hibou](https://pliquartz.github.io/fond-de-boite/#hibou) dans un nouvel onglet ou choisir **Exemples → Hibou → Remplacer le projet**. Le haut est déjà collé. Il reste quatre rangs de sept cases et 28 pièces en pot. Une seule est ambre. Comment la garder pour l’œil de gauche, sans rien ajouter ?

1. Passez à **Lettres**. Les deux points noirs du rang 3 réservent C pour les deux yeux. Le pot C ne contient qu’une pièce.
2. Choisissez l’œil de droite, au rang 3, colonne 5, puis **Libérer la case**. Le rang devient `ABCBABA`. L’œil de gauche reste ambre. L’autre passe au crème.
3. Comparez **Modèle** et **Lettres**. Au premier rang, le carré bleu déjà collé au centre reste en place. **Annuler** remet les deux réservations. Essayez alors de libérer l’autre œil.

Pour simuler la pose, choisissez **Valider la pose**, sélectionnez le rang 3 et dépliez le deuxième rang proposé. Après **Déduire et valider**, il reste 8 A et 6 B. Si les deux yeux doivent rester ambre, gardez les deux réservations et attendez une deuxième pièce C.

Quand vous choisissez un exemple, son adresse ouvre le modèle vierge dans un nouvel onglet. Le lien suit aussi **Annuler** et **Rétablir**. Il ne contient ni vos modifications ni les fichiers importés. Pour transmettre votre propre variante, enregistrez le projet JSON.

### Essai distinct avec une image fournie

![Voilier à quatre couleurs](exemples/voilier.png)

1. Ouvrez [voilier.png](exemples/voilier.png) avec **Mon image**. Choisissez **14 colonnes, 11 rangs, 4 pots** et gardez l’image entière. Les estimations sont 84 A, 30 B, 25 C et 15 D.
2. Dans **Rangs déjà collés**, entrez `AAAAAABDDDAAAA`. Vérifiez que les pots n’ont pas changé. Réservez la couleur D au rang 2, colonne 8.
3. Imaginez qu’il reste **75 A, 29 B, 25 C et 11 D**. Entrez ces quatre quantités et confirmez. Il reste 140 cases pour 140 pièces. Dans le relevé des changements, un D devient A. Le premier rang et le D réservé restent en place.
4. Essayez 74 A. La feuille devient indisponible. Revenez à 75 ou gardez le brouillon pour plus tard.

## Garder le projet

**Enregistrer** demande le téléchargement d’un **JSON modifiable**. Vérifiez sa présence dans les téléchargements avant de choisir **J’ai ma copie**. Si le fichier manque, choisissez **Plus tard** et gardez la fenêtre ouverte. **Ouvrir** recharge le JSON, y compris les fichiers de l’édition 1.0.0. Le SVG sert uniquement à la pose.

| Sur la tulipe | Nom proposé |
| --- | --- |
| C vaut 8, feuille indisponible | `mosaique-8x6-02-prep.json` |
| C vaut 9, feuille imprimable | `mosaique-8x6-02-plan.json` |
| Après la pose du rang 3 | `mosaique-8x6-03-plan.json` |

Le nombre après la taille correspond aux rangs déjà collés. **prep** indique un brouillon, y compris un stock estimé. **plan** indique une feuille disponible. Ces suffixes sont les mêmes dans les deux langues. Deux projets de même taille au même stade peuvent encore avoir le même nom. Le navigateur peut aussi le modifier. Renommez une copie pour garder les deux.

**Avant de remplacer**, vérifiez les noms des pots, le prochain rang et les réservations. Par exemple, deux pièces ivoire de finitions différentes peuvent avoir la même couleur à l’écran. Distinguez-les par leur lettre et leur nom. Dépliez les rangs collés ou les autres réservations pour retrouver une position. **Annuler** garde l’ouvrage ouvert.

Si deux brouillons portent le même nom, comparez les **Lettres mémorisées** avant de choisir. Par exemple, au rang 2, `CBA` et `CCA` désignent deux variantes, même si les couleurs semblent identiques. Le premier rang non collé apparaît directement quand le fichier garde un ancien calcul. Dépliez les suivants avec **Tab** puis **Entrée**. **Échap** ferme l’aperçu sans remplacer le projet.

Ces lettres peuvent changer, notamment si une réservation est plus récente. Confirmez ou corrigez les quantités. Vérifiez ensuite la **Feuille de pose** avant de coller.

Un projet incohérent ou contenant deux fois le même champ dans un même objet JSON est refusé. L’atelier indique la ligne du doublon. Gardez votre travail en cours et choisissez une autre copie du fichier.

Aucune sauvegarde automatique. Le navigateur peut prévenir avant la fermeture, mais cette alerte peut être absente, notamment sur mobile. Les 60 dernières modifications au plus sont annulables dans la fenêtre. L’historique et le repère de comparaison ne sont pas conservés dans le JSON.

## Limites utiles

- Grille rectangulaire de 2 à 36 cases par côté. Une pièce carrée par case. De 2 à 10 pots de 0 à 9 999 pièces. Une valeur vide garde le plan en attente.
- Seuls des rangs entiers consécutifs depuis le haut sont figés. Les réservations restent à poser et comptent dans le stock. Une couleur déjà collée garde sa teinte. En cas d’erreur sur un rang figé, annulez avant de fermer ou repartez de la copie précédente.
- PNG et JPEG de 12 Mio et 16 millions de pixels au plus, 16 384 pixels par côté au maximum. Transparence sur blanc. Projets JSON jusqu’à 128 Kio.
- La répartition privilégie la proximité des teintes. Vérifiez le dessin et la couleur réelle des pièces à la lumière de l’atelier. Réservez les détails importants, comme un œil ou une lettre.
- L’application n’envoie pas vos fichiers. Le JSON contient le modèle réduit, les noms des pots, leur contenu et le plan. Il peut permettre de reconnaître le dessin. Vérifiez vos fichiers avant de les partager.

[Lire la méthode, le format et les essais reproductibles](METHODE.md)

## Finish the tulip

Two rows are already laid. You have 31 tiles for 32 cells and find one more green tile.

1. Open [the workshop in English](https://pliquartz.github.io/fond-de-boite/#en) in a fresh tab. If you opened `index.html` with a double click, choose **English**. Go to **Examples → The tulip → Replace project**.
2. Under **Tile pots**, change **C · Leaf** from 8 to 9 in the **In pot** column. Use **Go to pots** on a small screen. Look for **Just enough tiles**.
3. Choose **Letters**. Row 3 reads `AABBBAAA`. The dot in column 3 marks one reserved B. It counts towards the three red tiles.
4. Choose **Placement sheet → Download SVG**. For an editable copy, use **Save**. Check for `mosaique-8x6-02-plan.json` in your downloads before choosing **I have my copy**. The earlier draft ends in `-prep.json`. Use **Open** to resume.
5. In the example, choose **Confirm rows → Deduct and confirm** for row 3. Expect 15 A, 0 B and 9 C left. With real tiles, only deduct rows you have already laid.

[English guide with the sailboat, keyboard controls and limits](README.en.md)

## Signaler un écart · Report a mismatch

[Ouvrir un ticket](https://github.com/PliQuartz/fond-de-boite/issues) avec la version, le navigateur et le résultat sur **La tulipe**. Par exemple, « C de 8 à 9 · **Lettres** · rang 3 attendu `AABBBAAA` · obtenu ___ ». Gardez vos photos, captures et fichiers privés.

[Report a problem](https://github.com/PliQuartz/fond-de-boite/issues) using **The tulip**. Include the version, browser and “C from 8 to 9 · **Letters** · row 3 expected `AABBBAAA` · observed ___”. Keep photos, screenshots and files private.

Pour proposer une correction, ajoutez un test minimal sur une grille fictive. Suivez les [commandes de vérification](METHODE.md#refaire-les-contrôles) puis contrôlez les rangs, le SVG et la réouverture. If you contribute a fix, include a small synthetic example and check the exported layout after reopening it.

PliQuartz · [Licence MIT](LICENSE)
