# Beer Color & Bitterness

Compare color, turbidity and bitterness readings for four beer samples on the UV-1900i.

[Open the study in the library](https://kogason2010.github.io/notes/beer-uv-vis/) · [Source publication A622](https://www.shimadzu.com/an/sites/shimadzu.com.an/files/pim/pim_document_file/applications/application_note/13131/jpa120020.pdf)

An independent educational companion to Shimadzu Application News. This project is unaffiliated with Shimadzu Corporation.

## Explore

- Select a beer and wavelength. The optical diagram calculates transmittance as 100 × 10⁻ᴬ percent. The 275 nm measurement uses the solvent extract. The 430 and 700 nm readings use beer.
- Compare published results and check the 10 mm cell color calculation. Filtered sample D has A₇₀₀ = 0.051, above 0.039 × 1.078 = 0.042042. The screen flags it for review.
- In Bitterness, choose an extract or move the slider. The printed BU values and direct calculations from the published absorbances are shown separately.

The source is K. Kawahara and K. Maruyama, Shimadzu A622, Tables 1–3 and Figs. 3 and 5. Calculators illustrate the reported method and do not validate new samples.

## Run locally

Open `index.html` directly or run `python -m http.server 8000` in this folder. The study has no build step. Three.js and its MIT license are in `vendor/`. The original publication opens separately.

- **Tour** plays from the current chapter. **Loop** visits every chapter and selected examples, then repeats. Use **D** for Tour, **L** for Loop and **Escape** to stop.
- Drag the specimen or use the arrow keys while it has focus. Use **Home** to reset its pose. Reduced motion and an icon fallback for browsers without WebGL are supported.
- Run `node --test tests/study.test.mjs` to check the data and controls.

The [portfolio](https://github.com/kogason2010/kogason2010.github.io) bundles this repository under `os/apps/beer-uv-vis/`. Make source edits here. The portfolio's app sync copies the published files from the default branch.
