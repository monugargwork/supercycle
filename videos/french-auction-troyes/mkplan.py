"""Generator of plan.json for the Troyes auction reel. The plan is the source of truth: change it here, then
python3 videos/french-auction-troyes/mkplan.py && python3 scripts/plan_check.py videos/french-auction-troyes/plan.json"""
import json, math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "scripts"))
from plan_fit import fit

def k(f, pos, look, fov, glide=None, cut=False, push=0.0006, punch=None, why=""):
    d = dict(f=f, pos=[round(v, 3) for v in pos], look=[round(v, 3) for v in look], fov=fov, roll=0, push=push, blur=0, why=why)  # quality bar: no blur
    if glide: d["glide"] = glide
    if cut: d["cut"] = True
    if punch: d["punch"] = punch
    return d
def kf(f, pts, az, el, fov, title=False, margin=5.0, d_max=40.0, **kw):
    """a camera key fitted to its subjects: the closest lens at this view direction that keeps them all in the safe area"""
    pos, look = fit(pts, az=az, el=el, fov=fov, title=title, margin=margin, d_max=d_max)
    return k(f, pos, look, fov, **kw)
def body(m, h=1.78, w=0.28, y0=0.0):
    y = y0 + h - 0.22; return [[m[0], y0 + h, m[1]], [m[0], y0 + 0.02, m[1]], [m[0] - w, y, m[1]], [m[0] + w, y, m[1]]]
def head(m, h=1.78, y0=0.0): return [[m[0], y0 + h, m[1]]]
HEAD = lambda m, h=1.78, y0=0.0: [m[0], y0 + h, m[1]]
def rect(c, w, h, ax="z"):
    """the four corners of a wall-mounted rectangle centred at c, in the plane normal to ax"""
    x, y, z = c
    if ax == "z": return [[x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x - w / 2, y + h / 2, z], [x + w / 2, y + h / 2, z]]
    return [[x, y - h / 2, z - w / 2], [x, y - h / 2, z + w / 2], [x, y + h / 2, z - w / 2], [x, y + h / 2, z + w / 2]]
KID_H = 1.32  # the kid build stands about 1.32 m

# ---------------- layout (set-local metres; the build reads these) ----------------
# SALEROOM (origin 0,0,0): x -6..6, z -6..8, 4.5 m. The stage along the back wall (z -6..-3.8, 0.3 m high) faces +z: the rostrum
# (lectern) at x -2.6 with the auctioneer behind it, the Dracaufeu's brass easel at x -0.9; the price board above both on the back
# wall, and a twin board over the back wall (z 8) facing the stage, so the crowd is shot from the stage with the price behind them.
# The long lot table on the floor in front of the stage (z -2.9..-2.3, top 0.95), twelve lots on it; Maxime stands behind it.
# The bidders stand behind a brass rope rail at z 0.6 (an aisle at x -0.7..0.7). Tall windows in the x 6 wall onto the street;
# the double doors in the x -6 wall. Nobody sits: there are no chairs.
SR = dict(room=[-6.0, 6.0, -6.0, 8.0], h=4.5, stage=[-4.5, 4.5, -6.0, -3.8], stage_y=0.3,
          auc=[-2.8, -5.15], lectern=[-2.8, -4.72], lectern_top=1.38, easel=[-1.6, -4.55], card=[-1.6, 1.6, -4.5],
          board=[-2.2, 3.35, -5.97], board_back=[0.0, 3.45, 7.97], board_size=[2.4, 1.2],
          table=[-4.3, 4.3, -2.9, -2.3], table_top=0.95, lots=[[-2.2 + 0.58 * i, -2.62] for i in range(12)],
          max=[-3.3, -3.3], box=[-3.3, -2.6], box_size=[0.34, 0.12, 0.2], mat=[-2.75, -2.6],
          rail_z=0.6, aisle=0.0, win=[-1.5, 2.0, 5.0], win_y=[1.0, 3.4], door=[2.0, 3.8], door_h=2.7,
          porter_from=[-0.45, -5.0], porter=[-1.1, -4.85], expert=[-1.05, -4.8],
          rivalA=[-0.75, 1.3], rivalB=[0.75, 1.3], faceA=[-0.62, 1.3], faceB=[0.62, 1.3], doubter=[0.0, 1.75], max2=[-0.2, -0.7],
          crowd=[[-2.25, 1.35], [-1.5, 1.3], [1.5, 1.3], [2.25, 1.35], [-2.6, 2.15], [-1.85, 2.2], [-1.1, 2.15], [-0.35, 2.2], [1.15, 2.15], [1.9, 2.2], [2.65, 2.15], [-1.5, 3.0], [1.5, 3.0]])
SY = SR["stage_y"]; TT = SR["table_top"]
AUC = SR["auc"]; MAX = SR["max"]; MAX2 = SR["max2"]; CARD = SR["card"]; BOARD = SR["board"]; BOARDB = SR["board_back"]; BW, BH = SR["board_size"]
BOXP = [MAX[0] if False else SR["box"][0], TT + 0.06, SR["box"][1]]
LOTS = SR["lots"]; TAG = lambda i: [LOTS[i][0], TT + 0.06, SR["table"][3] + 0.03]
# STREET (same frame as the saleroom: its x 6 wall seen from outside): the Ivoire facade is the outer skin x 6.0-6.4 (z -8..10),
# cream stone, gold lettering IVOIRE · HOTEL DES VENTES at y 4.9, the glass notice board beside the entrance; cobbles x 6.4..16;
# Troyes' half-timbered houses (red, yellow, sky blue, cream panels between warm wood beams) opposite (x 16..22) and either side.
ST = dict(facade=[6.0, 6.4, -8.0, 10.0], facade_h=9.5, letters=[6.43, 4.9, 1.0], letters_size=[9.0, 0.6], board=[6.43, 1.6, -3.4], board_size=[1.3, 1.0],
          entrance=[-0.2, 0.2], cobbles=[6.4, 16.0], opposite=16.0, auc=[7.05, -2.5])
# KITCHEN (origin 300,0,0): a bright counter x -0.8..0.8, z -0.3..0.3, top 0.85; the boy and the girl behind it, the plate between them
KT = dict(room=[-3.0, 3.0, -2.5, 5.0], h=2.7, counter=[-0.8, 0.8, -0.3, 0.3], top=0.62, boy=[-0.42, -0.55], girl=[0.42, -0.55], plate=[0.0, 0.05], plate_d=0.22)
KO = [300, 0, 0]
# BEDROOM 1999 (origin 600,0,0): the kid's standing desk x -0.55..0.55, z -0.3..0.25, top 0.8 (his chest height); he stands behind it
BR = dict(room=[-2.5, 2.5, -2.5, 4.0], h=2.6, desk=[-0.55, 0.55, -0.3, 0.25], top=0.8, kid=[0.0, -0.62], binder=[-0.18, 0.0], box=[0.3, -0.04])

