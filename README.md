# KLAIM

**An ad-free, offline territory conquest arcade game.**
Draw trails, close the loop, claim the land. Free, no ads, no accounts, no tracking.

KLAIM is a Paper.io-style game with a pixel-art arcade look, inspired by classics like Qix, Volfied and Gals Panic. It runs in the browser and can be installed on your phone's home screen like an app, then played fully offline.

<p align="center">
  <img src="docs/screenshots/menu.png" width="200" alt="Main menu">
  <img src="docs/screenshots/arena.png" width="200" alt="Arena mode">
  <img src="docs/screenshots/teams.png" width="200" alt="Teams mode">
</p>
<p align="center">
  <img src="docs/screenshots/world.png" width="200" alt="World Conflict mode">
  <img src="docs/screenshots/reveal.png" width="200" alt="Reveal mode">
  <img src="docs/screenshots/royale.png" width="200" alt="Royale mode">
</p>

## Game modes

| Mode | Goal |
|---|---|
| **Arena** | Pure conquest. Rivals keep respawning, but never on your land. Claim 100% of the map to win. |
| **Blitz** | Three minutes on the clock. Hold the biggest area when time runs out, or conquer the whole map first. |
| **Reveal** | Your territory uncovers a hidden picture. Pick any image from your gallery (or use the built-in one) and reveal 75% of it. |
| **Royale** | Fast and crowded: up to 20 rivals, no respawns, and a safe zone that keeps shrinking. Be the last one standing. |
| **Teams** | Two to four teams. Your allies share your color and your land, and you can never cut a friend's trail. First team to 75% wins, or the biggest team when the 4 minutes are up. |
| **World** | A real map of Europe or of the whole world. Sea can be crossed but never claimed. A country is yours when you hold at least half of it, and big countries count for more: win when your countries cover half of the land. |

## How to play

- Leave your land to draw a trail, get back home to claim everything inside the loop.
- Cross an enemy's trail to eliminate them and take their whole area.
- Protect your own trail: if a rival crosses it, you are out.

**Power-ups** appear on the map (they can be turned off in the options):

| Power-up | Effect |
|---|---|
| ⚡ Speed | Move much faster for 5 seconds. |
| 🛡 Shield | For 12 seconds, the first rival who cuts your trail does not eliminate you. |
| 👻 Ghost | For 5 seconds, cross any trail freely and nobody can cut yours. |
| 🧲 Magnet | Instantly claim all the land around you. |

**Controls**
- **Phone:** drag anywhere on the screen to steer.
- **PC:** the block follows the mouse cursor, or use the arrow keys / WASD. `P` or `Esc` pauses.

**Options:** difficulty, map size (also the size of the World maps), speed, self-crossing (crossing your own trail is allowed when checked), inverted controls, the on-screen touch joystick, power-ups and the minimap side (left or right).

## Skins

Pick your color and dress up your block in the **Skins** screen. Everything is free: new skins unlock simply by playing.

| Skins | Examples of how to unlock them |
|---|---|
| Territory patterns | Stripes, checks, dots, bricks: play 3 games, win any game, eliminate 25 rivals, reach 25% in Arena |
| Toppers | Cap, shades, crown, horns, flag: play 5 games, grab 10 power-ups, win Royale, win Teams, hold 10 countries |
| Trails | Dashed, pixel, glow, rainbow: play 2 games, win Blitz, reveal a picture, win 10 games |

<p align="center">
  <img src="docs/screenshots/skins.png" width="200" alt="Skins">
</p>

## High scores

Like an old arcade cabinet: after each game you enter your three initials, and the top 10 of every mode is kept on the device, so friends can compete on the same phone.

<p align="center">
  <img src="docs/screenshots/highscores.png" width="200" alt="High scores">
</p>

## Install on your phone

**Android (Chrome):** open the game page, tap the **⋮** menu and choose **Install app** (or **Add to Home screen**).
**iPhone (Safari):** open the game page, tap **Share** and choose **Add to Home Screen**.
**PC (Chrome or Edge):** click the install icon in the address bar.

An internet connection is needed only the first time. After that KLAIM starts from the home screen and works offline.

## Privacy

- The game makes **no network requests** while you play: no ads, no analytics, no tracking, no accounts.
- Settings and high scores are stored only on your device. Clearing the browser's site data resets them.
- A picture you choose in Reveal mode is read locally to draw the game. It is never uploaded or saved.

## Credits

- Fonts: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) by CodeMan38 and [VT323](https://fonts.google.com/specimen/VT323) by Peter Hull, both under the SIL Open Font License 1.1 (see `fonts/`).
- World maps: country shapes from [Natural Earth](https://www.naturalearthdata.com/) (public domain), via the [world-atlas](https://github.com/topojson/world-atlas) package.
- Inspired by Paper.io, Qix, Volfied and Gals Panic. KLAIM is an independent project and is not affiliated with any of them.

## License

Copyright (C) 2026 GNeUR

KLAIM is free software: you can redistribute it and/or modify it under the terms of the [GNU General Public License](LICENSE) as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

The bundled fonts keep their own SIL Open Font License.
