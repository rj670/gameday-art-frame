# Gameday Art Frame

A full-screen digital art frame for televisions and large displays. It shows rotating public-domain winter landscape paintings inside an ornate, code-drawn gilded frame, with live (or scheduled) NFL game information on a brass plaque, falling snow, chimney smoke, firelit windows, and subtle animated figures.

**Live site:** https://rj670.github.io/gameday-art-frame/

## Features

- **158 paintings in holiday sets that switch by date**: winter (plus Christmas pictures from the day after Thanksgiving to Dec 31), New Year's (Jan 1-7: Krøyer, Manet, Renoir, Monet, Hokusai and more), Valentine's (Feb 1-14: Klimt, Chagall, Fragonard, Rembrandt, Watteau, Van Gogh and more) St. Patrick's (Mar 1-17: Irish scenes by Osborne, Nicol, Moynan, Roberts and more) Easter (Palm Sunday to Easter Monday: Leonardo, Caravaggio, Fra Angelico, Bruegel, Memling and more) spring (Mar 18 to May 31: Botticelli's Primavera, Seurat, Monet, Van Gogh, Pissarro, Sisley) July 4th (Jul 1-7: Leutze, Trumbull, Krimmel, Grant Wood, Bierstadt, Church, Cole) summer (Jun 1 to Aug 31 outside Jul 1-7: Constable's Hay Wain, Bruegel, Renoir, Monet, Homer, Hopper, Seurat) Halloween (Oct 1-31: Böcklin, Friedrich, Quidor's Headless Horseman, Grimshaw, Van Gogh, Ryder, Cole) early autumn (Sep 1-30: Homer's Snap the Whip and Country School, Van Gogh, Monet, Inness, Cole, Millet), and Thanksgiving (Nov 1 to Thanksgiving Day: Brownscombe, Ferris, Grandma Moses, Millet, Van Gogh, Cropsey, Bruegel, Inness). Add `#set=ny` (or `val`, `sp`, `ea`, `spring`, `jul4`, `summer`, `fall`, `hw`, `tg`, `xmas`, `winter`) to the address to preview a set. Titles, artists, museums and sources are in `paintings.json`. Each 2560×1310, cropped to the frame window.
- **Code-drawn gilded frame** (rails, scrollwork, bead row, brass plaque) that scales to any 16:9 screen.
- **Motion overlays** on the paintings:
  - Snow (up to 110 flakes) on 18 paintings
  - Chimney smoke (14 chimneys across 11 paintings)
  - Firelight flicker (8 windows across 5 paintings)
  - Pulsing sun (Inness sunset) and twinkling star (Nativity)
  - **New:** simple animated walkers, skaters, dogs, cows, horses, and sleds on relevant paintings
- **NFL plaque** that shows today’s kickoff, live score + clock, final, or the next game day. Pulls from ESPN’s public scoreboard feed (refreshes every 45 s when a game is imminent/live, otherwise every 10 min). Falls back to a built-in schedule of 81 games through Week 18 (Jan 10). Rotates every 15 s when multiple games are relevant. Times follow the device clock.
- **Music / video**:
  - Small YouTube player (lower-left) with Vince Guaraldi *A Charlie Brown Christmas* and carol jazz piano sets.
  - Video mode (press **V**): full-screen “framed Christmas art” YouTube videos with the plaque underneath.
  - Custom YouTube link or playlist (press **M**), saved in the browser.
  - Fallback built-in tracks if YouTube is blocked: U.S. Marine Band jazz medley (public domain), “Jazzy Bells” by Dee Yan-Key, and solo piano “Deck the Halls” by Kevin MacLeod.
- Remembers last painting, music preference, and custom YouTube link.

## Controls

| Key / Action      | Effect                                      |
|-------------------|---------------------------------------------|
| OK / click / Enter / Space | Start music + fullscreen, then pause/resume |
| Left / Right      | Previous / next painting                    |
| Up / Down         | Next / previous music or video              |
| V                 | Toggle between paintings and YouTube video mode |
| M                 | Paste a YouTube video or playlist link      |
| F                 | Toggle fullscreen                           |

## Files

- `index.html` — the complete page (≈34 KB original, enhanced version larger)
- `art1.jpg` … `art158.jpg` — the paintings (details in `paintings.json`)
- `jazz1.mp3`, `jazz2.mp3`, `jazz3.mp3` — fallback music
- `README.md` — this file

## Sources & credits

Paintings are public domain or open access. Music fallbacks are public domain or free-to-use with credit (see inline comments in the source).

## Notes / verification

- Animated figures (horses, people, dogs, sleds) are now implemented as lightweight canvas overlays.
- Smoke and window positions were originally confirmed on a subset of paintings; the rest were placed from previews. Adjustments are easy in the `ART` array.
- YouTube behavior and ad-free playback depend on the viewer’s account and network.
- The plaque’s live-game display can be verified once games are in progress.
- Tested in modern browsers; best on a large 16:9 screen or TV.

## Local use

Open `index.html` in a browser (or serve the folder with any static server). The page works offline with the built-in tracks and schedule.

---

*Enhanced version includes figure animations and this cleaned README. Original concept and core code by rj670.*