P = {
 "fps": 30, "frames": 2010, "voice_end": 1982,
 "coords": "metres, y up, ground y=0; cams/marks/objects are SET-LOCAL, world = set origin + local",
 "titles": [
  {"f": 221, "out": 292, "text": "JUIN 2021", "style": 3, "from": "top"},
  {"f": 388, "out": 452, "text": "MAXIME, 33", "style": 3, "from": "top"},
  {"f": 1196, "out": 1220, "text": "X4", "style": 3, "from": "top"}],
 "cards": {"dracaufeu": "dracaufeu", "tortank": "tortank", "florizarre": "florizarre", "zard": "zard_base", "pikachu": "pikachu",
           "serra": "mtg_serra", "bolt": "mtg_bolt", "solring": "mtg_solring", "llanowar": "mtg_llanowar"},
 "saleroom": SR, "street": ST, "kitchen": KT, "bedroom": BR,
 "board_states": "the price board canvas (both boards draw the same): LOT n/94 on top, the price line below. S01-S03 LOT 1/94 waiting; S04 counts LOT 1 -> 94/94 (f565-640), then the total climbs to TOTAL 85 000 EUR (f691-746); S05 LOT 37 DRACAUFEU, then ESTIMATION 2 500 - 3 000 EUR (f926); S06 climbs 3 000 -> 11 904 EUR (f995-1069), ADJUGE on the gavel; S07-S08 holds 11 904; S09 blank (before the sale); S10 climbs again 3 000 -> 11 904 (f1343-1443); S14 TOTAL 85 000 EUR",
 "sets": {
  "saleroom": {"origin": [0, 0, 0], "axes": "the stage along the back wall z -6 faces +z; +x toward the street windows (x 6); the doors in the x -6 wall; the bidders stand behind the rail toward +z",
   "light": "day", "sun": [-30, 45], "open_sides": "+z (the crowd side) and the stage side for the crowd shots",
   "objects": [
    {"id": "room", "build": "adapt:monaco saleroom: cream panelled walls with a white dado and gold mouldings, warm herringbone parquet, a red runner carpet along the back, a white coffered ceiling with two gold chandeliers; three tall white-framed windows in the x 6 wall (street and blue sky beyond); a double door in the x -6 wall (two oak leaves hinged at z 2.0 and 3.8, they swing in at S09); framed paintings and two potted palms; NO chairs anywhere", "pos": [0, 2.25, 1], "size": [12, 4.5, 14]},
    {"id": "stage", "build": "a low oak stage x -4.5..4.5, z -6..-3.8, 0.3 m, with a red skirt and a gold edge", "pos": [0, 0.15, -4.9], "size": [9, 0.3, 2.2]},
    {"id": "lectern", "build": "the auctioneer's lectern: dark oak box 0.8 x 0.5 m, top at 1.38, a gold plaque IVOIRE, a round gavel block on top; the gavel in his hand", "pos": [SR["lectern"][0], 0.84, SR["lectern"][1]], "size": [0.8, 1.08, 0.5]},
    {"id": "easel", "build": "new: a brass table easel on a white plinth 0.4 x 0.4 m, 1.15 m tall (on the stage), its lip holding the Dracaufeu in a clear top-loader (7.6 x 10.2 cm, the REAL French Base Set scan); a brass plate under it: LOT 37 · DRACAUFEU (CHARIZARD) · ESTIMATION 2 500 - 3 000 EUR", "pos": [SR["easel"][0], 0.9, SR["easel"][1]], "size": [0.4, 1.3, 0.4]},
    {"id": "board", "build": "new: the price board 2.7 x 1.3 m on the back wall over the rostrum: a dark-green panel in a gold frame, cream lettering on a live canvas (LOT n/94 on top, the price below)", "pos": BOARD, "size": [BW, BH, 0.05]},
    {"id": "board_back", "build": "new: its twin on the back wall (z 8) above the doorway line, facing the stage, drawing the same canvas", "pos": BOARDB, "size": [BW, BH, 0.05]},
    {"id": "table", "build": "new: the long lot table x -4.3..4.3, z -2.9..-2.3, top 0.95 (standing height): a white cloth to the floor; twelve lots along it (each a small acrylic stand holding a real card scan in a top-loader, leaning back 15 deg: Tortank, Florizarre, Charizard, Pikachu, Serra Angel, Lightning Bolt, Sol Ring, Llanowar Elves, repeating), and in front of each, standing on the table's front edge, a folding tag 16 x 9 cm: white LOT 1..12 on the front; its back is red VENDU and it flips forward over its bottom hinge", "pos": [0, 0.47, -2.6], "size": [8.6, 0.95, 0.6]},
    {"id": "box", "build": "new: Maxime's old shoebox 34 x 20 x 12 cm, faded blue cardboard with scuffed corners, a separate lid (its own object: it lifts off and shuts) with a white sticker hand-lettered in red crayon MAXIME 11 ANS; inside: two rows of cards; at the end a fat bank envelope on top", "pos": [SR["box"][0], TT + 0.06, SR["box"][1]], "size": SR["box_size"]},
    {"id": "mat", "build": "new: a blue playmat 60 x 35 cm on the table at x -3.0 for his Magic card (S03)", "pos": [SR["mat"][0], TT + 0.003, SR["mat"][1]], "size": [0.6, 0.006, 0.35]},
    {"id": "rail", "build": "new: a brass rope rail at z 0.6: brass posts 0.95 m every 1.3 m across x -4.6..4.6, red velvet ropes sagging between them", "pos": [0, 0.5, 0.6], "size": [9.2, 0.95, 0.1]}],
   "marks": {"auc": AUC, "max": MAX, "max2": MAX2, "porter": SR["porter"], "expert": SR["expert"], "rivalA": SR["rivalA"], "rivalB": SR["rivalB"], "doubter": SR["doubter"]}},
  "street": {"origin": [0, 0, 0], "axes": "the saleroom's frame: the Ivoire facade is the outside of its x 6 wall facing +x; the cobbled street runs along z at x 6.4..16; the houses opposite face -x",
   "light": "day", "sun": [-40, 42], "open_sides": "+x",
   "objects": [
    {"id": "facade", "build": "new: the Ivoire facade x 6.0-6.4, z -8..10, 9.5 m: cream limestone blocks, the three tall saleroom windows (the real openings), white-framed windows on the two upper floors, a grey-blue slate roof with two dormers, a carved double entrance door at z 0 (closed), gold lettering IVOIRE · HOTEL DES VENTES at y 4.9; the glass notice board 1.3 x 1.0 m beside the door at z -3.4, oak frame", "pos": [6.2, 4.75, 1.0], "size": [0.4, 9.5, 18]},
    {"id": "houses", "build": "new: Troyes half-timbered houses: either side of the facade (z -20..-8 and 10..22) and the whole opposite side (x 16..22): two or three storeys, each upper floor jutting out 0.3 m over the one below, panels in red, mustard yellow, sky blue and cream between warm brown wood beams (verticals, diagonals, St Andrew crosses), steep red-brown tile roofs, flower boxes of red geraniums, a bakery and a cafe at street level with striped awnings", "pos": [19, 4, 1], "size": [6, 8, 42]},
    {"id": "cobbles", "build": "warm cobbles x 6.4..16 (a central gutter of flat stones), two old lamp posts, a bench-free street; blue sky with puffy clouds over the roofs", "pos": [11.2, 0, 1], "size": [9.6, 0.05, 42]}],
   "marks": {"auc2": ST["auc"]}},
  "kitchen": {"origin": KO, "axes": "the kids stand behind the counter (z -0.62) facing +z, the plate on the counter in front of them between their hands; the window on the back wall",
   "light": "day", "sun": [20, 40], "open_sides": "+z",
   "objects": [
    {"id": "kitchen", "build": "adapt:monaco kitchen: mint tiles to 1.2 m, cream walls, a window over the sink with blue sky and a lemon tree, open shelves with jars, a red kettle, a fridge with drawings on it, a checked floor", "pos": [0, 1.35, 0], "size": [6, 2.7, 7.5]},
    {"id": "counter", "build": "a white counter x -0.8..0.8, z -0.3..0.3, top 0.85 (the kids' chest height), a wooden top", "pos": [0, 0.42, 0], "size": [1.6, 0.85, 0.6]},
    {"id": "plate", "build": "new: a round white plate 22 cm with a blue rim, on it the last slice of strawberry cake (a 12 cm wedge: two sponge layers, cream, a strawberry on top) and a toothpick flag stuck in it (a paper pennant 6 x 4 cm, its price redrawn: 1 EUR, 2 EUR, 5 EUR, 10 EUR); an empty cake stand behind it with crumbs", "pos": [KT["plate"][0], KT["top"] + 0.02, KT["plate"][1]], "size": [0.22, 0.03, 0.22]}],
   "marks": {"boy": KT["boy"], "girl": KT["girl"]}},
  "bedroom": {"origin": [600, 0, 0], "axes": "the kid stands behind his standing desk facing +z; the window in the x 2.5 wall; posters on the back wall z -2.5",
   "light": "golden", "sun": [35, 18], "open_sides": "+z",
   "objects": [
    {"id": "room", "build": "new: a 1999 kid's room: sky-blue walls, a yellow skirting, a wood floor with a round red rug, a window with the golden afternoon sky and a tree, a Pokemon-style poster (a generic cartoon monster under a big sun, no logo), a shelf of toys and a small CRT TV with a game console, a bed with a red blanket against the left wall (only seen, nobody sits)", "pos": [0, 1.3, 0.75], "size": [5, 2.6, 6.5]},
    {"id": "desk", "build": "a pine standing desk x -0.55..0.55, z -0.3..0.25, top 0.8, a lamp", "pos": [0, 0.4, -0.02], "size": [1.1, 0.8, 0.55]},
    {"id": "binder", "build": "new: an open red ring binder (two 23 x 30 cm covers lying flat, a 9-pocket page on the right with real French scans: Tortank, Florizarre and empty pockets), the Dracaufeu goes into the middle pocket", "pos": [BR["binder"][0], BR["top"] + 0.01, BR["binder"][1]], "size": [0.46, 0.02, 0.3]},
    {"id": "box", "build": "the SAME shoebox (MAXIME 11 ANS), new-looking, open, lid beside it", "pos": [BR["box"][0], BR["top"] + 0.06, BR["box"][1]], "size": SR["box_size"]}],
   "marks": {"kid": BR["kid"]}}},
 "cast": {
  "maxime": {"look": ["green hoodie", "blue jeans", "brown hair", "short beard (stubble)"], "items": ["the shoebox", "Tortank", "Serra Angel", "the catalogue", "the envelope"], "views": ["front"]},
  "kid": {"look": ["green tee", "blue shorts", "brown hair", "kid build"], "items": ["the Dracaufeu"], "views": ["front"]},
  "auctioneer": {"look": ["burgundy suit", "grey hair", "round glasses", "gold tie"], "items": ["gavel", "the poster"], "views": ["front"]},
  "porter": {"look": ["white jacket", "red trousers", "white gloves (line ends)"], "items": ["the Dracaufeu in its top-loader"], "views": ["front", "side walking"]},
  "expert": {"look": ["mustard cardigan", "white hair", "glasses"], "items": ["a brass loupe"], "views": ["front"]},
  "rivalA": {"look": ["red jacket", "bald", "big moustache"], "items": ["paddle 12"], "views": ["front", "side"]},
  "rivalB": {"look": ["yellow cardigan", "dark hair in a bun"], "items": ["paddle 48"], "views": ["front", "side"]},
  "doubter": {"look": ["sky-blue shirt", "red beret", "white moustache"], "items": ["a flat cardboard sheet"], "views": ["front"]},
  "boy": {"look": ["orange tee", "kid build"], "items": [], "views": ["front"]}, "girl": {"look": ["pink dress", "pigtails", "kid build"], "items": [], "views": ["front"]},
  "crowd": {"look": ["fourteen bidders in bright jackets: teal, coral, green, sky blue, yellow, pink, orange, purple-free"], "items": ["numbered paddles"], "views": ["front"]}},
 "scenes": []}

