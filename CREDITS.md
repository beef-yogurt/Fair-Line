# Credits
- Trees grown with EZ-Tree by Daniel Greenheck (MIT licence), including its leaf pictures.
- Bark photos shipped with EZ-Tree: Poly Haven (CC0) and TextureCan (CC0).
- Font: Sofia Sans Condensed by Lettersoup (SIL Open Font License). Handwriting on the scorecard: Caveat by Impallari Type (SIL Open Font License).
- Online play: PeerJS (MIT licence).
- Course design, cart handling and the rest of the art are original to Fair Line. Turf, sand, water, sky and most small sounds are generated in code.
- Recorded sound effects (club hits, ball in the cup, splash, tree crash, branches, birds, rain, thunder, wind, waterfall): [soundza.com](https://soundza.com), free to use. Details in `assets/audio/SOUNDZA-LICENSE.txt`.
- Menu theme: written for Fair Line, played by the FluidR3 GM instruments by Frank Wen (MIT licence).

## Adding recorded sounds
Put files in `assets/audio/` and name them in `assets/audio/sounds.json`. A name takes one file, or `{ "takes": [several files], "rate": 1, "gain": 1, "under": 0.3 }`, where `under` keeps some of the built sound underneath. Names: driver, wood, iron, wedge, bunker, putt, land, plug, knock, leaves, trunk, rim, cup, splash, thud, clap, softclap, cheer, ovation, aww, swing, birds.
