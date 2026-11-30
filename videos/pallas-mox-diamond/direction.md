# Pallas (Mox Diamond): direction

Generated from plan.json; change `mkplan.py`, not this file. Beats: `beats.md`.

## Titles (house Title2, Bolota Bold, top of frame)

| in | out | text |
|---|---|---|
| f120 | f152 | TOP 2 |
| f199 | f232 | 692 |

## Sets

### hall
- Origin in the shared world: [0, 0, 0]. Axes: the stage along the back wall z -9 faces +z; windows and vendor stalls in the x walls.
- Light: day; sun az/el [-150, 50]. Open camera sides: +z.
- Marks [x, z]: pallas [-0.78, -0.68]; opp [0.78, -0.68]; ito [0.78, -6.78]; judge [0, -7.14]; hj [-4.9, 4]; doubter [4.4, 4]; nervous [-1.5, 8.7]; last [1.5, 8.7].

| id | build | centre [x, y, z] | size [x, y, z] m |
|---|---|---|---|
| room | new: a bright convention hall: honey parquet with a red aisle carpet, cream walls over a sky-blue dado, tall windows with sky and clouds in both side walls, a white ceiling with trusses and hanging red / blue / yellow banners, vendor stalls with shelves of product boxes along the walls | [0, 3.2, 2.75] | [14, 6.4, 23.5] |
| stage | new: oak stage 0.3 m with a red skirt and gold edge; red drapes and card posters (real scans) either side of the board | [0, 0.15, -7.2] | [10, 0.3, 3.6] |
| board | new: the bracket board: a blue panel in a gold frame on a live canvas: 8 -> 4 -> 2 -> champion plates | [0, 3.75, -8.96] | [4.2, 2.9, 0.05] |
| final | new: bar-height match table: white top, coloured playmat with two zones, pedestal; two nameplates | [0, 0.77, -6.7] | [0.96, 0.95, 0.7] |
| semi | the same table on the floor, a stream camera on an arm above it | [0, 0.47, -0.6] | [0.96, 0.95, 0.7] |
| booth | new: judge booth: a black-and-white striped backdrop, a red counter, a wall monitor with the clip on a live canvas | [-4.9, 1.3, 3.2] | [3, 2.9, 0.1] |

### plaza
- Origin in the shared world: [300, 0, 0]. Axes: the hall facade at z -9 faces +z.
- Light: day; sun az/el [-145, 46]. Open camera sides: +z.
- Marks [x, z]: w1 [-0.42, 0.2]; w2 [0.62, -0.5]; w3 [-1.25, -1.9]; w4 [1.25, -2.9].

| id | build | centre [x, y, z] | size [x, y, z] m |
|---|---|---|---|
| facade | new: the hall's glass facade with a red canopy EXPO HALL, banners, trees, planters, pavers, a food kiosk, town blocks behind, sky with clouds | [0, 4, -9] | [20, 8, 1] |

### shop
- Origin in the shared world: [600, 0, 0]. Axes: two friends at a bar table facing each other along x; shelves on the back wall.
- Light: day; sun az/el [-150, 48]. Open camera sides: +z.
- Marks [x, z]: a [-0.78, -0.08]; b [0.78, -0.08].

| id | build | centre [x, y, z] | size [x, y, z] m |
|---|---|---|---|
| shop | new: a warm card shop: wood floor, yellow walls, full shelves, posters, a counter, pendant lamps | [0, 1.5, 1.4] | [6, 3, 8] |
| table | the same bar-height table, green mat | [0, 0.47, 0] | [0.96, 0.95, 0.7] |

## Cast

- **pallas:** bright blue hoodie, dark hair. Items: the opponent's deck. Views: front.
- **opp:** yellow tee, brown hair. Items: the drawn card. Views: front.
- **ito:** red jacket, black hair. Items: trophy. Views: front.
- **judge:** white shirt, black tie, cap. Items: STOP block, red card DQ, rubber stamp. Views: front, side.
- **doubter:** orange tee, green cap. Items: half a deck. Views: front.
- **friends:** green tee / pink tee. Items: their decks. Views: front.
- **crowd:** twenty players in bright shirts. Items: decks. Views: front.

## Scenes