SC = P["scenes"]
def scene(**kw): SC.append(kw)
BOARDC = rect(BOARD, BW, BH); BOARDBC = rect(BOARDB, BW, BH)
CROWD = SR["crowd"]
def crowd_pts(rows=(0, 1, 2)):
    out = []
    for m in CROWD:
        r = 0 if m[1] < 2 else 1 if m[1] < 3 else 2
        if r in rows: out += head(m)
    return out

scene(id="S01", hero=True, f=[0, 190], set="saleroom", light="day",
  vo="Một người đàn ông Pháp đem bộ sưu tập từ hồi mười một tuổi ra đấu giá, và bán sạch không sót một lô nào.",
  gloss="A Frenchman brought the collection he'd kept since he was eleven to auction, and sold out, not one lot left.",
  spine=1, viewer="A sunny saleroom: Maxime thumps his old shoebox down on the lot table, the auctioneer behind him bangs the gavel, then twelve lot tags flip to red VENDU one after another down the table.",
  **{"in": {"type": "open on the act"}, "out": {"type": "travel", "to": "S02", "note": "out through the middle window"}},
  build="the saleroom (no chairs), the lot table with twelve lots and their tags, the shoebox, the stage with the lectern and the board.",
  blocking="Maxime at max behind the table, front view, both hands on the box's ends, lowering it f0-29. The auctioneer at auc behind the lectern, gavel raised f80, strikes f96.",
  action="f0-29 the box comes down from chest height and thumps on the table at f29 (dust puff, the lid hops 1 cm and settles); f60 Maxime lets go, palms on the lid, proud grin; f84-90 wind-up, f96 gavel strike ('đấu giá' f96); f112-178 the lens glides low along the table, the tags flip forward over their hinge one after another at f127 + 4.6 i (i 0..11), each showing red VENDU, a little bounce as it lands.",
  acting="Maxime: proud grin. Auctioneer: stern, then a nod.",
  cams=[k(0, [-2.85, 2.3, 1.6], [-2.85, 1.55, -4.6], 46, push=0.0008, why="the hook: Maxime and the box low, the auctioneer behind him, the board on top: stacked for 9:16"),
        k(112, [-3.5, 1.3, -1.35], [-1.5, 1.0, -2.45], 38, glide=22, push=0.0, why="low beside the table: the first tags flip"),
        k(136, [1.2, 1.3, -1.3], [3.6, 1.0, -2.25], 38, glide=44, push=0.0, why="dolly along the table with the flips: every lot VENDU")],
  kicks=[[29, 0.6], [96, 0.8]],
  marks=[{"who": "maxime", "at": MAX, "view": "front", "pose": "lowers the box f0-29, palms on the lid f60", "expr": "smile -> grin"},
         {"who": "auctioneer", "at": AUC, "view": "front", "pose": "gavel up f84-90, strike f96", "expr": "stern"}],
  subjects=[{"n": "maxime head", "p": HEAD(MAX), "f": [0, 105], "nofeet": True}, {"n": "box", "p": [BOXP[0], TT + 0.06, BOXP[2]], "f": [0, 105]}, {"n": "auctioneer head", "p": HEAD(AUC, y0=SY), "f": [0, 105], "nofeet": True},
            {"n": "tag 11", "p": TAG(11), "f": [182, 189]}],
  physics="the box: kinematic in his hands, a 1 cm lid hop on contact (analytic); tags: a 6 f flip about the bottom hinge plus a small settle.",
  light_mood="bright warm interior, sun through the windows.", sound="a cardboard thump f29; the gavel crack f96; a 'tik' for each tag (rising pitch); light accordion-and-strings theme.",
  after="Every lot tag stays VENDU (red) for the rest of the reel; the box stays on the table.")

