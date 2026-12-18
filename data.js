// =============================================================
// Mysterious Wedding — 4×4 v1 content
// Generated from Mysterious-Wedding-4x4-v1/card-data.json and
// "Cards & Layouts (4×4 v1)". Edit text here if the cards change.
// =============================================================

const KINGDOMS = {
  A: { zh: "猫国", en: "Cat Kingdom", short: "Cat" },
  B: { zh: "狗国", en: "Dog Kingdom", short: "Dog" },
  N: { zh: "中立", en: "Neutral", short: "N" },
};

const QUIRKS = {
  loud: { zh: "大嗓门", en: "Loud voice" },
  song: { zh: "随时高歌", en: "Bursts into song" },
  food: { zh: "偷偷打包", en: "Sneaks food home" },
  taster: { zh: "自带试毒员", en: "Brings a food taster" },
  armor: { zh: "盔甲响个不停", en: "Clanking armor" },
  medals: { zh: "衣服挂满勋章", en: "Covered in medals" },
  goose: { zh: "带鹅赴宴", en: "Brings a goose" },
  portrait: { zh: "携带祖先画像", en: "Carries an ancestor portrait" },
  clap: { zh: "鼓掌停不下来", en: "Can't stop clapping" },
  napkins: { zh: "收集餐巾", en: "Collects napkins" },
  labels: { zh: "给物品贴姓名", en: "Labels belongings" },
  scale: { zh: "随身带秤", en: "Carries a scale" },
  whisper: { zh: "只说悄悄话", en: "Only whispers" },
};

const OBJECTS = {
  bar:   { zh: "酒台", en: "Bar" },
  head:  { zh: "主桌", en: "Head Table" },
  music: { zh: "乐师台", en: "Music Stand" },
  flagA: { zh: "猫国国旗", en: "Cat Kingdom Flag" },
  flagB: { zh: "狗国国旗", en: "Dog Kingdom Flag" },
};

// 4×4 venues (row-major). obj = object cell, seat = seat number. One is drawn by lot.
const COLS = 4;
const VENUES = [
  { id: "meadow", name: { zh: "草地婚礼", en: "Meadow Wedding" }, board: "images/boards/board-meadow",
    note: { zh: "开阔大厅，物件散在四周。主桌挨着 4 个座位，其他物件各挨 2 个。", en: "Open hall with objects around the edges. Head Table touches 4 seats; every other object touches 2." },
    layout: ["bar", 1, 2, "music",   3, "head", 4, 5,   6, 7, 8, 9,   "flagA", 10, 11, "flagB"] },
  { id: "desert", name: { zh: "沙漠婚礼", en: "Desert Oasis Wedding" }, board: "images/boards/board-desert",
    note: { zh: "乐师台和主桌在上方组成舞台。主桌挨着 3 个座位，其他物件各挨 2 个。", en: "The Music Stand and Head Table form a stage at the top. Head Table touches 3 seats; every other object touches 2." },
    layout: ["bar", 1, "music", 2,   3, 4, "head", 5,   6, 7, 8, 9,   "flagA", 10, 11, "flagB"] },
  { id: "snow", name: { zh: "雪山婚礼", en: "Snowy Mountain Wedding" }, board: "images/boards/board-snow",
    note: { zh: "一排物件把大厅分成上面一排和下面两排。每个物件都挨着 2 个座位。", en: "A row of objects splits the hall into one row above and two rows below. Every object touches 2 seats." },
    layout: [1, 2, 3, 4,   "flagA", "head", "music", "flagB",   5, 6, 7, 8,   "bar", 9, 10, 11] },
];

