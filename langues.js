"use strict";

// Textes de l’interface. Les valeurs du projet ne sont jamais des clés de traduction.
const Langues = (function(B,M) {
  const messages = Object.freeze({
    // Page
    page: ["Fond de boîte · Atelier de mosaïque","Fond de boîte · Mosaic workshop"],
    description: ["Adaptez un motif aux carrés encore dans vos pots. Gardez les rangs déjà collés et imprimez le plan de pose. Tout se passe sur votre appareil.","Fit a mosaic to the tiles you have left. Keep the rows you’ve laid and print a placement sheet. Everything stays on your device."],
    motto: ["Une mosaïque avec les pièces qui vous restent","Make a mosaic with the tiles you have left"],
    nav: ["Projet","Project"],
    help: ["Guide","Guide"],
    open: ["Ouvrir","Open"],
    openTitle: ["Ouvrir un projet JSON","Open a JSON project"],
    save: ["Enregistrer","Save"],
    saveTitle: ["Télécharger le projet modifiable en JSON","Download the editable project as JSON"],
    saveChanged: ["Modifications à enregistrer en JSON","Save pending changes as JSON"],
    saveLabel: ["Enregistrer le projet","Save project"],
    saveEdited: ["Enregistrer les modifications en attente","Save pending changes"],
    renameTitle: ["Renommer le projet","Rename project"],
    examples: ["Exemples","Examples"],
    image: ["Mon image","My image"],
    sheet: ["Feuille de pose","Placement sheet"],
    board: ["Plan de la mosaïque","Mosaic layout"],
    view: ["Afficher la grille","Grid view"],
    motif: ["Motif","Pattern"],
    codes: ["Lettres","Letters"],
    model: ["Modèle","Design"],
    record: ["Rangs déjà collés","Rows already laid"],
    undo: ["Annuler la dernière modification","Undo last change"],
    redo: ["Rétablir la modification","Redo change"],
    grid: ["Cases de haut en bas et de gauche à droite","Cells from top to bottom and left to right"],
    zoom: ["Agrandir","Zoom in"],
    fit: ["Vue entière","Fit grid"],
    locate: ["Choisir une case","Find a cell"],
    advance: ["Valider la pose","Confirm rows"],
    toPots: ["Voir les pots","Go to pots"],
    pots: ["Dans les pots","Tile pots"],
    add: ["Ajouter","Add"],
    potHint: ["Indiquez les pièces qui vous restent. Cliquez sur une couleur pour la modifier.","Enter how many tiles you have left. Select a colour to edit it."],
    estimate: ["Stock estimé d’après l’image","Tile counts estimated from the image"],
    checkEstimate: ["Comptez les pièces encore dans vos pots et corrigez les quantités avant de confirmer.","Count the tiles left in your pots and correct the numbers before you confirm."],
    confirmStock: ["Confirmer mes quantités","Confirm tile counts"],
    inventory: ["Inventaire et utilisation des couleurs","Tile counts and usage by colour"],
    colour: ["Couleur","Colour"],
    stock: ["En pot","In pot"],
    use: ["À poser","To lay"],
    left: ["Reste","Left"],
    total: ["Total","Total"],
    local: ["Sur cet appareil · Aucune sauvegarde automatique","On this device · No autosave"],
    saving: ["Comment garder mon travail ?","How do I keep my work?"],
    cancel: ["Annuler","Cancel"],
    close: ["Fermer","Close"],
    ok: ["Compris","Got it"],
    discard: ["Abandonner la saisie","Discard rows"],
    discardWarn: ["Ces rangs ne sont pas validés. Continuez à les saisir ou choisissez Abandonner la saisie pour les effacer.","These rows are not confirmed. Keep editing or choose Discard rows to clear them."],
    kept: ["Le projet reste ouvert","Your project is still open"],
    noChange: ["Aucune modification n’a été appliquée.","No changes were made."],

    // Grille et inventaire
    tile: ["{0} pièce","{0} tile"],
    tiles: ["{0} pièces","{0} tiles"],
    cell: ["{0} case","{0} cell"],
    cells: ["{0} cases","{0} cells"],
    change: ["Voir {0} case modifiée","View {0} changed cell"],
    changes: ["Voir {0} cases modifiées","View {0} changed cells"],
    onePin: ["Voir la case réservée","View reserved cell"],
    pins: ["Voir les {0} cases réservées","View {0} reserved cells"],
    dimensions: ["{0} × {1} cases","{0} × {1} cells"],
    position: ["Rang {0} · colonne {1}","Row {0} · column {1}"],
    progress: ["{0} / {1} rangs collés","{0} / {1} rows laid"],
    history: ["« {0} » · {1}","“{0}” · {1}"],
    modelTitle: ["Modèle avant répartition","Design before fitting the stock"],
    shade: ["modèle {0}","design {0}"],
    laid: ["collée","laid"],
    reserved: ["réservée","reserved"],
    pending: ["à attribuer","unassigned"],
    invalid: ["Quantité à corriger","Check tile count"],
    gap: ["Il manque {0}","Short by {0}"],
    potsShort: ["Réservations en trop dans les pots {0}","Too many reservations for pots {0}"],
    potShort: ["Pot {0} · {1} pour {2}","Pot {0} · {1} for {2}"],
    revisePin: ["Choisissez une case à point noir pour changer sa réservation.","Select a cell with a black dot to change its reservation."],
    blocked: ["Réservation impossible","Not enough tiles for a reservation"],
    reduced: ["Le modèle ignore le stock. Pour coller, suivez la feuille de pose.","Design ignores tile counts. Check the placement sheet before gluing."],
    faded: ["{0} · cases pâles en attente","{0} · faded cells are pending"],
    estimated: ["Stock estimé · vérifiez les quantités dans les pots","Estimated counts · check the tiles in your pots"],
    allLaid: ["Tous les rangs sont collés.","All rows are laid."],
    firstLaid: ["Premier rang collé.","First row laid."],
    rowsLaid: ["Rangs 1 à {0} collés.","Rows 1 to {0} laid."],
    blackDot: ["Point noir = couleur réservée.","A black dot marks a reserved colour."],
    scroll: ["Faites défiler la grille pour lire les lettres.","Scroll the grid to read the letters."],
    gridHint: ["Cliquez sur une case pour réserver sa couleur.","Select a cell to reserve its colour."],
    done: ["Pose terminée","All rows laid"],
    nextRow: ["Rang {0}","Row {0}"],
    keepFinal: ["Enregistrez la mosaïque pour conserver son état final.","Save the mosaic to keep a copy of the finished layout."],
    confirmBefore: ["Confirmez votre inventaire pour valider la pose.","Confirm your tile counts before marking rows as laid."],
    adjust: ["Ajustez le stock ou les réservations pour obtenir les consignes.","Adjust the counts or reservations to see the instructions."],
    direction: ["De gauche à droite","Left to right"],
    potEdit: ["Modifier {0} · {1}","Edit {0} · {1}"],
    potCount: ["{0} · {1} · pièces en pot","{0} · {1} · tiles in pot"],
    countOverflow: ["Quantité trop longue ou caractère non accepté. Saisissez de 0 à 9 999 pièces.","That entry is too long or contains an unsupported character. Enter 0 to 9,999 tiles."],
    previousCount: ["Quantité précédente conservée","Previous count kept"],
    invalidIn: ["Quantité à corriger · {0}","Check tile counts · {0}"],
    countHelp: ["Saisissez un nombre entier de 0 à 9 999. Un pot vide vaut 0. Le brouillon peut être enregistré.","Enter a whole number from 0 to 9,999. Enter 0 for an empty pot. You can still save a draft."],
    unpin: ["{0} · {1} à ajouter ou à libérer","{0} · add {1} or release that many reservations"],
    stockFor: ["{0} en pot pour {1}.","{0} in stock for {1}."],
    countAgain: ["Recomptez vos pièces ou enregistrez le brouillon en attendant de compléter le stock.","Recount your tiles or save a draft until you have enough."],
    draft: ["Répartition provisoire","Provisional layout"],
    confirmSheet: ["Confirmez les quantités pour obtenir la feuille de pose.","Confirm the counts to get the placement sheet."],
    finished: ["Mosaïque terminée","Mosaic complete"],
    enough: ["Stock suffisant","Enough tiles"],
    exact: ["Stock exact","Just enough tiles"],
    balance: ["{0} à poser · {1} en réserve","{0} to lay · {1} spare"],

    // Pots, réservations et repères
    renameProject: ["Renommer la mosaïque","Rename mosaic"],
    renameAction: ["Renommer","Rename"],
    enterTitle: ["Saisissez un titre de 1 à 56 caractères.","Enter a title of 1 to 56 characters."],
    title: ["Titre","Title"],
    newShade: ["Teinte {0}","Shade {0}"],
    pot: ["Pot {0}","Pot {0}"],
    newPot: ["Nouveau pot {0}","New pot {0}"],
    apply: ["Appliquer","Apply"],
    addPot: ["Ajouter le pot","Add pot"],
    enterName: ["Indiquez un nom de 1 à 22 caractères.","Enter a name of 1 to 22 characters."],
    chooseColour: ["Choisissez une couleur ou tapez son code sur six chiffres, par exemple #238C6F.","Pick a colour or enter its six-digit hex code, such as #238C6F."],
    whole: ["Comptez de 0 à 9 999 pièces entières.","Enter a whole number of tiles from 0 to 9,999."],
    rgb: ["Code RVB","RGB code"],
    colourName: ["Nom de la couleur","Colour name"],
    locked: ["Des pièces de cette couleur sont collées. La teinte est fixée.","Some tiles of this colour are already laid. The colour is locked."],
    releaseFirst: ["Libérez les cases réservées avant de retirer ce pot.","Release the reserved cells before removing this pot."],
    minimum: ["Gardez au moins deux pots.","Keep at least two pots."],
    remove: ["Retirer le pot","Remove pot"],
    questionRemove: ["Retirer le pot {0} ?","Remove pot {0}?"],
    removeImpact: ["La teinte « {0} » et sa quantité seront retirées. Les cases libres seront recalculées.","This removes “{0}” and its count. The remaining cells will be recalculated."],
    confirmed: ["Quantités confirmées. Vous pouvez encore les corriger.","Tile counts confirmed. You can still change them."],
    fixed: ["Cette case est déjà collée en {0} · {1}.","This cell already has a tile in place, {0} · {1}."],
    suggested: ["Couleur proposée","Suggested colour"],
    pinned: ["Couleur réservée","Reserved colour"],
    awaiting: ["Cette case attend une couleur.","This cell has no assigned colour yet."],
    choosePin: ["Choisissez une couleur à garder ici, même si le reste du motif change. Elle sera prise dans le stock.","Choose a colour to keep here even if the rest of the pattern changes. It counts towards the tiles you need."],
    pinChange: ["Réservation modifiée. Vérifiez le stock avant la pose.","Reservation changed. Check your tile counts before laying the row."],
    checkCount: ["quantité à corriger","check count"],
    inStock: ["{0} en pot","{0} in pot"],
    release: ["Libérer la case","Release cell"],
    showCell: ["Voir la case","Show cell"],
    row: ["Rang","Row"],
    column: ["Colonne","Column"],
    origin: ["Comptez depuis le coin supérieur gauche. Le premier carré est au rang 1 et à la colonne 1.","Count from the top left. The first cell is in row 1, column 1."],
    diff: ["Cases modifiées","Changed cells"],
    setBaseline: ["Prendre ce plan comme repère","Use this layout as reference"],
    newBaseline: ["Nouveau repère pour cette session. La flèche Annuler récupère le précédent.","Reference updated for this session. Use Undo to restore the previous one."],
    opening: ["le plan d’ouverture","the opening layout"],
    possible: ["le premier plan calculable","the first feasible layout"],
    chosen: ["le repère choisi","the chosen reference"],
    approx: ["{0} (quantités estimées)","{0} (estimated counts)"],
    free: ["{0} case libre","{0} unlaid cell"],
    frees: ["{0} cases libres","{0} unlaid cells"],
    compare: ["{0} avec une autre lettre ou une autre teinte depuis {1}. Les rangs collés sont exclus.","{0} with a different letter or colour compared with {1}. Rows already laid are excluded."],
    diffList: ["Liste des cases modifiées","List of changed cells"],
    diffColours: ["Couleurs avant et après","Colours before and after"],
    coords: ["Rang · Col.","Row · Col."],
    before: ["Avant","Before"],
    now: ["Maintenant","Now"],
    diffHelp: ["Si vous refaites la feuille, vous pouvez comparer les prochains changements à ce plan. Le repère reste dans cette fenêtre et repart à zéro à l’ouverture d’un projet.","When you print a new sheet, use its layout to track future changes. The reference stays in this window and resets when you open a project."],
    pinList: ["Cases réservées","Reserved cells"],
    howRelease: ["Ouvrez une case pour changer sa couleur ou la libérer.","Open a cell to change its colour or release it."],

    // Rangs et ouvertures
    otherRow: ["Voir l’autre rang","Show the other row"],
    otherRows: ["Voir les {0} autres rangs","Show {0} more rows"],
    otherPin: ["Voir l’autre réservation","Show the other reservation"],
    otherPins: ["Voir les {0} autres réservations","Show {0} more reservations"],
    deductText: ["Les pots seront diminués de {0}.","This will deduct {0} from your pots."],
    deduct: ["Déduire et valider","Deduct and confirm"],
    through: ["Pose validée jusqu’au rang {0}. Les pots ont été mis à jour.","Rows confirmed through row {0}. Pot counts updated."],
    checkLaid: ["Confirmez uniquement les rangs que vous venez de coller selon ce plan, à partir du rang {0}.","Starting at row {0}, confirm only the rows you’ve just laid according to this layout."],
    lastRow: ["Dernier rang collé inclus","Last row laid, inclusive"],
    fixedRows: ["Ces cases ne bougeront plus. En cas d’erreur, utilisez la flèche Annuler avant de fermer le projet.","These cells will be fixed in place. If you make a mistake, use Undo before closing the project."],
    lineWidth: ["{0} lettres par ligne","{0} letters per line"],
    lastLine: ["Dernière ligne · {0} / {1} lettres","Last line · {0} / {1} letters"],
    insert: ["Insérer {0} · {1}","Insert {0} · {1}"],
    newRow: ["Nouveau rang","New row"],
    erase: ["Effacer","Backspace"],
    recordTitle: ["Reprendre des rangs déjà collés","Enter rows already laid"],
    keepRows: ["Garder ces rangs","Keep these rows"],
    recorded: ["Rangs enregistrés dans le plan. Les pots n’ont pas été diminués.","Rows added to the layout. No tiles were deducted."],
    recordRows: ["Entrez les rangs entiers depuis le haut, une ligne de {0} lettres par rang, de gauche à droite.","Start at the top. Enter each complete row on a new line, using {0} letters from left to right."],
    unchanged: ["Quantités inchangées. Comptez uniquement ce qui reste dans les pots aujourd’hui.","Pot counts stay the same. Count only the tiles you have left today."],
    laidInput: ["Rangs collés","Rows laid"],
    withoutKeys: ["Les boutons permettent de remplir les rangs sans clavier. Les espaces et les minuscules sont acceptés.","Use the buttons to enter rows without a keyboard. Spaces and lowercase letters are fine."],
    laidRow: ["{0} rang collé","{0} row laid"],
    laidRows: ["{0} rangs collés","{0} rows laid"],
    replaces: ["Remplacera « {0} » dans l’atelier.","This will replace “{0}” in the workshop."],
    pendingChanges: ["Le projet actuel a des modifications sans copie confirmée. Pour le garder, annulez et enregistrez-le.","You haven’t confirmed a copy of your changes. To keep them, cancel and save the current project."],
    missingCount: ["Quantité à compléter","Incomplete tile count"],
    confirmCounts: ["Quantités à confirmer","Counts to confirm"],
    remaining: ["{0} à poser","{0} to lay"],
    loadExample: ["Charger cet exemple ?","Load this example?"],
    openProject: ["Ouvrir ce projet ?","Open this project?"],
    replace: ["Remplacer le projet","Replace project"],
    savedLetters: ["Lettres mémorisées","Saved letters"],
    estimatedLetters: ["Lettres estimées","Estimated layout"],
    draftOnly: ["Ces lettres peuvent changer. Ne collez rien sans la feuille de pose.","Letters may change. Do not glue without the placement sheet."],
    differentPins: ["Certaines lettres diffèrent des réservations actuelles.","Some letters differ from the current reservations."],
    seeLaid: ["Voir les lettres des rangs déjà collés","Show the letters of rows already laid"],
    noneLaid: ["Aucun rang collé","No rows laid"],
    reservation: ["{0} réservation","{0} reservation"],
    reservations: ["{0} réservations","{0} reservations"],
    chooseExample: ["Choisir un exemple","Choose an example"],
    fruitChoice: ["Un motif complet pour explorer les pots et la feuille.","A complete pattern to explore the tile pots and placement sheet."],
    owlChoice: ["Une seule pièce ambre. Comment la garder pour l’œil de gauche ?","One amber tile. Can you keep it for the eye on the left?"],
    tulipChoice: ["Deux rangs collés, une case réservée et une pièce à trouver.","Two rows laid, one reserved cell and one missing tile."],

    // Images, fichiers et impression
    newImage: ["Ma mosaïque","My mosaic"],
    contain: ["Image entière sur fond blanc","Whole image on white"],
    cover: ["Recadrer au centre","Crop to centre"],
    columns: ["Colonnes","Columns"],
    rows: ["Rangs","Rows"],
    maxPots: ["Pots max.","Max pots"],
    colourCount: ["{0} couleur","{0} colour"],
    colourCounts: ["{0} couleurs","{0} colours"],
    newEstimate: ["{0} · {1} · quantités à confirmer","{0} · {1} · counts to confirm"],
    prepare: ["Préparer mon image","Set up my image"],
    framing: ["Cadrage","Framing"],
    imageHint: ["L’image reste sur cet appareil. Ajustez les teintes proposées et les quantités d’après vos pots avant la pose.","Your image stays on this device. Before laying tiles, adjust the suggested colours and counts to match your pots."],
    reading: ["Lecture sur cet appareil","Reading on this device"],
    checking: ["Vérification du fichier…","Checking file…"],
    fileSize: ["Choisissez un projet JSON non vide de 128 Kio au maximum.","Choose a non-empty JSON project up to 128 KiB."],
    unreadable: ["Le fichier est illisible. Choisissez un autre fichier local.","This file could not be read. Choose another local file."],
    failed: ["Impossible de demander le téléchargement. Gardez cette fenêtre ouverte.","Could not request the download. Keep this window open."],
    unsaved: ["Projet non enregistré","Project not saved"],
    verify: ["Vérifier la copie","Check your download"],
    myCopy: ["J’ai ma copie","I have my copy"],
    later: ["Plus tard","Later"],
    requested: ["Téléchargement demandé pour « {0} ».","Download requested for “{0}”."],
    prepFile: ["Brouillon · Feuille indisponible","Draft · Sheet unavailable"],
    planFile: ["Plan imprimable","Printable layout"],
    saveHint: ["Vérifiez la présence du JSON dans vos téléchargements avant de confirmer. Le navigateur peut changer son nom. Pour garder deux copies, évitez de remplacer la première.","Check your downloads for the JSON file before you confirm. Your browser may rename it. To keep two copies, avoid replacing the first one."],
    saveWarning: ["Sans copie, la fermeture de la page peut vous faire perdre votre travail.","Without a copy, you may lose your work when you close the page."],
    sheetAlt: ["Feuille de pose de {0}, {1}","Placement sheet for {0}, {1}"],
    getSheet: ["Télécharger le SVG","Download SVG"],
    svgRequested: ["Fichier SVG demandé. Vérifiez vos téléchargements.","SVG download requested. Check your downloads."],
    print: ["Imprimer","Print"],
    pageHint: ["Une page A4 en portrait. Pour reprendre le projet, utilisez aussi Enregistrer.","One portrait A4 page. To resume later, use Save as well."],
    unavailable: ["Feuille de pose indisponible","Placement sheet unavailable"],
    busy: ["Fermez la fenêtre de dialogue et relancez l’impression depuis Feuille de pose.","Close the dialog and print again from Placement sheet."],
    beforePrint: ["Confirmez les quantités de vos pots avant l’impression.","Confirm your pot counts before printing."],

    // Aides
    saveHelp: ["Garder mon travail","Keeping your work"],
    guide: ["Comment ça marche ?","How it works"],
    keepHeading: ["Enregistrer pour continuer","Save to continue"],
    keepHelp: ["Enregistrer demande un fichier JSON avec le modèle réduit, les pots, les réservations et les rangs collés. Vérifiez le téléchargement avant de quitter. L’historique reste dans cette fenêtre.","Save requests a JSON file with the reduced design, pots, reservations and rows laid. Check the download before you leave. Undo history stays in this window."],
    nameHeading: ["Distinguer les deux fichiers","Tell the files apart"],
    nameHelp: ["Le nom se termine par -prep.json tant que la feuille est indisponible, puis par -plan.json quand elle est imprimable. Deux copies au même stade peuvent porter le même nom. Renommez-en une pour garder les deux.","The name ends in -prep.json while the sheet is unavailable and -plan.json when it can be printed. Two files at the same stage may share a name. Rename one to keep both."],
    openHeading: ["Ouvrir pour reprendre","Open to resume"],
    openHelp: ["Comparez les rangs, les noms des pots et les réservations. Les lettres mémorisées aident à reconnaître un brouillon. Pour coller, vérifiez la feuille de pose. Si le fichier répète un champ JSON dans le même objet, choisissez une autre copie.","Check row letters, pot names and reservations. Saved letters help identify a draft. Before gluing, check the placement sheet. If a JSON object repeats a field, choose another copy."],
    paperHeading: ["Imprimer pour poser","Print to lay tiles"],
    paperHelp: ["La feuille SVG contient le plan et l’inventaire. Elle ne permet pas de rouvrir la mosaïque modifiable.","The SVG sheet contains the layout and tile counts. To edit the mosaic again, open the JSON file."],
    privacyHeading: ["Sur votre appareil","On your device"],
    privacyHelp: ["Aucun envoi ni enregistrement automatique par l’atelier. Le dessin, le titre et les noms des pots peuvent rester reconnaissables dans vos fichiers.","The workshop does not upload or autosave anything. Your files can reveal the design, title and pot names."],
    step1: ["1 · Choisir le modèle","1 · Choose a design"],
    help1: ["Modifiez l’exemple ou ouvrez Mon image pour utiliser un PNG ou JPEG fixe, jusqu’à 12 Mio et 16 millions de pixels. Choisissez de 2 à 36 cases de côté et de 2 à 10 couleurs.","Edit the example or choose My image for a still PNG or JPEG up to 12 MiB and 16 million pixels. Use 2 to 36 cells per side and 2 to 10 colours."],
    step2: ["2 · Compter les pots","2 · Count your tiles"],
    help2: ["Cliquez sur une lettre pour régler une teinte. Corrigez les estimations avec vos quantités réelles. Chaque chiffre donne un aperçu. Entrée ou un clic ailleurs termine la saisie du pot. Échap l’annule.","Select a letter to edit a colour. Replace estimated counts with your own. Each digit updates the preview. Press Enter or leave the field to finish. Press Escape to cancel."],
    step3: ["3 · Préserver le travail fait","3 · Keep what you’ve laid"],
    help3: ["Si le haut du motif est déjà collé, ouvrez Rangs déjà collés. Indiquez chaque rang entier avec les lettres des pots. Leurs quantités restent inchangées. Pour garder une couleur sur une case libre, cliquez sur cette case.","If you’ve started at the top, choose Rows already laid. Enter each full row using the pot letters. Pot counts stay the same. Select an unlaid cell to reserve a colour there."],
    step4: ["4 · Coller un rang","4 · Lay a row"],
    help4: ["Lisez les lettres de gauche à droite. Dans Valider la pose, vérifiez chaque rang collé avant de déduire ses pièces. Les flèches au-dessus de la grille annulent ou rétablissent une modification.","Read the letters from left to right. Choose Confirm rows and check each row you’ve laid before deducting its tiles. Use the arrows above the grid to undo or redo a change."],
    step5: ["5 · Retrouver les corrections","5 · Check what changed"],
    help5: ["Si une case change, le lien sous les pots indique sa position, l’ancienne teinte et la nouvelle. Lettres puis Agrandir permet de lire une grille serrée.","When a cell changes, the link below the pots shows its position and both colours. Choose Letters, then Zoom in to read a dense grid."],
    step6: ["6 · Conserver une copie","6 · Keep a copy"],
    help6: ["Enregistrer demande le projet JSON modifiable. Vérifiez son arrivée. Ouvrir le recharge. La feuille SVG sert à poser les pièces. Rien n’est enregistré automatiquement.","Choose Save to request the editable JSON file. Check your downloads. Use Open to load it again. The SVG sheet guides you as you lay tiles. There is no autosave."],
    shortcut: ["Un raccourci pour essayer","A quick way to try it"],
    tryIt: ["Dans Exemples, choisissez La tulipe. Passez le pot C de 8 à 9. Vérifiez la réservation au rang 3, colonne 3, puis consultez la feuille.","Under Examples, choose The tulip. Change pot C from 8 to 9. Check the reservation in row 3, column 3, then open the placement sheet."],

    // Diagnostics du calcul et des images
    errFormat: ["Ce fichier ne contient pas une mosaïque Fond de boîte.","This is not a Fond de boîte mosaic file."],
    errVersion: ["Cette version du fichier n’est pas prise en charge.","This file version isn’t supported."],
    errFields: ["Les champs du projet sont incomplets ou inconnus.","The project has missing or unknown fields."],
    errEstimate: ["Le statut de comptage des pots est invalide.","The pot count status is invalid."],
    errTitle: ["Le titre du projet est invalide.","The project title is invalid."],
    errSize: ["Chaque côté doit mesurer de 2 à 36 cases.","Each side must have 2 to 36 cells."],
    errTarget: ["Les couleurs du modèle ne correspondent pas aux dimensions.","The design colours don’t match the grid dimensions."],
    errColours: ["Il faut de 2 à 10 couleurs.","Use 2 to 10 colours."],
    errPot: ["Un pot est mal défini ou son code est répété.","A pot is invalid or its letter is repeated."],
    errCount: ["La quantité d’un pot est illisible.","A pot count is unreadable."],
    errLaid: ["Les rangs collés ont une largeur incorrecte ou un code absent des pots.","A row marked as laid has the wrong width or an unknown pot letter."],
    errPin: ["Une réservation est invalide ou empiète sur un rang collé.","A reservation is invalid or overlaps a row already laid."],
    errPrior: ["La répartition précédente ne correspond pas aux rangs collés.","The previous layout doesn’t match the rows already laid."],
    errEmpty: ["Choisissez un projet non vide de 128 Kio au maximum.","Choose a non-empty project up to 128 KiB."],
    errJson: ["Fichier JSON illisible. Utilisez la copie créée avec Enregistrer.","Unreadable JSON file. Use a copy made with Save."],
    errCapacity: ["La capacité totale ne suffit pas.","There are too few tiles in total."],
    errRoute: ["Répartition impossible à vérifier.","Could not verify the layout."],
    errStock: ["La répartition n’a pas passé le contrôle du stock.","The layout failed the tile count check."],
    errNoPot: ["Pot absent du projet.","This pot is missing from the project."],
    errCell: ["Cette case ne peut pas être modifiée.","This cell cannot be changed."],
    errMissingColour: ["Couleur absente des pots.","This colour is missing from the pots."],
    errAdvance: ["Complétez le stock avant de valider un rang.","Complete your tile counts before confirming a row."],
    errConfirm: ["Confirmez d’abord les quantités disponibles dans vos pots.","Confirm your pot counts first."],
    errRow: ["Indiquez un rang encore libre.","Choose a row that hasn’t been laid."],
    errStarted: ["Des rangs sont déjà validés.","Some rows are already confirmed."],
    errLetters: ["Écrivez les lettres des pots, un rang par ligne.","Enter the pot letters, one row per line."],
    errRows: ["Il y a plus de rangs que dans la grille.","There are more rows than the grid allows."],
    errDimensions: ["Image trop grande ou vide. Choisissez au plus 16 millions de pixels et 16 384 pixels par côté.","The image is too large or empty. Use up to 16 million pixels and 16,384 pixels per side."],
    errImageSize: ["Choisissez un PNG ou un JPEG non vide de 12 Mio au maximum.","Choose a non-empty PNG or JPEG up to 12 MiB."],
    errAnimated: ["Ce PNG est animé. Choisissez une image fixe.","This PNG is animated. Choose a still image."],
    errImage: ["Format inconnu ou image incomplète. Choisissez une image PNG ou JPEG.","Unknown format or incomplete image. Choose a PNG or JPEG."],
    errBitmap: ["Le navigateur n’a pas pu décoder cette image PNG ou JPEG. Essayez un autre fichier.","The browser couldn’t decode this PNG or JPEG. Try another file."],
    errSide: ["Choisissez de 2 à 36 cases sur chaque côté.","Choose 2 to 36 cells per side."],
    errLimit: ["Choisissez de 2 à 10 pots.","Choose 2 to 10 pots."],
    errDuplicate: ["Clé répétée dans un même objet JSON à la ligne {0}. Choisissez une copie sans doublon.","Repeated key in the same JSON object on line {0}. Choose a copy without duplicate keys."],
    errLength: ["Rang {0} · {1} lettre au lieu de {2}.","Row {0} · {1} letter instead of {2}."],
    errLengths: ["Rang {0} · {1} lettres au lieu de {2}.","Row {0} · {1} letters instead of {2}."],
    errCode: ["Rang {0}, colonne {1} · utilisez les lettres {2}.","Row {0}, column {1} · use the letters {2}."],
    errRelease: ["Une réservation diffère au rang {0}, colonne {1}. Libérez-la d’abord.","A different colour is reserved in row {0}, column {1}. Release it first."],
    errUnexpected: ["Impossible de terminer cette action. Vérifiez la saisie et réessayez.","Could not complete this action. Check your entry and try again."],

    // Feuille A4
    errSheet: ["Le stock ne permet pas de produire la feuille de pose.","There aren’t enough usable tiles for a placement sheet."],
    errEstimateSheet: ["Confirmez vos quantités avant de produire la feuille de pose.","Confirm your tile counts before creating a placement sheet."],
    sheetDescription: ["{0} colonnes, {1} rangs dont {2} collés. {3} pièces à poser. Lire chaque rang de gauche à droite.","{0} columns and {1} rows. Rows laid · {2}. Tiles to lay · {3}. Read each row from left to right."],
    sheetHeading: ["FOND DE BOÎTE     /     FEUILLE DE POSE","FOND DE BOÎTE     /     PLACEMENT SHEET"],
    sheetDimensions: ["{0} colonnes × {1} rangs","{0} columns × {1} rows"],
    sheetResume: ["Reprendre au rang {0}   →   de gauche à droite","Start at row {0}   →   left to right"],
    sheetDone: ["Tous les rangs sont collés","All rows laid"],
    sheetProgress: ["{0} / {1} collés   ·   {2} à poser","{0} / {1} laid   ·   {2} to lay"],
    sheetKey: ["Coche en marge = rang collé     •     Point en coin = couleur réservée, incluse dans « À poser »","Tick = row laid     •     Dot in corner = reserved colour, included in “To lay”"],
    sheetStock: ["Les pots sont comptés après le dernier rang collé. Refaire la feuille après toute modification.","Counts are for the tiles left after the last row laid. Make a new sheet after any change."],
    sheetCheck: ["Se fier aux lettres pour la pose. Les couleurs dépendent du papier et de l’écran.","Follow the letters when laying tiles. Colours vary on paper and screens."],
  });

  function text(lang,key,...values) {
    const pair=messages[key];
    if(!Array.isArray(pair)) throw new Error("Message inconnu · "+key);
    return pair[lang==="en"?1:0].replace(/\{(\d+)\}/g,(_,i)=>String(values[i]));
  }

  // Les diagnostics des trois modules d'origine restent inchangés. Traduire
  // uniquement les phrases internes connues et leurs paramètres contrôlés.
  const known = new Map(Object.keys(messages).filter(k=>k.startsWith("err"))
    .map(k=>[messages[k][0],k]));
  const patterns=[
    ["errDuplicate",/^Clé répétée dans un même objet JSON à la ligne (\d+)\. Choisissez une copie sans doublon\.$/],
    ["errLength",/^Rang (\d+) · (\d+) lettre au lieu de (\d+)\.$/],
    ["errLengths",/^Rang (\d+) · (\d+) lettres au lieu de (\d+)\.$/],
    ["errCode",/^Rang (\d+), colonne (\d+) · utilisez les lettres ([A-J](?:, [A-J])*)\.$/],
    ["errRelease",/^Une réservation diffère au rang (\d+), colonne (\d+)\. Libérez-la d’abord\.$/]
  ];
  function diagnostic(lang,message) {
    if(known.has(message)) return text(lang,known.get(message));
    for(const [key,re] of patterns) {
      const parts=re.exec(message);
      if(parts) return text(lang,key,...parts.slice(1));
    }
    return text(lang,"errUnexpected");
  }

  // Réserver la localisation des données aux exemples neufs et aux
  // propositions issues d'une image. Ne jamais appeler ceci sur un import.
  const examples={
    agrumes:["Clementines","Pine","Jade","Sprout","Honey","Tangerine","Ember","Cream"],
    tulipe:["The tulip","Sand","Poppy","Leaf"],
    hibou:["The owl","Cream","Midnight","Amber"]
  };
  function example(lang,id) {
    const p=M[id]();
    if(lang==="en"){
      const [title,...names]=examples[id];
      p.title=title;
      p.palette.forEach((c,i)=>c.name=names[i]);
    }
    return p;
  }
  function imageLabels(lang,p) {
    return {...p,title:text(lang,"newImage"),
      palette:p.palette.map((c,i)=>({...c,name:text(lang,"newShade",i+1)}))};
  }
  function printable(p,result=B.solve(p)) {
    return !p.estimated&&result.ok;
  }
  // Repère de lecture d’un fichier. Les lettres restent distinctes des rangs
  // validables et des réservations, qui ont pu changer depuis le calcul.
  function draftPreview(p,result=B.solve(p)) {
    if(printable(p,result)||p.laid.length===p.h) return null;
    const layout=result.ok?result.layout:p.prior;
    if(!layout) return null;
    const rows=[];
    for(let y=p.laid.length;y<p.h;y++){
      rows.push({row:y+1,letters:layout.slice(y*p.w,(y+1)*p.w)});
    }
    const differentPins=[...p.pins].some((code,i)=>code!=="."&&layout[i]!==code);
    return {rows,estimated:result.ok,differentPins};
  }
  function fileName(p,result=B.solve(p)) {
    const rows=String(p.laid.length).padStart(2,"0");
    return "mosaique-"+p.w+"x"+p.h+"-"+rows+(printable(p,result)?"-plan":"-prep")+".json";
  }
  return Object.freeze({text,diagnostic,example,imageLabels,fileName,printable,draftPreview,messages});
})(typeof module!=="undefined"?require("./calcul.js"):Boite,
   typeof module!=="undefined"?require("./exemples.js"):Motifs);
if(typeof module!=="undefined") module.exports=Langues;
