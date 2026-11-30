"""Generator of plan.json for the Pallas (Mox Diamond) reel. The plan is the source of truth: change it here, then
python3 videos/pallas-mox-diamond/mkplan.py && python3 scripts/plan_check.py videos/pallas-mox-diamond/plan.json"""
import json, os

def k(f, pos, look, fov, glide=None, cut=False, push=0.0005, why=""):
    d = dict(f=f, pos=pos, look=look, fov=fov, roll=0, push=push, blur=0, why=why)  # quality bar: no blur
    if glide: d["glide"] = glide
    if cut: d["cut"] = True
    return d
H = lambda m, y0=0.0, h=1.7: [m[0], y0 + h, m[1]]

# ---------------- layout (set-local metres; the build reads these) ----------------
# HALL (origin 0): x -7..7, z -9..14.5, 6.4 m. Low stage along the back wall (z -9..-5.4, 0.3 m) facing +z with the FINAL table; the
# bracket board on the back wall above it. The feature (semifinal) table in front of the stage. Two columns of bar-height match tables
# (x +-1.5) with an aisle; the judge booth on the left (x -4.9); the doubter's table on the right. Nobody sits: every table is 0.95 m.
CW, CH, DT = 0.105, 0.147, 0.07   # a sleeved card and a 60-card deck, 1.65x life size so they read on a phone
HL = dict(room=[-7.0, 7.0, -9.0, 14.5], h=6.4, stage=[-5.0, 5.0, -9.0, -5.4], stage_y=0.3, top=0.95, tab=[0.96, 0.7],
          final=[0.0, -6.7], fin_l=[-0.78, -6.78], fin_r=[0.78, -6.78], judge=[0.0, -7.14],
          board=[0.0, 3.75, -8.96], board_size=[4.2, 2.9],
          semi=[0.0, -0.6], semi_l=[-0.78, -0.68], semi_r=[0.78, -0.68],
          cols=[[-1.5, 3.6], [1.5, 3.6], [-1.5, 5.4], [1.5, 5.4], [-1.5, 7.2], [1.5, 7.2], [4.4, 0.6], [-4.4, -0.4], [4.4, 8.4], [-4.5, 12.2]],
          doubt_t=[4.4, 4.5], doubter=[4.4, 4.0], nerv_t=[-1.5, 9.2], nervous=[-1.5, 8.7], last_t=[1.5, 9.2], last=[1.5, 8.7],
          booth=[-4.9, 3.2], mon=[-4.9, 2.2, 3.3], mon_size=[1.5, 0.94], desk=[-4.9, 4.5], hj=[-4.9, 4.0], j1=[-5.75, 3.9], j2=[-4.05, 3.9])
SY, TT = HL["stage_y"], HL["top"]; FT = SY + TT
PZ = dict(w=[[-0.42, 0.2], [0.62, -0.5], [-1.25, -1.9], [1.25, -2.9]], pov=[0.0, 1.42, 3.0])
SH = dict(room=[-3.0, 3.0, -2.6, 5.5], h=3.0, table=[0.0, 0.0], a=[-0.78, -0.08], b=[0.78, -0.08])