// Stage track printed on every board: Opening → 1–5 → Final check
// Each stage: name, short tag (shown on the stage track), special rule, and the exact
// order of actions for that stage. Step keys: peek, reveal, reveal2, swap, swapFree,
// resolve, noSwap, toast, farewell.
const STAGES = [
  { zh: "入席", en: "Seating", key: "seating", reveals: 2, swaps: 2,
    tag: { zh: "翻2 · 换2 · 免费", en: "Reveal 2 · Swap 2 free" },
    rule: { zh: "宾客刚到，互相介绍：翻开 2 张秘密。大家还在找座位：先换 2 次座再结算，这两次都不加不高兴。", en: "Guests are arriving and introducing themselves: reveal 2 secrets. Everyone is still finding seats: swap twice before the resolve, and neither swap gives Unhappiness." },
    diff: { zh: "和平时不同：换座挪到结算前面，换 2 次，而且免费。刚翻出的 ✕ 可以马上躲开。", en: "Different from usual: the swaps come before the resolve — two of them, and free. You can dodge a freshly revealed ✕." },
    steps: ["peek", "reveal2", "swapFree2", "resolve"] },
  { zh: "致辞", en: "Speeches", key: "speeches", reveals: 1, swaps: 0,
    tag: { zh: "翻1 · 不能换座", en: "Reveal 1 · No swap" },
    rule: { zh: "致辞时全场安静坐着：只翻 1 张秘密，本环节不换座。作为补偿，可以免费打听 1 张秘密。", en: "Everyone sits quietly through the speeches: reveal only 1 secret and no swap this stage. Instead, one gossip is free." },
    diff: { zh: "和平时不同：这一环节完全不能换座，结算完直接进入下一环节；但可以免费打听 1 次。", en: "Different from usual: no swap at all — after the resolve you go straight on. But one gossip is free." },
    steps: ["peekFree", "reveal", "resolve", "noSwap"] },
  { zh: "祝酒", en: "Toasts", key: "toasts", reveals: 2, swaps: 2,
    tag: { zh: "翻2 · 换2 · 敬酒", en: "Reveal 2 · Swap 2 · Toast" },
    rule: { zh: "大家起身碰杯、走来走去：翻开 2 张秘密，可以换 2 次座（每次对调的两位都 +1 不高兴）。换完后可以敬酒：每花 1 点好感，让一位宾客去掉 1 个不高兴。", en: "Everyone gets up to clink glasses: reveal 2 secrets and swap twice (both swapped guests +1 Unhappiness). Then toast: each 1 Happiness removes 1 Unhappiness from a guest." },
    diff: { zh: "和平时不同：要换 2 次座，换完还有一步“敬酒”，可以用好感给宾客消不高兴。", en: "Different from usual: two swaps, then a Toast step where Happiness removes Unhappiness." },
    steps: ["peek", "reveal2", "resolve", "swap2", "toast"] },
  { zh: "开席", en: "Banquet", key: "banquet", reveals: 2, swaps: 1,
    tag: { zh: "翻2 · 只换1", en: "Reveal 2 · Swap 1" },
    rule: { zh: "吃上饭话就多了：翻开 2 张秘密。但大家端着盘子坐定，很难挪动：只能换 1 次座。", en: "Food loosens tongues: reveal 2 secrets. But everyone is seated with full plates: only 1 swap." },
    diff: { zh: "和平时不同：翻 2 张，却只能换 1 次座——知道得多，能动的少。", en: "Different from usual: 2 reveals but only 1 swap — you learn a lot but can fix little." },
    steps: ["peek", "reveal2", "resolve", "swap"] },
  { zh: "送客", en: "Farewell", key: "farewell", reveals: 1, swaps: 2,
    tag: { zh: "换2 · 最后全翻开", en: "Swap 2 · All revealed" },
    rule: { zh: "宾客起身告别：翻 1 张秘密，可以换 2 次座（最后的调整机会）。最终结算前，剩下的秘密全部翻开——临别真心话。", en: "Guests rise to say goodbye: reveal 1 secret and swap twice (your last adjustments). Before the final check, every remaining secret is revealed — parting words." },
    diff: { zh: "和平时不同：最后 2 次换座；换完后剩下的秘密全部翻开再做最终结算——用打听到的信息提前排好。", en: "Different from usual: your last 2 swaps; afterwards every remaining secret is revealed before the final check — use what you've gossiped." },
    steps: ["peek", "reveal", "resolve", "swap2", "farewell"] },
];
const STEP_NAMES = {
  peek:      { zh: "打听（可选，花 1 点好感）", en: "Gossip (optional, 1 Happiness)" },
  peekFree:  { zh: "打听（可选，第 1 次免费）", en: "Gossip (optional, first one free)" },
  reveal:    { zh: "翻开 1 张秘密", en: "Reveal 1 secret" },
  reveal2:   { zh: "翻开 2 张秘密", en: "Reveal 2 secrets" },
  swap:      { zh: "换座 1 次（必须，对调的两位都 +1 不高兴）", en: "Swap once (required, both guests +1 Unhappiness)" },
  swap2:     { zh: "换座 2 次（必须，每次对调的两位都 +1 不高兴）", en: "Swap twice (required, both guests +1 Unhappiness each time)" },
  swapFree2: { zh: "换座 2 次（必须，不加不高兴）", en: "Swap twice (required, no Unhappiness)" },
  resolve:   { zh: "结算：喜欢 → 不高兴 → 讨厌", en: "Resolve: Likes → Unhappiness → Dislikes" },
  noSwap:    { zh: "不换座，直接进入下一环节", en: "No swap — on to the next stage" },
  toast:     { zh: "敬酒（可选，1 点好感 = −1 不高兴）", en: "Toast (optional, 1 Happiness = −1 Unhappiness)" },
  farewell:  { zh: "剩下的秘密全部翻开 → 最终结算", en: "All remaining secrets revealed → final check" },
};

