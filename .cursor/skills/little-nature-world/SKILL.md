---
name: little-nature-world
description: Use when changing 繁字貓島 / Little Island Cat visual design, UI chrome, navigation, lesson or game layout, pictographs, mascot, motion, or copy hierarchy. Also use when a screen still looks like a comic sticker book (thick brown outlines, hard offset shadows, dark teal panels) or when adding a card, button, or habitat tile.
---

# Little Nature World

Preschool nature-world UI for 繁字貓島. Friendly 3D toy forms; the Traditional character is the strongest cue; one idea per screen.

**Full brief:** `docs/little-nature-world-ui.md` and the Drive folder (card guideline + concept PNG).

## Tokens

| Role | Hex | Tailwind |
| --- | --- | --- |
| Ink | `#073D36` | `text-ink` |
| Supporting | `#5E5A56` | `text-mute` |
| Sunshine CTA | `#FFD43B` | `bg-sun` |
| Water / listen | `#21BCEB` | `bg-water` |
| Leaf / success | `#43C832` | `bg-leaf` |
| Mint edge | `#B4F4D0` | `border-mint` `bg-mint` |
| Sky / lemon / peach / lilac | `#A8DFF7` `#FFF09A` `#F8C6AE` `#C7A6F6` | `bg-sky` `bg-lemon` `bg-peach` `bg-lilac` |
| Card | `#FFFFFF` | `bg-white` |

Page wash: sky → mint → lemon. Cards: white, 22–28px corners, 2px mint edge, soft `0 12px 32px rgba(7,61,54,0.08)` shadow. Press: `scale-[0.98]`. Pills for CTAs and nav.

Type: Noto Sans TC (Chinese) + Nunito (Latin). Character largest; Jyutping then English in `text-mute`. Actions quieter than the character.

## Recipes

- **Primary CTA:** sunshine pill, ink label, one per screen (`NatureCta`).
- **Listen:** water-blue pill (`SpeakButton`).
- **Learning card:** square pictograph ~45–50% height → character → jyutping → English → quiet 開始/已學會.
- **Habitats:** 天地 sky/lemon, 身體 peach, 動物 mint, 器物 lilac.
- **Success:** lemon/mint wash + copy. **Error:** peach wash + text, no punishing shake.
- **Nav:** mobile bottom tabs; desktop top soft pill. Same five destinations.
- **Pictographs:** 3D PNG tiles in `public/pictographs/{id}.png`. Sky-island 日–川 are cropped from the Drive concept board; the other 30 characters follow the same toy style. Bronze morph glyphs stay as simple SVGs. Do not fall back to sticker-book SVG pictographs.

## UX invariants

Do not change lesson URLs, scoring, language policy, or storage. 已學會 = 象形 + 認字. 寫字 is optional 3rd star. Audio and 看圖識字 do not award island stars. Bingo chips stay 「？？」 until solved.

## Off-theme (stop and restyle)

- `border-4 border-[#2A1F14]` or `shadow-[Npx_Npx_0_#2A1F14]`
- Dark `bg-teal-900` panels on child screens
- Emoji as the main island identity
- English competing with the character
- More than one loud CTA on a screen