P = {"fps": 30, "frames": 1700, "voice_end": 1666,
 "coords": "metres, y up, ground y=0; cams/marks/objects are SET-LOCAL, world = set origin + local",
 "titles": [{"f": 120, "out": 152, "text": "TOP 2", "style": 3, "from": "top"}, {"f": 199, "out": 232, "text": "692", "style": 3, "from": "top"}],
 "cards": ["mtg_mox_diamond", "mtg_hogaak", "mtg_brainstorm", "mtg_fow", "mtg_usea", "mtg_wasteland", "mtg_ponder", "mtg_loam", "mtg_darkdepths", "mtg_back"],
 "card": [CW, CH, DT], "hall": HL, "plaza": PZ, "shop": SH,
 "sets": {
  "hall": {"origin": [0, 0, 0], "axes": "the stage along the back wall z -9 faces +z; windows and vendor stalls in the x walls", "light": "day", "sun": [-150, 50], "open_sides": "+z",
   "objects": [
    {"id": "room", "build": "new: a bright convention hall: honey parquet with a red aisle carpet, cream walls over a sky-blue dado, tall windows with sky and clouds in both side walls, a white ceiling with trusses and hanging red / blue / yellow banners, vendor stalls with shelves of product boxes along the walls", "pos": [0, 3.2, 2.75], "size": [14, 6.4, 23.5]},
    {"id": "stage", "build": "new: oak stage 0.3 m with a red skirt and gold edge; red drapes and card posters (real scans) either side of the board", "pos": [0, 0.15, -7.2], "size": [10, 0.3, 3.6]},
    {"id": "board", "build": "new: the bracket board: a blue panel in a gold frame on a live canvas: 8 -> 4 -> 2 -> champion plates", "pos": HL["board"], "size": [4.2, 2.9, 0.05]},
    {"id": "final", "build": "new: bar-height match table: white top, coloured playmat with two zones, pedestal; two nameplates", "pos": [0, SY + 0.47, -6.7], "size": [0.96, 0.95, 0.7]},
    {"id": "semi", "build": "the same table on the floor, a stream camera on an arm above it", "pos": [0, 0.47, -0.6], "size": [0.96, 0.95, 0.7]},
    {"id": "booth", "build": "new: judge booth: a black-and-white striped backdrop, a red counter, a wall monitor with the clip on a live canvas", "pos": [-4.9, 1.3, 3.2], "size": [3.0, 2.9, 0.1]}],
   "marks": {"pallas": HL["semi_l"], "opp": HL["semi_r"], "ito": HL["fin_r"], "judge": HL["judge"], "hj": HL["hj"], "doubter": HL["doubter"], "nervous": HL["nervous"], "last": HL["last"]}},
  "plaza": {"origin": [300, 0, 0], "axes": "the hall facade at z -9 faces +z", "light": "day", "sun": [-145, 46], "open_sides": "+z",
   "objects": [{"id": "facade", "build": "new: the hall's glass facade with a red canopy EXPO HALL, banners, trees, planters, pavers, a food kiosk, town blocks behind, sky with clouds", "pos": [0, 4, -9], "size": [20, 8, 1]}],
   "marks": {"w1": PZ["w"][0], "w2": PZ["w"][1], "w3": PZ["w"][2], "w4": PZ["w"][3]}},
  "shop": {"origin": [600, 0, 0], "axes": "two friends at a bar table facing each other along x; shelves on the back wall", "light": "day", "sun": [-150, 48], "open_sides": "+z",
   "objects": [{"id": "shop", "build": "new: a warm card shop: wood floor, yellow walls, full shelves, posters, a counter, pendant lamps", "pos": [0, 1.5, 1.4], "size": [6, 3, 8]},
               {"id": "table", "build": "the same bar-height table, green mat", "pos": [0, 0.47, 0], "size": [0.96, 0.95, 0.7]}],
   "marks": {"a": SH["a"], "b": SH["b"]}}},
 "cast": {
  "pallas": {"look": ["bright blue hoodie", "dark hair"], "items": ["the opponent's deck"], "views": ["front"]},
  "opp": {"look": ["yellow tee", "brown hair"], "items": ["the drawn card"], "views": ["front"]},
  "ito": {"look": ["red jacket", "black hair"], "items": ["trophy"], "views": ["front"]},
  "judge": {"look": ["white shirt, black tie, cap"], "items": ["STOP block", "red card DQ", "rubber stamp"], "views": ["front", "side"]},
  "doubter": {"look": ["orange tee", "green cap"], "items": ["half a deck"], "views": ["front"]},
  "friends": {"look": ["green tee / pink tee"], "items": ["their decks"], "views": ["front"]},
  "crowd": {"look": ["twenty players in bright shirts"], "items": ["decks"], "views": ["front"]}},
 "scenes": []}
SC = P["scenes"]
def scene(id, f, set, vo, gloss, spine, viewer, inn, out, cams, action, subjects=(), kicks=(), marks=(), hero=False, build="as the set", blocking="at the plan marks", acting="clear faces, one pose per beat", physics="kinematic props carried by the line ends", light="bright day", sound="see audio/pallas_audio.py", after="unchanged"):
    SC.append(dict(id=id, f=f, set=set, light="day", hero=hero, vo=vo, gloss=gloss, spine=spine, viewer=viewer, **{"in": inn, "out": out}, build=build, blocking=blocking, action=action, acting=acting, cams=cams,
      kicks=list(kicks), marks=list(marks) or [{"who": "see blocking", "at": [0, 0], "view": "front", "pose": "see action", "expr": "see acting"}], subjects=list(subjects), physics=physics, light_mood=light, sound=sound, after=after))
def S(n, p, a, b): return {"n": n, "p": p, "f": [a, b], "nofeet": True}
D = lambda n=6: {"type": "dissolve", "n": n}
G = {"type": "glide"}