const GUESTS = [
  {"id": "01", "k": "A", "name": {"en": "The Court Bard", "zh": "宫廷诗人"}, "quirks": ["loud", "song"], "flavor": {"zh": "坚信诗念得越响越好，还带来了一首四十七节的贺诗。", "en": "Believes a poem is only as good as it is loud — and has brought a 47-verse wedding ode."}},
  {"id": "02", "k": "A", "name": {"en": "The Laden Count", "zh": "满载伯爵"}, "quirks": ["food", "taster"], "flavor": {"zh": "每道菜先让试毒员尝一口，再把剩下的装进餐盒。", "en": "Has the taster try every dish first, then packs the rest to take home."}},
  {"id": "03", "k": "A", "name": {"en": "The Honored Knight", "zh": "荣誉骑士"}, "quirks": ["armor", "medals"], "flavor": {"zh": "穿着全套盔甲，挂着一生的荣誉，每动一下都像餐具柜倒了。", "en": "Wears full armor and a lifetime of honors. Every move sounds like a cupboard of dishes falling over."}},
  {"id": "04", "k": "A", "name": {"en": "The Goose Envoy", "zh": "携鹅使节"}, "quirks": ["goose"], "flavor": {"zh": "坚称这只鹅是自己的外交顾问，必须一起入席。", "en": "Insists the goose is a diplomatic advisor and must have a seat."}},
  {"id": "05", "k": "B", "name": {"en": "The Dutiful Duke", "zh": "孝顺公爵"}, "quirks": ["portrait"], "flavor": {"zh": "每次发言前都要把画像举起来，征求祖先意见。", "en": "Holds up the portrait before every remark to ask the ancestors' opinion."}},
  {"id": "06", "k": "B", "name": {"en": "The Enthusiastic Lady", "zh": "热情夫人"}, "quirks": ["clap"], "flavor": {"zh": "任何致辞都热烈鼓掌，包括“请停止鼓掌”。", "en": "Applauds every speech wildly — including 'Please stop clapping.'"}},
  {"id": "07", "k": "B", "name": {"en": "The Impromptu Singer", "zh": "即兴歌者"}, "quirks": ["song"], "flavor": {"zh": "说着说着就唱起来，还要求别人接唱。", "en": "Breaks into song mid-sentence and expects everyone to join in."}},
  {"id": "08", "k": "B", "name": {"en": "The Napkin Viscount", "zh": "餐巾子爵"}, "quirks": ["napkins", "food"], "flavor": {"zh": "每场宴会都要带走一张餐巾，里面顺便包几块点心。", "en": "Takes a napkin home from every banquet — with a few pastries wrapped inside."}},
  {"id": "09", "k": "B", "name": {"en": "The Registrar", "zh": "登记官"}, "quirks": ["labels", "scale"], "flavor": {"zh": "什么都要贴名字、称重量。没写名字的东西，就不属于任何人。", "en": "Labels and weighs everything. Anything without a name on it belongs to nobody."}},
  {"id": "10", "k": "N", "name": {"en": "The Fair Minister", "zh": "公平大臣"}, "quirks": ["scale"], "flavor": {"zh": "坚持两国宾客分到的蛋糕必须一样重，少一克都可能有政治含义。", "en": "Insists both kingdoms get cake of exactly equal weight. One gram less could be political."}},
  {"id": "11", "k": "A", "name": {"en": "The Whispering Countess", "zh": "耳语女伯爵"}, "quirks": ["whisper", "clap"], "flavor": {"zh": "只能说悄悄话，所以全靠鼓掌表态：掌声越响，越不满意。", "en": "Can only whisper, so she speaks through applause — the louder, the less pleased."}},
];