WIN = SR["win"][1]
scene(id="S02", f=[190, 334], set="street", light="day",
  vo="Đó là tháng sáu năm hai nghìn không trăm hai mươi mốt, tại nhà đấu giá Ivoire Troyes.",
  gloss="That was June 2021, at the Ivoire auction house in Troyes.",
  spine=2, viewer="Out through the tall window into a sunny street of half-timbered Troyes houses; the lens turns back to the auction house's facade and its gold lettering IVOIRE · HOTEL DES VENTES.",
  **{"in": {"type": "travel", "from": "S01"}, "out": {"type": "travel", "to": "S03", "note": "back in through the same window"}},
  build="the facade, the street, the houses opposite and either side; the saleroom interior seen through the windows.",
  blocking="Two passers-by on the cobbles (crowd looks), walking along z.",
  action="f190-214 the lens flies out through the middle window (z 2.0, y 1.0-3.4); f214-240 over the cobbles toward the houses opposite; f240-290 it turns back and rises to the facade (title JUIN 2021 f221); f300-334 slow push on the lettering ('Ivoire Troyes' f314).",
  acting="none.",
  cams=[k(190, [4.6, 2.2, WIN], [10.0, 2.25, WIN], 50, glide=22, push=0.0, why="through the window"),
        k(214, [10.0, 2.4, WIN], [15.5, 3.0, 3.0], 50, glide=24, push=0.0, why="out over the street: the half-timbered houses opposite"),
        k(244, [14.2, 2.6, 11.5], [6.4, 4.4, 0.8], 50, glide=70, push=0.0007, why="turn back to the facade and its lettering, sky above")],
  kicks=[],
  marks=[],
  subjects=[{"n": "lettering", "p": ST["letters"], "f": [300, 333]}],
  physics="none.", light_mood="bright sun, blue sky with clouds.", sound="a whoosh out of the window f195; street bed (birds, a bicycle bell f260); theme continues.",
  after="Unchanged.")

POKE = [MAX[0] - 0.45, TT, SR["box"][1]]
scene(id="S03", f=[334, 560], set="saleroom", light="day",
  vo="Người bán tên Maxime, ba mươi ba tuổi, sưu tầm cả Pokémon lẫn Magic suốt hơn hai mươi năm, và vẫn còn chơi.",
  gloss="The seller is called Maxime, 33; he has collected both Pokémon and Magic for more than twenty years, and still plays.",
  spine=2, viewer="Back inside: Maxime behind his lots lifts a real Tortank in one hand and a real Serra Angel in the other, then slaps the Magic card down on a playmat like a player.",
  **{"in": {"type": "travel", "from": "S02"}, "out": {"type": "glide", "to": "S04"}},
  build="the table end with the open box, the playmat; Tortank and Serra Angel scans in his hands.",
  blocking="Maxime at max behind the table, front view.",
  action="f334-362 the lens flies back in through the window; f388 title MAXIME, 33; f430-447 his right hand dips into the box and lifts the Tortank to shoulder height ('Pokémon' f447); f455-472 the left lifts the Serra Angel ('Magic' f472); f520-540 the left hand brings the Serra down onto the playmat with a slap ('chơi' f545, contact f540), the Tortank still up; grin.",
  acting="Maxime: friendly, proud; a gamer's smirk on the slap.",
  cams=[k(334, [9.6, 2.2, WIN], [4.0, 2.0, WIN], 50, glide=1, push=0.0, why="outside looking in through the window"),
        k(336, [4.3, 2.0, WIN], [-2.6, 1.3, -2.8], 46, glide=34, push=0.0, why="in through the window, turning to Maxime"),
        kf(372, body(MAX) + [[POKE[0], TT, POKE[2]], [SR["mat"][0] + 0.3, TT, SR["mat"][1]]], az=-22, el=-4, fov=44, title=True, glide=30, push=0.0006, why="Maxime behind his lots, medium-wide; below the title"),
        kf(450, head(MAX) + [[MAX[0] - 0.4, 1.3, MAX[1] + 0.15], [MAX[0] + 0.4, 1.3, MAX[1] + 0.15]], az=-10, el=-2, fov=30, margin=3.0, glide=26, push=0.0004, why="close: a real Tortank in one hand, a real Serra Angel in the other"),
        kf(512, head(MAX) + [[MAX[0] - 0.45, 1.25, MAX[1] + 0.2], [MAX[0] + 0.45, 1.25, MAX[1] + 0.2], [SR["mat"][0] + 0.3, TT, SR["mat"][1]]], az=-14, el=-3, fov=36, glide=16, push=0.0004, why="the slap on the playmat")],
  kicks=[[540, 0.4]],
  marks=[{"who": "maxime", "at": MAX, "view": "front", "pose": "lifts Tortank (R) f430-447, Serra (L) f455-472, slaps the Serra on the mat f520-540", "expr": "smile -> grin"}],
  subjects=[{"n": "maxime head", "p": HEAD(MAX), "f": [380, 559], "nofeet": True}],
  physics="the cards: kinematic in his hands; the slap lands flat at f540 and stays on the mat.", light_mood="bright warm interior.", sound="a card flick f447 and f472; a satisfying slap f540; the theme.",
  after="The Serra lies on the playmat; he puts the Tortank back in the box (off-screen).")

