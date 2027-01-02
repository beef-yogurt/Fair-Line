# Credits
- Trees grown with EZ-Tree by Daniel Greenheck (MIT licence), including its leaf pictures.
- Bark photos shipped with EZ-Tree: Poly Haven (CC0) and TextureCan (CC0).
- Font: Sofia Sans Condensed by Lettersoup (SIL Open Font License). Handwriting on the scorecard: Caveat by Impallari Type (SIL Open Font License).
- Online play: PeerJS (MIT licence).
- Course design, cart handling and the rest of the art are original to Fair Line. Turf, sand, water, sky and most small sounds are generated in code.
- Recorded sound effects (club hits, stretching rubber, the cart's gas engine, backfires, flames, tires, ball in the cup, splash, tree crash, breaking and falling wood, metal posts, trash cans, branches, birds, rain, thunder, wind, waterfall): [soundza.com](https://soundza.com), free to use. Details in `assets/audio/SOUNDZA-LICENSE.txt`.
- Menu theme: written for Fair Line, played by the FluidR3 GM instruments by Frank Wen (MIT licence).

## Adding recorded sounds
Put files in `assets/audio/` and name them in `assets/audio/sounds.json`. A name takes one file, or `{ "takes": [several files], "rate": 1, "gain": 1, "under": 0.3 }`, where `under` keeps some of the built sound underneath. Names: driver, wood, iron, wedge, bunker, putt, land, plug, knock, leaves, trunk, rim, cup, splash, thud, clap, softclap, cheer, ovation, aww, swing, birds.

## 3D models and file readers
- Park bench (`assets/models/bench.glb`): CC0 1.0, from the Real 3D Models collection (github.com/ChrisWu132/real-3d-models).
- Draco decoder (`assets/lib/draco_*`): Google, Apache License 2.0.
- Basis Universal transcoder (`assets/lib/basis_*`): Binomial, Apache License 2.0.
- People (`assets/people.bin`, `assets/img/person*.webp`, `folds*.webp`): bodies, skin, hair and clothes from MakeHuman (makehumancommunity.org), CC0 1.0, by way of the packed files of the humanforge project, CC0 1.0. Reshaped, dressed and recoloured for Fair Line by `tools/build-people.py`.