### S01 ★ · 0:00.0-0:02.2 · f0-f65 · "Một trận chung kết Magic suýt nữa không được chơi."
- Gloss: A Magic final that was almost never played.
- Spine link: 1. Viewer must get: The judge slams a red STOP block on the final table: both decks burst and real cards scatter.
- In: open on the act. Out: glide.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f0-32 the judge holds the STOP block over his head; f36-41 slam on 'khong' (f41); at f41 24 sleeved cards burst up from the two decks (rigid bodies), fall, bounce and settle on table and stage; both finalists jump back with shock.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 0 | open | [0, 2.35, -1.75] | [0, 1.72, -6.7] | 46 | 0.06 | 0 | hook: the two finalists either side, the judge behind with STOP raised, the board on top |

- Kicks (7 f): f41 strength 1.
- Physics & FX: cannon-es bake: 24 card boxes 105x147x4 mm, 6 g, upward 1.6-3.0 m/s, linear damping 0.35, static table, stage and STOP block
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: cards stay where they settled; STOP stays on the table

### S02 · 0:02.2-0:08.3 · f65-f249 · "Brian Pallas, người Ý, đã lọt vào top 2 của giải Legacy lớn nhất châu Á năm nay, với 692 người chơi."
- Gloss: Brian Pallas of Italy reached the top two of Asia's biggest Legacy event this year, 692 players.
- Spine link: 2. Viewer must get: Pallas under the bracket board as the plates light up to the top two; pull back over a full hall.
- In: dissolve 6 f. Out: dissolve 6 f.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f77 he nods and lifts a fist; f104-118 the four semifinal plates, f122 the two finalist plates light red (TOP 2); f160-210 the lens flies back down the aisle; f199 title 692.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 65 | open | [-0.55, 2, -3.2] | [-0.6, 1.5, -6.78] | 42 | 0.05 | 0 | Pallas, medium: his nameplate in front |
| 98 | glide 26 f | [0, 2.5, -1.5] | [0, 2.72, -8] | 54 | 0.05 | 0 | crane to the board: 8 -> 4 -> 2, Pallas below |
| 160 | glide 50 f | [0, 4.7, 13.6] | [0, 2.3, -6] | 50 | 0.04 | 0 | pull back over the whole hall: rows of standing players |

- Kicks (7 f): none.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S03 · 0:08.3-0:12.0 · f249-f361 · "Nhưng trước khi vào chung kết, đoạn video từ vòng bán kết bắt đầu lan truyền."
- Gloss: But before the final, a video from the semifinal starts to spread.
- Spine link: 3. Viewer must get: Four people outside: phones come up one after another, every face changes; then one phone's screen from its owner's eyes.
- In: dissolve 6 f. Out: through-object (into the phone screen).
- Set: plaza. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f255-270 w1 raises the phone, w2 f276, w3 f292, w4 f306; each face goes to shock as it arrives; POV f320: the views counter climbs on 'lan truyen' f341.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 249 | open | [0.1, 2, 6.2] | [0, 1.55, -1] | 46 | 0.08 | 0 | the plaza, wide, four watchers stacked in depth |
| 320 | cut | [0, 1.62, 3] | [0, 1.36, 2.2] | 46 | 0 | 0 | POV: the owner's own phone, the clip playing |
| 344 | glide 18 f | [0, 1.475, 2.66] | [0, 1.425, 2.5] | 40 | 0 | 0 | into the screen |

- Kicks (7 f): none.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S04 · 0:12.0-0:14.0 · f361-f419 · "Người ta thấy anh đang xào bài của đối thủ."
- Gloss: People see him shuffling his opponent's deck.
- Spine link: 3. Viewer must get: The semifinal table from the stream camera's height: he shuffles the red deck; the opponent waits.
- In: dissolve 6 f. Out: glide.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: Two overhand cycles: f366-392, f392-418.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 361 | open | [0, 3, 3.9] | [0, 1.3, -0.6] | 44 | 0.08 | 0 | the stream angle: both players, the deck between them |

- Kicks (7 f): none.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S05 ★ · 0:14.0-0:19.8 · f419-f595 · "Và có vẻ như anh đã cố ý đẩy một lá Mox Diamond lên đầu bộ bài, khiến đối thủ phải rút đúng lá chết."
- Gloss: And it seems he deliberately pushed a Mox Diamond to the top of the deck, so the opponent drew exactly a dead card.
- Spine link: 3. Viewer must get: Through his eyes: the bottom card is a Mox Diamond; it slides up over the deck to the top. The opponent, across the table, draws it.
- In: glide. Out: cut.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f445-455 the deck stands on its edge, its bottom card (Mox Diamond) facing Pallas; f486-520 the Mox slides up, over the edge and down behind to the top; f522-532 the deck is laid flat; f543-558 the opponent's hand takes the top card, f558-568 he looks, f570-575 he lays it face up: dead. His face falls.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 419 | open | [0, 2.15, 4.1] | [0, 1.27, -0.6] | 42 | 0.06 | 0 | down to table level |
| 445 | cut | [-0.86, 1.4, -0.6] | [0.2, 1.22, -0.6] | 46 | 0 | 0 | POV Pallas: the deck's bottom card faces him, the opponent beyond can't see it |
| 460 | glide 18 f | [-0.79, 1.345, -0.6] | [-0.35, 1.325, -0.6] | 46 | 0 | 0 | the Mox Diamond fills half the frame |
| 524 | glide 20 f | [-1.35, 1.86, -0.62] | [0.7, 1.12, -0.64] | 42 | 0.06 | 0 | back up: the opponent draws |
| 568 | glide 20 f | [-1.12, 1.78, -0.62] | [0.4, 1.2, -0.66] | 43 | 0.08 | 0 | the dead card and his face |

