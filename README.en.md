# Fond de boîte · Mosaic workshop

[**Offline ZIP 1.2.0**](https://github.com/PliQuartz/fond-de-boite/releases/download/v1.2.0/fond-de-boite-1.2.0.zip) · [Open in English](https://pliquartz.github.io/fond-de-boite/#en) · [Guide français](README.md)

Plan the rest of a mosaic with the tiles you have on hand. Keep the rows you’ve laid, reserve important colours and print the next steps. One cell takes one square tile.

Extract the entire folder and open `index.html` in a recent browser with JavaScript enabled. Choose **English** at the top. For a direct link, add `#en` to the page address. The workshop works offline without an account. It starts with an editable pattern called **Clementines**.

Switch between **English** and **Français** in the page or an open dialog. You keep the current project, entries and undo history. New examples have names in the language you choose. Once you start a project, its title and pot names stay as they are. Opening a French project in English keeps the original French names.

## Find the missing tile

[Open the tulip](https://pliquartz.github.io/fond-de-boite/#en/tulipe) in a new tab or follow step 1 offline.

1. In a fresh tab, choose **Examples → The tulip → Replace project**. Two rows are already laid. You need 32 more tiles and have 31. The placement sheet and row confirmation are unavailable.
2. Try **Save** now. Look for `mosaique-8x6-02-prep.json` in your downloads. Keep it as a draft.
3. In **Tile pots**, find **C · Leaf**. On a small screen choose **Go to pots**. In the **In pot** column, replace 8 with **9**. The message changes to **Just enough tiles**. You need 20 A, 3 B and 9 C.
4. Choose **Letters**. Read row 3 from left to right. It should read `AABBBAAA`. The black dot reserves B in column 3. This tile is included in the three Bs.
5. Choose **Placement sheet**. Print on A4 paper in portrait orientation or choose **Download SVG**. A tick marks a row already laid. The black line separates the work you’ve done from the rows still to lay.
6. Use **Save** for a new editable copy. Look for `mosaique-8x6-02-plan.json`. Check that you can find this file before choosing **I have my copy**.
7. For this example, choose **Confirm rows**. Check that the last row selected is 3 and the sequence is `AABBBAAA`. **Deduct and confirm** takes 5 A and 3 B from the pots. You should have 15 A, 0 B and 9 C left. Row 4 reads `AAACCACA`. Use **Undo** to reverse the step.

With real tiles, compare the letters with what you have actually laid before deducting anything. Check the colours in your own light. Paper and screens can make two finishes look alike.

## Why can’t I fill 28 cells with 28 tiles?

[Open the owl](https://pliquartz.github.io/fond-de-boite/#en/hibou) in a new tab or choose **Examples → The owl → Replace project**. The first row is in place. You have four rows of seven cells to fill and 28 tiles left. Only one tile is amber. Can you keep it for the eye on the left?

1. Choose **Letters**. Both eyes have a black dot. Each one needs a C, but pot C only has one tile.
2. Select the eye on the right, row 3, column 5. Choose **Release cell**. Row 3 now reads `ABCBABA`. The left eye stays amber and the other turns cream.
3. Compare **Design** and **Letters**. The blue tile already laid in the middle of row 1 stays put. **Undo** restores both reservations. Try releasing the other eye.

To simulate placing the tiles, choose **Confirm rows**, select row 3 and expand the second row in the preview. **Deduct and confirm** leaves 8 A and 6 B. If both eyes must stay amber, keep both reservations and wait until you have a second C.

After choosing an example, copy the address to open the fresh pattern in another tab. The link follows **Undo** and **Redo**. It never contains your edits or imported files. To share your own version, save a JSON project.

## Bring your own design

Choose **My image** for a still PNG or JPEG. Set the columns, rows, maximum number of pots and framing. Check the preview before replacing your current project. Use the pencil beside the title to rename it.

- **Tile pots.** Select a pot letter to edit its colour or name. The initial counts are estimates from the image. Enter only the tiles you have left, then choose **Confirm tile counts**. An empty pot has 0 tiles. A blank field means you still need to count it.
- **Editing.** Each digit updates the preview. Returning to the original entry in the same edit restores the layout. Press **Escape** to cancel. Press **Enter**, **Tab** or leave the field to finish. A deliberate reduction can change the layout. To recover the exact earlier arrangement, use **Undo**.
- **Rows already laid.** Before confirming any rows, enter full rows starting at the top. Use one line per row, left to right. You can tap the pot letters and **New row** without typing. The counts stay the same because those tiles have already left the pots.
- **Reservations.** Select a cell or use **Find a cell**. Row 1, column 1 is the top left. You can also use arrow keys and **Enter** on the grid. Choose a colour to keep there. To remove a reservation, choose **Release cell**. Too few tiles of any reserved colour will block the sheet even if the total is enough.
- **Reading.** **Design** ignores tile counts. Use **Letters** and **Zoom in** to inspect the layout. Follow the **Placement sheet** when gluing. The link below the pots lists cells that changed, with the old and new colours. When you print a new sheet you can use its layout as your reference.

### Try the supplied sailboat

![Sailboat with a white sail over blue water](exemples/voilier.png)

1. Load [voilier.png](exemples/voilier.png) through **My image**. Choose 14 columns, 11 rows, 4 pots and **Whole image on white**. The estimated counts are 84 A, 30 B, 25 C and 15 D.
2. Choose **Rows already laid** and enter `AAAAAABDDDAAAA`. Choose **Keep these rows**. The counts stay unchanged. Reserve D at row 2, column 8.
3. Set the pots to **75 A, 29 B, 25 C and 11 D**. Confirm the counts. You have 140 tiles for 140 cells. **View 1 changed cell** shows D becoming A at row 10, column 12. The top row and reserved D stay in place.
4. Try 74 A. The sheet becomes unavailable. Undo the change or save a draft to finish later.

## Keep a project

**Save** asks your browser to download an editable JSON file. There is no autosave. If you cannot find the download, choose **Later** and keep the page open. A browser warning on closing the page is not guaranteed.

The suggested filename gives the width, height and number of rows laid. The ending means the same thing in both languages.

| Ending | What you can do |
| --- | --- |
| `-prep.json` | Reopen a draft to confirm counts, fill blanks or resolve a shortage. |
| `-plan.json` | Reopen a project with a printable sheet, including a finished mosaic. |

Two projects at the same stage may still have identical filenames. Your browser may change the name or ask to replace a file. Choose a different name to keep both.

**Open** reads JSON projects, including those made with 1.0.0. Check the pot names, reserved cells and row letters before replacing anything. Expand the rows already laid to check a finished project. If an object repeats a JSON key, the workshop shows the line of the duplicate and leaves the current project open. Choose another copy. SVG files are for placement only.

If two drafts have the same name, compare **Saved letters**. For instance, `CBA` and `CCA` in row 2 identify different drafts even if the colours look identical. If a previous layout is available, you can see the first unlaid row right away. Use **Tab** and **Enter** to expand any hidden rows. **Escape** closes the preview without replacing your project.

Letters may change, especially if a reservation has changed. Check your counts and follow the **Placement sheet** before gluing.

The JSON contains the reduced design, title, pot names, counts, reservations, rows laid and the previous layout used to break ties. The SVG also shows the title and pot names. Treat both as private. The workshop does not send files anywhere.

## Limits and checks

- Grids have 2 to 36 cells per side. Use 2 to 10 pots, each holding 0 to 9,999 tiles. Only consecutive whole rows from the top can be marked as laid.
- A colour already laid is locked. The matching process favours overall colour similarity. Reserve small but important details by hand.
- PNG and JPEG files can be up to 12 MiB, 16 million pixels and 16,384 pixels on either side. Transparency appears on white. Project files are limited to 128 KiB.
- Up to 60 changes can be undone in the current window. Undo history and the comparison reference are not part of a saved file. The language follows the page address.

To [report a problem](https://github.com/PliQuartz/fond-de-boite/issues), give the browser, version and the expected and actual row letters using **The tulip**. Keep your own files and photos private. For development, the [method and file format](METHODE.md) are documented in French. With a recent Node.js, run these tests from this folder without installing any packages.

```sh
node --test tests/calcul.test.cjs tests/atelier.test.cjs tests/reprise.test.cjs tests/langues.test.cjs
```

PliQuartz · [MIT licence](LICENSE)