scene(id="S04", f=[560, 760], set="saleroom", light="day",
  vo="Búa gõ chín mươi tư lần. Chín mươi tư lô, đều có người mua. Tổng cộng tám mươi lăm nghìn euro.",
  gloss="The hammer fell ninety-four times. Ninety-four lots, all of them bought. Eighty-five thousand euros in total.",
  spine=3, viewer="Locked on the rostrum: the gavel strikes faster and faster while the board's LOT counter rolls to 94/94; the crowd's paddles pop up; the board totals 85 000 EUR.",
  **{"in": {"type": "glide", "from": "S03"}, "out": {"type": "glide", "to": "S05"}},
  build="the lectern, the auctioneer, the board (LOT counter), the crowd with paddles (from the stage).",
  blocking="Auctioneer at auc, front view. Crowd at the crowd marks, front view (facing the stage), paddles down.",
  action="f565-640 the gavel strikes on an accelerating rhythm (gaps 12 f -> 3 f), the counter reads LOT 1/94 -> 94/94, landing on 94 at f598 ('chín mươi tư') and holding; f612 cut to the crowd from the stage (the one cut inside a scene: a 180-degree turn can't glide cleanly): paddles pop up and down in turn ('đều có người mua' f656-681), the back board over them reads 94/94; f691-746 the same board climbs to TOTAL 85 000 EUR, landing f746 ('euro'); a final gavel crack f746 (heard).",
  acting="Auctioneer: brisk, then a satisfied nod. Crowd: eager.",
  cams=[k(560, [-2.3, 1.8, 0.3], [-2.3, 2.05, -5.6], 48, glide=30, push=0.0005, why="locked frame: the auctioneer under the board"),
        k(612, [0.0, 1.95, -2.2], [0.0, 1.2, 4.0], 58, cut=True, push=0.0005, why="cut to the crowd from the stage: the paddles going up, the back board counting; it lands on the total")],
  kicks=[[598, 0.3], [746, 0.6]],
  marks=[{"who": "auctioneer", "at": AUC, "view": "front", "pose": "gavel rhythm f565-640, strike f746", "expr": "stern -> smile"},
         {"who": "crowd", "at": CROWD[0], "view": "front", "pose": "all twelve at the crowd marks: paddles up and down in turn f640-690", "expr": "smile"}],
  subjects=[{"n": "board", "p": BOARD, "f": [565, 610]}, {"n": "auctioneer head", "p": HEAD(AUC, y0=SY), "f": [565, 610], "nofeet": True}, {"n": "board total", "p": BOARDB, "f": [715, 759]}],
  physics="none.", light_mood="bright.", sound="gavel cracks accelerating f565-640; a chime on 94 f598; paddle swishes; Kaching on 85 000 f746.",
  after="Board: TOTAL 85 000 EUR.")

EAS = SR["easel"]; PORT = SR["porter"]
scene(id="S05", hero=True, f=[760, 990], set="saleroom", light="day",
  vo="Ngôi sao là lá Dracaufeu, tên tiếng Pháp của Charizard. Giá ước tính: hai nghìn rưỡi đến ba nghìn euro.",
  gloss="The star was the Dracaufeu card, the French name for Charizard. Estimate: two and a half to three thousand euros.",
  spine=4, viewer="The porter sets a card on the brass easel; a spotlight snaps on; the lens pushes in until the real French Dracaufeu fills half the frame; pulling back, the board reads ESTIMATION 2 500 - 3 000 EUR.",
  **{"in": {"type": "glide", "from": "S04"}, "out": {"type": "glide", "to": "S06"}},
  build="the easel and plate, the spotlight (a warm cone of light from the ceiling: a soft glow card, no shadow), the real Dracaufeu in a top-loader.",
  blocking="Porter walks (side view) from porter_from to porter f760-772 holding the top-loader in both hands, sets it on the easel f772-779, steps back, front view. Auctioneer at auc.",
  action="f772-779 the card goes onto the easel lip; f779 ('Ngôi sao') the spotlight snaps on (sparkle at the card's corner, never over its face); f800-830 the push in; f830-890 the card fills ~50 % of the width, sharp ('Dracaufeu' f820, 'Charizard' f875); f892-926 pull back to the easel and board; f926 the board flips to ESTIMATION 2 500 - 3 000 EUR ('hai nghìn rưỡi' f926).",
  acting="Porter: careful, proud. Auctioneer: presenting with an open palm f785.",
  cams=[k(760, [-1.8, 1.75, 0.3], [-1.8, 1.55, -4.8], 52, push=0.0004, why="the easel, the porter walking in, the auctioneer"),
        k(800, [CARD[0] + 0.04, CARD[1] + 0.02, CARD[2] + 0.5], CARD, 30, glide=30, push=0.0006, why="the Dracaufeu, big and sharp"),
        k(892, [-1.9, 1.75, 0.6], [-1.9, 2.1, -5.6], 52, glide=32, push=0.0004, why="the easel under the board: ESTIMATION")],
  kicks=[[779, 0.3]],
  marks=[{"who": "porter", "at": PORT, "view": "side then front", "pose": "walks in from porter_from f760-772, sets the card f772-779, steps back", "expr": "neutral"},
         {"who": "auctioneer", "at": AUC, "view": "front", "pose": "open palm toward the easel f785-830", "expr": "smile"}],
  subjects=[{"n": "dracaufeu", "p": CARD, "f": [835, 888]}, {"n": "board", "p": BOARD, "f": [926, 989]}, {"n": "easel", "p": [EAS[0], SY + 1.0, EAS[1]], "f": [926, 989]}],
  physics="none.", light_mood="the spotlight warms the easel; everything else stays bright.", sound="a soft 'clunk' f779 and a sparkle chime; a gentle 'ooh' from the crowd f800; a board flip f926.",
  after="The Dracaufeu stays on the easel under the spotlight.")

