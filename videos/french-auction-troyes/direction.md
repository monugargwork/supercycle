# Troyes auction: direction (stage 2)

Generated from `plan.json` by `scripts/plan_md.py`; change numbers in `mkplan.py`, never here. Blocking sheet: `plan_view.jpg`. Check: `python3 scripts/plan_check.py videos/french-auction-troyes/plan.json`.
All positions are set-local metres (y up). 30 fps, 2010 frames (VO ends f1982). Four places: the Ivoire saleroom and the Troyes street outside its windows (one frame), the kitchen, the 1999 bedroom.

## Tone
A warm, upbeat true story with sight gags. Maxime is a generic cartoon man (no likeness); the auction house appears only as its name on the facade. The Charizard variant isn't reported, so the real French Base Set Dracaufeu is shown raw in a top-loader.

## Quality bar (25 Nov 2026)
No blur, no shadows; bright daylight, blue skies with clouds, golden for the record and the flashback; dressed sets; medium-wide by default, heads and feet in frame; real card scans (Dracaufeu, Tortank, Florizarre, Charizard, Pikachu, Magic Alpha). Nobody sits (no chairs in the saleroom: the bidders stand behind a rope rail); every gag is one motion.

## Visual laws
- Every number lives on the price board (two twins: over the rostrum and over the back wall, so the crowd is shot from the stage with the price behind them) or on a tag, the catalogue, the cake flag, the poster.
- Sold = a lot tag flipping to red VENDU.
- Billboard cast always faces the lens, so the crowd is only ever shot from the stage side (they face the stage).

## Transitions
One hard cut between scenes (S07, the beret man) and one inside S04 (the 180-degree turn from the rostrum to the crowd). Travel out of and back in through the middle window (S01-S02-S03). Dissolves for time jumps only: before the sale (S09), the cake analogy (S11), the golden afternoon (S12), the 1999 flashback (S13), back to 2021 on the box lid (S14).

## Titles (house Title2, Bolota Bold, top of frame)

| in | out | text |
|---|---|---|
| f221 | f292 | JUIN 2021 |
| f388 | f452 | MAXIME, 33 |
| f1196 | f1220 | X4 |

## Sets

### saleroom
- Origin in the shared world: [0, 0, 0]. Axes: the stage along the back wall z -6 faces +z; +x toward the street windows (x 6); the doors in the x -6 wall; the bidders stand behind the rail toward +z.
- Light: day; sun az/el [-30, 45]. Open camera sides: +z (the crowd side) and the stage side for the crowd shots.
- Marks [x, z]: auc [-2.8, -5.15]; max [-3.3, -3.3]; max2 [-0.2, -0.7]; porter [-1.1, -4.85]; expert [-1.05, -4.8]; rivalA [-0.75, 1.3]; rivalB [0.75, 1.3]; doubter [0, 1.75].

| id | build | centre [x, y, z] | size [x, y, z] m |
|---|---|---|---|
| room | adapt:monaco saleroom: cream panelled walls with a white dado and gold mouldings, warm herringbone parquet, a red runner carpet along the back, a white coffered ceiling with two gold chandeliers; three tall white-framed windows in the x 6 wall (street and blue sky beyond); a double door in the x -6 wall (two oak leaves hinged at z 2.0 and 3.8, they swing in at S09); framed paintings and two potted palms; NO chairs anywhere | [0, 2.25, 1] | [12, 4.5, 14] |
| stage | a low oak stage x -4.5..4.5, z -6..-3.8, 0.3 m, with a red skirt and a gold edge | [0, 0.15, -4.9] | [9, 0.3, 2.2] |
| lectern | the auctioneer's lectern: dark oak box 0.8 x 0.5 m, top at 1.38, a gold plaque IVOIRE, a round gavel block on top; the gavel in his hand | [-2.8, 0.84, -4.72] | [0.8, 1.08, 0.5] |
| easel | new: a brass table easel on a white plinth 0.4 x 0.4 m, 1.15 m tall (on the stage), its lip holding the Dracaufeu in a clear top-loader (7.6 x 10.2 cm, the REAL French Base Set scan); a brass plate under it: LOT 37 · DRACAUFEU (CHARIZARD) · ESTIMATION 2 500 - 3 000 EUR | [-1.6, 0.9, -4.55] | [0.4, 1.3, 0.4] |
| board | new: the price board 2.7 x 1.3 m on the back wall over the rostrum: a dark-green panel in a gold frame, cream lettering on a live canvas (LOT n/94 on top, the price below) | [-2.2, 3.35, -5.97] | [2.4, 1.2, 0.05] |
| board_back | new: its twin on the back wall (z 8) above the doorway line, facing the stage, drawing the same canvas | [0, 3.45, 7.97] | [2.4, 1.2, 0.05] |
| table | new: the long lot table x -4.3..4.3, z -2.9..-2.3, top 0.95 (standing height): a white cloth to the floor; twelve lots along it (each a small acrylic stand holding a real card scan in a top-loader, leaning back 15 deg: Tortank, Florizarre, Charizard, Pikachu, Serra Angel, Lightning Bolt, Sol Ring, Llanowar Elves, repeating), and in front of each, standing on the table's front edge, a folding tag 16 x 9 cm: white LOT 1..12 on the front; its back is red VENDU and it flips forward over its bottom hinge | [0, 0.47, -2.6] | [8.6, 0.95, 0.6] |
| box | new: Maxime's old shoebox 34 x 20 x 12 cm, faded blue cardboard with scuffed corners, a separate lid (its own object: it lifts off and shuts) with a white sticker hand-lettered in red crayon MAXIME 11 ANS; inside: two rows of cards; at the end a fat bank envelope on top | [-3.3, 1.01, -2.6] | [0.34, 0.12, 0.2] |
| mat | new: a blue playmat 60 x 35 cm on the table at x -3.0 for his Magic card (S03) | [-2.75, 0.953, -2.6] | [0.6, 0.006, 0.35] |
| rail | new: a brass rope rail at z 0.6: brass posts 0.95 m every 1.3 m across x -4.6..4.6, red velvet ropes sagging between them | [0, 0.5, 0.6] | [9.2, 0.95, 0.1] |