L, Rr, JU = HL["fin_l"], HL["fin_r"], HL["judge"]
scene("S01", [0, 65], "hall", "Một trận chung kết Magic suýt nữa không được chơi.", "A Magic final that was almost never played.", 1,
  "The judge slams a red STOP block on the final table: both decks burst and real cards scatter.", {"type": "open on the act"}, G,
  [k(0, [0.0, 2.35, -1.75], [0.0, 1.72, -6.7], 46, push=0.0006, why="hook: the two finalists either side, the judge behind with STOP raised, the board on top")],
  "f0-32 the judge holds the STOP block over his head; f36-41 slam on 'khong' (f41); at f41 24 sleeved cards burst up from the two decks (rigid bodies), fall, bounce and settle on table and stage; both finalists jump back with shock.",
  [S("judge head", H(JU, SY), 0, 64), S("pallas head", H(L, SY), 0, 64), S("ito head", H(Rr, SY), 0, 64)], [[41, 1.0]], hero=True,
  physics="cannon-es bake: 24 card boxes 105x147x4 mm, 6 g, upward 1.6-3.0 m/s, linear damping 0.35, static table, stage and STOP block", after="cards stay where they settled; STOP stays on the table")
scene("S02", [65, 249], "hall", "Brian Pallas, người Ý, đã lọt vào top 2 của giải Legacy lớn nhất châu Á năm nay, với 692 người chơi.", "Brian Pallas of Italy reached the top two of Asia's biggest Legacy event this year, 692 players.", 2,
  "Pallas under the bracket board as the plates light up to the top two; pull back over a full hall.", D(), D(),
  [k(65, [-0.55, 2.0, -3.2], [-0.6, 1.5, -6.78], 42, why="Pallas, medium: his nameplate in front"),
   k(98, [0.0, 2.5, -1.5], [0.0, 2.72, -8.0], 54, glide=26, why="crane to the board: 8 -> 4 -> 2, Pallas below"),
   k(160, [0.0, 4.7, 13.6], [0.0, 2.3, -6.0], 50, glide=50, push=0.0004, why="pull back over the whole hall: rows of standing players")],
  "f77 he nods and lifts a fist; f104-118 the four semifinal plates, f122 the two finalist plates light red (TOP 2); f160-210 the lens flies back down the aisle; f199 title 692.",
  [S("pallas head", H(L, SY), 92, 100), S("board", HL["board"], 128, 248)])
W = PZ["w"]
scene("S03", [249, 361], "plaza", "Nhưng trước khi vào chung kết, đoạn video từ vòng bán kết bắt đầu lan truyền.", "But before the final, a video from the semifinal starts to spread.", 3,
  "Four people outside: phones come up one after another, every face changes; then one phone's screen from its owner's eyes.", D(), {"type": "through-object", "note": "into the phone screen"},
  [k(249, [0.1, 2.0, 6.2], [0.0, 1.55, -1.0], 46, push=0.0008, why="the plaza, wide, four watchers stacked in depth"),
   k(320, [0.0, 1.62, 3.0], [0.0, 1.36, 2.2], 46, cut=True, push=0.0, why="POV: the owner's own phone, the clip playing"),
   k(344, [0.0, 1.475, 2.66], [0.0, 1.425, 2.5], 40, glide=18, push=0.0, why="into the screen")],
  "f255-270 w1 raises the phone, w2 f276, w3 f292, w4 f306; each face goes to shock as it arrives; POV f320: the views counter climbs on 'lan truyen' f341.",
  [S("w1 head", H(W[0]), 252, 318), S("w2 head", H(W[1]), 252, 318)])
PL, OP = HL["semi_l"], HL["semi_r"]
scene("S04", [361, 419], "hall", "Người ta thấy anh đang xào bài của đối thủ.", "People see him shuffling his opponent's deck.", 3,
  "The semifinal table from the stream camera's height: he shuffles the red deck; the opponent waits.", D(), G,
  [k(361, [0.0, 3.0, 3.9], [0.0, 1.3, -0.6], 44, push=0.0008, why="the stream angle: both players, the deck between them")],
  "Two overhand cycles: f366-392, f392-418.", [S("pallas head", H(PL), 365, 418), S("opp head", H(OP), 365, 418)])