// 39 secret cards (19 ♥ / 20 ✕). img = finished card front (text only).
const SECRETS = [
  {"n": 1, "type": "like", "target": {"kind": "obj", "id": "music"}, "rule": {"en": "LIKES: Music Stand", "zh": "喜欢：乐师台"}, "flavor": {"zh": "想坐近一点，好第一个点歌。", "en": "Wants to sit close so they can request the first song."}, "img": "images/cards/secret-like-music-stand"},
  {"n": 2, "type": "like", "target": {"kind": "obj", "id": "flagA"}, "rule": {"en": "LIKES: Cat Kingdom Flag", "zh": "喜欢：猫国国旗"}, "flavor": {"zh": "猫国国旗正好能挡住自己偷吃的样子。", "en": "The Cat Kingdom flag is perfect cover for sneaking snacks."}, "img": "images/cards/secret-like-cat-kingdom-flag"},
  {"n": 3, "type": "like", "target": {"kind": "obj", "id": "flagB"}, "rule": {"en": "LIKES: Dog Kingdom Flag", "zh": "喜欢：狗国国旗"}, "flavor": {"zh": "想让大家看到自己和狗国关系很好。", "en": "Wants everyone to see how close they are to the Dog Kingdom."}, "img": "images/cards/secret-like-dog-kingdom-flag"},
  {"n": 4, "type": "like", "target": {"kind": "quirk", "id": "loud"}, "rule": {"en": "LIKES: Loud voice", "zh": "喜欢：大嗓门的人"}, "flavor": {"zh": "耳朵不太好，只听得见大嗓门。", "en": "A bit hard of hearing — only loud voices get through."}, "img": "images/cards/secret-like-loud-voice"},
  {"n": 5, "type": "like", "target": {"kind": "quirk", "id": "whisper"}, "rule": {"en": "LIKES: Only whispers", "zh": "喜欢：只说悄悄话的人"}, "flavor": {"zh": "最爱听八卦，凑近一点就能听到。", "en": "Loves gossip — sit close and you hear everything."}, "img": "images/cards/secret-like-only-whispers"},
  {"n": 6, "type": "like", "target": {"kind": "quirk", "id": "napkins"}, "rule": {"en": "LIKES: Collects napkins", "zh": "喜欢：收集餐巾的人"}, "flavor": {"zh": "想找人交换一张限量版宴会餐巾。", "en": "Hoping to trade for a limited-edition banquet napkin."}, "img": "images/cards/secret-like-collects-napkins"},
  {"n": 7, "type": "like", "target": {"kind": "quirk", "id": "labels"}, "rule": {"en": "LIKES: Labels belongings", "zh": "喜欢：给物品贴姓名的人"}, "flavor": {"zh": "想请人帮忙给贺礼贴上名字，免得被冒领。", "en": "Needs help labeling their gift so no one else takes credit."}, "img": "images/cards/secret-like-labels-belongings"},
  {"n": 8, "type": "like", "target": {"kind": "quirk", "id": "taster"}, "rule": {"en": "LIKES: Brings a food taster", "zh": "喜欢：自带试毒员的人"}, "flavor": {"zh": "想蹭对方的试毒员，免费尝遍每道菜。", "en": "Hopes to borrow the taster and sample every dish for free."}, "img": "images/cards/secret-like-brings-a-food-taster"},
  {"n": 9, "type": "like", "target": {"kind": "quirk", "id": "armor"}, "rule": {"en": "LIKES: Clanking armor", "zh": "喜欢：盔甲响个不停的人"}, "flavor": {"zh": "盔甲的声音正好能盖住自己打嗝。", "en": "The clanking covers up their hiccups nicely."}, "img": "images/cards/secret-like-clanking-armor"},
  {"n": 10, "type": "like", "target": {"kind": "quirk", "id": "scale"}, "rule": {"en": "LIKES: Carries a scale", "zh": "喜欢：随身带秤的人"}, "flavor": {"zh": "想称一称别人的贺礼，比自己的轻多少。", "en": "Wants to weigh everyone else's gifts against their own."}, "img": "images/cards/secret-like-carries-a-scale"},
  {"n": 11, "type": "dislike", "target": {"kind": "obj", "id": "music"}, "rule": {"en": "DISLIKES: Music Stand", "zh": "讨厌：乐师台"}, "flavor": {"zh": "坐得太近，一定会被拉去跳舞。", "en": "Sitting too close means getting dragged into a dance."}, "img": "images/cards/secret-dislike-music-stand"},
  {"n": 12, "type": "dislike", "target": {"kind": "obj", "id": "flagA"}, "rule": {"en": "DISLIKES: Cat Kingdom Flag", "zh": "讨厌：猫国国旗"}, "flavor": {"zh": "上次被猫国的旗杆砸到过头。", "en": "Was once hit on the head by a Cat Kingdom flagpole."}, "img": "images/cards/secret-dislike-cat-kingdom-flag"},
  {"n": 13, "type": "dislike", "target": {"kind": "obj", "id": "flagB"}, "rule": {"en": "DISLIKES: Dog Kingdom Flag", "zh": "讨厌：狗国国旗"}, "flavor": {"zh": "一刮风，狗国国旗就打到自己的脸。", "en": "Every breeze makes the Dog Kingdom flag slap their face."}, "img": "images/cards/secret-dislike-dog-kingdom-flag"},
  {"n": 14, "type": "dislike", "target": {"kind": "quirk", "id": "loud"}, "rule": {"en": "DISLIKES: Loud voice", "zh": "讨厌：大嗓门的人"}, "flavor": {"zh": "自己的秘密，上次就是被大嗓门喊出去的。", "en": "Their last secret was shouted across the room by a loud talker."}, "img": "images/cards/secret-dislike-loud-voice"},
  {"n": 15, "type": "dislike", "target": {"kind": "quirk", "id": "whisper"}, "rule": {"en": "DISLIKES: Only whispers", "zh": "讨厌：只说悄悄话的人"}, "flavor": {"zh": "上次凑过去听，结果被喷了一脸口水。", "en": "Leaned in to listen once and got a face full of spit."}, "img": "images/cards/secret-dislike-only-whispers"},
  {"n": 16, "type": "dislike", "target": {"kind": "quirk", "id": "napkins"}, "rule": {"en": "DISLIKES: Collects napkins", "zh": "讨厌：收集餐巾的人"}, "flavor": {"zh": "自己珍藏的绣花餐巾，就是在宴会上不见的。", "en": "Their treasured embroidered napkin vanished at a banquet."}, "img": "images/cards/secret-dislike-collects-napkins"},
  {"n": 17, "type": "dislike", "target": {"kind": "quirk", "id": "labels"}, "rule": {"en": "DISLIKES: Labels belongings", "zh": "讨厌：给物品贴姓名的人"}, "flavor": {"zh": "借出去的东西，回来时贴着别人的名字。", "en": "Lent something out once — it came back with someone else's name on it."}, "img": "images/cards/secret-dislike-labels-belongings"},
  {"n": 18, "type": "dislike", "target": {"kind": "quirk", "id": "scale"}, "rule": {"en": "DISLIKES: Carries a scale", "zh": "讨厌：随身带秤的人"}, "flavor": {"zh": "自己贺礼申报的重量，有一点水分。", "en": "Their gift's declared weight is… slightly exaggerated."}, "img": "images/cards/secret-dislike-carries-a-scale"},
  {"n": 19, "type": "dislike", "target": {"kind": "quirk", "id": "armor"}, "rule": {"en": "DISLIKES: Clanking armor", "zh": "讨厌：盔甲响个不停的人"}, "flavor": {"zh": "一听到金属声就以为开战，已经掏出投降书三次了。", "en": "Clanking metal means war. Has already drawn a surrender letter three times."}, "img": "images/cards/secret-dislike-clanking-armor"},
  {"n": 20, "type": "like", "target": {"kind": "obj", "id": "head"}, "rule": {"en": "LIKES: Head Table", "zh": "喜欢：主桌"}, "flavor": {"zh": "母亲以为自己在宫里身居要职，今天她也来了。", "en": "Mother thinks they're important at court — and Mother is here today."}, "img": "images/cards/secret-like-head-table"},
  {"n": 21, "type": "dislike", "target": {"kind": "obj", "id": "head"}, "rule": {"en": "DISLIKES: Head Table", "zh": "讨厌：主桌"}, "flavor": {"zh": "请病假来参加婚礼，批假的人就坐在主桌。", "en": "Called in sick to be here. Their boss is at the Head Table."}, "img": "images/cards/secret-dislike-head-table"},
  {"n": 22, "type": "like", "target": {"kind": "obj", "id": "bar"}, "rule": {"en": "LIKES: Bar", "zh": "喜欢：酒台"}, "flavor": {"zh": "把贺礼换成了一瓶酒，得在被发现前喝完。", "en": "Swapped the wedding gift for wine — must finish it before anyone sees the price tag."}, "img": "images/cards/secret-like-bar"},
  {"n": 23, "type": "dislike", "target": {"kind": "obj", "id": "bar"}, "rule": {"en": "DISLIKES: Bar", "zh": "讨厌：酒台"}, "flavor": {"zh": "上次喝多了，把国家机密当成谜语让大家猜。", "en": "Last time they drank too much, they turned state secrets into a guessing game."}, "img": "images/cards/secret-dislike-bar"},
  {"n": 24, "type": "like", "target": {"kind": "country", "id": "same"}, "rule": {"en": "LIKES: Same country", "zh": "喜欢：同国的人"}, "flavor": {"zh": "只会对方国家的一句“今天天气不错”，已经说了十一遍。", "en": "Has said 'Nice weather today' to the rival guests eleven times. It's all they know."}, "img": "images/cards/secret-like-same-country"},
  {"n": 25, "type": "dislike", "target": {"kind": "country", "id": "rival"}, "rule": {"en": "DISLIKES: Rival country", "zh": "讨厌：对方国家的人"}, "flavor": {"zh": "对方国家的人曾经纠正了自己一整晚的口音。", "en": "The rival kingdom once corrected their accent all night."}, "img": "images/cards/secret-dislike-rival-country"},
  {"n": 26, "type": "dislike", "target": {"kind": "country", "id": "same"}, "rule": {"en": "DISLIKES: Same country", "zh": "讨厌：同国的人"}, "flavor": {"zh": "自称出身名门，同乡一开口就会穿帮。", "en": "Claims to be from a great noble family. One word from a compatriot would ruin it."}, "img": "images/cards/secret-dislike-same-country"},
  {"n": 27, "type": "like", "target": {"kind": "quirk", "id": "song"}, "rule": {"en": "LIKES: Bursts into song", "zh": "喜欢：随时高歌的人"}, "flavor": {"zh": "想让别人唱出自己写的情诗，再替自己承担后果。", "en": "Wants someone else to sing their love poem — and take the consequences."}, "img": "images/cards/secret-like-bursts-into-song"},
  {"n": 28, "type": "dislike", "target": {"kind": "quirk", "id": "song"}, "rule": {"en": "DISLIKES: Bursts into song", "zh": "讨厌：随时高歌的人"}, "flavor": {"zh": "一听到熟悉的旋律就想接唱，却只记得第一句。", "en": "Can't resist joining a familiar tune — but only knows the first line."}, "img": "images/cards/secret-dislike-bursts-into-song"},
  {"n": 29, "type": "like", "target": {"kind": "quirk", "id": "food"}, "rule": {"en": "LIKES: Sneaks food home", "zh": "喜欢：偷偷打包的人"}, "flavor": {"zh": "想请对方帮忙把整层婚礼蛋糕带走。", "en": "Hopes they'll help smuggle out an entire tier of the wedding cake."}, "img": "images/cards/secret-like-sneaks-food-home"},
  {"n": 30, "type": "dislike", "target": {"kind": "quirk", "id": "food"}, "rule": {"en": "DISLIKES: Sneaks food home", "zh": "讨厌：偷偷打包的人"}, "flavor": {"zh": "只是离席跳了支舞，晚餐就被别人带回家了。", "en": "Left for one dance; their dinner went home with someone else."}, "img": "images/cards/secret-dislike-sneaks-food-home"},
  {"n": 31, "type": "dislike", "target": {"kind": "quirk", "id": "taster"}, "rule": {"en": "DISLIKES: Brings a food taster", "zh": "讨厌：自带试毒员的人"}, "flavor": {"zh": "试毒员说“再确认一下”，结果把整盘都吃完了。", "en": "'Just checking once more,' said the taster — and finished the whole plate."}, "img": "images/cards/secret-dislike-brings-a-food-taster"},
  {"n": 32, "type": "like", "target": {"kind": "quirk", "id": "medals"}, "rule": {"en": "LIKES: Covered in medals", "zh": "喜欢：衣服挂满勋章的人"}, "flavor": {"zh": "想找人欣赏自己“从未输过决斗”的勋章（其实从没决斗过）。", "en": "Wants someone to admire their 'Never Lost a Duel' medal. (Never fought one.)"}, "img": "images/cards/secret-like-covered-in-medals"},
  {"n": 33, "type": "dislike", "target": {"kind": "quirk", "id": "medals"}, "rule": {"en": "DISLIKES: Covered in medals", "zh": "讨厌：衣服挂满勋章的人"}, "flavor": {"zh": "自己最高的荣誉是“谢谢参与”。", "en": "Their highest honor reads 'Thanks for Participating.'"}, "img": "images/cards/secret-dislike-covered-in-medals"},
  {"n": 34, "type": "like", "target": {"kind": "quirk", "id": "goose"}, "rule": {"en": "LIKES: Brings a goose", "zh": "喜欢：带鹅赴宴的人"}, "flavor": {"zh": "坚信鹅能认出骗子，想请它看看自己的未婚夫。", "en": "Believes geese can spot liars — wants this one to meet their fiancé."}, "img": "images/cards/secret-like-brings-a-goose"},
  {"n": 35, "type": "dislike", "target": {"kind": "quirk", "id": "goose"}, "rule": {"en": "DISLIKES: Brings a goose", "zh": "讨厌：带鹅赴宴的人"}, "flavor": {"zh": "曾在战场上英勇撤退，追兵是一只鹅。", "en": "Once made a brave retreat from battle. The pursuer was a goose."}, "img": "images/cards/secret-dislike-brings-a-goose"},
  {"n": 36, "type": "like", "target": {"kind": "quirk", "id": "portrait"}, "rule": {"en": "LIKES: Carries an ancestor portrait", "zh": "喜欢：携带祖先画像的人"}, "flavor": {"zh": "画里的长辈，从不拿别人家的孩子来比较。", "en": "Painted elders never compare you to other people's children."}, "img": "images/cards/secret-like-carries-an-ancestor-portrait"},
  {"n": 37, "type": "dislike", "target": {"kind": "quirk", "id": "portrait"}, "rule": {"en": "DISLIKES: Carries an ancestor portrait", "zh": "讨厌：携带祖先画像的人"}, "flavor": {"zh": "上次座位不够，主人把椅子让给了一幅画像。", "en": "Last time there weren't enough chairs, the host gave the seat to a portrait."}, "img": "images/cards/secret-dislike-carries-an-ancestor-portrait"},
  {"n": 38, "type": "like", "target": {"kind": "quirk", "id": "clap"}, "rule": {"en": "LIKES: Can't stop clapping", "zh": "喜欢：鼓掌停不下来的人"}, "flavor": {"zh": "准备了一篇很长的致辞，需要有人带头鼓掌。", "en": "Has a very long speech ready and needs someone to start the applause."}, "img": "images/cards/secret-like-can-t-stop-clapping"},
  {"n": 39, "type": "dislike", "target": {"kind": "quirk", "id": "clap"}, "rule": {"en": "DISLIKES: Can't stop clapping", "zh": "讨厌：鼓掌停不下来的人"}, "flavor": {"zh": "曾以为掌声是在欢迎自己，其实大家正在离场。", "en": "Once took the applause as a welcome — everyone was actually leaving."}, "img": "images/cards/secret-dislike-can-t-stop-clapping"},
];

