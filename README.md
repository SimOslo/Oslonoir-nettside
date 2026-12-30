# Oslo Noir: the website

This is what [oslonoir.no](https://oslonoir.no) serves, hosted on our own server at Gigahost (not GitHub Pages). Every minute the server fetches `site/` from `main` and serves it directly, with `site/index.html` at the top. Keep `site/` as ready-to-serve static files under 300 MB, without Git LFS, submodules, symlinks, passwords, keys or `.env` files, and never add `oslonoir.no` as a custom domain in GitHub Pages.

The folder `site/` is generated from the main repository with `python3 tools/noir_site.py`, so changes made directly in `site/` are overwritten on the next release.

**På norsk:** Dette er filene oslonoir.no består av, servert fra vår egen server hos Gigahost (ikke GitHub Pages). Serveren henter mappa `site/` fra `main` hvert minutt og legger den rett ut. Mappa `site/` lages på nytt med `python3 tools/noir_site.py` hver gang spillet publiseres.

## Credits and licences

- Map data: © OpenStreetMap contributors, [Open Database License (ODbL)](https://www.openstreetmap.org/copyright). The map data in `site/data/` is derived from OpenStreetMap and is made available under the ODbL (`site/data/LICENSE.txt`).
- Heights: ©Kartverket, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The height data has been processed for the game.
- Colours and kinds of fronts: our own readings of photos from Mapillary, Panoramax and Wikimedia Commons. The photos themselves are not in the game or in this repository. `fronts.json` names the photo each reading was made from.
- `earcut.js`: Mapbox, ISC licence, see `site/THIRD_PARTY.md`.
- Typeface: Overpass, SIL Open Font License 1.1, see `site/fonts/OFL.txt`.

There is no licence for the code yet, so ask before you use it anywhere else.
