# Florensia Build Planner

A character build planner for the MMORPG **Florensia**: stats, equipment (weapons, armor, dresses, hats, jewelry), upgrade levels, essences, seals, item sets, skill tree, passives and buffs (including pet buffs).

The interface is available in English and French: it follows the browser's language and can be switched in the header. Item and skill names stay in English, as in the game.

**Live site:** https://gorosoe.github.io/florensia-builder-planner/

> **Unofficial fan project.** Florensia and its names, data and icons belong to their respective owners. This project is not affiliated with the game's publisher.

## Usage

- **Online:** open the live site above.
- **Locally:** double-click `index.html`. No server is needed.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout (HTML only) |
| `css/style.css` | Styles, light and dark theme |
| `js/` | Application code, one file per area (see [CONTRIBUTING.md](CONTRIBUTING.md)) |
| `lang/fr.js`, `lang/en.js` | Every interface text, one file per language |
| `data.json` | Game data: items, upgrades, essences, sets, skills |
| `data.js` | Copy of `data.json` loaded by the page, so it also works when opened from disk |
| `icons.webp` | Icon sprite sheet (32 px) |
| `tree-*.png` | Skill tree backgrounds |
| `tools/extract2.py` | Builds `data.json` and `icons.webp` from Flandria's SQLite database |
| `tools/effect_code.py` | Game effect codes (taken from Flandria) |
| `tools/positions.json` | Skill positions in the skill trees |
| `tools/make_datajs.py` | Rebuilds `data.js` from `data.json` |

## Updating the data after a game patch

1. Update your Flandria database (`database.sqlite3`) with Flandria's own tools.
2. Generate the data:
   ```
   python tools/extract2.py path/to/database.sqlite3 tools/positions.json path/to/icons .
   ```
   (`path/to/icons` is the folder of PNG icons exported by Flandria.)
3. Rebuild `data.js`:
   ```
   python tools/make_datajs.py
   ```
4. Commit and push the changed files.

## How stats are calculated

- Percentage bonuses apply to the character's base value (class, level and stat points), plus the weapon's base damage for attack.
- Flat bonuses (upgrades, essences, seals, sets, passives, buffs) are added afterwards.
- Defense is the exception: its percentage bonuses apply after all other bonuses.
- Attack speed = weapon speed ÷ (1 + speed bonuses).
- Range = base range (1.3 m for Saint, 1.1 m otherwise) + weapon range.
- Seals: 0 to 5 per item, with options and value ranges taken from the game tables according to the item's level. Every weapon can take seals (Seal Pearl, patch 2.8); other items: never on cash jewelry, shields or craftable items, except Realm items of level 101 to 105.
- Base stats use Flandria's per-job formulas (patch 2.8), checked against in-game sheets of a Shaman 120 and a Gladiator 120.

## Credits and license

- Stat formulas, skill trees and data extraction are based on [Flandria](https://github.com/HealYouDown/flandria) by HealYouDown, licensed under AGPL-3.0.
- This project is distributed under the same license: **GNU Affero General Public License v3.0**. See [LICENSE](LICENSE).