RA, RB = SR["rivalA"], SR["rivalB"]
scene(id="S06", hero=True, f=[990, 1080], set="saleroom", light="day",
  vo="Người ta trả mười một nghìn chín trăm lẻ bốn.",
  gloss="Someone paid eleven thousand nine hundred and four.",
  spine=4, viewer="From the stage: the crowd, two bidders' paddles flying up in turn, and over their heads the back board racing up to 11 904 EUR; the gavel lands.",
  **{"in": {"type": "glide", "from": "S05"}, "out": {"type": "cut", "to": "S07"}},
  build="the crowd and the two rivals (paddles 12 and 48), the back board.",
  blocking="Rival A at rivalA, rival B at rivalB, front view (facing the stage); the crowd behind and beside them.",
  action="f995-1064 the paddles alternate: A f1000, B f1012, A f1024, B f1036, A f1046, B f1055, A f1062 (each up 8 f, down); the board races 3 000 -> 11 904 EUR; f1069 ('bốn') the gavel crack is heard and the board flashes ADJUGE 11 904 EUR; the crowd's jaws drop.",
  acting="Rivals: determined frowns. Crowd: shock on 1069.",
  cams=[k(990, [0.0, 1.95, -2.3], [0.0, 0.95, 4.0], 58, push=0.0006, punch=[0.003, 12], why="the duel and the board, from the stage")],
  kicks=[[1069, 0.8]],
  marks=[{"who": "rivalA", "at": RA, "view": "front", "pose": "paddle up f1000, f1024, f1046, f1062", "expr": "stern"},
         {"who": "rivalB", "at": RB, "view": "front", "pose": "paddle up f1012, f1036, f1055", "expr": "stern"},
         {"who": "crowd", "at": CROWD[0], "view": "front", "pose": "all twelve at the crowd marks: watching; shock f1069", "expr": "neutral -> shock"}],
  subjects=[{"n": "rivalA head", "p": HEAD(RA), "f": [990, 1079]}, {"n": "rivalB head", "p": HEAD(RB), "f": [990, 1079]}, {"n": "board back", "p": BOARDB, "f": [990, 1079]}],
  physics="none.", light_mood="bright.", sound="paddle swishes; the board ticking up; the gavel crack f1069 (Doge Bonk under it); a crowd gasp.",
  after="Board: ADJUGE 11 904 EUR.")

DB = SR["doubter"]
scene(id="S07", f=[1080, 1150], set="saleroom", light="day",
  vo="\"Bằng tiền mấy tấm bìa á?\"",
  gloss="\"For a few bits of cardboard?\"",
  spine=4, viewer="Hard cut: an old man in a red beret at the back holds up a flat brown sheet of cardboard, jaw dropped.",
  **{"in": {"type": "cut", "from": "S06"}, "out": {"type": "glide", "to": "S08"}},
  build="the doubter and a flat cardboard sheet 35 x 25 cm.",
  blocking="Doubter at doubter, front view; the sheet in his right hand.",
  action="f1080-1095 he lifts the sheet up beside his face ('tiền' f1106); f1106 jaw drop (gape 0.8); he waggles the sheet twice f1112-1130.",
  acting="Doubter: disbelief, jaw dropped (on the face, never past the chin).",
  cams=[k(1080, [0.0, 1.5, -1.5], [0.0, 0.85, 1.75], 40, push=0.0012, why="medium-wide on the doubter, from the stage")],
  kicks=[[1081, 0.5]],
  marks=[{"who": "doubter", "at": DB, "view": "front", "pose": "lifts the sheet f1080-1095, waggles f1112-1130", "expr": "shock, gape 0.8 from f1106"}],
  subjects=[{"n": "doubter head", "p": HEAD(DB), "f": [1080, 1149]}],
  physics="the sheet: kinematic in his hand.", light_mood="bright.", sound="Huh meme f1084.",
  after="Unchanged.")

scene(id="S08", f=[1150, 1235], set="saleroom", light="day",
  vo="Khoan, sao đắt gấp bốn lần dự đoán?",
  gloss="Wait, why four times the estimate?",
  spine=5, viewer="Maxime in the aisle holds up the open catalogue page (ESTIMATION 2 500 - 3 000 EUR) while the board over the crowd behind him reads 11  904 EUR; the lens moves from the page to the board and back.",
  **{"in": {"type": "glide", "from": "S07"}, "out": {"type": "dissolve", "to": "S09", "n": 6}},
  build="the catalogue (an open booklet 30 x 21 cm, the page: a photo of the Dracaufeu, ESTIMATION 2 500 - 3 000 EUR).",
  blocking="Maxime at max2 in the aisle, front view, the catalogue held up in both hands at the right of his face.",
  action="f1159 ('Khoan') he raises the catalogue; f1172-1196 the lens drifts up to the board (11 904); f1196 title x4 ('gấp bốn lần'); f1205-1235 back to his puzzled face beside the page.",
  acting="Maxime: puzzled, eyebrows up; blinks on each swap.",
  cams=[k(1150, [0.1, 1.5, -4.3], [0.0, 1.15, 3.0], 56, push=0.0003, punch=[0.002, 10], why="Maxime with the page, the board over the crowd behind him")],
  kicks=[[1159, 0.3]],
  marks=[{"who": "maxime", "at": MAX2, "view": "front", "pose": "holds the catalogue up f1159 on", "expr": "nervous (puzzled)"}],
  subjects=[{"n": "maxime head", "p": HEAD(MAX2), "f": [1150, 1234]}, {"n": "board back", "p": BOARDB, "f": [1150, 1234]}],
  physics="none.", light_mood="bright.", sound="a record-scratch-free 'hmm' (Suspicious sound) f1162.",
  after="Unchanged.")

EX = SR["expert"]; DZ = sum(SR["door"]) / 2
scene(id="S09", f=[1235, 1340], set="saleroom", light="day",
  vo="Bạn thấy đấy, giá ước tính chỉ là lời đoán trước khi vào phòng.",
  gloss="You see, an estimate is just a guess made before going into the room.",
  spine=5, viewer="Earlier that morning: the empty saleroom; the expert peers at the Dracaufeu through his loupe, shrugs; then the doors swing open.",
  **{"in": {"type": "dissolve", "n": 6, "from": "S08"}, "out": {"type": "glide", "to": "S10"}},
  build="the empty room (no crowd, the lots out, tags white), the expert with his loupe, the doors.",
  blocking="Expert at expert beside the easel, front view, the loupe in his right hand at the card.",
  action="f1240-1290 the loupe held to the card, he squints; f1296-1312 shrug (both arms up, palms out, 'lời đoán' f1301); f1305-1335 the lens turns to the doors in the x -6 wall; f1320-1334 both leaves swing in ('vào phòng' f1322), sunlight from the hall.",
  acting="Expert: serious squint, then a 'who knows' shrug.",
  cams=[k(1235, [-0.75, 1.75, -1.4], [-1.35, 1.5, -4.7], 48, push=0.0005, why="the expert and the card, before the sale"),
        k(1290, [1.2, 1.7, 0.2], [-6.0, 1.4, DZ], 46, glide=30, push=0.0006, why="turn to the doors as they open")],
  kicks=[],
  marks=[{"who": "expert", "at": EX, "view": "front", "pose": "loupe at the card f1240-1290, shrug f1296-1312", "expr": "stern -> smile_closed"}],
  subjects=[{"n": "expert head", "p": HEAD(EX, y0=SY), "f": [1235, 1296], "nofeet": True}, {"n": "doors", "p": [-6.0, 1.35, DZ], "f": [1335, 1339]}],
  physics="the door leaves: hinged rotation 0 -> 80 deg f1318-1330, a small overshoot and settle.", light_mood="clean morning daylight.", sound="room tone; a loupe 'tink' f1242; door creak and thud f1318-1330.",
  after="Doors open for S10.")

