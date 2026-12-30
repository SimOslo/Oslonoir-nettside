# Oslo Noir: the website

This is what [oslonoir.no](https://oslonoir.no) serves. The folder `site/` is generated from the main repository each time the game is published, so changes made directly in `site/` are overwritten on the next release. Every push to `main` publishes.

**På norsk:** Dette er filene oslonoir.no består av. Mappa `site/` lages på nytt hver gang spillet publiseres, så endringer gjort rett i `site/` blir overskrevet neste gang.

## Credits and licences

- Map data: © OpenStreetMap contributors, [Open Database License (ODbL)](https://www.openstreetmap.org/copyright). The map data in `site/data/` is derived from OpenStreetMap and is made available under the ODbL (`site/data/LICENSE.txt`).
- Heights: ©Kartverket, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The height data has been processed for the game.
- Colours and kinds of fronts: our own readings of photos from Mapillary, Panoramax and Wikimedia Commons. The photos themselves are not in the game or in this repository. `fronts.json` names the photo each reading was made from.
- `earcut.js`: Mapbox, ISC licence, see `site/THIRD_PARTY.md`.
- Typeface: Overpass, SIL Open Font License 1.1, see `site/fonts/OFL.txt`.

There is no licence for the code yet, so ask before you use it anywhere else.