### street
- Origin in the shared world: [0, 0, 0]. Axes: the saleroom's frame: the Ivoire facade is the outside of its x 6 wall facing +x; the cobbled street runs along z at x 6.4..16; the houses opposite face -x.
- Light: day; sun az/el [-40, 42]. Open camera sides: +x.
- Marks [x, z]: auc2 [7.05, -2.5].

| id | build | centre [x, y, z] | size [x, y, z] m |
|---|---|---|---|
| facade | new: the Ivoire facade x 6.0-6.4, z -8..10, 9.5 m: cream limestone blocks, the three tall saleroom windows (the real openings), white-framed windows on the two upper floors, a grey-blue slate roof with two dormers, a carved double entrance door at z 0 (closed), gold lettering IVOIRE · HOTEL DES VENTES at y 4.9; the glass notice board 1.3 x 1.0 m beside the door at z -3.4, oak frame | [6.2, 4.75, 1] | [0.4, 9.5, 18] |
| houses | new: Troyes half-timbered houses: either side of the facade (z -20..-8 and 10..22) and the whole opposite side (x 16..22): two or three storeys, each upper floor jutting out 0.3 m over the one below, panels in red, mustard yellow, sky blue and cream between warm brown wood beams (verticals, diagonals, St Andrew crosses), steep red-brown tile roofs, flower boxes of red geraniums, a bakery and a cafe at street level with striped awnings | [19, 4, 1] | [6, 8, 42] |
| cobbles | warm cobbles x 6.4..16 (a central gutter of flat stones), two old lamp posts, a bench-free street; blue sky with puffy clouds over the roofs | [11.2, 0, 1] | [9.6, 0.05, 42] |

### kitchen
- Origin in the shared world: [300, 0, 0]. Axes: the kids stand behind the counter (z -0.62) facing +z, the plate on the counter in front of them between their hands; the window on the back wall.
- Light: day; sun az/el [20, 40]. Open camera sides: +z.
- Marks [x, z]: boy [-0.42, -0.55]; girl [0.42, -0.55].

