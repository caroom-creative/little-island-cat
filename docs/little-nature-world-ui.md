# Little Nature World — 繁字貓島 Product UI/UX Brief

This brief extends the Drive card-art guideline *Little Nature World — Traditional Chinese Card Design Theme* to the whole product: chrome, navigation, lessons, games, parent pages, motion, and interaction. The concept board PNG in the same folder is the visual north star. Do not stop at swapping pictures.

**Product:** 繁字貓島 / Little Island Cat — a literacy game for overseas heritage Cantonese-speaking children learning Traditional Chinese 書面語. Forty pictograph characters across four islands. Pre-recorded Hong Kong Cantonese audio. Progress only in this browser. No Putonghua, no Simplified Chinese, no accounts.

**Locked product rules (do not change while restyling):** lesson URLs, scoring (象形 + 認字 = 已學會 / 2 stars; 寫字 optional 3rd star; listening never awards stars; 看圖識字 is practice), bingo chips stay 「？？」 until solved, parent math gate, `localStorage` only.

---

## 1. Design north star

A bright, welcoming preschool **nature world**. Friendly 3D toy-like objects help a child guess meaning. The **Traditional character is always the strongest cue** on a card or screen. One idea at a time. Soft studio light, rounded forms, pale tinted habitats, white cards.

If a control, panel, or illustration would look at home in a comic sticker book (thick brown ink, hard offset shadows, dark teal slabs), it is off-theme.

## 2. Shift from the previous UI

| Leave behind | Move toward |
| --- | --- |
| 4px `#2A1F14` comic outlines | Hairline mint/white rims, or no rim |
| Hard `8px 8px 0` offset shadows | Soft ambient shadow, 3D toy volume |
| Loud yellow / hot-pink / teal clash | Sunshine CTA on mint–sky–lemon wash |
| Dark teal-900 information panels | White or pale lemon/mint surfaces |
| Emoji as the island identity | Habitat tints + toy pictographs |
| Mixed lesson chrome (comic + flat) | One Nature World language everywhere |

## 3. Color

Keep artwork vivid. Use **softer tints for page surfaces and tiles**. Strong contrast only on characters, Jyutping, English, and actions.

| Role | Hex | Use |
| --- | --- | --- |
| Sunshine | `#FFD43B` | Primary CTA, stars, warm highlights |
| Warm orange | `#FF7628` | Flame, urgent accent, pressed warmth |
| Water blue | `#21BCEB` | Listen buttons, rivers, secondary accent |
| Leaf green | `#43C832` | Progress fill, success, trees |
| Mint backdrop | `#B4F4D0` | Card edge, habitat, sky-island mix |
| Lavender backdrop | `#C7A6F6` | 器物 island, moon/rain tiles |
| Sky backdrop | `#A8DFF7` | Page wash, 天地 island |
| Lemon backdrop | `#FFF09A` | Hero warmth, sentence highlight |
| Peach backdrop | `#F8C6AE` | 身體 island, gentle error, cheeks |
| Card surface | `#FFFFFF` | Card body |
| Main text (ink) | `#073D36` | Characters, headings, primary actions |
| Supporting text | `#5E5A56` | Jyutping, English, captions |

Sky island tile tones from the art guideline: 日 mint, 月 lavender, 山 sky, 水 lemon, 火 peach, 木 sky, 田 lemon, 雨 lavender, 石 mint, 川 sky.

Island habitats:

- 天地 — sky into lemon
- 身體 — peach into lemon
- 動物 — mint into sky
- 器物 — lavender into peach

Do not rely on color alone. Silhouette + written label carry meaning. 水 is a droplet with ripples; 川 is a winding river.

## 4. Shape, type, elevation, motion

- Corners **22–28px** on cards; **full pills** on primary actions and nav chips.
- White card, generous padding, **thin pale-mint edge**.
- Chinese: **Noto Sans TC**. Latin / Jyutping chrome: **Nunito**.
- The character is the largest text on a learning card. Jyutping with tone numbers sits under it, then a short English gloss. Actions such as 「開始」 are easy to find and **visually quieter than the character**.
- Elevation is a soft `0 12px 32px rgba(7,61,54,0.08)` shadow. Pressed toys scale to `0.98`. No comic offset blocks.
- Motion is slow and friendly (200–400ms). Keep pictograph life (glow, drip, swim). Success is a sunshine wash, not confetti spam. Error is a peach flash plus text, not a shake that feels like punishment.

## 5. Learning-card anatomy

On island maps, the word garden, daily tiles, and similar:

1. Square illustration, about 45–50% of the card height.
2. Traditional character, largest type.
3. Jyutping (tone numbers).
4. Short English gloss in supporting color.
5. Quiet status/action: 開始 / 已學會 / 今日已看.

Keep image, character, pronunciation, and English **together**. Concise alt text names the pictured subject.

## 6. UX, screen by screen

**Every screen has one job and one loud control.** English is supporting, never competing. Tap targets ≥ 44px. Back is a quiet ink-on-mint text control.

### Home · 島上
A meadow, not a poster. Hero card: next character’s pictograph + 小島貓 + a single sunshine CTA (`開始學「日」` / `繼續學「x」`). Progress as two quiet chips (星星, 連續天數). Four habitat cards in a 2×2 map. Play (每日 / 看圖 / 連連) as quieter white cards. Word garden: large tappable nature cards, not a cramped strip.

### Island
You-are-here in supporting type. Ten learning cards in the anatomy above. Progress as a gentle leaf bar, not only stars.

### Lesson
Visible path: **象形 → 認字 → 寫字（可選）**. Morph stays child-paced (no auto-advance). 認字 uses two pale cards, never a dark slab; target character highlighted in lemon. 寫字 sits on a white card; HanziWriter ink is `#073D36`, hints `#21BCEB`. Celebrate in sunshine/mint copy. Honest 3rd-star copy stays.

### Games
每日: three nature character cards + one word card. 看圖: huge pictograph, four plump character buttons; right = leaf, wrong = peach. 字字雙連: plump tiles; unsolved chips stay 「？？」.

### Parent & legal
Calmer, still Nature World. Gate is a quiet white card. Legal pages are readable articles, not comic banners.

### Navigation
Mobile: **bottom tabs** (島上 / 每日 / 看圖 / 連連 / 家長) for thumb reach. Desktop: the same destinations as a soft top pill. Brand lockup stays top-left. Footer (關於 / 私隱 / 條款) stays quiet.

## 7. Illustration

Pictographs, 小島貓, and life scenes follow the card guideline: original, rounded 3D toy forms, gentle highlights, soft studio light, friendly faces only when the silhouette stays clear. No extra concepts, no branded characters, no busy scenery. Soften SVG ink (thin nature-green line, round tiles, specular shine). Do not paste the concept-board PNG as the app chrome.

Reusable art prompt (from the Drive guideline):

> Create one original preschool learning-app illustration for the Traditional Chinese word [WORD], meaning [MEANING]. Show [ONE CLEAR SUBJECT] as a bright, friendly, rounded 3D toy-like object with gentle highlights and soft studio lighting. Center it on a lightly tinted square background. Keep the silhouette simple and recognizable at small card size. Use the Little Nature World palette and visual softness. No text, letters, logos, branded characters, extra concepts, or busy scenery.

## 8. Do not

- Reintroduce comic `#2A1F14` 4px borders or hard offset shadows.
- Put children’s lesson content on dark teal-900 panels.
- Award stars for listening or for 看圖識字.
- Show bingo English before a pair is solved.
- Change lesson slugs, scoring, or language policy.
- Depend on color alone, or add visual jokes that hide the word.
- Add accounts, a database, or a second component library.
