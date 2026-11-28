# Troyes: notes

Composition `TroyesReel` · code `src/videos/troyes/` · assets `public/troyes/`

## Build log (v1, 28 Nov 2026)
- Usual 3D cartoon style (the user: "not pixel one"). Built on `main` in the worktree `~/Movies/Story Reels/story-reels-main`, because another session was working in `story-reels/` on `experiment/pixel` at the time.
- VO "Generated Audio November 28, 2026 - 5_13PM.wav" saved as `voice_src.wav`; script unchanged from `script.md` (the pasted "mượt" is a typo; the VO says "mốt"). `vo_words.py`: 228 words, speech ends 66.08 s = f1982; reel 2010 f.
- `check:` lines were digits and spellings (11, 2021, Ivoire Troyes, Dracaufeu, 85.000, 11.904, dành/giành …), except one: "tự hào gọi" was squeezed onto one instant. Re-transcribed 53.5-57.5 s and set by hand: giá 54.50, tự 54.72, hào 54.92, gọi 55.18-55.60.
- Facts: the source is dated 16 June 2021 (Exitosa, Newsweek.ro, Heraldo); the Charizard variant isn't reported, so it's shown as the French Base Set Dracaufeu, raw in a top-loader.
- Cards: `dracaufeu`, `tortank`, `florizarre` (French Base Set, tcgdex, 600x825) added to the library.
- `beats.md` written (14 scenes, 1 cut); the user approved it ("Beats OK, build").
- The approved script (the user's paste) says "chín mươi tư" where `script.md` had "bốn"; the VO says "tư" (re-transcribed), so `script.md`, `words.json` and the captions now say "tư". The paste's "mượt" is a typo: the VO says "mốt".
- Plan: `mkplan.py` → `plan.json` (14 scenes, 0 check errors; warnings are feet near the caption band and two fast turns: the S02 turn back to the facade, the S09 turn to the doors). Four places: the Ivoire saleroom and the Troyes street outside its windows (one frame), the kitchen, the 1999 bedroom. One cut between scenes (S07) and one inside S04 (the 180-degree turn from the rostrum to the crowd can't glide cleanly).
- Changes from the beats: two price boards (over the rostrum, and a twin over the back wall facing the stage) so the crowd is always shot from the stage (billboard cast faces the lens); the crowd stands behind a rope rail with no aisle, the rivals in the front row, the doubter in the second; S09 happens in the empty saleroom, the doors in the side wall; S13 and S14 split at the box-lid dissolve (f1945).
- Cameras: the fitted keys landed behind walls or the crowd, so the saleroom cameras are set by hand inside the room (in front of the crowd, or on the stage looking at it).
- Build from Roush (`BASE=roush new_reel.sh`): story, sets, cast, world, art2, looks rewritten; no engine change. Ceilings are full boxes (the `box()` helper drops bottom faces, so a box ceiling showed the sky).
- Cards: the real French Dracaufeu on the brass easel (≈50 % of the frame width f835-888), Tortank and Serra Angel in Maxime's hands, twelve real scans on the lot table (French Base Set, Base Set, Magic Alpha), the binder page in 1999.
- Captions `mkcaptions.py` (54 phrases, longest 29 characters). Sound `audio/troyes_audio.py` (-14.7 LUFS, TP -1.2; memes: Kaching on 85 000, Wow on the Dracaufeu, Doge Bonk on the 11 904 hammer, Huh on the beret man, Suspicious on "Khoan", the camera shutter on the poster, Realization at the end).
- Sweep fixes (four rounds): ceilings, red velvet lot table, crowd without an aisle, the doubter cleared, the kitchen counter lowered to 0.62 m and the camera brought in, a tracking dolly for the tag flips, a close key on Maxime's two cards, wider rostrum and easel shots, the crane fits the whole facade lettering, the X4 title ends before S09.
- Render from the worktree folder (`story-reels-main`): the main folder was on `experiment/pixel` while this reel was built. Stills there need `ENTRY=out/entry_troyes.tsx` (bundles this reel alone).
- Flicker check: `[coplanar]` 0; two short runs, f164-166 (the dolly along the lot table while tags flip) and f1304-1306 (the fast turn to the doors in S09). Looked at the frames: both are camera motion, passed.