DP = [-0.32, 1.22, -0.6]
scene("S05", [419, 595], "hall", "Và có vẻ như anh đã cố ý đẩy một lá Mox Diamond lên đầu bộ bài, khiến đối thủ phải rút đúng lá chết.", "And it seems he deliberately pushed a Mox Diamond to the top of the deck, so the opponent drew exactly a dead card.", 3,
  "Through his eyes: the bottom card is a Mox Diamond; it slides up over the deck to the top. The opponent, across the table, draws it.", G, {"type": "cut"},
  [k(419, [0.0, 2.15, 4.1], [0.0, 1.27, -0.6], 42, glide=22, push=0.0006, why="down to table level"),
   k(445, [-0.86, 1.4, -0.6], [0.2, 1.22, -0.6], 46, cut=True, push=0.0, why="POV Pallas: the deck's bottom card faces him, the opponent beyond can't see it"),
   k(460, [-0.79, 1.345, -0.6], [-0.35, 1.325, -0.6], 46, glide=18, push=0.0, why="the Mox Diamond fills half the frame"),
   k(524, [-1.35, 1.86, -0.62], [0.7, 1.12, -0.64], 42, glide=20, push=0.0006, why="back up: the opponent draws"),
   k(568, [-1.12, 1.78, -0.62], [0.4, 1.2, -0.66], 43, glide=20, push=0.0008, why="the dead card and his face")],
  "f445-455 the deck stands on its edge, its bottom card (Mox Diamond) facing Pallas; f486-520 the Mox slides up, over the edge and down behind to the top; f522-532 the deck is laid flat; f543-558 the opponent's hand takes the top card, f558-568 he looks, f570-575 he lays it face up: dead. His face falls.",
  [S("mox", [-0.36, 1.24, -0.6], 470, 500), S("opp head", H(OP), 548, 594)], [[575, 0.5]], hero=True, after="Mox Diamond face up on the mat")
DB = HL["doubter"]
scene("S06", [595, 681], "hall", "“Khoan, xào bài đối thủ mà cũng làm được chuyện đó à?”", "Wait, you can do that while shuffling someone's deck?", 4,
  "A player at another table, his deck cut in two in mid air, jaw dropped.", {"type": "cut"}, D(),
  [k(595, [4.4, 1.95, 8.0], [4.4, 1.35, 4.2], 40, push=0.0012, why="the doubter behind his table, medium-wide")],
  "f600-640 he shuffles slower and slower; f647 freezes with the top half in the air, jaw drop; the half deck drops back with a thud f656.",
  [S("doubter head", H(DB), 597, 680)])
A, B = SH["a"], SH["b"]
scene("S07", [681, 811], "shop", "Bạn thấy đấy, trong Magic, hai bên thường xào bài cho nhau để đảm bảo công bằng.", "You see, in Magic both sides shuffle each other's deck to keep it fair.", 4,
  "A cosy shop: two friends push their decks across, shuffle the other's, push them back.", D(), {"type": "hold", "note": "locked frame"},
  [k(681, [0.0, 2.45, 5.2], [0.0, 1.16, -0.08], 42, push=0.0004, why="locked two-shot: both friends, the mat, shelves behind")],
  "f716-735 the decks cross; f742-780 both shuffle; f785-796 the decks slide home; smiles.",
  [S("a head", H(A), 685, 810), S("b head", H(B), 685, 810)])
scene("S08", [811, 929], "shop", "Nhưng khi bạn vừa xào vừa “nhìn trộm” và sắp xếp, thì đó không còn là xào bài nữa.", "But when you peek and arrange while you shuffle, it is no longer shuffling.", 4,
  "The same frame: one friend tips the deck up, peeks and slides a card; the other's smile drops.", {"type": "hold"}, D(),
  [k(811, [0.0, 2.45, 5.2], [0.0, 1.16, -0.08], 42, push=0.0003, why="the same locked frame"),
   k(838, [0.1, 2.25, 5.0], [0.0, 1.22, -0.05], 41, glide=36, push=0.0005, why="push in on the peek and the other's face")],
  "f816-836 A takes B's deck and shuffles; f840-846 it stands up, face to A; f862-884 a card slides over the top; B's face: smile -> stern f862 -> shock f886; A freezes f891 with nervous grin.",
  [S("a head", H(A), 815, 925), S("b head", H(B), 815, 925)])
HJ, J1, J2, MO, DK = HL["hj"], HL["j1"], HL["j2"], HL["mon"], HL["desk"]
scene("S09", [929, 968], "hall", "Đó là gian lận.", "That is cheating.", 4,
  "A judge brings a big rubber stamp down on the check sheet: GIAN LAN in red.", D(), G,
  [k(929, [-4.9, 2.0, 6.6], [-4.9, 1.12, 4.3], 44, push=0.0012, why="the judge behind the booth counter, the sheet in front")],
  "f929-940 the stamp is raised; contact f945; lifts f952: red GIAN LAN (Vietnamese letters on the sheet).",
  [S("hj head", H(HJ), 930, 967)], [[945, 0.8]])