- Kicks (7 f): f575 strength 0.5.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: Mox Diamond face up on the mat

### S06 · 0:19.8-0:22.7 · f595-f681 · "“Khoan, xào bài đối thủ mà cũng làm được chuyện đó à?”"
- Gloss: Wait, you can do that while shuffling someone's deck?
- Spine link: 4. Viewer must get: A player at another table, his deck cut in two in mid air, jaw dropped.
- In: cut. Out: dissolve 6 f.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f600-640 he shuffles slower and slower; f647 freezes with the top half in the air, jaw drop; the half deck drops back with a thud f656.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 595 | open | [4.4, 1.95, 8] | [4.4, 1.35, 4.2] | 40 | 0.12 | 0 | the doubter behind his table, medium-wide |

- Kicks (7 f): none.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S07 · 0:22.7-0:27.0 · f681-f811 · "Bạn thấy đấy, trong Magic, hai bên thường xào bài cho nhau để đảm bảo công bằng."
- Gloss: You see, in Magic both sides shuffle each other's deck to keep it fair.
- Spine link: 4. Viewer must get: A cosy shop: two friends push their decks across, shuffle the other's, push them back.
- In: dissolve 6 f. Out: hold (locked frame).
- Set: shop. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f716-735 the decks cross; f742-780 both shuffle; f785-796 the decks slide home; smiles.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 681 | open | [0, 2.45, 5.2] | [0, 1.16, -0.08] | 42 | 0.04 | 0 | locked two-shot: both friends, the mat, shelves behind |

- Kicks (7 f): none.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S08 · 0:27.0-0:31.0 · f811-f929 · "Nhưng khi bạn vừa xào vừa “nhìn trộm” và sắp xếp, thì đó không còn là xào bài nữa."
- Gloss: But when you peek and arrange while you shuffle, it is no longer shuffling.
- Spine link: 4. Viewer must get: The same frame: one friend tips the deck up, peeks and slides a card; the other's smile drops.
- In: hold. Out: dissolve 6 f.
- Set: shop. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f816-836 A takes B's deck and shuffles; f840-846 it stands up, face to A; f862-884 a card slides over the top; B's face: smile -> stern f862 -> shock f886; A freezes f891 with nervous grin.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 811 | open | [0, 2.45, 5.2] | [0, 1.16, -0.08] | 42 | 0.03 | 0 | the same locked frame |
| 838 | glide 36 f | [0.1, 2.25, 5] | [0, 1.22, -0.05] | 41 | 0.05 | 0 | push in on the peek and the other's face |

- Kicks (7 f): none.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S09 · 0:31.0-0:32.3 · f929-f968 · "Đó là gian lận."
- Gloss: That is cheating.
- Spine link: 4. Viewer must get: A judge brings a big rubber stamp down on the check sheet: GIAN LAN in red.
- In: dissolve 6 f. Out: glide.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f929-940 the stamp is raised; contact f945; lifts f952: red GIAN LAN (Vietnamese letters on the sheet).
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 929 | open | [-4.9, 2, 6.6] | [-4.9, 1.12, 4.3] | 44 | 0.12 | 0 | the judge behind the booth counter, the sheet in front |

- Kicks (7 f): f945 strength 0.8.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S10 · 0:32.3-0:35.5 · f968-f1064 · "Ban tổ chức xem lại video, rồi tuyên bố Pallas bị loại."
- Gloss: The organisers rewatch the video, then declare Pallas out.
- Spine link: 5. Viewer must get: Judges under the monitor: the clip plays, pauses; the head judge raises a red DQ card.
- In: glide. Out: dissolve 6 f.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f980-1008 the clip plays; f1010 it pauses with a red ring; f1027-1038 the head judge raises a red card, DQ; f1040 buzzer, the monitor turns red.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 968 | open | [-4.9, 2.2, 9] | [-4.9, 1.66, 3.9] | 46 | 0.07 | 0 | monitor on top, the judges below it |