const STORY = {
  img: "images/ui/story-card",
  title: { zh: "猫国与狗国联合公告", en: "JOINT PROCLAMATION OF THE CAT KINGDOM AND THE DOG KINGDOM" },
  body: {
    zh: ["为终结两国数百年来的互相嫌弃，猫国公主殿下将与狗国王子殿下成婚，两国即日起结为姻亲。", "婚礼将于中立之地举行，地点以抽签决定。请两国贵宾准时入席。", "座位安排全权交由公主殿下的挚友负责。", "婚礼期间如发生三次风波，本公告自动作废，两国恢复互相嫌弃。", "附注：据宫廷可靠八卦，每位贵宾都藏着一个不便公开的喜好（♥）或厌恶（✕）。"],
    en: ["To end centuries of mutual disdain, Her Highness the Princess of the Cat Kingdom shall wed His Highness the Prince of the Dog Kingdom, uniting our two realms by marriage.", "The wedding shall be held on neutral ground, the venue to be chosen by lot. Distinguished guests of both kingdoms are requested to take their seats promptly.", "All seating arrangements are entrusted entirely to Her Highness's dearest friend.", "Should three scandals occur during the wedding, this proclamation shall be void, and both kingdoms shall resume their mutual disdain.", "Note: According to reliable court gossip, every guest hides one fondness (♥) or aversion (✕) they would rather not disclose."],
  },
};