scene("S10", [968, 1064], "hall", "Ban tổ chức xem lại video, rồi tuyên bố Pallas bị loại.", "The organisers rewatch the video, then declare Pallas out.", 5,
  "Judges under the monitor: the clip plays, pauses; the head judge raises a red DQ card.", G, D(),
  [k(968, [-4.9, 2.2, 9.0], [-4.9, 1.66, 3.9], 46, glide=24, push=0.0007, why="monitor on top, the judges below it")],
  "f980-1008 the clip plays; f1010 it pauses with a red ring; f1027-1038 the head judge raises a red card, DQ; f1040 buzzer, the monitor turns red.",
  [S("monitor", MO, 992, 1063), S("hj head", H(HJ), 992, 1063)], [[1040, 0.5]])
scene("S11", [1064, 1227], "hall", "Nhà vô địch được trao cho Shusaku Ito của Nhật Bản, dù trận chung kết chưa từng diễn ra.", "The title goes to Shusaku Ito of Japan, though the final never happened.", 5,
  "Ito lifts the trophy in confetti under the board; then the empty side of the table, and his glance at it.", D(), G,
  [k(1064, [0.45, 2.35, -2.3], [0.45, 2.25, -6.8], 48, push=0.0006, why="Ito, the trophy, the board with the DQ plate"),
   k(1140, [0.22, 2.3, -1.3], [0.16, 1.55, -6.7], 46, glide=34, push=0.0005, why="widen to the empty side of the table")],
  "f1070-1080 the trophy goes up; confetti f1078 on; f1140-1165 he lowers it to his chest, f1168 looks at the empty place; one last confetti flake lands on the fallen PALLAS nameplate.",
  [S("ito head", H(Rr, SY), 1066, 1226)], [[1080, 0.5]])
scene("S12", [1227, 1342], "hall", "Một giải đấu lớn kết thúc không phải bằng lá bài, mà bằng một đoạn video.", "A big tournament ended not with a card, but with a video.", 6,
  "The table top: a Hogaak and the Mox lie face up; a phone is laid over them, the clip looping.", G, D(),
  [k(1227, [0.0, 1.95, -5.95], [0.0, 1.26, -6.56], 38, glide=30, push=0.0010, why="over the table edge, looking down at the cards")],
  "f1300-1312 an arm lays the phone, screen up, over the two cards; the clip loops, REPLAY.", [S("cards", [0, FT, -6.55], 1262, 1341)], [[1312, 0.4]])
N = HL["nervous"]
scene("S13", [1342, 1487], "hall", "Người ta bắt đầu hỏi: liệu cách xào bài hiện tại còn an toàn không, khi mọi thứ đều bị ghi hình?", "People begin to ask: is today's shuffling still safe when everything is filmed?", 6,
  "Locked frame: one player shuffles; cameras drop from the ceiling, 1, 3, 7, every lens on him.", D(), G,
  [k(1342, [-1.5, 2.15, 13.6], [-1.5, 1.75, 8.7], 46, push=0.0005, why="locked: the nervous player behind his table, headroom for the cameras")],
  "f1354-1430 he shuffles; cameras drop f1378, f1422, f1435, f1445, f1453, f1460, f1470, each bounces and turns to him; f1462 sweat, nervous face; f1472 he stops.",
  [S("nervous head", H(N), 1345, 1486)])
LA = HL["last"]
scene("S14", [1487, 1700], "hall", "Và nếu một người đã chơi đến vòng bán kết mà vẫn làm vậy, thì còn bao nhiêu người khác đang làm điều tương tự mà chưa bị phát hiện?", "If someone who reached the semifinal still did it, how many others are doing the same, not yet caught?", 6,
  "A crane over the whole shuffling hall: sly glances one by one; then the last man slides a card to the top and winks.", G, {"type": "end"},
  [k(1487, [0.0, 4.9, 14.1], [0.0, 1.0, 4.6], 60, glide=44, push=0.0006, why="crane up: all the tables shuffling"),
   k(1596, [1.5, 2.0, 12.6], [1.5, 1.45, 8.7], 42, glide=40, push=0.0008, why="down to the last man")],
  "f1499-1620 the hall shuffles; f1562-1622 eyes slide sideways one after another; f1634-1652 the last man's card slides over the top; f1660 he looks into the lens, f1668 wink, grin held to f1700.",
  [S("last head", H(LA), 1640, 1699)], hero=True)
P["frames"] = 1700
next(s for s in SC if s["id"] == "S05")["sun"] = [118, 50]  # the POV looks along +x: the same sun as the rest of the hall
json.dump(P, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "plan.json"), "w"), ensure_ascii=False, indent=1)
print("scenes", len(SC))