FA, FB = SR["faceA"], SR["faceB"]
scene(id="S10", hero=True, f=[1340, 1452], set="saleroom", light="day",
  vo="Giá thật được quyết định khi trong phòng có hai người cùng không chịu thua.",
  gloss="The real price is decided when, in the room, two people both refuse to lose.",
  spine=5, viewer="The two rivals face each other across the aisle, paddles going up in turn, sweat flying, the board behind them climbing; neither lowers his paddle.",
  **{"in": {"type": "glide", "from": "S09"}, "out": {"type": "dissolve", "to": "S11", "n": 6}},
  build="the two rivals in profile across the aisle, the crowd behind, the back board.",
  blocking="Rival A at faceA, side view facing +x; rival B at faceB, side view facing -x; the crowd at its marks, front view.",
  action="f1343-1443 the board climbs 3 000 -> 11 904; paddles: A f1369, B f1391, A f1409, B f1429 (each stays up: by f1429 both are up); f1436 ('chịu thua') sweat drops fly off both brows; held to the end, both paddles up.",
  acting="Both: gritted teeth, stubborn frowns.",
  cams=[k(1340, [0.0, 1.85, -2.4], [0.0, 0.95, 4.0], 56, glide=28, push=0.0006, why="the duel in profile under the board, from the stage")],
  kicks=[[1429, 0.3]],
  marks=[{"who": "rivalA", "at": FA, "view": "side +x", "pose": "paddle up f1369 and f1409 (stays)", "expr": "stern"},
         {"who": "rivalB", "at": FB, "view": "side -x", "pose": "paddle up f1391 and f1429 (stays)", "expr": "stern"}],
  subjects=[{"n": "rivalA head", "p": HEAD(FA), "f": [1370, 1451]}, {"n": "rivalB head", "p": HEAD(FB), "f": [1370, 1451]}, {"n": "board back", "p": BOARDB, "f": [1370, 1451]}],
  physics="sweat drops: two small arcs (g 9.8) f1436-1450.", light_mood="bright; a touch warmer.", sound="paddle swishes; tension pizzicato; a 'ding' each board step.",
  after="Both paddles stay up.")

BOY, GIRL = KT["boy"], KT["girl"]; PL = [KT["plate"][0], KT["top"] + 0.03, KT["plate"][1]]
scene(id="S11", f=[1452, 1610], set="kitchen", light="day",
  vo="Giống mấy đứa trẻ giành miếng bánh cuối cùng: miếng bánh vẫn vậy, nhưng càng giành nó càng quý.",
  gloss="Like kids fighting over the last piece of cake: the cake is the same, but the more they fight, the more precious it gets.",
  spine=5, viewer="A sunny kitchen: two kids each hold a side of the plate with the last slice and tug it back and forth; the little price flag in the cake goes 1 EUR, 2 EUR, 5 EUR, 10 EUR, while the cake stays exactly the same.",
  **{"in": {"type": "dissolve", "n": 6, "from": "S10"}, "out": {"type": "dissolve", "to": "S12", "n": 6}},
  build="the kitchen, the counter, the plate, the cake, the flag.",
  blocking="Boy at boy, girl at girl, front view, each with one hand on the plate's rim.",
  action="f1460 both grab the rim; tugs (the plate slides 10 cm, 8 f each): toward the boy f1490 ('giành'), toward the girl f1530, toward the boy f1566 ('giành' f1569); the flag redraws 2 EUR at f1492, 5 EUR at f1532, 10 EUR at f1569; f1515-1550 close on the cake and flag ('miếng bánh vẫn vậy'); back wide f1555.",
  acting="Kids: determined pouts, then glaring at each other.",
  cams=[kf(1452, head(BOY, KID_H) + head(GIRL, KID_H) + [[BOY[0] - 0.3, 0.9, BOY[1]], [GIRL[0] + 0.3, 0.9, GIRL[1]], [PL[0], PL[1], PL[2] + 0.25], [PL[0], 0.45, 0.32]], az=0, el=-8, fov=40, push=0.0005, why="the two kids at the counter, the plate between their hands"),
        k(1512, [PL[0] + 0.08, PL[1] + 0.22, PL[2] + 0.66], [PL[0] + 0.03, PL[1] + 0.09, PL[2]], 34, glide=20, push=0.0008, why="the cake: unchanged; the flag climbing"),
        kf(1552, head(BOY, KID_H) + head(GIRL, KID_H) + [[BOY[0] - 0.3, 0.9, BOY[1]], [GIRL[0] + 0.3, 0.9, GIRL[1]], [PL[0], PL[1], PL[2] + 0.25], [PL[0], 0.45, 0.32]], az=0, el=-8, fov=40, glide=18, push=0.0005, why="back for the last tug")],
  kicks=[[1490, 0.3], [1530, 0.3], [1566, 0.3]],
  marks=[{"who": "boy", "at": BOY, "view": "front", "pose": "hand on the rim, pulls f1490 and f1566", "expr": "stern"},
         {"who": "girl", "at": GIRL, "view": "front", "pose": "hand on the rim, pulls f1530", "expr": "stern"}],
  subjects=[{"n": "boy head", "p": HEAD(BOY, KID_H), "f": [1452, 1510], "nofeet": True}, {"n": "girl head", "p": HEAD(GIRL, KID_H), "f": [1452, 1510], "nofeet": True}, {"n": "cake", "p": PL, "f": [1530, 1550]}],
  physics="the plate slides kinematically on the counter (ease in/out 8 f); the cake rides on it.", light_mood="bright kitchen daylight.", sound="plate scrapes on each tug; a coin chink as the flag changes; playful pizzicato.",
  after="End of the analogy.")