| id | build | centre [x, y, z] | size [x, y, z] m |
|---|---|---|---|
| kitchen | adapt:monaco kitchen: mint tiles to 1.2 m, cream walls, a window over the sink with blue sky and a lemon tree, open shelves with jars, a red kettle, a fridge with drawings on it, a checked floor | [0, 1.35, 0] | [6, 2.7, 7.5] |
| counter | a white counter x -0.8..0.8, z -0.3..0.3, top 0.85 (the kids' chest height), a wooden top | [0, 0.42, 0] | [1.6, 0.85, 0.6] |
| plate | new: a round white plate 22 cm with a blue rim, on it the last slice of strawberry cake (a 12 cm wedge: two sponge layers, cream, a strawberry on top) and a toothpick flag stuck in it (a paper pennant 6 x 4 cm, its price redrawn: 1 EUR, 2 EUR, 5 EUR, 10 EUR); an empty cake stand behind it with crumbs | [0, 0.64, 0.05] | [0.22, 0.03, 0.22] |

### bedroom
- Origin in the shared world: [600, 0, 0]. Axes: the kid stands behind his standing desk facing +z; the window in the x 2.5 wall; posters on the back wall z -2.5.
- Light: golden; sun az/el [35, 18]. Open camera sides: +z.
- Marks [x, z]: kid [0, -0.62].

| id | build | centre [x, y, z] | size [x, y, z] m |
|---|---|---|---|
| room | new: a 1999 kid's room: sky-blue walls, a yellow skirting, a wood floor with a round red rug, a window with the golden afternoon sky and a tree, a Pokemon-style poster (a generic cartoon monster under a big sun, no logo), a shelf of toys and a small CRT TV with a game console, a bed with a red blanket against the left wall (only seen, nobody sits) | [0, 1.3, 0.75] | [5, 2.6, 6.5] |
| desk | a pine standing desk x -0.55..0.55, z -0.3..0.25, top 0.8, a lamp | [0, 0.4, -0.02] | [1.1, 0.8, 0.55] |
| binder | new: an open red ring binder (two 23 x 30 cm covers lying flat, a 9-pocket page on the right with real French scans: Tortank, Florizarre and empty pockets), the Dracaufeu goes into the middle pocket | [-0.18, 0.81, 0] | [0.46, 0.02, 0.3] |
| box | the SAME shoebox (MAXIME 11 ANS), new-looking, open, lid beside it | [0.3, 0.86, -0.04] | [0.34, 0.12, 0.2] |

## Cast

- **maxime:** green hoodie, blue jeans, brown hair, short beard (stubble). Items: the shoebox, Tortank, Serra Angel, the catalogue, the envelope. Views: front.
- **kid:** green tee, blue shorts, brown hair, kid build. Items: the Dracaufeu. Views: front.
- **auctioneer:** burgundy suit, grey hair, round glasses, gold tie. Items: gavel, the poster. Views: front.
- **porter:** white jacket, red trousers, white gloves (line ends). Items: the Dracaufeu in its top-loader. Views: front, side walking.
- **expert:** mustard cardigan, white hair, glasses. Items: a brass loupe. Views: front.
- **rivalA:** red jacket, bald, big moustache. Items: paddle 12. Views: front, side.
- **rivalB:** yellow cardigan, dark hair in a bun. Items: paddle 48. Views: front, side.
- **doubter:** sky-blue shirt, red beret, white moustache. Items: a flat cardboard sheet. Views: front.
- **boy:** orange tee, kid build. Items: none. Views: front.
- **girl:** pink dress, pigtails, kid build. Items: none. Views: front.
- **crowd:** fourteen bidders in bright jackets: teal, coral, green, sky blue, yellow, pink, orange, purple-free. Items: numbered paddles. Views: front.

## Scenes

### S01 ★ · 0:00.0-0:06.3 · f0-f190 · "Một người đàn ông Pháp đem bộ sưu tập từ hồi mười một tuổi ra đấu giá, và bán sạch không sót một lô nào."
- Gloss: A Frenchman brought the collection he'd kept since he was eleven to auction, and sold out, not one lot left.
- Spine link: 1. Viewer must get: A sunny saleroom: Maxime thumps his old shoebox down on the lot table, the auctioneer behind him bangs the gavel, then twelve lot tags flip to red VENDU one after another down the table.
- In: open on the act. Out: travel (out through the middle window).
- Set: saleroom. Light: day.
- Build: the saleroom (no chairs), the lot table with twelve lots and their tags, the shoebox, the stage with the lectern and the board.
- Blocking: Maxime at max behind the table, front view, both hands on the box's ends, lowering it f0-29. The auctioneer at auc behind the lectern, gavel raised f80, strikes f96.
  - maxime at [-3.3, -3.3], front; lowers the box f0-29, palms on the lid f60; smile -> grin.
  - auctioneer at [-2.8, -5.15], front; gavel up f84-90, strike f96; stern.
- Action, against the words: f0-29 the box comes down from chest height and thumps on the table at f29 (dust puff, the lid hops 1 cm and settles); f60 Maxime lets go, palms on the lid, proud grin; f84-90 wind-up, f96 gavel strike ('đấu giá' f96); f112-178 the lens glides low along the table, the tags flip forward over their hinge one after another at f127 + 4.6 i (i 0..11), each showing red VENDU, a little bounce as it lands.
- Acting: Maxime: proud grin. Auctioneer: stern, then a nod.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 0 | open | [-2.85, 2.3, 1.6] | [-2.85, 1.55, -4.6] | 46 | 0.08 | 0 | the hook: Maxime and the box low, the auctioneer behind him, the board on top: stacked for 9:16 |
| 112 | glide 22 f | [-3.5, 1.3, -1.35] | [-1.5, 1, -2.45] | 38 | 0 | 0 | low beside the table: the first tags flip |
| 136 | glide 44 f | [1.2, 1.3, -1.3] | [3.6, 1, -2.25] | 38 | 0 | 0 | dolly along the table with the flips: every lot VENDU |

- Kicks (7 f): f29 strength 0.6; f96 strength 0.8.
- Physics & FX: the box: kinematic in his hands, a 1 cm lid hop on contact (analytic); tags: a 6 f flip about the bottom hinge plus a small settle.
- Light & mood: bright warm interior, sun through the windows.
- Sound: a cardboard thump f29; the gavel crack f96; a 'tik' for each tag (rising pitch); light accordion-and-strings theme.
- After-state: Every lot tag stays VENDU (red) for the rest of the reel; the box stays on the table.

### S02 · 0:06.3-0:11.1 · f190-f334 · "Đó là tháng sáu năm hai nghìn không trăm hai mươi mốt, tại nhà đấu giá Ivoire Troyes."
- Gloss: That was June 2021, at the Ivoire auction house in Troyes.
- Spine link: 2. Viewer must get: Out through the tall window into a sunny street of half-timbered Troyes houses; the lens turns back to the auction house's facade and its gold lettering IVOIRE · HOTEL DES VENTES.
- In: travel. Out: travel (back in through the same window).
- Set: street. Light: day.
- Build: the facade, the street, the houses opposite and either side; the saleroom interior seen through the windows.
- Blocking: Two passers-by on the cobbles (crowd looks), walking along z.
- Action, against the words: f190-214 the lens flies out through the middle window (z 2.0, y 1.0-3.4); f214-240 over the cobbles toward the houses opposite; f240-290 it turns back and rises to the facade (title JUIN 2021 f221); f300-334 slow push on the lettering ('Ivoire Troyes' f314).
- Acting: none.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 190 | open | [4.6, 2.2, 2] | [10, 2.25, 2] | 50 | 0 | 0 | through the window |
| 214 | glide 24 f | [10, 2.4, 2] | [15.5, 3, 3] | 50 | 0 | 0 | out over the street: the half-timbered houses opposite |
| 244 | glide 70 f | [14.2, 2.6, 11.5] | [6.4, 4.4, 0.8] | 50 | 0.07 | 0 | turn back to the facade and its lettering, sky above |

- Kicks (7 f): none.
- Physics & FX: none.
- Light & mood: bright sun, blue sky with clouds.
- Sound: a whoosh out of the window f195; street bed (birds, a bicycle bell f260); theme continues.
- After-state: Unchanged.

### S03 · 0:11.1-0:18.7 · f334-f560 · "Người bán tên Maxime, ba mươi ba tuổi, sưu tầm cả Pokémon lẫn Magic suốt hơn hai mươi năm, và vẫn còn chơi."
- Gloss: The seller is called Maxime, 33; he has collected both Pokémon and Magic for more than twenty years, and still plays.
- Spine link: 2. Viewer must get: Back inside: Maxime behind his lots lifts a real Tortank in one hand and a real Serra Angel in the other, then slaps the Magic card down on a playmat like a player.
- In: travel. Out: glide.
- Set: saleroom. Light: day.
- Build: the table end with the open box, the playmat; Tortank and Serra Angel scans in his hands.
- Blocking: Maxime at max behind the table, front view.
  - maxime at [-3.3, -3.3], front; lifts Tortank (R) f430-447, Serra (L) f455-472, slaps the Serra on the mat f520-540; smile -> grin.
- Action, against the words: f334-362 the lens flies back in through the window; f388 title MAXIME, 33; f430-447 his right hand dips into the box and lifts the Tortank to shoulder height ('Pokémon' f447); f455-472 the left lifts the Serra Angel ('Magic' f472); f520-540 the left hand brings the Serra down onto the playmat with a slap ('chơi' f545, contact f540), the Tortank still up; grin.
- Acting: Maxime: friendly, proud; a gamer's smirk on the slap.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 334 | open | [9.6, 2.2, 2] | [4, 2, 2] | 50 | 0 | 0 | outside looking in through the window |
| 336 | glide 34 f | [4.3, 2, 2] | [-2.6, 1.3, -2.8] | 46 | 0 | 0 | in through the window, turning to Maxime |
| 372 | glide 30 f | [-4.406, 1.367, 0.517] | [-2.997, 1.104, -2.971] | 44 | 0.06 | 0 | Maxime behind his lots, medium-wide; below the title |
| 450 | glide 26 f | [-3.861, 1.576, -0.02] | [-3.3, 1.463, -3.2] | 30 | 0.04 | 0 | close: a real Tortank in one hand, a real Serra Angel in the other |
| 512 | glide 16 f | [-4.259, 1.478, 1.844] | [-3.047, 1.216, -3.015] | 36 | 0.04 | 0 | the slap on the playmat |

- Kicks (7 f): f540 strength 0.4.
- Physics & FX: the cards: kinematic in his hands; the slap lands flat at f540 and stays on the mat.
- Light & mood: bright warm interior.
- Sound: a card flick f447 and f472; a satisfying slap f540; the theme.
- After-state: The Serra lies on the playmat; he puts the Tortank back in the box (off-screen).

### S04 · 0:18.7-0:25.3 · f560-f760 · "Búa gõ chín mươi tư lần. Chín mươi tư lô, đều có người mua. Tổng cộng tám mươi lăm nghìn euro."
- Gloss: The hammer fell ninety-four times. Ninety-four lots, all of them bought. Eighty-five thousand euros in total.
- Spine link: 3. Viewer must get: Locked on the rostrum: the gavel strikes faster and faster while the board's LOT counter rolls to 94/94; the crowd's paddles pop up; the board totals 85 000 EUR.
- In: glide. Out: glide.
- Set: saleroom. Light: day.
- Build: the lectern, the auctioneer, the board (LOT counter), the crowd with paddles (from the stage).
- Blocking: Auctioneer at auc, front view. Crowd at the crowd marks, front view (facing the stage), paddles down.
  - auctioneer at [-2.8, -5.15], front; gavel rhythm f565-640, strike f746; stern -> smile.
  - crowd at [-2.25, 1.35], front; all twelve at the crowd marks: paddles up and down in turn f640-690; smile.
- Action, against the words: f565-640 the gavel strikes on an accelerating rhythm (gaps 12 f -> 3 f), the counter reads LOT 1/94 -> 94/94, landing on 94 at f598 ('chín mươi tư') and holding; f612 cut to the crowd from the stage (the one cut inside a scene: a 180-degree turn can't glide cleanly): paddles pop up and down in turn ('đều có người mua' f656-681), the back board over them reads 94/94; f691-746 the same board climbs to TOTAL 85 000 EUR, landing f746 ('euro'); a final gavel crack f746 (heard).
- Acting: Auctioneer: brisk, then a satisfied nod. Crowd: eager.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 560 | open | [-2.3, 1.8, 0.3] | [-2.3, 2.05, -5.6] | 48 | 0.05 | 0 | locked frame: the auctioneer under the board |
| 612 | cut | [0, 1.95, -2.2] | [0, 1.2, 4] | 58 | 0.05 | 0 | cut to the crowd from the stage: the paddles going up, the back board counting; it lands on the total |

- Kicks (7 f): f598 strength 0.3; f746 strength 0.6.
- Physics & FX: none.
- Light & mood: bright.
- Sound: gavel cracks accelerating f565-640; a chime on 94 f598; paddle swishes; Kaching on 85 000 f746.
- After-state: Board: TOTAL 85 000 EUR.

### S05 ★ · 0:25.3-0:33.0 · f760-f990 · "Ngôi sao là lá Dracaufeu, tên tiếng Pháp của Charizard. Giá ước tính: hai nghìn rưỡi đến ba nghìn euro."
- Gloss: The star was the Dracaufeu card, the French name for Charizard. Estimate: two and a half to three thousand euros.
- Spine link: 4. Viewer must get: The porter sets a card on the brass easel; a spotlight snaps on; the lens pushes in until the real French Dracaufeu fills half the frame; pulling back, the board reads ESTIMATION 2 500 - 3 000 EUR.
- In: glide. Out: glide.
- Set: saleroom. Light: day.
- Build: the easel and plate, the spotlight (a warm cone of light from the ceiling: a soft glow card, no shadow), the real Dracaufeu in a top-loader.
- Blocking: Porter walks (side view) from porter_from to porter f760-772 holding the top-loader in both hands, sets it on the easel f772-779, steps back, front view. Auctioneer at auc.
  - porter at [-1.1, -4.85], side then front; walks in from porter_from f760-772, sets the card f772-779, steps back; neutral.
  - auctioneer at [-2.8, -5.15], front; open palm toward the easel f785-830; smile.
- Action, against the words: f772-779 the card goes onto the easel lip; f779 ('Ngôi sao') the spotlight snaps on (sparkle at the card's corner, never over its face); f800-830 the push in; f830-890 the card fills ~50 % of the width, sharp ('Dracaufeu' f820, 'Charizard' f875); f892-926 pull back to the easel and board; f926 the board flips to ESTIMATION 2 500 - 3 000 EUR ('hai nghìn rưỡi' f926).
- Acting: Porter: careful, proud. Auctioneer: presenting with an open palm f785.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 760 | open | [-1.8, 1.75, 0.3] | [-1.8, 1.55, -4.8] | 52 | 0.04 | 0 | the easel, the porter walking in, the auctioneer |
| 800 | glide 30 f | [-1.56, 1.62, -4] | [-1.6, 1.6, -4.5] | 30 | 0.06 | 0 | the Dracaufeu, big and sharp |
| 892 | glide 32 f | [-1.9, 1.75, 0.6] | [-1.9, 2.1, -5.6] | 52 | 0.04 | 0 | the easel under the board: ESTIMATION |

- Kicks (7 f): f779 strength 0.3.
- Physics & FX: none.
- Light & mood: the spotlight warms the easel; everything else stays bright.
- Sound: a soft 'clunk' f779 and a sparkle chime; a gentle 'ooh' from the crowd f800; a board flip f926.
- After-state: The Dracaufeu stays on the easel under the spotlight.

### S06 ★ · 0:33.0-0:36.0 · f990-f1080 · "Người ta trả mười một nghìn chín trăm lẻ bốn."
- Gloss: Someone paid eleven thousand nine hundred and four.
- Spine link: 4. Viewer must get: From the stage: the crowd, two bidders' paddles flying up in turn, and over their heads the back board racing up to 11 904 EUR; the gavel lands.
- In: glide. Out: cut.
- Set: saleroom. Light: day.
- Build: the crowd and the two rivals (paddles 12 and 48), the back board.
- Blocking: Rival A at rivalA, rival B at rivalB, front view (facing the stage); the crowd behind and beside them.
  - rivalA at [-0.75, 1.3], front; paddle up f1000, f1024, f1046, f1062; stern.
  - rivalB at [0.75, 1.3], front; paddle up f1012, f1036, f1055; stern.
  - crowd at [-2.25, 1.35], front; all twelve at the crowd marks: watching; shock f1069; neutral -> shock.
- Action, against the words: f995-1064 the paddles alternate: A f1000, B f1012, A f1024, B f1036, A f1046, B f1055, A f1062 (each up 8 f, down); the board races 3 000 -> 11 904 EUR; f1069 ('bốn') the gavel crack is heard and the board flashes ADJUGE 11 904 EUR; the crowd's jaws drop.
- Acting: Rivals: determined frowns. Crowd: shock on 1069.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 990 | open | [0, 1.95, -2.3] | [0, 0.95, 4] | 58 | 0.06 (punch 0.3 for 12 f) | 0 | the duel and the board, from the stage |

- Kicks (7 f): f1069 strength 0.8.
- Physics & FX: none.
- Light & mood: bright.
- Sound: paddle swishes; the board ticking up; the gavel crack f1069 (Doge Bonk under it); a crowd gasp.
- After-state: Board: ADJUGE 11 904 EUR.

### S07 · 0:36.0-0:38.3 · f1080-f1150 · ""Bằng tiền mấy tấm bìa á?""
- Gloss: "For a few bits of cardboard?"
- Spine link: 4. Viewer must get: Hard cut: an old man in a red beret at the back holds up a flat brown sheet of cardboard, jaw dropped.
- In: cut. Out: glide.
- Set: saleroom. Light: day.
- Build: the doubter and a flat cardboard sheet 35 x 25 cm.
- Blocking: Doubter at doubter, front view; the sheet in his right hand.
  - doubter at [0, 1.75], front; lifts the sheet f1080-1095, waggles f1112-1130; shock, gape 0.8 from f1106.
- Action, against the words: f1080-1095 he lifts the sheet up beside his face ('tiền' f1106); f1106 jaw drop (gape 0.8); he waggles the sheet twice f1112-1130.
- Acting: Doubter: disbelief, jaw dropped (on the face, never past the chin).
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1080 | open | [0, 1.5, -1.5] | [0, 0.85, 1.75] | 40 | 0.12 | 0 | medium-wide on the doubter, from the stage |

- Kicks (7 f): f1081 strength 0.5.
- Physics & FX: the sheet: kinematic in his hand.
- Light & mood: bright.
- Sound: Huh meme f1084.
- After-state: Unchanged.

### S08 · 0:38.3-0:41.2 · f1150-f1235 · "Khoan, sao đắt gấp bốn lần dự đoán?"
- Gloss: Wait, why four times the estimate?
- Spine link: 5. Viewer must get: Maxime in the aisle holds up the open catalogue page (ESTIMATION 2 500 - 3 000 EUR) while the board over the crowd behind him reads 11  904 EUR; the lens moves from the page to the board and back.
- In: glide. Out: dissolve 6 f.
- Set: saleroom. Light: day.
- Build: the catalogue (an open booklet 30 x 21 cm, the page: a photo of the Dracaufeu, ESTIMATION 2 500 - 3 000 EUR).
- Blocking: Maxime at max2 in the aisle, front view, the catalogue held up in both hands at the right of his face.
  - maxime at [-0.2, -0.7], front; holds the catalogue up f1159 on; nervous (puzzled).
- Action, against the words: f1159 ('Khoan') he raises the catalogue; f1172-1196 the lens drifts up to the board (11 904); f1196 title x4 ('gấp bốn lần'); f1205-1235 back to his puzzled face beside the page.
- Acting: Maxime: puzzled, eyebrows up; blinks on each swap.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1150 | open | [0.1, 1.5, -4.3] | [0, 1.15, 3] | 56 | 0.03 (punch 0.2 for 10 f) | 0 | Maxime with the page, the board over the crowd behind him |

- Kicks (7 f): f1159 strength 0.3.
- Physics & FX: none.
- Light & mood: bright.
- Sound: a record-scratch-free 'hmm' (Suspicious sound) f1162.
- After-state: Unchanged.

### S09 · 0:41.2-0:44.7 · f1235-f1340 · "Bạn thấy đấy, giá ước tính chỉ là lời đoán trước khi vào phòng."
- Gloss: You see, an estimate is just a guess made before going into the room.
- Spine link: 5. Viewer must get: Earlier that morning: the empty saleroom; the expert peers at the Dracaufeu through his loupe, shrugs; then the doors swing open.
- In: dissolve 6 f. Out: glide.
- Set: saleroom. Light: day.
- Build: the empty room (no crowd, the lots out, tags white), the expert with his loupe, the doors.
- Blocking: Expert at expert beside the easel, front view, the loupe in his right hand at the card.
  - expert at [-1.05, -4.8], front; loupe at the card f1240-1290, shrug f1296-1312; stern -> smile_closed.
- Action, against the words: f1240-1290 the loupe held to the card, he squints; f1296-1312 shrug (both arms up, palms out, 'lời đoán' f1301); f1305-1335 the lens turns to the doors in the x -6 wall; f1320-1334 both leaves swing in ('vào phòng' f1322), sunlight from the hall.
- Acting: Expert: serious squint, then a 'who knows' shrug.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1235 | open | [-0.75, 1.75, -1.4] | [-1.35, 1.5, -4.7] | 48 | 0.05 | 0 | the expert and the card, before the sale |
| 1290 | glide 30 f | [1.2, 1.7, 0.2] | [-6, 1.4, 2.9] | 46 | 0.06 | 0 | turn to the doors as they open |

- Kicks (7 f): none.
- Physics & FX: the door leaves: hinged rotation 0 -> 80 deg f1318-1330, a small overshoot and settle.
- Light & mood: clean morning daylight.
- Sound: room tone; a loupe 'tink' f1242; door creak and thud f1318-1330.
- After-state: Doors open for S10.

### S10 ★ · 0:44.7-0:48.4 · f1340-f1452 · "Giá thật được quyết định khi trong phòng có hai người cùng không chịu thua."
- Gloss: The real price is decided when, in the room, two people both refuse to lose.
- Spine link: 5. Viewer must get: The two rivals face each other across the aisle, paddles going up in turn, sweat flying, the board behind them climbing; neither lowers his paddle.
- In: glide. Out: dissolve 6 f.
- Set: saleroom. Light: day.
- Build: the two rivals in profile across the aisle, the crowd behind, the back board.
- Blocking: Rival A at faceA, side view facing +x; rival B at faceB, side view facing -x; the crowd at its marks, front view.
  - rivalA at [-0.62, 1.3], side +x; paddle up f1369 and f1409 (stays); stern.
  - rivalB at [0.62, 1.3], side -x; paddle up f1391 and f1429 (stays); stern.
- Action, against the words: f1343-1443 the board climbs 3 000 -> 11 904; paddles: A f1369, B f1391, A f1409, B f1429 (each stays up: by f1429 both are up); f1436 ('chịu thua') sweat drops fly off both brows; held to the end, both paddles up.
- Acting: Both: gritted teeth, stubborn frowns.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1340 | open | [0, 1.85, -2.4] | [0, 0.95, 4] | 56 | 0.06 | 0 | the duel in profile under the board, from the stage |

- Kicks (7 f): f1429 strength 0.3.
- Physics & FX: sweat drops: two small arcs (g 9.8) f1436-1450.
- Light & mood: bright; a touch warmer.
- Sound: paddle swishes; tension pizzicato; a 'ding' each board step.
- After-state: Both paddles stay up.

### S11 · 0:48.4-0:53.7 · f1452-f1610 · "Giống mấy đứa trẻ giành miếng bánh cuối cùng: miếng bánh vẫn vậy, nhưng càng giành nó càng quý."
- Gloss: Like kids fighting over the last piece of cake: the cake is the same, but the more they fight, the more precious it gets.
- Spine link: 5. Viewer must get: A sunny kitchen: two kids each hold a side of the plate with the last slice and tug it back and forth; the little price flag in the cake goes 1 EUR, 2 EUR, 5 EUR, 10 EUR, while the cake stays exactly the same.
- In: dissolve 6 f. Out: dissolve 6 f.
- Set: kitchen. Light: day.
- Build: the kitchen, the counter, the plate, the cake, the flag.
- Blocking: Boy at boy, girl at girl, front view, each with one hand on the plate's rim.
  - boy at [-0.42, -0.55], front; hand on the rim, pulls f1490 and f1566; stern.
  - girl at [0.42, -0.55], front; hand on the rim, pulls f1530; stern.
- Action, against the words: f1460 both grab the rim; tugs (the plate slides 10 cm, 8 f each): toward the boy f1490 ('giành'), toward the girl f1530, toward the boy f1566 ('giành' f1569); the flag redraws 2 EUR at f1492, 5 EUR at f1532, 10 EUR at f1569; f1515-1550 close on the cake and flag ('miếng bánh vẫn vậy'); back wide f1555.
- Acting: Kids: determined pouts, then glaring at each other.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1452 | open | [0, 1.292, 3.948] | [0, 0.7, -0.263] | 40 | 0.05 | 0 | the two kids at the counter, the plate between their hands |
| 1512 | glide 20 f | [0.08, 0.87, 0.71] | [0.03, 0.74, 0.05] | 34 | 0.08 | 0 | the cake: unchanged; the flag climbing |
| 1552 | glide 18 f | [0, 1.292, 3.948] | [0, 0.7, -0.263] | 40 | 0.05 | 0 | back for the last tug |

- Kicks (7 f): f1490 strength 0.3; f1530 strength 0.3; f1566 strength 0.3.
- Physics & FX: the plate slides kinematically on the counter (ease in/out 8 f); the cake rides on it.
- Light & mood: bright kitchen daylight.
- Sound: plate scrapes on each tug; a coin chink as the flag changes; playful pizzicato.
- After-state: End of the analogy.

### S12 · 0:53.7-0:59.5 · f1610-f1785 · "Nhà đấu giá tự hào gọi đó là kết quả tốt nhất từ trước tới nay ở Pháp cho một phiên như thế."
- Gloss: The auction house proudly called it the best result ever in France for a sale like that.
- Spine link: 6. Viewer must get: Golden afternoon outside: the auctioneer pins a poster on the facade's notice board (94/94 LOTS VENDUS · 85 000 EUR · RECORD), puffs out his chest; the lens cranes up the facade to the sky.
- In: dissolve 6 f. Out: dissolve 10 f (golden flashback).
- Set: street. Light: golden.
- Build: the facade, the notice board, the poster (A3, white with a red band).
- Blocking: Auctioneer at auc2 beside the notice board, front view; the poster in his right hand.
  - auctioneer at [7.05, -2.5], front; pins the poster f1625-1650; chest out f1658; grin.
- Action, against the words: f1625-1650 he lifts the poster to the board and presses it on (four pins pop in, f1650); f1658 ('tự hào') he steps back, chest out, thumbs in lapels; f1700-1780 crane up the facade past the lettering to the roofs and the golden sky.
- Acting: Auctioneer: beaming pride.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1610 | open | [9.985, 1.048, -1.231] | [6.807, 0.855, -3.066] | 44 | 0.05 | 0 | the auctioneer and the notice board |
| 1700 | glide 56 f | [15, 2.3, 8.6] | [6.4, 3.9, 1.6] | 50 | 0.03 | 0 | crane up the facade: the lettering, the roofs, the golden sky |

- Kicks (7 f): f1650 strength 0.3.
- Physics & FX: none.
- Light & mood: golden afternoon, the sun low behind the houses opposite, warm on the facade.
- Sound: street bed; pin pops f1650; a camera shutter f1660; the theme swells.
- After-state: The poster stays on the board.

### S13 · 0:59.5-1:04.8 · f1785-f1945 · "Cậu bé mười một tuổi ngày xưa chắc chỉ nghĩ mình đang gom mấy lá bài đẹp. Hóa ra,"
- Gloss: The eleven-year-old boy back then probably thought he was just gathering some pretty cards. It turns out,
- Spine link: 6. Viewer must get: A golden 1999 bedroom: the kid at his desk slides the Dracaufeu into his binder, admires it, then shuts the lid of his shoebox MAXIME 11 ANS.
- In: dissolve 10 f. Out: dissolve 8 f (the box lid matches the box lid).
- Set: bedroom. Light: golden.
- Build: the bedroom, the binder with real French scans, the shoebox and lid, the Dracaufeu in his hand.
- Blocking: Kid at kid behind the desk, front view.
  - kid at [0, -0.62], front; holds the card up f1800-1835, slides it in f1840-1862, pats f1897, lid on f1905-1918; shock (wonder) -> grin.
- Action, against the words: f1800-1835 he holds the Dracaufeu up and looks at it, smile; f1840-1862 he slides it into the binder's middle pocket ('gom' f1876); f1897 ('đẹp') a happy grin, a pat on the page; f1905-1918 both hands set the lid on the box ('Hóa ra' f1916, lid down f1918); f1918-1945 slow push on the box.
- Acting: Kid: wide-eyed delight, then a content smile.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1785 | open | [-0.328, 1.017, 2.41] | [0.065, 0.62, -0.387] | 44 | 0.06 | 0 | the kid at his desk, golden |
| 1880 | glide 30 f | [-0.366, 2.292, 2.877] | [0.038, 0.75, 0.005] | 38 | 0.05 | 0 | the binder and the box |

- Kicks (7 f): f1918 strength 0.3.
- Physics & FX: the card: kinematic in his hand; the lid: kinematic.
- Light & mood: golden-amber flashback, warm low sun through the window.
- Sound: a soft music-box version of the theme; card slide f1850; lid 'tup' f1918.
- After-state: The box shut.

### S14 ★ · 1:04.8-1:07.0 · f1945-f2010 · "cậu đang để dành cho chính mình."
- Gloss: he was saving for himself.
- Spine link: 6. Viewer must get: The same box, 22 years older, on the lot table: grown Maxime lays a fat bank envelope in it, shuts the lid and winks.
- In: dissolve 8 f. Out: end.
- Set: saleroom. Light: day.
- Build: the empty saleroom after the sale (all tags VENDU), the box with the envelope.
- Blocking: Maxime at max behind the table, front view.
  - maxime at [-3.3, -3.3], front; envelope in f1945-1960, lid on f1960-1968, wink f1975; smile -> grin (wink).
- Action, against the words: f1945-1960 his hands lay the envelope in the open box; f1960-1968 he sets the lid on ('chính mình' f1970); f1975 wink and grin; hold to the end.
- Acting: Maxime: a quiet, satisfied grin; the wink.
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1945 | open | [-2.95, 1.8, -0.7] | [-3.3, 1.2, -3] | 44 | 0.08 | 0 | Maxime and the box, matching the bedroom framing |

- Kicks (7 f): f1968 strength 0.3.
- Physics & FX: the lid: kinematic.
- Light & mood: warm bright interior, late sun through the windows.
- Sound: lid 'tup' f1968; Realization Sound sting f1975; the theme's last chord.
- After-state: End.

