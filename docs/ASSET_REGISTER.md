# Asset register

Everything that ships with the game and where it came from.

| Asset | Source | Licence | How checked | Changes |
|---|---|---|---|---|
| Roads, ramps, buildings, rivers, places (`world.json`, `world.bin`) | OpenStreetMap contributors | [ODbL 1.0](https://www.openstreetmap.org/copyright) | Known terms | Selected, smoothed, packed by `tools/map/build_map.py`. The derived data keeps the ODbL |
| Terrain height (`dem.bin`) | Terrain Tiles on AWS Open Data (SRTM and others) | [Open, attribution](https://registry.opendata.aws/terrain-tiles/) | Known terms | Resampled to 75 m |
| Surface textures (`public/tex`) | [Poly Haven](https://polyhaven.com/license) | CC0 | Known terms | Resized |
| Sinhala male voice | [bedub-sinhala-roshan](https://huggingface.co/heyleydotdev/bedub-sinhala-roshan) | MPL 2.0 | Model page read | Speech output only. The model is not shipped |
| Sinhala female voice | [bedub-sinhala-sanuki](https://huggingface.co/heyleydotdev/bedub-sinhala-sanuki) | MPL 2.0 | Model listing | Speech output only |
| Sinhala female voice 2 | [dilu-tts](https://huggingface.co/chaturadilan/dilu-tts) | MIT | Model page tag | Speech output only |
| Tamil voices | [rasa_male](https://huggingface.co/tinisoft/piper-ta_IN-rasa_male-medium), [rasa_female](https://huggingface.co/tinisoft/piper-ta_IN-rasa_female-medium), trained on [AI4Bharat Rasa](https://huggingface.co/datasets/ai4bharat/Rasa) | CC BY 4.0 | Model page read | Speech output only |
| English voices | [Piper VCTK](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium), trained on [VCTK](https://datashare.ed.ac.uk/handle/10283/3443) | CC BY 4.0 | Model card read | Speech output only |
| Instrument sounds inside the music | FluidR3 GM by Frank Wen | MIT | Licence file read | Used to render original music |
| Music, effects, icon, vehicles, buildings, plants, people, signs | Made in code for this game | Project's own | - | - |
| Inter, Saira, Noto Sans Sinhala, Noto Sans Tamil | [Fontsource](https://fontsource.org) | SIL OFL 1.1 | Package licence | None |
| three.js | [threejs.org](https://threejs.org) | MIT | Package licence | None |
| Electron and Chromium (desktop builds) | [electronjs.org](https://www.electronjs.org) | MIT and others, listed in `LICENSES.chromium.html` | Shipped with the build | None |

No paid assets, commercial recordings, real brand logos or voice copies of real people are used.

## To do before a commercial release

- Have someone qualified review the MPL 2.0 and CC BY 4.0 voice terms and the unclear base model behind the Dilu voice.
- Keep the OpenStreetMap credit visible, and offer the derived map data under the ODbL. The build scripts here are enough to recreate it.
