# Fond de boîte

[**Essayer dans le navigateur**](https://pliquartz.github.io/fond-de-boite/) · [**ZIP hors ligne · 1.0.0**](https://github.com/PliQuartz/fond-de-boite/releases/download/v1.0.0/fond-de-boite-1.0.0.zip) · [**English quick start**](#finish-the-tulip)

**Terminez une mosaïque avec les pièces qui vous restent.** Le haut est déjà collé et le rouge vient à manquer ? Entrez vos quantités. L’atelier adapte les cases libres, garde les réservations et indique où corriger la feuille.

*Plan a mosaic with the tiles you have left. Keep the rows you’ve already laid and mark any tiles that must stay in place. The controls are in French.*

![La tulipe. Deux rangs collés, 31 pièces pour 32 cases. Passer C de 8 à 9 permet de reprendre avec AABBBAAA. Le point indique le B réservé en colonne 3.](exemples/reprise.png)

## Démarrer

Ouvrez [l’atelier](https://pliquartz.github.io/fond-de-boite/) ou extrayez le ZIP en entier puis ouvrez [index.html](index.html) avec JavaScript activé. L’atelier fonctionne hors ligne, sans installation ni compte. Les clémentines sont un exemple modifiable.

### Il manque une pièce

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
- **Lettres** puis **Agrandir** facilite la lecture des petits carrés. **Modèle** montre l’image réduite avant adaptation. Pour la pose, suivez les lettres du plan, rang après rang. Après avoir collé les pièces prévues, ouvrez **Valider la pose**. Comparez les lettres avec le rang réellement posé avant de le déduire des pots. Si vous validez plusieurs rangs, dépliez les suivants pour les contrôler.
- Si la répartition change, le lien sous les pots liste les cases libres modifiées depuis le plan d’ouverture ou le premier plan calculable. Chaque changement donne un rang, une colonne et les deux couleurs. Après avoir refait votre feuille, vous pouvez prendre le nouveau plan comme repère.

### Essai distinct avec une image fournie

![Voilier à quatre couleurs](exemples/voilier.png)

1. Ouvrez [voilier.png](exemples/voilier.png) avec **Mon image**. Choisissez **14 colonnes, 11 rangs, 4 pots** et gardez l’image entière. Les estimations sont 84 A, 30 B, 25 C et 15 D.
2. Dans **Rangs déjà collés**, entrez `AAAAAABDDDAAAA`. Vérifiez que les pots n’ont pas changé. Réservez la couleur D au rang 2, colonne 8.
3. Imaginez qu’il reste **75 A, 29 B, 25 C et 11 D**. Entrez ces quatre quantités et confirmez. Il reste 140 cases pour 140 pièces. Dans le relevé des changements, un D devient A. Le premier rang et le D réservé restent en place.
4. Essayez 74 A. La feuille devient indisponible. Revenez à 75 ou gardez le brouillon pour plus tard.

## Garder le projet

**Enregistrer** demande le téléchargement d’un **JSON modifiable**. Vérifiez sa présence avant de confirmer que vous avez la copie, puis rouvrez-la avec **Ouvrir**. Gardez un fichier distinct avant une étape importante. Deux noms suggérés peuvent être identiques, choisissez un autre nom pour préserver une ancienne copie. Le SVG sert à la pose et ne se recharge pas comme projet.

**Avant de remplacer**, vérifiez les noms des pots, le prochain rang et les réservations. Par exemple, deux pièces ivoire de finitions différentes peuvent avoir la même couleur à l’écran. Distinguez-les par leur lettre et leur nom. Dépliez les rangs collés ou les autres réservations pour retrouver une position. **Annuler** garde l’ouvrage ouvert.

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

Two rows are already glued down. You have 31 tiles for 32 spaces. You find one more green tile.

1. [Open the workshop](https://pliquartz.github.io/fond-de-boite/) in a fresh tab. For offline use, extract the [ZIP](https://github.com/PliQuartz/fond-de-boite/releases/download/v1.0.0/fond-de-boite-1.0.0.zip) and open `index.html`. Choose **Exemples → La tulipe → Remplacer le projet**. The layout is unavailable until you have enough tiles.
2. Find **Dans les pots**. On a small screen, tap **Voir les pots**. In the **En pot** column, change **C · Feuille** from 8 to 9. **Stock exact** means you have just enough.
3. Choose **Lettres**. Read row 3 from left to right. Expect `AABBBAAA`. The reserved B in column 3 is one of the three red tiles. Check the actual colours before gluing.
4. Choose **Feuille de pose → Télécharger le SVG** for the layout. To resume later, select **Enregistrer**, check that the JSON file downloaded, then choose **J’ai ma copie**. Give each copy a distinct name. Choose **Ouvrir** to reopen the JSON. Saving is manual.
5. In this example, try **Valider la pose → Déduire et valider** for row 3. Expect 15 A, 0 B and 9 C left. For real work, check the row you actually laid before deducting the tiles.

The grid allows 2 to 36 cells per side and 2 to 10 colours. Only consecutive rows from the top can be marked complete. Treat downloaded files as private. The layout may reveal the original design.

## Signaler un écart · Report a mismatch

[Ouvrir un ticket](https://github.com/PliQuartz/fond-de-boite/issues) avec la version, le navigateur et le résultat sur **La tulipe**. Par exemple, « C de 8 à 9 · **Lettres** · rang 3 attendu `AABBBAAA` · obtenu ___ ». Gardez vos photos, captures et fichiers privés.

[Report a problem](https://github.com/PliQuartz/fond-de-boite/issues) using **La tulipe**. Include the version, browser and “C from 8 to 9 · **Lettres** · row 3 expected `AABBBAAA` · observed ___”. Keep photos, screenshots and files private.

Pour proposer une correction, ajoutez un test minimal sur une grille fictive. Suivez les [commandes de vérification](METHODE.md#refaire-les-contrôles) puis contrôlez les rangs, le SVG et la réouverture. If you contribute a fix, include a small synthetic example and check the exported layout after reopening it.

PliQuartz · [Licence MIT](LICENSE)
