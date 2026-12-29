# Wildblocks

**[Play it now](https://i10s.github.io/wildblocks/)** (free, nothing to install)

A 3D math adventure game for kids, about kindergarten to 5th grade. A dad made it for his 7-year-old with the help of AI.

Kids run, jump and bonk through block islands, and math is how they win. The game finds a child's level and moves up or down with them. It also has a full school part: 216 weeks of short lessons with printable pages.

## Play it on your own computer

1. On this page, press the green **Code** button, then **Download ZIP**. Unzip it.
2. Open a terminal in that folder and run `python3 -m http.server 8000`.
3. Open `http://localhost:8000` in a browser.

Opening `index.html` by double-clicking does not work. Browsers only load the 3D parts from a web server, and step 2 is a tiny one.

## Put your own copy online

It is a plain website. There is no build step, no account and no database. Put the whole folder on any web host. With GitHub Pages: press **Fork**, then in your copy open **Settings > Pages**, choose the `main` branch and save.

## What it stores

1. Names and progress stay in the browser on the device your child plays on. This copy does not send them anywhere.
2. Clearing the browser's data clears the game. The grown-ups page has a save code you can copy to another device.
3. There are no ads and no tracking in the code. The web host you choose may keep its own visitor logs.

## Two parts that are switched off

Both switches are in `js/options.js`.

1. **`familySave`**: one game on many devices, through a family code. It needs a server. `api/save.js` is written for Vercel with a private Blob store (`npm i @vercel/blob`, and the store's `BLOB_READ_WRITE_TOKEN`). Anyone with the code can open that family's games. If you turn it on for other people's children, you are the one storing their names and progress, and children's privacy laws such as COPPA in the US may apply to you.
2. **`aiTeacher`**: talks about math with Claude, using your own API key, which is kept in the browser. **Experimental.** It was never tested with a real key or a real child. In our own tests it sometimes missed a worry that a child mentioned next to a number. Do not leave a child alone with it, and do not put it on a public page.

## Good to know

1. It was built for an iPad held sideways. It also runs on computers and phones.
2. The music is played by the game itself, and lessons are read by your device's own voice. The original has recorded music and voices, which are not part of this copy.
3. Robots tested it a lot. It has not been checked by a teacher or in a classroom. Use it for extra practice, not in place of school.
4. It is shared as it is. We may not be able to answer questions or fix things.

## For people who code

Plain JavaScript modules and three.js. Nothing to install to run it.

| Folder | What is in it |
|---|---|
| `js/` | the game |
| `js/math.js` | the math engine that finds a child's level |
| `js/school/` | lessons, problem makers, printable pages |
| `js/teacher/` | the AI teacher (off) |
| `assets/` | 3D models and textures |
| `art/` | Blender scripts that made the models |
| `api/` | the family save server (off) |
| `test/` | tests |

Run a logic test with `node --import ./test/all_on.mjs test/brain.test.mjs`. Every `test/*.test.mjs` file runs the same way. The `.py` files drive a real browser and need Playwright.

## License

The code is under the [MIT License](LICENSE): use it, change it and share it, just keep the license note. Pictures, models, fonts and three.js are listed in [assets/CREDITS.md](assets/CREDITS.md) and [licenses/](licenses).