A2 = ST["auc"]; NB = ST["board"]
scene(id="S12", f=[1610, 1785], set="street", light="golden",
  vo="Nhà đấu giá tự hào gọi đó là kết quả tốt nhất từ trước tới nay ở Pháp cho một phiên như thế.",
  gloss="The auction house proudly called it the best result ever in France for a sale like that.",
  spine=6, viewer="Golden afternoon outside: the auctioneer pins a poster on the facade's notice board (94/94 LOTS VENDUS · 85 000 EUR · RECORD), puffs out his chest; the lens cranes up the facade to the sky.",
  **{"in": {"type": "dissolve", "n": 6, "from": "S11"}, "out": {"type": "dissolve", "to": "S13", "n": 10, "note": "golden flashback"}},
  build="the facade, the notice board, the poster (A3, white with a red band).",
  blocking="Auctioneer at auc2 beside the notice board, front view; the poster in his right hand.",
  action="f1625-1650 he lifts the poster to the board and presses it on (four pins pop in, f1650); f1658 ('tự hào') he steps back, chest out, thumbs in lapels; f1700-1780 crane up the facade past the lettering to the roofs and the golden sky.",
  acting="Auctioneer: beaming pride.",
  cams=[kf(1610, body(A2) + rect(NB, ST["board_size"][0], ST["board_size"][1], "x"), az=60, el=-3, fov=44, push=0.0005, why="the auctioneer and the notice board"),
        k(1700, [15.0, 2.3, 8.6], [6.4, 3.9, 1.6], 50, glide=56, push=0.0003, why="crane up the facade: the lettering, the roofs, the golden sky")],
  kicks=[[1650, 0.3]],
  marks=[{"who": "auctioneer", "at": A2, "view": "front", "pose": "pins the poster f1625-1650; chest out f1658", "expr": "grin"}],
  subjects=[{"n": "auctioneer head", "p": HEAD(A2), "f": [1610, 1700]}, {"n": "notice board", "p": NB, "f": [1650, 1700]}],
  physics="none.", light_mood="golden afternoon, the sun low behind the houses opposite, warm on the facade.", sound="street bed; pin pops f1650; a camera shutter f1660; the theme swells.",
  after="The poster stays on the board.")

KID = BR["kid"]; BIN = [BR["binder"][0], BR["top"] + 0.02, BR["binder"][1]]; BBOX = [BR["box"][0], BR["top"] + 0.06, BR["box"][1]]
scene(id="S13", f=[1785, 1945], set="bedroom", light="golden",
  vo="Cậu bé mười một tuổi ngày xưa chắc chỉ nghĩ mình đang gom mấy lá bài đẹp. Hóa ra,",
  gloss="The eleven-year-old boy back then probably thought he was just gathering some pretty cards. It turns out,",
  spine=6, viewer="A golden 1999 bedroom: the kid at his desk slides the Dracaufeu into his binder, admires it, then shuts the lid of his shoebox MAXIME 11 ANS.",
  **{"in": {"type": "dissolve", "n": 10, "from": "S12"}, "out": {"type": "dissolve", "to": "S14", "n": 8, "note": "the box lid matches the box lid"}},
  build="the bedroom, the binder with real French scans, the shoebox and lid, the Dracaufeu in his hand.",
  blocking="Kid at kid behind the desk, front view.",
  action="f1800-1835 he holds the Dracaufeu up and looks at it, smile; f1840-1862 he slides it into the binder's middle pocket ('gom' f1876); f1897 ('đẹp') a happy grin, a pat on the page; f1905-1918 both hands set the lid on the box ('Hóa ra' f1916, lid down f1918); f1918-1945 slow push on the box.",
  acting="Kid: wide-eyed delight, then a content smile.",
  cams=[kf(1785, body(KID, h=KID_H) + [[BIN[0] - 0.23, BIN[1], BIN[2] + 0.15], [BBOX[0] + 0.17, BBOX[1], BBOX[2]]], az=-8, el=-8, fov=44, push=0.0006, why="the kid at his desk, golden"),
        kf(1880, [[BIN[0] - 0.23, BIN[1], BIN[2] + 0.15], [BIN[0] - 0.23, BIN[1], BIN[2] - 0.15], [BBOX[0] + 0.19, BBOX[1] + 0.08, BBOX[2]], [BBOX[0] + 0.19, BBOX[1] - 0.06, BBOX[2] + 0.1]], az=-8, el=-28, fov=38, margin=8.0, glide=30, push=0.0005, why="the binder and the box")],
  kicks=[[1918, 0.3]],
  marks=[{"who": "kid", "at": KID, "view": "front", "pose": "holds the card up f1800-1835, slides it in f1840-1862, pats f1897, lid on f1905-1918", "expr": "shock (wonder) -> grin"}],
  subjects=[{"n": "kid head", "p": HEAD(KID, KID_H), "f": [1785, 1875]}, {"n": "box", "p": BBOX, "f": [1900, 1944]}],
  physics="the card: kinematic in his hand; the lid: kinematic.", light_mood="golden-amber flashback, warm low sun through the window.", sound="a soft music-box version of the theme; card slide f1850; lid 'tup' f1918.",
  after="The box shut.")

scene(id="S14", hero=True, f=[1945, 2010], set="saleroom", light="day",
  vo="cậu đang để dành cho chính mình.",
  gloss="he was saving for himself.",
  spine=6, viewer="The same box, 22 years older, on the lot table: grown Maxime lays a fat bank envelope in it, shuts the lid and winks.",
  **{"in": {"type": "dissolve", "n": 8, "from": "S13"}, "out": {"type": "end"}},
  build="the empty saleroom after the sale (all tags VENDU), the box with the envelope.",
  blocking="Maxime at max behind the table, front view.",
  action="f1945-1960 his hands lay the envelope in the open box; f1960-1968 he sets the lid on ('chính mình' f1970); f1975 wink and grin; hold to the end.",
  acting="Maxime: a quiet, satisfied grin; the wink.",
  cams=[k(1945, [-2.95, 1.8, -0.7], [-3.3, 1.2, -3.0], 44, push=0.0008, why="Maxime and the box, matching the bedroom framing")],
  kicks=[[1968, 0.3]],
  marks=[{"who": "maxime", "at": MAX, "view": "front", "pose": "envelope in f1945-1960, lid on f1960-1968, wink f1975", "expr": "smile -> grin (wink)"}],
  subjects=[{"n": "maxime head", "p": HEAD(MAX), "f": [1945, 2009], "nofeet": True}],
  physics="the lid: kinematic.", light_mood="warm bright interior, late sun through the windows.", sound="lid 'tup' f1968; Realization Sound sting f1975; the theme's last chord.",
  after="End.")

for sc in SC:
    extra = []
    for sj in sc.get("subjects", []):
        if sj["n"].endswith("head") and not sj.get("nofeet"):
            p = sj["p"]; extra.append({"n": sj["n"].replace("head", "feet"), "p": [p[0], 0.02, p[2]], "f": sj["f"]})
    sc.setdefault("subjects", []).extend(extra)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "plan.json")
json.dump(P, open(out, "w"), ensure_ascii=False, indent=1)
print("wrote", out, len(SC), "scenes")
