# Pallas: notes

Composition `PallasReel` · code `src/videos/pallas/` · assets `public/pallas/`

## Build log
- 30 Nov 2026: usual 3D cartoon style, built on `main` in the worktree `story-reels-main` (the main folder is on `experiment/pixel`). VO timed (234 words, f1666; all `check:` lines are spellings: Pallas, xào, trộm, Ban). Facts checked, ten Magic scans added to the library, `beats.md` written; waiting for the user's OK.
- Beats approved ("Beats OK, build"). Plan: `mkplan.py` → `plan.json` (14 scenes, 0 check errors). Places: the tournament hall (stage, semifinal table, judge booth, player tables, one set), the plaza, the card shop.
- Base: the Troyes build (`BASE=troyes new_reel.sh`); story, sets, cast, world, art2, looks, physics rewritten. One additive engine change: the `wink` expression in `toon.ts`.
- Changes from the beats: S02 comes in by a dissolve (the story goes back before the STOP, so the table is clean again); hard cuts are S06, plus two inside scenes (S03 to the phone POV, S05 to Pallas's POV, since billboard cast always faces the lens). No GIAN LAN title (Bolota lacks the glyph): the stamp prints "GIAN LẬN" on the sheet. The confetti does not land on a fallen nameplate.
- Cards are 1.65x life size so they read on a phone. The Mox Diamond is about 49 % of the frame width from f478 to f515.
- S01 is a cannon-es bake (24 sleeved cards); the cards lie on the stage again in S11.
- Sets light: the sun stands behind the lens (az -150; S05 has its own, 118, because its POV looks along +x), so the walls are lit and the palette is bright.
- The clip on phones and monitor is a drawn re-enactment; the names on the bracket are the ones reported (Pallas, Yanagi, Ito), the fourth semifinalist is blank. No card is claimed as anyone's list except the Mox Diamond; the Hogaak in S12 is Ito's reported deck.
- Captions `mkcaptions.py` (47 phrases, longest 30). Sound `audio/pallas_audio.py` (-14.5 LUFS, TP -2.6; memes: boxing bell, Discord pings, suspicious, thud, huh, buzzer, kids cheering, camera shutter, realization).
- Sweep fixes (three rounds): walls dull (sun moved), STOP lowered into the judge's reach, stream camera arm out of the flight path, POV camera pulled back so the slide stays in frame, thin cards drawn without ink (spikes), props in toon colours (they were near brown), lamps off the shop sign, booth camera wider, banners refitted.
- Flicker check: `[coplanar]` 0, 0 flicker runs (280 frames). It ran just before two last fixes (S05 first key wider, the dust puff removed from the Mox).

### Open
- Seen only as stills: the card burst, the camera drops, the decks crossing, the confetti. Check them in motion.
- Render as v1 from `story-reels-main`: `scripts/render.command PallasReel Pallas_v1`.