// Tunable numbers (test variables)
const CONFIG = {
  rounds: STAGES.length, // 5 stages
  scandalLimit: 3,
  unhappyLimit: 3,
  peekCost: 1,
  stageRules: true, // false = every stage plays the same (old rules)
  resolveDelay: 1100, // ms between resolve steps (animation speed; the Speed button changes it)
  revealHold: 3200,
  noticeHold: 5000,  // ms a pop-up notice (Unhappiness / Scandal + reason) stays on screen  // ms the revealed secret card stays on screen (click to skip)
};

// Image slots (no extension; .png/.jpg/.jpeg/.webp/.svg all work). Missing → text placeholder.
const IMAGE_SLOTS = {
  background:   "images/ui/background",
  logo:         "images/emblems/03-balance-scale-emblem",
  win:          "images/ui/win",
  lose:         "images/ui/lose",
  story:        STORY.img,
  emblem_A:     "images/emblems/01-cat-kingdom-emblem",
  emblem_B:     "images/emblems/02-dog-kingdom-emblem",
  emblem_N:     "images/emblems/03-balance-scale-emblem",
  back_like:    "images/secrets/secret-back-heart",
  back_dislike: "images/secrets/secret-back-cross",
  back_blank:   "images/secrets/secret-back-blank",
};
VENUES.forEach((v) => (IMAGE_SLOTS["board_" + v.id] = v.board));
GUESTS.forEach((g) => {
  IMAGE_SLOTS["guest_" + g.id] = "images/guest_art/guest-" + g.id; // picture only, for the board
  IMAGE_SLOTS["card_" + g.id] = "images/cards/guest-" + g.id;      // finished card, for details
});
SECRETS.forEach((s) => (IMAGE_SLOTS["secret_" + s.n] = s.img));
