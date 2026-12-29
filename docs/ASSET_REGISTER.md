# Asset register

Everything that ships with the game and where it came from.

| Asset | Source | Licence | How checked | Changes |
|---|---|---|---|---|
| Roads, ramps, buildings, rivers, places (`world.json`, `world.bin`) | OpenStreetMap contributors | [ODbL 1.0](https://www.openstreetmap.org/copyright) | Known terms | Selected, smoothed, packed by `tools/map/build_map.py`. The derived data keeps the ODbL |
| Terrain height (`dem.bin`) | Terrain Tiles on AWS Open Data (SRTM and others) | [Open, attribution](https://registry.opendata.aws/terrain-tiles/) | Known terms | Resampled to 75 m |
| Drivers and taxi passengers (`data/people`) | [MakeHuman](http://www.makehumancommunity.org/) base body, targets, clothes, hair and skins, from the npm package [ara3d-data 1.4.0](https://www.npmjs.com/package/ara3d-data) | CC0 (MakeHuman team; clothes and hair packs by Margaret Toigo, Elvaerwyn, culturalibre, RehmanPolanski) | Licence file in the package read | Reshaped into invented faces, clothes recoloured, sarong, saree, shawl, glasses and mynah made in code (`tools/people`), simplified to 48 bones |
| Surface textures (`public/tex`) | [Poly Haven](https://polyhaven.com/license) | CC0 | Known terms | Resized |
| Detailed bodies, cabins and wheels of 14 vehicles (`data/cars/*.bin`): Executive Sedan, Sport Sedan, Luxury SUV, Hot Hatchback, Grand Tourer, Mid-Engine Supercar; wheels only from Boxy Off-Roader, Electric Fastback, Luxury Limousine, Rear-Engine Sports Coupe, Retro City Car | [Realistic Cars](https://vinish.dev/free-3d-models/realistic-cars) by vinish.dev, files from models.vinish.dev | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Licence and credit line read on the page and inside each file, 29 Dec 2026. Original designs without brand names | Fitted to the proportions of each game car, simplified to four levels of detail, cabin mirrored for driving on the left, soft shadows worked out, textures, number plates, roof rack and snorkel removed, recoloured, by `tools/cars/pack.mjs`. Thirteen cars also have new proportions, side lines, front and rear ends and lamps, designed for this game in `tools/cars/faces.mjs` and `shape.mjs` |
| Spare supercar body and the sports rims (`car1.bin`) | [Car Concept, Khronos glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), by Eric Chadwick, © 2024 Darmstadt Graphics Group GmbH | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode). Khronos logos are excluded from that licence and are not used | Licence file read | Logos, number plate and textures removed, simplified, narrowed and recoloured by `tools/cars/bake.mjs` |
| Leaves, grass and fern (`leaves.webp`): island_tree_02, searsia_lucida, shrub_02, fern_02, grass_medium_02, pachira_aquatica_01, jacaranda_tree, tree_small_02 | [Poly Haven](https://polyhaven.com/license) | CC0 | Known terms | Rendered to flat pictures by `tools/plants/bake.mjs` |
| Whole trees (`trees.bin`): jacaranda_tree, island_tree_01, tree_small_02 | [Poly Haven](https://polyhaven.com/license) | CC0 | Known terms | Wood simplified and leaves grouped into cards by `tools/plants/tree.mjs`. The coconut frond picture is modelled in code |
| Recorded music: Upbeat Forever, Loopster, Highlight Reel, Blue Ska, Raving Energy (faster), Realizer, Laserpack, RetroFuture Nasty, Tyrant, Deep and Dirty, Beauty Flow, Lotus, Vadodora Chill Mix, Ethernight Club, Rising Tide, Rising Tide (faster), Aggressor, Hidden Wonders, Maccary Bay | Kevin MacLeod, [incompetech.com](https://incompetech.com/music/royalty-free/music.html) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Licence field of each track in the site's catalogue read on 29 Dec 2026 | Shortened, faded, loudness changed by `tools/audio/licensed.py`. Credited in the game |
| Meme clips | Not in the repository. Private builds may carry a pack, see MEMES.md | Unknown, not cleared | Pages read, no terms found | - |
| Sinhala male voice | [bedub-sinhala-roshan](https://huggingface.co/heyleydotdev/bedub-sinhala-roshan) | MPL 2.0 | Model page read | Speech output only. The model is not shipped |
| Sinhala female voice | [bedub-sinhala-sanuki](https://huggingface.co/heyleydotdev/bedub-sinhala-sanuki) | MPL 2.0 | Model listing | Speech output only |
| Sinhala female voice 2 | [dilu-tts](https://huggingface.co/chaturadilan/dilu-tts) | MIT | Model page tag | Speech output only |
| Tamil voices | [rasa_male](https://huggingface.co/tinisoft/piper-ta_IN-rasa_male-medium), [rasa_female](https://huggingface.co/tinisoft/piper-ta_IN-rasa_female-medium), trained on [AI4Bharat Rasa](https://huggingface.co/datasets/ai4bharat/Rasa) | CC BY 4.0 | Model page read | Speech output only |
| English voices | [Piper VCTK](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium), trained on [VCTK](https://datashare.ed.ac.uk/handle/10283/3443) | CC BY 4.0 | Model card read | Speech output only |
| Instrument sounds inside the music | FluidR3 GM by Frank Wen | MIT | Licence file read | Used to render original music |
| Road, tyre, weather, crash, horn, siren, bird and crowd sounds | Freesound recordings by way of FSD50K, one by one in `docs/SOUND_CREDITS.md` | CC0 and CC BY | Licence of each clip read from the collection's own list | Cut, cleaned, layered and levelled by `tools/audio/field.py` |
| Sinhala, Tamil and classic songs, bus horns, interface sounds, icon, vehicles, buildings, plants, people, signs | Made in code for this game | Project's own | - | - |
| Stick No Bills by Mooniak (headings) | [Fontsource](https://fontsource.org/fonts/stick-no-bills) | SIL OFL 1.1 | Package licence | None |
| Chapter pictures (`public/art`) | Rendered inside this game | Original | | None |
| Inter, Saira, Noto Sans Sinhala, Noto Sans Tamil | [Fontsource](https://fontsource.org) | SIL OFL 1.1 | Package licence | None |
| three.js | [threejs.org](https://threejs.org) | MIT | Package licence | None |
| Electron and Chromium (desktop builds) | [electronjs.org](https://www.electronjs.org) | MIT and others, listed in `LICENSES.chromium.html` | Shipped with the build | None |

No paid assets, uncleared recordings, real brand logos or voice copies of real people are used.

The Welipenna building is modelled in code after drawings and a photograph published by its engineers ([CECB](https://www.cecb.lk)). Those pictures were looked at only, and none of them is in the game.

## To do before a commercial release

- Have someone qualified review the MPL 2.0 and CC BY 4.0 voice terms and the unclear base model behind the Dilu voice.
- Keep the OpenStreetMap credit visible, and offer the derived map data under the ODbL. The build scripts here are enough to recreate it.
