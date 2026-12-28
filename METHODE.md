# Reprendre l’atelier

Aucune construction ni dépendance à télécharger. Ouvrez `index.html` localement. Les scripts classiques se chargent dans l’ordre de la page. Les calculs et les exemples peuvent aussi se charger avec `require` pour les tests.

| Fichier | Responsabilité |
| --- | --- |
| `index.html`, `atelier.css`, `marque.svg` | Structure, commandes, grille, petit écran et impression |
| `atelier.js` | Actions, formulaires, comparaison, annulation, téléchargements |
| `image.js` | Lecture d’une image locale, vérification de l’en-tête, cadrage et réduction |
| `calcul.js` | Validation, palette, affectation, pose et enregistrement des rangs |
| `feuille.js` | Feuille autonome au format SVG |
| `exemples.js`, `exemples/` | Deux grilles modifiables et un dessin pour l’import |
| `tests/` | Contrôles reproductibles du moteur, des exemples et de la feuille |

## Quelle solution est choisie ?

Un dessin est ramené à des cases carrées. Le navigateur dessine sur fond blanc, avec 12 × 12 sous-pixels par case. La valeur de chaque canal est la moyenne arrondie des 144 valeurs sRGB. Le résultat du décodage et du redimensionnement peut varier entre navigateurs. Le projet conserve les cases déjà réduites.

La suggestion initiale de pots est une approximation. Des centres espacés dans Oklab sont affinés par regroupements successifs, au plus douze fois. Les groupes vides sont retirés. Pour une image uniforme, un deuxième pot vide reste disponible. La proposition de teinte moyenne de chaque groupe est réglable.

Pour un modèle, une palette et des quantités donnés, le moteur adapte ensuite le plan.

1. Il exclut les rangs collés et met de côté les pièces réservées, une fois par case. Si le total libre ne suffit pas ou qu’un pot ne couvre pas ses réservations, le calcul s’arrête.
2. Il convertit les couleurs en Oklab selon les coordonnées de Björn Ottosson. Chaque composante est arrondie au millième. Le coût d’une affectation est le carré de la distance euclidienne entre ces triplets d’entiers.
3. Pour une grille de N cases, le coût est multiplié par N + 1. Un changement de lettre par rapport à la dernière proposition valide ajoute un point. Les changements ne départagent donc que les répartitions de même coût de couleur.
4. Il insère les cases libres l’une après l’autre. Pour chaque couple de pots, il retient la case déjà affectée dont le déplacement coûterait le moins. Le chemin de coût minimal vers un pot non plein peut ainsi déplacer plusieurs cases. Les arêtes de déplacement peuvent être négatives, d’où les relaxations de Bellman-Ford. Si le meilleur pot direct a de la place, aucun détour n’est nécessaire.
5. Après chaque insertion, une solution de coût moindre devrait offrir un chemin de coût plus faible ou un cycle améliorant l’affectation précédente. Le premier contredirait le choix du chemin, le second l’optimalité de l’étape précédente. Une chaîne simple visite chaque pot au plus une fois, ce qui permet de ne garder que le déplacement minimal par couple. Les égalités restantes sont départagées dans l’ordre de parcours.

L’objectif porte sur les cases individuelles. Il ne juge ni la reconnaissance du sujet, ni les reflets, les joints ou les motifs de voisinage. Une meilleure couleur globale peut changer un petit détail important. Utilisez les réservations.

## Une seule édition par quantité

`beginStockEdit` capture le projet au premier changement du champ. Chaque valeur intermédiaire est calculée sur cette même base. Ainsi, si le stock passe de 10 à 1 puis à 10 sans sortie du champ, le 1 est visible et ne devient jamais la référence du dernier chiffre. Le retour au texte de départ restitue le même projet, le repère, le statut de sauvegarde et les piles d’annulation et de rétablissement.

Si la quantité reste à 1 à la sortie, la nouvelle répartition est conservée. Lors d’une seconde édition, revenir à 10 peut alors choisir une autre position en cas d’égalité de coût. Pour retrouver l’état antérieur à cette baisse, utilisez la flèche Annuler. Les changements de forme seuls, comme `10` et `010`, restent des saisies distinctes dans le fichier.