- Kicks (7 f): f1040 strength 0.5.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S11 · 0:35.5-0:40.9 · f1064-f1227 · "Nhà vô địch được trao cho Shusaku Ito của Nhật Bản, dù trận chung kết chưa từng diễn ra."
- Gloss: The title goes to Shusaku Ito of Japan, though the final never happened.
- Spine link: 5. Viewer must get: Ito lifts the trophy in confetti under the board; then the empty side of the table, and his glance at it.
- In: dissolve 6 f. Out: glide.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f1070-1080 the trophy goes up; confetti f1078 on; f1140-1165 he lowers it to his chest, f1168 looks at the empty place; one last confetti flake lands on the fallen PALLAS nameplate.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1064 | open | [0.45, 2.35, -2.3] | [0.45, 2.25, -6.8] | 48 | 0.06 | 0 | Ito, the trophy, the board with the DQ plate |
| 1140 | glide 34 f | [0.22, 2.3, -1.3] | [0.16, 1.55, -6.7] | 46 | 0.05 | 0 | widen to the empty side of the table |

- Kicks (7 f): f1080 strength 0.5.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S12 · 0:40.9-0:44.7 · f1227-f1342 · "Một giải đấu lớn kết thúc không phải bằng lá bài, mà bằng một đoạn video."
- Gloss: A big tournament ended not with a card, but with a video.
- Spine link: 6. Viewer must get: The table top: a Hogaak and the Mox lie face up; a phone is laid over them, the clip looping.
- In: glide. Out: dissolve 6 f.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f1300-1312 an arm lays the phone, screen up, over the two cards; the clip loops, REPLAY.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1227 | open | [0, 1.95, -5.95] | [0, 1.26, -6.56] | 38 | 0.1 | 0 | over the table edge, looking down at the cards |

- Kicks (7 f): f1312 strength 0.4.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S13 · 0:44.7-0:49.6 · f1342-f1487 · "Người ta bắt đầu hỏi: liệu cách xào bài hiện tại còn an toàn không, khi mọi thứ đều bị ghi hình?"
- Gloss: People begin to ask: is today's shuffling still safe when everything is filmed?
- Spine link: 6. Viewer must get: Locked frame: one player shuffles; cameras drop from the ceiling, 1, 3, 7, every lens on him.
- In: dissolve 6 f. Out: glide.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f1354-1430 he shuffles; cameras drop f1378, f1422, f1435, f1445, f1453, f1460, f1470, each bounces and turns to him; f1462 sweat, nervous face; f1472 he stops.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1342 | open | [-1.5, 2.15, 13.6] | [-1.5, 1.75, 8.7] | 46 | 0.05 | 0 | locked: the nervous player behind his table, headroom for the cameras |

- Kicks (7 f): none.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

### S14 ★ · 0:49.6-0:56.7 · f1487-f1700 · "Và nếu một người đã chơi đến vòng bán kết mà vẫn làm vậy, thì còn bao nhiêu người khác đang làm điều tương tự mà chưa bị phát hiện?"
- Gloss: If someone who reached the semifinal still did it, how many others are doing the same, not yet caught?
- Spine link: 6. Viewer must get: A crane over the whole shuffling hall: sly glances one by one; then the last man slides a card to the top and winks.
- In: glide. Out: end.
- Set: hall. Light: day.
- Build: as the set
- Blocking: at the plan marks
  - see blocking at [0, 0], front; see action; see acting.
- Action, against the words: f1499-1620 the hall shuffles; f1562-1622 eyes slide sideways one after another; f1634-1652 the last man's card slides over the top; f1660 he looks into the lens, f1668 wink, grin held to f1700.
- Acting: clear faces, one pose per beat
- Camera keys:

| f | move | pos | look | fov | push %/f | blur px | why |
|---|---|---|---|---|---|---|---|
| 1487 | open | [0, 4.9, 14.1] | [0, 1, 4.6] | 60 | 0.06 | 0 | crane up: all the tables shuffling |
| 1596 | glide 40 f | [1.5, 2, 12.6] | [1.5, 1.45, 8.7] | 42 | 0.08 | 0 | down to the last man |

- Kicks (7 f): none.
- Physics & FX: kinematic props carried by the line ends
- Light & mood: bright day
- Sound: see audio/pallas_audio.py
- After-state: unchanged