## Fichier modifiable

JSON UTF-8, limité à 128 Kio. Examinez [le petit projet incomplet](exemples/tulipe.json). Les clés supplémentaires ou manquantes, la version inconnue et les incohérences de dimensions ou de codes bloquent l’ouverture.

La lecture vérifie la syntaxe puis examine le texte original, avant d’utiliser les valeurs. Chaque objet a son propre ensemble de noms. Les guillemets échappés dans une chaîne sont ignorés pendant le repérage des clés. Leurs noms sont décodés selon la syntaxe JSON. Deux occurrences du même nom, par exemple `pins` et `p\u0069ns`, font refuser le fichier entier même si les valeurs concordent. La même clé dans deux pots distincts est attendue. Les valeurs textuelles qui ressemblent à des clés sont conservées.

| Champ | Valeur attendue |
| --- | --- |
| `format`, `version` | `"fond-de-boite"` et l’entier `1`, version du format de données |
| `title` | Texte non vide, au plus 56 unités UTF-16 |
| `w`, `h` | Largeur et hauteur entières de 2 à 36 |
| `target` | Liste de w × h couleurs `#rrggbb`, en commençant en haut à gauche, ligne par ligne |
| `palette` | De 2 à 10 objets formés de `code` (lettre unique de A à J), `name` (1 à 22 unités UTF-16), `hex` et `stock` |
| `stock` dans chaque pot | Chaîne de 0 à 80 unités UTF-16. Le calcul exige 1 à 4 chiffres décimaux après suppression des espaces aux extrémités. Une saisie incomplète ou invalide garde le projet en brouillon |
| `estimated` | Booléen. Avec `true`, calcul provisoire, impression et débit interdits |
| `laid` | Liste des rangs entiers déjà collés, chacun formé de w lettres. Ces pièces sont déjà sorties des pots |
| `pins` | Chaîne de w × h lettres ou points. Un point signifie absence de réservation. Les positions déjà collées portent un point |
| `prior` | Dernière proposition de lettres pour toute la grille, ou `null`. Sert à départager les égalités. Les rangs collés doivent être identiques. La répartition est recalculée à l’ouverture |

Le repère visible dans le relevé des modifications sert à comparer deux feuilles de travail. Il reste en mémoire dans la fenêtre. Il est distinct de `prior`, qui sert uniquement au calcul. Une comparaison signale un changement de lettre ou de code RVB dans les cases libres. Un changement de nom seul ne modifie pas la pose.

## Refaire les contrôles

Avec une version récente de Node.js déjà disponible, depuis ce dossier, exécutez

```sh
node --test tests/calcul.test.cjs tests/atelier.test.cjs tests/reprise.test.cjs
```

Le test des petits stocks énumère les affectations admissibles pour 2 500 entrées déterministes et compare leurs minima au calcul. Un deuxième jeu construit 500 stocks à partir de plans réalisables, vérifie chaque réservation, valide le rang suivant, recharge le projet et vérifie les comptes. Les contrôles de la feuille relisent les lettres, les couleurs et les comptes imprimés.

Le fichier [reprise.test.cjs](tests/reprise.test.cjs) compare les plans, les JSON, les feuilles et les rangs validés après des saisies équivalentes. Il comporte aussi des clés répétées ou échappées, des textes à ne pas confondre avec des clés et des finitions identiques à l’écran.

Pour l’interface, refaites les deux parcours du [guide](README.md). Essayez aussi de réserver plus de pièces d’une couleur que le pot n’en contient, puis de vider une quantité. Enregistrez ce brouillon, fermez la page et rechargez-le. Le champ doit rester vide. Essayez d’ouvrir un fichier de texte ordinaire. Le projet courant doit rester disponible. Vérifiez qu’une feuille récupérée avant un changement de stock n’est pas confondue avec les nouvelles instructions.

PliQuartz
