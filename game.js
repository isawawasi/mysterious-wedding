// =============================================================
// Mysterious Wedding — digital prototype
// Rules: 4×4 v1 (11 guests, 39 secrets, 3 venues, 5 stages)
// =============================================================

// ---------- i18n ----------
let LANG = "en"; // default language (the 中文 button switches)
const T = {
  title: { zh: "神秘婚礼 Mysterious Wedding", en: "Mysterious Wedding" },
  subtitle: { zh: "你是公主的闺蜜兼婚礼策划 · 别让婚礼变成外交事件", en: "You are the princess's best friend and wedding planner. Keep the peace." },
  roundTrack: { zh: "环节", en: "Stages" },
  scandalTrack: { zh: "风波", en: "Scandals" },
  happyTokens: { zh: "好感", en: "Happiness" },
  rules: { zh: "规则", en: "Rules" },
  howto: { zh: "怎么玩", en: "How to play" },
  restart: { zh: "重新开始", en: "Restart" },
  trayTitle: { zh: "等待入座的宾客（点击宾客，再点击座位）", en: "Guests waiting to be seated (click a guest, then a seat)" },
  log: { zh: "婚礼记录", en: "Event log" },
  seat: { zh: "座位", en: "Seat" },
  object: { zh: "物件 · 不能坐人", en: "Object · no seat" },
  quirks: { zh: "怪癖", en: "Quirks" },
  secret: { zh: "秘密", en: "Secret" },
  like: { zh: "喜欢", en: "LIKE" },
  dislike: { zh: "讨厌", en: "DISLIKE" },
  hidden: { zh: "未公开", en: "Hidden" },
  peeked: { zh: "已偷看", en: "Peeked" },
  noEffect: { zh: "无效果", en: "No effect" },
  unhappy: { zh: "不高兴", en: "Unhappiness" },
  end: { zh: "最终结算", en: "Final check" },
  imgPh: { zh: "图片占位", en: "Image" },

  // phases
  ph_setup_t: { zh: "准备：安排座位", en: "Setup: seat the guests" },
  ph_setup: { zh: "场地已抽签决定：<b>{v}</b>。秘密卡已随机发好，你只能看到背面的 ♥ / ✕。参考怪癖、国籍、♥ / ✕ 和物件位置，把 11 位宾客排进座位 1–11。点击宾客选中，再点击座位放下；点击两位已入座的宾客可对调。", en: "The venue was chosen at random: <b>{v}</b>. Secrets are dealt; you only see ♥ / ✕ on the backs. Using quirks, nationality, ♥ / ✕ and object positions, seat all 11 guests in seats 1–11. Click a guest, then a seat. Click two seated guests to swap them." },
  venuePick: { zh: "试玩用：换场地", en: "Playtest: change venue" },
  b_redraw: { zh: "重新抽签", en: "Draw again" },
  b_story: { zh: "公告", en: "Proclamation" },
  b_storyGo: { zh: "接受委托，开始安排座位", en: "Accept and start seating" },
  opening: { zh: "开场", en: "Opening" },
  ph_reveal_t: { zh: "环节 {r}「{s}」· 翻牌", en: "Stage {r}: {s} · Reveal" },
  ph_reveal: { zh: "选择一位秘密还没公开的宾客，点击翻开这位宾客的秘密卡（必须）。翻牌前，可以花 1 点“好感”打听（偷看）一张秘密。", en: "Click a guest whose secret is hidden to reveal it (required). Before that, you may spend 1 Happiness to gossip (peek) at a hidden secret." },
  ph_peek_t: { zh: "打听中…", en: "Gossiping…" },
  ph_peek: { zh: "点击一位秘密未公开、也还没打听过的宾客，偷看这张秘密。偷看不算翻开，也不生效。", en: "Click a guest whose secret is hidden and not yet peeked at. Peeking is not revealing and has no effect." },
  ph_resolve_t: { zh: "结算中…", en: "Resolving…" },
  ph_resolve: { zh: "喜欢 → 不高兴 → 讨厌", en: "Likes → Unhappiness → Dislikes" },
  ph_swap_t: { zh: "环节 {r}「{s}」· 换座（必须）", en: "Stage {r}: {s} · Swap (required)" },
  ph_swap: { zh: "必须对调座位。先点击一位宾客，再点击要和这位对调的宾客，然后确认。<b>两位宾客都 +1 个“不高兴”</b>。新座位要到下一次结算才检查。", en: "You must swap. Click one guest, then the guest they trade seats with, then confirm. <b>Both guests gain 1 Unhappiness.</b> New seats are checked at the next resolve." },
  ph_swapFree: { zh: "入席时大家还在找座位：对调两位宾客，谁都不加不高兴。本环节的换座都换完后才结算。", en: "Guests are still finding seats: swap two guests — nobody gains Unhappiness. The resolve comes after this stage's swaps." },
  ph_toast_t: { zh: "环节 {r}「{s}」· 敬酒（可选）", en: "Stage {r}: {s} · Toasts (optional)" },
  ph_toast: { zh: "点击一位有不高兴的宾客，向这位宾客敬酒：花 1 点好感，去掉 1 个不高兴。可以敬多杯，敬完点击继续。", en: "Click a guest with Unhappiness to toast them: spend 1 Happiness to remove 1 Unhappiness. Toast as often as you like, then continue." },
  revealMore: { zh: "本环节还要翻开 {n} 张秘密。", en: "Reveal {n} more secrets this stage." },
  ph_final_t: { zh: "最终结算", en: "Final resolve" },

  // buttons
  b_random: { zh: "随机就座", en: "Random seating" },
  b_clear: { zh: "全部撤下", en: "Unseat all" },
  b_confirm: { zh: "确认座位，开始婚礼", en: "Confirm seats & begin" },
  b_peek: { zh: "打听（花 {c} 点好感）", en: "Gossip (spend {c} Happiness)" },
  b_peekFree: { zh: "免费打听（致辞）", en: "Free gossip (Speeches)" },
  b_swap_more: { zh: "对调（这个环节还要再换 1 次）", en: "Swap (one more swap this stage)" },
  swapCount: { zh: "本环节第 {i} / {n} 次换座", en: "Swap {i} of {n} this stage" },
  b_swap_resolve: { zh: "对调并结算", en: "Swap & resolve" },
  b_swap_toast: { zh: "对调，然后敬酒", en: "Swap, then toast" },
  b_toastDone: { zh: "敬完了，进入下一环节", en: "Done toasting — next stage" },
  swapPickedFree: { zh: "对调：{a}（入席时不加不高兴）", en: "Swapping: {a} (no Unhappiness during Seating)" },
  b_cancel: { zh: "取消", en: "Cancel" },
  b_swap: { zh: "确认对调", en: "Confirm swap" },
  b_swap_last: { zh: "对调并进入最终结算", en: "Swap & final resolve" },
  swapNeed: { zh: "请选择两位宾客（必须换座才能继续）", en: "Pick two guests (a swap is required to continue)" },
  b_swap_next: { zh: "对调并进入下一环节", en: "Swap & next stage" },
  b_again: { zh: "再办一场婚礼", en: "Plan another wedding" },
  swapPicked: { zh: "对调：{a}（+1 不高兴）", en: "Swapping: {a} (+1 Unhappiness)" },
  swapWith: { zh: "和 {b} 对调（{b} 也 +1 不高兴）", en: "With: {b} ({b} also +1 Unhappiness)" },
  swapWithFree: { zh: "和 {b} 对调", en: "With: {b}" },

  // detail
  hoverHint: { zh: "把鼠标移到宾客上查看详情。高亮格子 = 邻座（上下左右）。", en: "Hover a guest to see details. Highlighted cells are neighbors (up/down/left/right)." },
  touchHint: { zh: "长按宾客可看大图；选中的宾客会显示在这里。", en: "Press and hold a guest to see the large card; the selected guest shows here." },

  // log
  l_start: { zh: "秘密卡已发放：每位宾客 1 张，剩下 {n} 张未使用。", en: "Secrets dealt: 1 per guest, {n} unused." },
  l_seated: { zh: "座位已确定，婚礼开始！", en: "Seats confirmed. The wedding begins!" },
  l_opening: { zh: "开场八卦：宫里传开了 {g} 的秘密……", en: "Opening reveal: word spreads about {g}'s secret…" },
  l_reveal: { zh: "{g} 的秘密公开：{s}", en: "{g}'s secret revealed: {s}" },
  l_redraw: { zh: "重抽：{g} 自己就有这个怪癖，不能拿{s}，换一张。", en: "Redraw: {g} has this quirk themselves and can't hold {s}. Drawing a replacement." },
  l_redrawN: { zh: "重抽：{g} 是中立者，国籍牌 {s} 对 {g} 无效，换一张。", en: "Redraw: {g} is Neutral, so country card {s} has no target. Drawing a replacement." },
  l_noCards: { zh: "未使用的牌已抽完，{g} 的秘密没有效果。", en: "No unused cards left — {g}'s secret has no effect." },
  l_peek: { zh: "你打听到了 {g} 的秘密（花 1 点好感）。", en: "You gossiped about {g}'s secret (spent 1 Happiness)." },
  l_peekFree: { zh: "致辞时你悄悄打听到了 {g} 的秘密（免费）。", en: "During the speeches you quietly learned {g}'s secret (free)." },
  l_swapFree: { zh: "换座：{a} 和 {b} 对调（入席时不加不高兴）。", en: "Swap: {a} and {b} trade seats (no Unhappiness during Seating)." },
  l_toast: { zh: "你为 {g} 敬了一杯（花 1 点好感），{g} 消了 1 个不高兴。", en: "You toast {g} (1 Happiness): −1 Unhappiness." },
  l_farewell: { zh: "临别真心话：剩下 {n} 位宾客的秘密全部公开！", en: "Parting words: the last {n} secrets all come out!" },
  l_likeMet: { zh: "♥ {g} 的喜欢第一次被满足 → 你得到 1 点好感。", en: "♥ {g}'s like is met for the first time → you gain 1 Happiness." },
  l_likeKept: { zh: "♥ {g} 的喜欢仍然被满足（只有第一次给好感，这次不加不高兴）。", en: "♥ {g}'s like is still met (Happiness is only given the first time; no Unhappiness)." },
  l_likeUnmet: { zh: "♥ {g} 的喜欢没有被满足 → {g} 加 1 个不高兴。", en: "♥ {g}'s like is not met → +1 Unhappiness." },
  l_unhappy: { zh: "●● {g} 积攒了 {n} 个不高兴 → 引发 1 次风波！", en: "●● {g} has {n} Unhappiness → 1 Scandal!" },
  l_dislike: { zh: "✕ {g} 挨着讨厌的 {w} → 引发 1 次风波！", en: "✕ {g} sits next to disliked {w} → 1 Scandal!" },
  l_swap: { zh: "换座：把 {a} 换到 {b} 的位置，{a} 加 1 个不高兴。", en: "Swap: {a} moves to {b}'s seat; {a} gets +1 Unhappiness." },
  l_calm: { zh: "本次结算风平浪静。", en: "All calm this resolve." },
  l_round: { zh: "—— 环节 {r}：{s} ——", en: "—— Stage {r}: {s} ——" },
  l_venue: { zh: "抽签结果：婚礼在「{v}」举行。", en: "Drawn by lot: the wedding is at {v}." },
  l_final: { zh: "—— 最终结算 ——", en: "—— Final resolve ——" },

  // end
  winT: { zh: "婚礼圆满落幕！", en: "The wedding ends well!" },
  win: { zh: "宾客们心满意足地离席，两国正式结成同盟。公主悄悄冲你眨了眨眼。", en: "The guests leave content, and the two kingdoms become allies. The princess gives you a grateful wink." },
  loseT: { zh: "外交事件爆发……", en: "A diplomatic incident…" },
  lose: { zh: "风波接连爆发，演变成外交事件。联姻破裂，两国剑拔弩张。", en: "Scandal after scandal turned into a diplomatic incident. The alliance collapses." },
  endStats: { zh: "场地：{v} · 风波：{s} / {lim} · 好感：{h} · 进行到环节 {r}", en: "Venue: {v} · Scandals: {s} / {lim} · Happiness: {h} · Reached stage {r}" },
};
function t(key, vars = {}) {
  const e = T[key];
  let s = e ? (e[LANG] ?? e.zh) : key;
  for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
  return s;
}
const L = (o) => (o ? o[LANG] ?? o.zh : "");

// ---------- images (optional, with text fallback) ----------
const IMG = {}; // slot -> resolved url
function preloadImages() {
  const exts = [".jpg", ".png", ".webp", ".jpeg", ".svg"];
  const jobs = Object.entries(IMAGE_SLOTS).map(([slot, base]) => new Promise((done) => {
    let i = 0;
    const tryNext = () => {
      if (i >= exts.length) return done();
      const path = base + exts[i++];
      // single-file build: images are embedded as data URLs in window.EMBEDDED_IMAGES
      if (window.EMBEDDED_IMAGES) { if (EMBEDDED_IMAGES[path]) { IMG[slot] = EMBEDDED_IMAGES[path]; return done(); } return tryNext(); }
      const url = path;
      const im = new Image();
      im.onload = () => { IMG[slot] = url; done(); };
      im.onerror = tryNext;
      im.src = url;
    };
    tryNext();
  }));
  return Promise.all(jobs);
}
function imgOr(slot, label, cls = "") {
  if (IMG[slot]) return `<img class="pic ${cls}" src="${IMG[slot]}" alt="${label}">`;
  return `<div class="pic ph ${cls}"><span>[${t("imgPh")}]</span><b>${label}</b><small>${IMAGE_SLOTS[slot].split("/").pop()}</small></div>`;
}

// ---------- helpers ----------
const $ = (s) => document.querySelector(s);
// Every wait in the game flow goes through sleep(). If the player restarts while a flow is
// running, the old game's waits simply never finish, so it can't touch the new game.
const sleep = (ms) => { const g = st; return new Promise((r) => setTimeout(() => { if (st === g) r(); }, ms)); };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const G = Object.fromEntries(GUESTS.map((g) => [g.id, g]));
const S = Object.fromEntries(SECRETS.map((s) => [s.n, s]));
let LAYOUT = [], seatToCell = {}, ROWS = 4;
function useVenue(i) {
  const v = VENUES[i];
  LAYOUT = v.layout.map((x) => (typeof x === "string" ? { obj: x } : { seat: x }));
  seatToCell = Object.fromEntries(LAYOUT.map((c, k) => [c.seat, k]).filter(([n]) => n));
  ROWS = LAYOUT.length / COLS;
}
const venue = () => VENUES[st.venue];
const stageName = (r) => L(STAGES[r - 1]);
// per-stage twist (null when CONFIG.stageRules is off)
const stageKey = (r = st.round) => (CONFIG.stageRules && STAGES[r - 1] ? STAGES[r - 1].key : null);
const swapCosts = () => stageKey() !== "seating";

function neighborsOf(cell) {
  const r = Math.floor(cell / COLS), c = cell % COLS, out = [];
  if (r > 0) out.push(cell - COLS);
  if (r < ROWS - 1) out.push(cell + COLS);
  if (c > 0) out.push(cell - 1);
  if (c < COLS - 1) out.push(cell + 1);
  return out;
}
function gName(id) { return `${id} ${L(G[id].name)}`; }

function secretText(n) {
  if (n == null) return t("noEffect");
  return L(S[n].rule); // exactly as printed on the card, e.g. "LIKES: Bar" / "喜欢：酒台"
}

// ---------- state ----------
let st;
function newGame(venueIdx, showStory = true) {
  const deck = shuffle(SECRETS.map((s) => s.n));
  const vi = venueIdx ?? Math.floor(Math.random() * VENUES.length); // venue drawn by lot
  useVenue(vi);
  st = {
    venue: vi,
    phase: "setup",
    round: 0,
    scandals: 0,
    happy: 0,
    cells: Array(LAYOUT.length).fill(null), // guest id per cell
    guests: {},
    unused: [],
    selected: null, // guest id (setup) / first swap pick
    swapPick: [],
    peekMode: false,
    busy: false,
    hover: null,
    flash: {}, // cell -> class
    scandalLog: [], // every scandal's reason, listed on the end screen
    scandalList: [], // same scandals as {id, kind} so the end screen can group them by guest
    report: [], // what happened this stage, with reasons (shown in the side panel)
    over: false,
  };
  GUESTS.forEach((g) => { st.guests[g.id] = { secret: deck.pop(), revealed: false, peeked: false, unhappy: 0, why: [] }; });
  st.unused = deck;
  $("#log").innerHTML = "";
  document.querySelectorAll(".reveal-ov, .floater, .notice").forEach((el) => el.remove()); // leftovers from an interrupted game
  log(t("l_start", { n: st.unused.length }));
  log(t("l_venue", { v: L(venue().name) }), "strong");
  closeModal();
  render();
  if (showStory) openStory();
}
function changeVenue(i) {
  // playtest helper: keep the dealt secrets, move to another venue, unseat everyone
  if (st.phase !== "setup") return;
  useVenue(i); st.venue = i; st.cells = Array(LAYOUT.length).fill(null); st.selected = null;
  log(t("l_venue", { v: L(venue().name) }), "strong");
  render();
}
function openStory() {
  const art = IMG.story ? `<img class="story-img" src="${IMG.story}" alt="${L(STORY.title)}">`
    : `<div class="story-text"><h2>${L(STORY.title)}</h2>${STORY.body[LANG].map((p) => `<p>${p}</p>`).join("")}</div>`;
  openModal(`<div class="story">${art}
    <p class="muted story-venue">${t("l_venue", { v: L(venue().name) })}</p>
    <button class="primary" onclick="${TUT_SEEN ? "closeModal()" : "openTutorial(0)"}">${TUT_SEEN ? t("b_storyGo") : (Z() ? "接受委托 → 30 秒看懂怎么玩" : "Accept → learn to play in 30 seconds")}</button></div>`);
  $("#modal").classList.add("wide");
}


// ---------- quick-start tutorial (shown once after the proclamation; "How to play" reopens it) ----------
let TUT_SEEN = false;
function exCell(cls, top, tag) {
  return `<div class="ex-c ${cls}">${top}${tag ? `<span class="tg ${tag[0]}">${tag[1]}</span>` : ""}</div>`;
}
function tutPages() {
  const zh = Z(), gn = (id) => `<b>${id}</b>${L(G[id].name)}`, U = CONFIG.unhappyLimit, SL = CONFIG.scandalLimit;
  const grid = (lab) => `<div class="ex-grid">${[0,1,2,3,4,5,6,7,8].map((i) => i === 4 ? exCell("me", `<b>${lab}</b>`) : [1,3,5,7].includes(i) ? exCell("nb", zh ? "邻座" : "neighbor") : exCell("off", zh ? "斜角<br>不算" : "diagonal<br>no")).join("")}</div>`;
  return zh ? [
    { h: "你的任务", b: `<p>猫国公主要嫁给狗国王子，你负责给 <b>11 位宾客排座位</b>。</p>
      <p>每位宾客藏着一张秘密：<b>♥ 喜欢</b>某样东西，或 <b>✕ 讨厌</b>某样东西。一开始你只看得到是 ♥ 还是 ✕，具体内容会在婚礼中一张张翻开。</p>
      <div class="ex">${exCell("", gn("05"), ["like", "♥ ？"])}${exCell("", gn("01"), ["dislike", "✕ ？"])}</div>
      <p class="big">✦ 走完 5 个环节，风波少于 ${SL} 次就赢</p>` },
    { h: "谁算邻座？", b: `<div class="ex">${grid("宾客")}</div>
      <p>只有<b>上下左右</b>算邻座，斜角不算。</p><p>棋盘上的<b>物件</b>（酒台、主桌、乐师台、两国国旗）也算邻座。</p>
      <p class="muted">玩的时候把鼠标移到宾客上，邻座会自动高亮。</p>` },
    { h: "♥ 喜欢", b: `<div class="ex"><div class="ex-row">${exCell("obj", "乐师台")}${exCell("me", gn("06"), ["like", "♥ 喜欢：乐师台"])}</div><div class="ex-out good">挨着 → 你 +1 好感</div></div>
      <div class="ex"><div class="ex-row">${exCell("me", gn("06"), ["like", "♥ 喜欢：乐师台"])}${exCell("", gn("09"))}</div><div class="ex-out warn">没挨着 → 这位宾客 +1 不高兴 ●</div></div>
      <p>好感只在<b>第一次</b>满足时给。不高兴攒满 <b>${U} 个 = 1 次风波</b>，然后清零。</p>` },
    { h: "✕ 讨厌", b: `<div class="ex"><div class="ex-row">${exCell("me", gn("05"), ["dislike", "✕ 讨厌：大嗓门的人"])}${exCell("", gn("01") + `<br><small>大嗓门</small>`)}</div><div class="ex-out bad">挨着 → 风波！</div></div>
      <p>讨厌比喜欢危险：挨着就直接 <b>1 次风波</b>，而且<b>每次结算都会再来</b>，直到你把两位拆开。</p>
      <p>一张 ✕ 翻出来，先看它旁边坐的是谁。</p>` },
    { h: "每个环节怎么玩", b: `<ol class="tut-steps">
        <li><span><b>翻牌</b>：点一位宾客，翻开这位宾客的秘密。</span></li>
        <li><span><b>结算</b>：自动进行。谁加了不高兴、为什么有风波，屏幕上方会弹出来。</span></li>
        <li><span><b>换座</b>：点两位宾客对调座位。<b>两位都 +1 不高兴 ●</b>，所以换座要想清楚。</span></li></ol>
      <p>✦ 好感可以花掉：<b>打听</b>（偷看一张还没翻开的秘密），或在祝酒环节<b>敬酒</b>（消掉 1 个 ●）。</p>
      <p>每个环节翻几张、换几次不一样，开始时会告诉你。</p>
      <p class="big">不用背规则：右边黄框会一直告诉你现在该点什么。</p>` },
  ] : [
    { h: "Your job", b: `<p>The Cat Princess is marrying the Dog Prince, and you must <b>seat 11 guests</b>.</p>
      <p>Each guest hides one secret: they <b>♥ like</b> something or <b>✕ dislike</b> something. At first you only see ♥ or ✕; the details come out one by one during the wedding.</p>
      <div class="ex">${exCell("", gn("05"), ["like", "♥ ?"])}${exCell("", gn("01"), ["dislike", "✕ ?"])}</div>
      <p class="big">✦ Finish 5 stages with fewer than ${SL} Scandals</p>` },
    { h: "Who is a neighbor?", b: `<div class="ex">${grid("Guest")}</div>
      <p>Only <b>up, down, left, right</b> count. Diagonals don't.</p><p><b>Objects</b> on the board (Bar, Head Table, Music Stand, the two flags) count as neighbors too.</p>
      <p class="muted">Hover a guest while playing and their neighbors light up.</p>` },
    { h: "♥ Likes", b: `<div class="ex"><div class="ex-row">${exCell("obj", "Music Stand")}${exCell("me", gn("06"), ["like", "♥ Likes: Music Stand"])}</div><div class="ex-out good">Next to it → you +1 Happiness</div></div>
      <div class="ex"><div class="ex-row">${exCell("me", gn("06"), ["like", "♥ Likes: Music Stand"])}${exCell("", gn("09"))}</div><div class="ex-out warn">Not next to it → guest +1 Unhappiness ●</div></div>
      <p>Happiness is given only the <b>first</b> time. <b>${U} Unhappiness = 1 Scandal</b>, then they reset.</p>` },
    { h: "✕ Dislikes", b: `<div class="ex"><div class="ex-row">${exCell("me", gn("05"), ["dislike", "✕ Dislikes: Loud voice"])}${exCell("", gn("01") + `<br><small>Loud voice</small>`)}</div><div class="ex-out bad">Next to it → Scandal!</div></div>
      <p>Dislikes are dangerous: being next to it is <b>1 Scandal</b> right away, and it <b>happens again every resolve</b> until you split them up.</p>
      <p>When a ✕ is revealed, check who sits next to it first.</p>` },
    { h: "Each stage", b: `<ol class="tut-steps">
        <li><span><b>Reveal</b>: click a guest to flip their secret.</span></li>
        <li><span><b>Resolve</b>: automatic. Every Unhappiness and Scandal pops up with its reason.</span></li>
        <li><span><b>Swap</b>: click two guests to trade seats. <b>Both get +1 Unhappiness ●</b>, so choose carefully.</span></li></ol>
      <p>✦ Spend Happiness on <b>gossip</b> (peek at a hidden secret) or, in the Toasts stage, a <b>toast</b> (remove 1 ●).</p>
      <p>Each stage reveals and swaps a different number of times; it tells you when it starts.</p>
      <p class="big">No need to memorize: the yellow box on the right always says what to click next.</p>` },
  ];
}
function openTutorial(i) {
  const P = tutPages(), last = i === P.length - 1, zh = Z();
  openModal(`<div class="tut" data-page="${i}">
    <div class="tut-dots">${P.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("")}</div>
    <h2>${P[i].h}</h2>${P[i].b}
    <div class="tut-nav">
      ${i > 0 ? `<button onclick="openTutorial(${i - 1})">← ${zh ? "上一页" : "Back"}</button>` : `<button class="ghost" onclick="TUT_SEEN=true;closeModal()">${zh ? "跳过" : "Skip"}</button>`}
      ${last ? `<button class="primary" onclick="TUT_SEEN=true;closeModal()">${zh ? "开始排座 →" : "Start seating →"}</button>` : `<button class="primary" onclick="openTutorial(${i + 1})">${zh ? "下一页 →" : "Next →"}</button>`}
    </div></div>`);
  $("#modal").classList.add("wide");
}

// one sentence: what to click right now (big yellow box in the side panel)
function coachText() {
  const zh = Z();
  switch (st.phase) {
    case "setup":
      if (seatedCount() >= GUESTS.length) return zh ? `${GUESTS.length} 位都坐好了，确认座位就开始婚礼。` : `All ${GUESTS.length} seated. Confirm the seats to begin.`;
      if (st.selected) return zh ? `点一个座位放下 ${gName(st.selected)}（点有人的座位会互换）。` : `Choose a seat for ${gName(st.selected)} (a taken seat swaps).`;
      return zh ? "从宾客名册里选一位，再点棋盘上的空座位。" : "Pick a guest from the list, then an empty seat on the board.";
    case "opening": return zh ? "开场八卦：随机翻开一位宾客的秘密…" : "Opening reveal: one random secret is revealed…";
    case "reveal":
      if (st.peekMode) return zh ? "点一位秘密还没翻开的宾客，偷看秘密（只有你知道，不生效）" : "Click a guest with a hidden secret to peek (only you see it)";
      return zh ? `点一位秘密还没翻开的宾客，翻开秘密${st.toReveal > 1 ? `（这个环节还要翻 ${st.toReveal} 张）` : ""}` : `Click a guest with a hidden secret to reveal it${st.toReveal > 1 ? ` (${st.toReveal} more this stage)` : ""}`;
    case "resolve": return zh ? "自动结算中，原因会列在下面，相关座位会亮框。" : "Resolving automatically. Reasons appear below; the seats involved are framed.";
    case "swap": {
      if (st.busy) return zh ? "交换中…" : "Swapping…";
      const seat = (id) => LAYOUT[cellOf(id)].seat;
      if (st.swapPick.length === 0) return zh ? `点第一位要对调的宾客${swapCosts() ? "（两位都会 +1 不高兴）" : "（入席时免费）"}。` : `Choose the first guest to swap${swapCosts() ? " (both guests get +1 Unhappiness)" : " (free during Seating)"}.`;
      if (st.swapPick.length === 1) return zh ? `再点要和 ${gName(st.swapPick[0])}（${seat(st.swapPick[0])} 号座）对调的宾客。` : `Now choose who ${gName(st.swapPick[0])} (seat ${seat(st.swapPick[0])}) trades seats with.`;
      const [a, b] = st.swapPick;
      return zh ? `确认对调 ${gName(a)}（${seat(a)} 号座）和 ${gName(b)}（${seat(b)} 号座）？点别的宾客可以改选。` : `Swap ${gName(a)} (seat ${seat(a)}) with ${gName(b)} (seat ${seat(b)})? Choose another guest to change.`;
    }
    case "toast": return st.happy > 0 ? (zh ? `点有不高兴的宾客敬一杯：花 1 点好感，去掉 1 个不高兴。` : `Choose an unhappy guest to toast: 1 Happiness removes 1 Unhappiness.`) : (zh ? "没有好感可花了，可以直接进入下一环节。" : "No Happiness left to spend; you can move on.");
    case "final": return zh ? "最终结算中…" : "Final check…";
    case "end": return zh ? "点「再办一场婚礼」再来一局" : "Click “Plan another wedding” to play again";
  }
  return "";
}

function cellOf(id) { return st.cells.indexOf(id); }
function seatedCount() { return st.cells.filter(Boolean).length; }

// ---------- rule checks ----------
function invalidFor(id, n) {
  const s = S[n], g = G[id];
  if (s.target.kind === "country" && g.k === "N") return true;
  if (s.target.kind === "quirk") {
    if (g.quirks.includes(s.target.id)) return true; // nobody likes or dislikes their own kind of person
    const others = GUESTS.filter((o) => o.id !== id && o.quirks.includes(s.target.id));
    if (others.length === 0) return true;
  }
  return false;
}
// returns list of matching neighbor labels
function matches(id, n) {
  if (n == null) return [];
  const s = S[n], me = G[id], cell = cellOf(id), out = [];
  if (cell < 0) return out;
  for (const nc of neighborsOf(cell)) {
    const lay = LAYOUT[nc];
    if (lay.obj) {
      if (s.target.kind === "obj" && s.target.id === lay.obj) out.push({ cell: nc, label: L(OBJECTS[lay.obj]) });
      continue;
    }
    const oid = st.cells[nc];
    if (!oid) continue;
    const o = G[oid];
    let hit = false;
    if (s.target.kind === "quirk") hit = o.quirks.includes(s.target.id);
    else if (s.target.kind === "country") {
      if (me.k !== "N" && o.k !== "N") hit = s.target.id === "same" ? o.k === me.k : o.k !== me.k;
    }
    if (hit) out.push({ cell: nc, label: gName(oid) });
  }
  return out;
}

// redraw cards that have no valid target (used before both peeking and revealing,
// so a peeked card is always the one that will actually be revealed)
function settleSecret(id) {
  const gs = st.guests[id];
  while (gs.secret != null && invalidFor(id, gs.secret)) {
    log(t(S[gs.secret].target.kind === "country" ? "l_redrawN" : "l_redraw", { s: `「${secretText(gs.secret)}」`, g: gName(id) }), "muted");
    if (st.unused.length === 0) { gs.secret = null; log(t("l_noCards", { g: gName(id) }), "muted"); break; }
    const i = Math.floor(Math.random() * st.unused.length);
    gs.secret = st.unused.splice(i, 1)[0];
  }
}
function revealSecret(id) {
  const gs = st.guests[id];
  settleSecret(id);
  gs.revealed = true;
  log(t("l_reveal", { g: gName(id), s: `「${secretText(gs.secret)}」` }), gs.secret && S[gs.secret].type === "like" ? "like" : "dislike");
}

// ---------- flow ----------
async function confirmSeats() {
  if (seatedCount() < GUESTS.length) return;
  st.phase = "opening"; st.busy = true; st.selected = null;
  log(t("l_seated"), "strong");
  render();
  await sleep(500);
  const id = GUESTS[Math.floor(Math.random() * GUESTS.length)].id;
  log(t("l_opening", { g: gName(id) }));
  await pulse(cellOf(id), "pulse");
  revealSecret(id);
  render();
  await showReveal(id, (LANG === "zh" ? "开场八卦 · " : "Opening reveal · ") + gName(id));
  startRound(1);
}

function startRound(r) {
  clearBroadcast(); // a new stage starts clean: no stale pop-ups or floating text
  st.round = r; st.phase = "reveal"; st.busy = false; st.peekMode = false; st.swapPick = [];
  st.toReveal = stageKey(r) ? STAGES[r - 1].reveals : 1; // how many secrets this stage reveals
  st.swapsLeft = stageKey(r) ? STAGES[r - 1].swaps : 1;   // how many swaps this stage requires
  st.freePeek = stageKey(r) === "speeches" ? 1 : 0;
  st.report = [];
  log(t("l_round", { r, s: stageName(r) }), "round");
  if (stageKey(r)) log("✦ " + L(STAGES[r - 1].rule), "stage");
  render();
  if (stageKey(r)) openStageIntro(r);
}
function stepsHTML(r, current) {
  return `<ol class="steps">${STAGES[r - 1].steps.map((k) => `<li class="${current.includes(k) ? "now" : ""}">${L(STEP_NAMES[k])}</li>`).join("")}</ol>`;
}
function openStageIntro(r) {
  const s = STAGES[r - 1];
  // only what this stage changes up front; the full order of steps folds away
  openModal(`<div class="stage-intro">
    <div class="si-num">${Z() ? `第 ${ROMAN[r - 1]} 环节` : `Stage ${ROMAN[r - 1]}`} / ${ROMAN[CONFIG.rounds - 1]}</div>
    <h2>${L(s)}</h2>
    <p class="si-tag">${L(s.tag)}</p>
    <p class="si-rule">${L(s.rule)}</p>
    <details class="si-more"><summary>${Z() ? "这个环节的操作顺序" : "What you do this stage"}</summary>${stepsHTML(r, [])}</details>
    <button class="primary" onclick="closeModal()">${Z() ? "知道了，开始" : "Got it"}</button></div>`);
}

async function doReveal(id) {
  st.busy = true;
  revealSecret(id);
  render();
  await showReveal(id, gName(id));
  await pulse(cellOf(id), "pulse");
  st.toReveal--;
  if (st.toReveal > 0 && GUESTS.some((g) => !st.guests[g.id].revealed)) { st.busy = false; render(); return; } // reveal another
  const k = stageKey();
  if (k === "seating") { st.phase = "swap"; st.busy = false; st.swapPick = []; render(); return; } // swap before resolving
  st.phase = "resolve"; render();
  const lost = await resolveAll();
  if (lost) return;
  if (st.swapsLeft <= 0) return nextStage(); // Speeches: no swap
  st.phase = "swap"; st.busy = false; st.swapPick = [];
  render();
}
function nextStage() {
  if (st.round < CONFIG.rounds) startRound(st.round + 1);
  else finalResolve();
}

function doPeek(id) {
  if (st.guests[id].peeked || (st.happy < CONFIG.peekCost && !st.freePeek)) return; // each secret can only be gossiped about once
  settleSecret(id);
  const free = st.freePeek > 0;
  if (free) st.freePeek--; else st.happy -= CONFIG.peekCost;
  st.guests[id].peeked = true;
  st.peekMode = false;
  log(t(free ? "l_peekFree" : "l_peek", { g: gName(id) }), "muted");
  const sec = st.guests[id].secret;
  openModal(`<div class="peek">
    <div class="peek-head">${gName(id)}</div>
    ${secretCardHTML(sec, true)}
    <p class="muted">${LANG === "zh" ? "偷看不算翻开，这张牌不会生效。记住它吧。" : "Peeking is not revealing — it has no effect. Remember it."}</p>
  </div>`);
  render();
}

async function finishSwap() {
  if (st.busy || st.swapPick.length !== 2) return;
  st.busy = true;
  render(); // panel shows "Swapping…" while the cards move
  await animateSwap(st.swapPick[0], st.swapPick[1]);
  {
    const [a, b] = st.swapPick;
    const ca = cellOf(a), cb = cellOf(b);
    st.cells[ca] = b; st.cells[cb] = a;
    if (swapCosts()) { // both guests are disturbed by the swap
      for (const [x, y] of [[a, b], [b, a]]) {
        const gx = st.guests[x]; gx.unhappy++; gx.why.push("swap");
        notice((Z() ? `⇄ ${gName(x)} 和 ${gName(y)} 对调座位 → ${gName(x)} +1 不高兴` : `⇄ ${gName(x)} swapped seats with ${gName(y)} → ${gName(x)} +1 Unhappiness`) + unhappyTally(gx), "unhappy");
      }
    }
    else log(t("l_swapFree", { a: gName(a), b: gName(b) }));
    st.swapPick = [];
    render();
    await Promise.all([pulse(ca, "pulse"), pulse(cb, "pulse")]);
  }
  st.swapPick = [];
  st.swapsLeft--;
  if (st.swapsLeft > 0) { st.busy = false; render(); return; } // this stage requires another swap
  const k = stageKey();
  if (k === "seating") { // Seating: the resolve comes after the swap
    st.phase = "resolve"; render();
    if (await resolveAll()) return;
  }
  if (k === "toasts") { st.phase = "toast"; st.busy = false; render(); return; }
  nextStage();
}
function doToast(id) {
  const gs = st.guests[id];
  if (st.phase !== "toast" || st.happy < 1 || gs.unhappy < 1) return;
  st.happy--; gs.unhappy--; gs.why.pop();
  log(t("l_toast", { g: gName(id) }), "like");
  floatText(cellOf(id), "−1 ●", "good");
  render();
}

async function finalResolve() {
  st.phase = "final"; st.busy = true; st.report = [];
  log(t("l_final"), "round");
  render();
  if (CONFIG.stageRules) { // Farewell: parting words — every hidden secret comes out
    const left = GUESTS.map((g) => g.id).filter((id) => !st.guests[id].revealed);
    if (left.length) log(t("l_farewell", { n: left.length }), "stage");
    for (const id of left) {
      revealSecret(id); render();
      await showReveal(id, (LANG === "zh" ? "临别真心话 · " : "Parting words · ") + gName(id));
    }
  }
  const lost = await resolveAll();
  if (!lost) endGame(true);
}

// returns true if lost
async function resolveAll() {
  const order = Object.keys(seatToCell).map(Number).sort((a, b) => a - b).map((n) => st.cells[seatToCell[n]]).filter(Boolean);
  let events = 0;
  const D = CONFIG.resolveDelay;

  // 1. Likes
  for (const id of order) {
    const gs = st.guests[id];
    if (!gs.revealed || gs.secret == null || S[gs.secret].type !== "like") continue;
    const m = matches(id, gs.secret);
    if (m.length) {
      if (!gs.paid) { // a like pays Happiness only the first time it is met
        gs.paid = true; st.happy++;
        log(t("l_likeMet", { g: gName(id) }), "like");
        floatText(cellOf(id), Z() ? "+1 好感" : "+1 Happiness", "good");
      } else log(t("l_likeKept", { g: gName(id) }), "muted");
      await pulse(cellOf(id), "good", m.map((x) => x.cell));
    } else {
      gs.unhappy++; gs.why.push("like");
      notice((Z() ? `♥ ${gName(id)}「${secretText(gs.secret)}」，但邻座没有 → +1 不高兴` : `♥ ${gName(id)} "${secretText(gs.secret)}" — no neighbor fits → +1 Unhappiness`) + unhappyTally(gs), "unhappy");
      floatText(cellOf(id), "+1 ●", "warn");
      await pulse(cellOf(id), "warn");
    }
    events++; render(); await sleep(D / 2);
  }
  // 2. Unhappiness
  for (const id of order) {
    const gs = st.guests[id];
    if (gs.unhappy >= CONFIG.unhappyLimit) {
      notice(Z() ? `⚡ 风波！${gName(id)} 的不高兴攒满 ${gs.unhappy} 个（原因：${whyList(gs)}），清空重来`
                 : `⚡ Scandal! ${gName(id)} reached ${gs.unhappy} Unhappiness (from: ${whyList(gs)}); cleared`, "scandal");
      st.scandalList.push({ id, kind: "unhappy" });
      gs.unhappy = 0; gs.why = [];
      if (await addScandal(cellOf(id))) return true;
      events++;
    }
  }
  // 3. Dislikes
  for (const id of order) {
    const gs = st.guests[id];
    if (!gs.revealed || gs.secret == null || S[gs.secret].type !== "dislike") continue;
    const m = matches(id, gs.secret);
    if (m.length) {
      const w = m.map((x) => x.label).join(Z() ? "、" : ", ");
      notice(Z() ? `⚡ 风波！${gName(id)}「${secretText(gs.secret)}」，现在挨着 ${w}` : `⚡ Scandal! ${gName(id)} "${secretText(gs.secret)}" is sitting next to ${w}`, "scandal");
      st.scandalList.push({ id, kind: "dislike" });
      if (await addScandal(cellOf(id), m.map((x) => x.cell))) return true;
      events++;
    }
  }
  if (!events) log(t("l_calm"), "muted");
  render();
  await sleep(D / 2);
  return false;
}

async function addScandal(cell, others = []) {
  st.scandals++;
  floatText(cell, LANG === "zh" ? "风波" : "Scandal", "bad");
  render();
  await pulse(cell, "bad", others);
  if (st.scandals >= CONFIG.scandalLimit) { endGame(false); return true; }
  return false;
}

function endGame(win) {
  st.over = true; st.busy = true; st.phase = "end";
  render();
  const zh = Z();
  // scandals grouped by guest and cause; the original lines fold away underneath
  const by = {};
  st.scandalList.forEach((x) => { (by[x.id] = by[x.id] || { unhappy: 0, dislike: 0 })[x.kind]++; });
  const groups = Object.entries(by).map(([id, c]) => `<li><b>${gName(id)}</b><span>${[
    c.unhappy ? (zh ? `不高兴攒满 ×${c.unhappy}` : `Unhappiness filled up ×${c.unhappy}`) : "",
    c.dislike ? (zh ? `挨着讨厌的人或物 ×${c.dislike}` : `Seated by a dislike ×${c.dislike}`) : "",
  ].filter(Boolean).join(zh ? "；" : "; ")}</span></li>`).join("");
  openModal(`<div class="end ${win ? "win" : "lose"}">
    <div class="end-emblems">${emblem("A")}${emblem("B")}</div>
    <h2>${t(win ? "winT" : "loseT")}</h2>
    <p>${t(win ? "win" : "lose")}</p>
    <dl class="end-stats">
      <div><dt>${zh ? "场地" : "Venue"}</dt><dd>${L(venue().name)}</dd></div>
      <div><dt>${zh ? "风波" : "Scandals"}</dt><dd>${st.scandals} / ${CONFIG.scandalLimit}</dd></div>
      <div><dt>${zh ? "好感" : "Happiness"}</dt><dd>${st.happy}</dd></div>
      <div><dt>${zh ? "进行到" : "Reached"}</dt><dd>${st.round >= 1 ? `${zh ? "环节" : "Stage"} ${ROMAN[Math.min(st.round, CONFIG.rounds) - 1]}` : "—"}</dd></div>
    </dl>
    ${groups ? `<div class="end-report"><div class="report-h">${zh ? "这场婚礼的风波" : "Scandals at this wedding"}</div><ul class="end-groups">${groups}</ul>
      <details><summary>${zh ? "查看原始记录" : "Original record"}</summary>${st.scandalLog.map((x) => `<div class="report-i n-scandal">${x.replace(/</g, "&lt;")}</div>`).join("")}</details></div>` : ""}
    <button class="primary" onclick="newGame()">${t("b_again")}</button>
  </div>`);
}

// ---------- animation helpers ----------
const reduceMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const motionScale = () => (reduceMotion() ? 0 : CONFIG.resolveDelay / 1100); // follows the Speed setting
function animateSwap(a, b) {
  // the two cards slide into each other's seats (~300 ms at normal speed); purely visual
  const ms = Math.round(300 * motionScale());
  const ea = document.querySelector(`.cell [data-guest="${a}"]`), eb = document.querySelector(`.cell [data-guest="${b}"]`);
  if (!ms || !ea || !eb) return Promise.resolve();
  const ra = ea.getBoundingClientRect(), rb = eb.getBoundingClientRect();
  [[ea, rb.left - ra.left, rb.top - ra.top], [eb, ra.left - rb.left, ra.top - rb.top]].forEach(([el, dx, dy]) => {
    el.style.transition = `transform ${ms}ms ease-in-out`;
    el.style.zIndex = 6;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  st.animating = true;
  return sleep(ms).then(() => { st.animating = false; });
}
async function pulse(cell, cls, extra = []) {
  if (cell < 0) return;
  st.flash = { [cell]: cls };
  extra.forEach((c) => (st.flash[c] = cls + "-link"));
  render();
  await sleep(CONFIG.resolveDelay);
  st.flash = {};
  render();
}
// ---------- notices: every Unhappiness / Scandal says why ----------
const Z = () => LANG === "zh";
function unhappyTally(gs) {
  const n = gs.unhappy, lim = CONFIG.unhappyLimit;
  let s = Z() ? `（现在 ${n}/${lim}` : ` (now ${n}/${lim}`;
  if (n >= lim) s += Z() ? "，已满！结算时会引发风波" : " — full! Scandal at the resolve";
  else if (n === lim - 1) s += Z() ? "，再 1 个就会引发风波" : " — one more causes a Scandal";
  return s + (Z() ? "）" : ")");
}
function whyList(gs) {
  const c = {}; gs.why.forEach((w) => (c[w] = (c[w] || 0) + 1));
  const name = { like: Z() ? "喜欢没满足" : "like not met", swap: Z() ? "换座" : "swapped seats" };
  return Object.entries(c).map(([k, v]) => `${name[k]} ×${v}`).join(Z() ? "、" : ", ");
}
const noEmoji = (s) => s.replace(/⚡\s?/g, "").replace(/⇄/g, "↔");
function clearBroadcast() {
  document.querySelectorAll(".floater, .notice").forEach((el) => el.remove());
}
function notice(text, kind) {
  text = noEmoji(text);
  st.report.push({ text, kind });
  if (kind === "scandal") st.scandalLog.push(text);
  log(text, kind === "scandal" ? "bad" : "warn");
  const box = document.createElement("div");
  box.className = `notice n-${kind}`;
  box.textContent = text;
  box.onclick = () => box.remove();
  $("#notices").prepend(box);
  [...$("#notices").children].slice(3).forEach((el) => el.remove()); // the side panel keeps the latest three
  setTimeout(() => box.classList.add("gone"), CONFIG.noticeHold);
  setTimeout(() => box.remove(), CONFIG.noticeHold + 400);
}
function floatText(cell, text, cls) {
  const el = document.querySelector(`.cell[data-cell="${cell}"]`);
  if (!el) return;
  const f = document.createElement("div");
  f.className = `floater ${cls}`;
  f.textContent = text;
  const r = el.getBoundingClientRect();
  f.style.left = r.left + r.width / 2 + "px";
  f.style.top = r.top + r.height / 3 + window.scrollY + "px";
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1400);
}

// ---------- input ----------
function onCellClick(cell) {
  if (st.busy || st.over) return;
  const lay = LAYOUT[cell];
  if (lay.obj) return;
  const occupant = st.cells[cell];

  if (st.phase === "setup") {
    if (st.selected) {
      const from = cellOf(st.selected);
      if (occupant === st.selected) { st.selected = null; }
      else {
        if (from >= 0) st.cells[from] = occupant; // swap or move
        st.cells[cell] = st.selected;
        st.selected = null;
      }
    } else if (occupant) st.selected = occupant;
    render(); return;
  }
  if (!occupant) return;
  const gs = st.guests[occupant];

  if (st.phase === "reveal") {
    if (gs.revealed) return;
    if (st.peekMode) doPeek(occupant); else doReveal(occupant);
    return;
  }
  if (st.phase === "toast") { doToast(occupant); return; }
  if (st.phase === "swap") {
    const i = st.swapPick.indexOf(occupant);
    if (i === 0) st.swapPick = []; // un-picking the mover starts over, so the partner never silently becomes the mover
    else if (i === 1) st.swapPick.pop();
    else if (st.swapPick.length === 2) st.swapPick[1] = occupant; // keep the mover, change who they trade with
    else st.swapPick.push(occupant);
    render();
  }
}
function onTrayClick(id) {
  if (st.phase !== "setup") return;
  st.selected = st.selected === id ? null : id;
  if (st.selected && NARROW.matches) toggleRoster(false); // narrow: the drawer folds away and the bar shows the name
  render();
}
function onTrayAreaClick(e) {
  // drop a seated selected guest back to the tray
  if (st.phase !== "setup" || !st.selected || e.target.closest(".guest, .tray-slot, button")) return;
  const c = cellOf(st.selected);
  if (c >= 0) st.cells[c] = null;
  st.selected = null;
  render();
}
function randomSeat() {
  const ids = shuffle(GUESTS.map((g) => g.id));
  st.cells = LAYOUT.map((l) => (l.seat ? ids.pop() : null));
  st.selected = null; render();
}
function clearSeats() { st.cells = Array(LAYOUT.length).fill(null); st.selected = null; render(); }

// ---------- rendering ----------
function secretTab(id) {
  const gs = st.guests[id];
  const s = gs.secret != null ? S[gs.secret] : null;
  const type = s ? s.type : null;
  if (gs.revealed) {
    if (!s) return `<div class="tab revealed none">— ${t("noEffect")}</div>`;
    return `<div class="tab revealed ${type}"><span class="sym">${type === "like" ? "♥" : "✕"}</span>${secretText(gs.secret)}</div>`;
  }
  return `<div class="tab back ${type}"><span class="sym">${type === "like" ? "♥" : "✕"}</span>${t(type)} · ${t("secret")}${gs.peeked ? ` <span class="eye" title="${t("peeked")}">👁</span>` : ""}</div>`;
}

function emblem(k, cls = "emblem") {
  const src = IMG["emblem_" + k];
  return src ? `<img class="${cls}" src="${src}" alt="${KINGDOMS[k].short}" title="${L(KINGDOMS[k])}">` : `<span class="g-shield">${KINGDOMS[k].short}</span>`;
}

function guestHTML(id, extraCls = "", withDots = true) {
  const g = G[id], gs = st.guests[id];
  const art = IMG["guest_" + g.id];
  const dots = withDots && gs.unhappy ? `<div class="unhappy" title="${t("unhappy")}">${"●".repeat(gs.unhappy)}</div>` : "";
  return `<div class="guest k${g.k} ${art ? "has-art" : ""} ${extraCls}" data-guest="${id}"${art ? ` style="--art:url('${art}')"` : ""}>
    ${art ? `<div class="g-art"></div>` : `<div class="g-band"><span class="g-num">${g.id}</span>${emblem(g.k)}</div>${imgOr("guest_" + g.id, L(g.name), "portrait")}`}
    <div class="g-text">
      ${art ? `<div class="g-title"><span class="g-num">${g.id}</span>${emblem(g.k)}</div>` : ""}
      <div class="g-name ${L(g.name).replace(/^The /, "").length > 16 ? "long" : ""}">${L(g.name).replace(/^The /, "")}</div>
      <div class="g-quirks">${g.quirks.map((q) => `<span class="chip">${L(QUIRKS[q])}</span>`).join("")}</div>
    </div>
    ${dots}
    ${secretTab(id)}
  </div>`;
}

function render() {
  // static labels
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
  document.documentElement.lang = LANG;
  $("#btnLang").textContent = LANG === "zh" ? "EN" : "中文";
  if ($("#btnSpeed")) $("#btnSpeed").textContent = speedLabel();
  document.title = LANG === "zh" ? "神秘婚礼 Mysterious Wedding" : "Mysterious Wedding";
  $("#logo").innerHTML = IMG.logo ? `<img src="${IMG.logo}" alt="logo">` : `<div class="logo-ph">♥✕</div>`;

  const focusKey = rememberFocus();
  renderTop();
  renderStatus();

  // board
  const hoverCell = st.hover ? cellOf(st.hover) : -1;
  const nb = hoverCell >= 0 ? neighborsOf(hoverCell) : [];
  let b = "";
  const boardArt = IMG["board_" + venue().id];
  LAYOUT.forEach((lay, i) => {
    const cls = ["cell"];
    if (nb.includes(i)) cls.push("nb");
    if (st.flash[i]) cls.push("fx-" + st.flash[i]);
    if (lay.obj) {
      cls.push("obj");
      b += `<div class="${cls.join(" ")}" data-cell="${i}">
        ${boardArt ? `<div class="obj-label">${L(OBJECTS[lay.obj])}</div>` : `<div class="obj-name">${L(OBJECTS[lay.obj])}</div><div class="obj-sub">${t("object")}</div>`}</div>`;
      return;
    }
    const id = st.cells[i];
    cls.push("seat");
    const clickable =
      (st.phase === "setup") ||
      (st.phase === "reveal" && id && !st.guests[id].revealed) ||
      (st.phase === "swap" && id) ||
      (st.phase === "toast" && id && st.guests[id].unhappy > 0 && st.happy > 0);
    if (clickable && !st.busy) cls.push("clickable");
    if (st.phase === "setup" && st.selected && !id) cls.push("drop");
    let inner = `<div class="seat-num">${lay.seat}</div>`;
    let marks = "";
    if (id) {
      const gs = st.guests[id];
      if (st.selected === id) cls.push("is-sel");
      const pick = st.swapPick.indexOf(id);
      if (pick >= 0) cls.push("is-pick");
      if (st.phase === "toast" && gs.unhappy > 0) cls.push("is-target");
      if (gs.unhappy >= CONFIG.unhappyLimit - 1) cls.push("is-risk");
      inner += guestHTML(id, "", false);
      // status lives in the cell's own strip under the card, never on the card face
      if (st.phase !== "setup") {
        let pips = "";
        for (let k = 0; k < CONFIG.unhappyLimit; k++) pips += `<i class="pip ${k < gs.unhappy ? "on" : ""}"></i>`;
        const fc = pick >= 0 && swapCosts() ? `<b class="fc">⇄<br>+1</b>` : pick >= 0 ? `<b class="fc free">⇄</b>` : "";
        marks = `<div class="cell-marks" aria-label="${t("unhappy")} ${gs.unhappy}/${CONFIG.unhappyLimit}"><span class="pips">${pips}</span>${fc}</div>`;
      }
    } else inner += `<div class="empty-seat">${lay.seat}</div>`;
    const lbl = id ? `${t("seat")} ${lay.seat}: ${gName(id)}` : `${t("seat")} ${lay.seat}`;
    b += `<div class="${cls.join(" ")}" data-cell="${i}"${clickable && !st.busy ? ` tabindex="0" role="button"` : ""} aria-label="${lbl}">${inner}${marks}</div>`;
  });
  $("#board").innerHTML = `<div class="board-grid">${b}</div>`;
  $("#board").classList.toggle("has-art", !!boardArt);
  $("#board").style.backgroundImage = boardArt ? `url("${boardArt}")` : "";

  // tray
  const unseated = GUESTS.filter((g) => cellOf(g.id) < 0);
  document.body.classList.toggle("is-setup", st.phase === "setup");
  $("#trayWrap").classList.toggle("hidden", st.phase !== "setup");
  $("#rosterEyebrow").textContent = Z() ? "宾客名册" : "THE GUEST LIST";
  $("#rosterTitle").textContent = Z() ? "等待入座" : "Waiting guests";
  $("#rosterCount").textContent = Z() ? `还剩 ${unseated.length} 位` : `${unseated.length} remaining`;
  $("#rosterClear").textContent = t("b_clear");
  $("#tray").innerHTML = unseated.map((g) => `<div class="tray-slot ${st.selected === g.id ? "is-sel" : ""}" data-guest="${g.id}" tabindex="0" role="button" aria-pressed="${st.selected === g.id}" aria-label="${gName(g.id)}">${guestHTML(g.id, "tray-guest", false)}</div>`).join("") ||
    `<div class="muted tray-empty">${LANG === "zh" ? "全部宾客已入座 ✓" : "Everyone is seated ✓"}</div>`;

  renderPhase();
  renderDetail();
  restoreFocus(focusKey);
}

// ---------- outer chrome (top bar, status, log) ----------
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
function renderTop() {
  const ph = st.phase, r = st.round;
  const items = [{ k: "opening", label: t("opening"), on: ph === "opening", done: r >= 1 || ph === "end" }];
  for (let i = 1; i <= CONFIG.rounds; i++) items.push({ k: i, label: stageName(i), on: r === i && !["end", "final"].includes(ph), done: r > i || ph === "final" || (ph === "end" && r >= i) });
  items.push({ k: "final", label: Z() ? "最终结算" : "Final check", on: ph === "final", done: false });
  $("#roundTrack").innerHTML = items.map((x) => `<li class="${x.on ? "on" : ""} ${x.done ? "done" : ""}"${x.on ? ` aria-current="step"` : ""}>${x.label}</li>`).join("");
  const cur = items.findIndex((x) => x.on);
  const now = ph === "setup" ? (Z() ? "准备 · 排座" : "Setup · Seating") : cur >= 0 ? `${cur}/${items.length - 1} · ${items[cur].label}` : ph === "end" ? (Z() ? "婚礼结束" : "Wedding over") : "";
  $("#stageNow").textContent = now;
  $("#stageBar").setAttribute("aria-label", (Z() ? "婚礼进程（点击查看各环节说明）：" : "Wedding progress (opens stage details): ") + now);
  $("#menuBtn").textContent = Z() ? "菜单" : "Menu";
  $("#venuePick").innerHTML = `<div class="mw-eyebrow">${t("venuePick")}</div>` + VENUES.map((v, i) => `<button type="button" class="${i === st.venue ? "on" : ""}" ${st.phase === "setup" ? "" : "disabled"} onclick="changeVenue(${i})">${L(v.name)}</button>`).join("");
}
function icon(name) {
  // small monochrome line icons for the outer frame (no system emoji)
  const p = {
    scandal: `<path d="M12 2l2.2 6.2L20.5 6l-3.8 5.2L22 14l-6.4.6L16 21l-4-4.6L8 21l.4-6.4L2 14l5.3-2.8L3.5 6l6.3 2.2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`,
    happy: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 14.5c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="10" r="1.2" fill="currentColor"/><circle cx="15" cy="10" r="1.2" fill="currentColor"/>`,
  }[name];
  return `<svg class="ic ic-${name}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
}
function renderStatus() {
  const zh = Z(), lim = CONFIG.scandalLimit;
  const seat = st.phase === "setup" ? `<div class="st-row"><span>${zh ? "已入座" : "Seated"}</span><b>${seatedCount()} / ${GUESTS.length}</b></div>` : "";
  $("#statusBox").innerHTML = `<div class="st-emblems">${emblem("A", "st-emblem")}${emblem("B", "st-emblem")}</div>
    <div class="mw-eyebrow">${zh ? "两国联姻" : "THE TWO KINGDOMS"}</div><h2 class="mw-h">${zh ? "婚礼状况" : "Wedding status"}</h2>
    <div class="st-rows">${seat}
      <div class="st-row st-scandal ${st.scandals ? "hot" : ""}">${icon("scandal")}<span>${zh ? "风波" : "Scandals"}</span><b>${st.scandals} / ${lim}</b></div>
      <div class="st-row st-happy">${icon("happy")}<span>${zh ? "好感" : "Happiness"}</span><b>${st.happy}</b></div>
    </div>`;
  $("#logEyebrow").textContent = zh ? "最近发生" : "RECENT EVENTS";
  $("#fullLogBtn").textContent = zh ? "查看完整记录" : "View full log";
  updateRecent();
}
function updateRecent() {
  const items = [...$("#log").children].slice(0, 3);
  $("#recentLog").innerHTML = items.map((li) => `<li class="${li.className}">${li.textContent.replace(/</g, "&lt;")}</li>`).join("");
}
function rememberFocus() {
  const a = document.activeElement;
  if (!a || a === document.body) return null;
  if (a.dataset && a.dataset.cell) return `.cell[data-cell="${a.dataset.cell}"]`;
  if (a.closest && a.closest(".tray-slot")) return `.tray-slot[data-guest="${a.closest(".tray-slot").dataset.guest}"]`;
  if (a.closest && a.closest("#actions") && a.dataset.act) return `#actions [data-act="${a.dataset.act}"]`;
  return null;
}
function restoreFocus(sel) {
  if (!sel) return;
  const el = document.querySelector(sel);
  if (el && el !== document.activeElement) el.focus({ preventScroll: true });
}

function renderPhase() {
  const zh = Z(), r = st.round, ph = st.phase, k = stageKey(r);
  const act = (key, label, opts = {}) => `<button type="button" data-act="${key}" class="${opts.primary ? "primary" : ""} ${opts.cls || ""}" ${opts.disabled ? "disabled" : ""} onclick="${opts.on}">${label}</button>`;
  const fact = (dt, dd, cls = "") => `<div class="${cls}"><dt>${dt}</dt><dd>${dd}</dd></div>`;
  const seatOf = (id) => LAYOUT[cellOf(id)] ? LAYOUT[cellOf(id)].seat : "?";
  const nameSeat = (id) => `<b>${gName(id)}</b>${cellOf(id) >= 0 ? ` <span class="seatno">${zh ? `${seatOf(id)} 号座` : `seat ${seatOf(id)}`}</span>` : ""}`;
  const stageLbl = r >= 1 && r <= CONFIG.rounds ? `${ROMAN[r - 1]} / ${stageName(r)}` : "";
  // the step after the current one, read from this stage's own step list
  const cur = { reveal: st.peekMode ? ["peek", "peekFree"] : ["reveal", "reveal2"], resolve: ["resolve"], swap: ["swap", "swapFree", "swap2", "swapFree2"], toast: ["toast"], final: ["farewell"] }[ph] || [];
  let nextTxt = "";
  if (k) {
    const steps = STAGES[r - 1].steps, i = steps.findIndex((x) => cur.includes(x));
    const rest = i >= 0 ? steps.slice(i + 1).filter((x) => x !== "noSwap") : [];
    nextTxt = rest.length ? L(STEP_NAMES[rest[0]]) : (r < CONFIG.rounds ? `${zh ? "环节" : "Stage"} ${ROMAN[r]} · ${stageName(r + 1)}` : (zh ? "最终结算" : "Final check"));
  }
  let eyebrow = stageLbl, title = "", facts = "", acts = "", more = "";
  switch (ph) {
    case "setup": {
      const n = seatedCount(), N = GUESTS.length, miss = N - n;
      eyebrow = `${L(venue().name)} / ${zh ? "准备" : "Setup"}`;
      title = zh ? "安排座位" : "Seat the guests";
      facts = fact(zh ? "已入座" : "Seated", `${n} / ${N}`) +
        fact(zh ? "当前选中" : "Selected", st.selected ? nameSeat(st.selected) : `<span class="muted">${zh ? "无" : "none"}</span>`, "f-sel");
      acts = `<div class="ra-row">${act("roster", (zh ? "宾客 " : "Guests ") + `<span class="badge">${N - n}</span>`, { cls: "only-narrow", on: "toggleRoster()" })}
          ${act("cancel", zh ? "取消选择" : "Cancel selection", { disabled: !st.selected, on: "st.selected=null;render()" })}</div>
        <div class="ra-row">${act("random", t("b_random"), { on: "randomSeat()" })}${act("clear", t("b_clear"), { on: "clearSeats()", cls: "not-narrow" })}</div>
        ${act("confirm", miss > 0 ? (zh ? `确认座位 · 还差 ${miss} 位` : `Confirm seats · ${miss} to go`) : t("b_confirm"), { primary: true, disabled: miss > 0, on: "confirmSeats()", cls: "ra-main" })}`;
      more = t("ph_setup", { v: L(venue().name) });
      break;
    }
    case "opening":
      eyebrow = zh ? "开场" : "Opening"; title = zh ? "开场八卦" : "Opening reveal";
      facts = fact(zh ? "接下来" : "Up next", `${zh ? "环节" : "Stage"} I · ${stageName(1)}`);
      acts = act("wait", zh ? "请稍候…" : "One moment…", { disabled: true, cls: "ra-main" });
      break;
    case "reveal": {
      const total = k ? STAGES[r - 1].reveals : 1, done = total - st.toReveal;
      const free = st.freePeek > 0;
      const left = GUESTS.some((g) => !st.guests[g.id].revealed && !st.guests[g.id].peeked);
      const can = (st.happy >= CONFIG.peekCost || free) && left;
      if (st.peekMode) {
        title = t("ph_peek_t").replace("…", "");
        facts = fact(zh ? "花费" : "Cost", free ? (zh ? "免费（致辞）" : "Free (Speeches)") : `${CONFIG.peekCost} ${zh ? "点好感" : "Happiness"} · ${zh ? "剩余" : "you have"} ${st.happy}`) +
          fact(zh ? "之后" : "Then", zh ? `继续翻牌（${done} / ${total}）` : `Back to revealing (${done} / ${total})`);
        acts = `<div class="ra-row">${act("cancel", t("b_cancel"), { on: "st.peekMode=false;render()" })}</div>`;
        more = t("ph_peek");
      } else {
        title = zh ? "翻开一张秘密" : "Reveal a secret";
        facts = fact(zh ? "进度" : "Progress", zh ? `已翻 ${done} / ${total}` : `${done} of ${total} revealed`) +
          fact(zh ? "打听" : "Gossip", free ? (zh ? "免费 1 次" : "Free (1 left)") : `${CONFIG.peekCost} ${zh ? "点好感" : "Happiness"} · ${zh ? "剩余" : "you have"} ${st.happy}`) +
          fact(zh ? "接下来" : "Up next", nextTxt);
        acts = `<div class="ra-row">${act("peek", free ? (zh ? "免费打听" : "Gossip · Free") : (zh ? `打听 · ${CONFIG.peekCost} 点好感` : `Gossip · ${CONFIG.peekCost} Happiness`), { disabled: !can, on: "st.peekMode=true;render()" })}</div>`;
        more = t("ph_reveal");
      }
      break;
    }
    case "resolve":
      title = zh ? "结算中" : "Resolving";
      facts = fact(zh ? "顺序" : "Order", zh ? "喜欢 → 不高兴 → 讨厌" : "Likes → Unhappiness → Dislikes") + fact(zh ? "接下来" : "Up next", nextTxt);
      acts = act("wait", zh ? "结算中…" : "Resolving…", { disabled: true, cls: "ra-main" });
      more = t("ph_resolve");
      break;
    case "swap": {
      const total = k ? STAGES[r - 1].swaps : 1, i = total - st.swapsLeft + 1, cost = swapCosts();
      const last = r >= CONFIG.rounds;
      const lbl = st.swapsLeft > 1 ? "b_swap_more" : k === "seating" ? "b_swap_resolve" : k === "toasts" ? "b_swap_toast" : last ? "b_swap_last" : "b_swap_next";
      if (st.busy) {
        title = zh ? "交换中" : "Swapping";
        facts = fact(zh ? "进度" : "Progress", zh ? `第 ${i} / ${total} 次` : `Swap ${i} of ${total}`);
        acts = act("wait", zh ? "交换中…" : "Swapping…", { disabled: true, cls: "ra-main" });
        break;
      }
      title = zh ? "对调两位宾客" : "Swap two guests";
      const [a, b] = st.swapPick;
      const fore = (id) => {
        if (!cost) return `${gName(id)}: ${zh ? "不加不高兴" : "no Unhappiness"}`;
        const n = st.guests[id].unhappy + 1, lim = CONFIG.unhappyLimit;
        return `<span class="${n >= lim ? "risk" : ""}">${gName(id)}: ${n - 1} → ${n} / ${lim}${n >= lim ? (zh ? "（结算时引发风波）" : " (Scandal at the resolve)") : ""}</span>`;
      };
      facts = fact(zh ? "进度" : "Progress", zh ? `第 ${i} / ${total} 次` : `Swap ${i} of ${total}`) +
        fact(zh ? "对调" : "Swap", a ? `${nameSeat(a)}<br>⇵ ${b ? nameSeat(b) : `<span class="muted">${zh ? "再选一位" : "pick a second guest"}</span>`}` : `<span class="muted">${zh ? "选第一位宾客" : "pick the first guest"}</span>`, "f-swap") +
        fact(zh ? "代价" : "Cost", cost ? (a && b ? `${fore(a)}<br>${fore(b)}` : (zh ? "两位各 +1 不高兴" : "Both guests +1 Unhappiness")) : (zh ? "免费（入席）" : "Free (Seating)")) +
        fact(zh ? "之后" : "Then", st.swapsLeft > 1 ? (zh ? "再换 1 次" : "One more swap") : nextTxt);
      acts = `<div class="ra-row">${act("clearpick", zh ? "重选" : "Clear picks", { disabled: !a, on: "st.swapPick=[];render()" })}</div>
        ${act("swap", `${t("b_swap")}${a && b ? "" : ` · ${zh ? `已选 ${st.swapPick.length}/2` : `${st.swapPick.length}/2 picked`}`}`, { primary: true, disabled: !(a && b), on: "finishSwap()", cls: "ra-main" })}`;
      more = cost ? t("ph_swap") : t("ph_swapFree");
      break;
    }
    case "toast": {
      const targets = GUESTS.filter((g) => cellOf(g.id) >= 0 && st.guests[g.id].unhappy > 0);
      title = zh ? "敬酒（可选）" : "Toasts (optional)";
      facts = fact(zh ? "剩余好感" : "Happiness left", `${st.happy}`) +
        fact(zh ? "每杯花费" : "Cost", zh ? "1 点好感 = −1 不高兴" : "1 Happiness = −1 Unhappiness") +
        fact(zh ? "可敬对象" : "Targets", targets.length ? targets.map((g) => `${gName(g.id)} ${"●".repeat(st.guests[g.id].unhappy)}`).join("<br>") : `<span class="muted">${zh ? "没有人不高兴" : "Nobody is unhappy"}</span>`) +
        fact(zh ? "之后" : "Then", r < CONFIG.rounds ? `${zh ? "环节" : "Stage"} ${ROMAN[r]} · ${stageName(r + 1)}` : (zh ? "最终结算" : "Final check"));
      acts = act("toastdone", t("b_toastDone"), { primary: true, on: "nextStage()", cls: "ra-main" });
      more = t("ph_toast");
      break;
    }
    case "final":
      eyebrow = zh ? "终局" : "FINALE"; title = zh ? "最终结算" : "Final check";
      facts = fact(zh ? "顺序" : "Order", zh ? "剩下的秘密全部翻开 → 喜欢 → 不高兴 → 讨厌" : "Remaining secrets revealed → Likes → Unhappiness → Dislikes");
      acts = act("wait", zh ? "结算中…" : "Resolving…", { disabled: true, cls: "ra-main" });
      more = t("ph_resolve");
      break;
    case "end": {
      const win = st.scandals < CONFIG.scandalLimit;
      eyebrow = zh ? "婚礼结束" : "THE END"; title = win ? t("winT") : t("loseT");
      facts = fact(zh ? "风波" : "Scandals", `${st.scandals} / ${CONFIG.scandalLimit}`) + fact(zh ? "好感" : "Happiness", `${st.happy}`);
      acts = `<div class="ra-row">${act("summary", zh ? "查看结局" : "View summary", { on: "endGame(" + win + ")" })}</div>` + act("again", t("b_again"), { primary: true, on: "newGame()", cls: "ra-main" });
      break;
    }
  }
  // details on demand: this stage's rule + order of steps + longer help + what happened
  let det = "";
  if (k && ["reveal", "resolve", "swap", "toast", "final"].includes(ph)) det += `<div class="stage-rule">${L(STAGES[r - 1].rule)}</div>${stepsHTML(r, cur)}`;
  if (more) det += `<p>${more}</p>`;
  if (st.report.length && ph !== "setup") {
    det += `<div class="report"><div class="report-h">${zh ? (ph === "final" || ph === "end" ? "最终结算发生了什么" : "这个环节发生了什么") : (ph === "final" || ph === "end" ? "What happened at the final check" : "What happened this stage")}</div>
      ${st.report.map((e) => `<div class="report-i n-${e.kind}">${e.text.replace(/</g, "&lt;")}</div>`).join("")}</div>`;
  }
  if (facts) det = `<dl class="rp-facts only-narrow">${facts}</dl>` + det; // narrow screens read the facts from the folded details
  $("#phaseEyebrow").textContent = eyebrow;
  $("#phaseTitle").textContent = title;
  $("#phaseNow").innerHTML = coachText();
  $("#phaseFacts").innerHTML = facts;
  $("#actions").innerHTML = acts;
  $("#phaseText").innerHTML = det;
  $("#phaseMoreBtn").textContent = NARROW.matches ? (zh ? "详情" : "Details") : k && ph !== "setup" ? (zh ? "本环节规则与记录" : "Stage rules & record") : (zh ? "详细说明" : "Details");
  $("#phaseMore").classList.toggle("hidden", !det);
}

function secretCardHTML(n, front = true) {
  if (n == null) return `<div class="scard none">${t("noEffect")}</div>`;
  const s = S[n], art = IMG["secret_" + n];
  if (art) return `<div class="scard-wrap"><img class="scard-img" src="${art}" alt="${secretText(n)}"></div>`;
  const head = `<div class="scard-head"><span class="sym">${s.type === "like" ? "♥" : "✕"}</span> ${t(s.type)}</div>`;
  return `<div class="scard ${s.type}">${head}
    <div class="scard-main">${secretText(n)}</div>${front ? `<div class="scard-flavor">${L(s.flavor)}</div>` : ""}
  </div>`;
}
function secretBackHTML(type, label = "") {
  const art = IMG[type === "like" ? "back_like" : type === "dislike" ? "back_dislike" : "back_blank"];
  if (art) return `<div class="scard-back"><img src="${art}" alt="">${label ? `<span>${label}</span>` : ""}</div>`;
  return `<div class="scard ${type} hidden-card"><div class="scard-head"><span class="sym">${type === "like" ? "♥" : "✕"}</span> ${t(type)}</div><div class="scard-main">？？？</div>${label}</div>`;
}

function showReveal(id, title) {
  return new Promise((res) => {
    const n = st.guests[id].secret, type = n != null ? S[n].type : "none";
    const ov = document.createElement("div");
    ov.className = "reveal-ov";
    ov.innerHTML = `<div class="reveal-box">
      <div class="reveal-title">${title}</div>
      <div class="flip"><div class="flip-inner">
        <div class="flip-face flip-back">${secretBackHTML(type)}</div>
        <div class="flip-face flip-front">${secretCardHTML(n, false)}</div>
      </div></div>
      <div class="reveal-flavor">${n != null && !IMG["secret_" + n] ? L(S[n].flavor) : ""}</div>
      <div class="reveal-hint">${LANG === "zh" ? "点击继续" : "Click to continue"}</div></div>`;
    document.body.appendChild(ov);
    setTimeout(() => ov.classList.add("flipped"), 400);
    let done = false;
    const g = st;
    const close = () => { if (done) return; done = true; ov.classList.add("out"); setTimeout(() => { ov.remove(); if (st === g) res(); }, 200); };
    ov.onclick = close;
    setTimeout(close, CONFIG.revealHold);
  });
}

function renderDetail(force) {
  // selection wins over hover, so the panel does not flicker while the mouse crosses the board
  const id = force || st.selected || st.swapPick[st.swapPick.length - 1] || st.hover;
  if (!id) { $("#detail").innerHTML = `<div class="muted">${t(window.matchMedia && matchMedia("(hover: none)").matches ? "touchHint" : "hoverHint")}</div>`; return; }
  const g = G[id], gs = st.guests[id];
  let sec;
  if (gs.revealed) sec = secretCardHTML(gs.secret, true);
  else if (gs.peeked) sec = `<div class="peek-mem"><span class="peek-tag">${t("peeked")}</span>${secretCardHTML(gs.secret, true)}</div>`;
  else sec = secretBackHTML(S[gs.secret].type, t(S[gs.secret].type) + " · " + t("hidden"));
  let status = "";
  if (gs.revealed && gs.secret != null && cellOf(id) >= 0) {
    const m = matches(id, gs.secret), like = S[gs.secret].type === "like";
    status = `<div class="status ${m.length ? (like ? "good" : "bad") : like ? "warn" : "ok"}">${
      like ? (m.length ? (LANG === "zh" ? (gs.paid ? "♥ 当前已满足（好感已领过）" : "♥ 当前已满足（结算时 +1 好感）") : (gs.paid ? "♥ Currently met (Happiness already given)" : "♥ Currently met (+1 Happiness at resolve)")) : (LANG === "zh" ? "♥ 当前未满足（结算时 +1 不高兴）" : "♥ Not met (+1 Unhappiness at resolve)"))
           : (m.length ? (LANG === "zh" ? "✕ 冲突中！结算时引发风波" : "✕ In conflict! Scandal at resolve") : (LANG === "zh" ? "✕ 暂无冲突" : "✕ No conflict"))
    }</div>`;
  } else if (gs.peeked && gs.secret != null && cellOf(id) >= 0) {
    // peeked but not revealed: show what would happen if it came out now
    const m = matches(id, gs.secret), like = S[gs.secret].type === "like", w = m.map((x) => x.label).join(LANG === "zh" ? "、" : ", ");
    const msg = like
      ? (m.length ? (LANG === "zh" ? `若公开：♥ 会被满足（${w}）` : `If revealed: ♥ would be met (${w})`) : (LANG === "zh" ? "若公开：♥ 不会被满足" : "If revealed: ♥ would not be met"))
      : (m.length ? (LANG === "zh" ? `若公开：✕ 会冲突（${w}）` : `If revealed: ✕ would clash (${w})`) : (LANG === "zh" ? "若公开：✕ 不会冲突" : "If revealed: ✕ no clash"));
    status = `<div class="status peek-hint ${m.length ? (like ? "good" : "bad") : like ? "warn" : "ok"}">${msg}</div>`;
  }
  const card = IMG["card_" + g.id];
  $("#detail").innerHTML = `<div class="detail k${g.k}">
    <div class="d-head">${emblem(g.k, "d-emblem")}<span class="g-num">${g.id}</span><div><div class="d-name">${L(g.name)}</div><div class="d-k">${L(KINGDOMS[g.k])} · ${t("unhappy")} ${"●".repeat(gs.unhappy) || "—"} / ${CONFIG.unhappyLimit}</div></div></div>
    ${status}
    <div class="d-cards">
      ${card ? `<img class="d-card" src="${card}" alt="${L(g.name)}">` : `<div class="d-fallback"><div class="d-row"><b>${t("quirks")}:</b> ${g.quirks.map((q) => `<span class="chip">${L(QUIRKS[q])}</span>`).join(" ")}</div><div class="d-flavor">${L(g.flavor)}</div></div>`}
      <div class="d-secret">${sec}</div>
    </div>
  </div>`;
}

// ---------- log & modal ----------
function log(msg, cls = "") {
  const li = document.createElement("li");
  li.className = cls; li.textContent = msg;
  $("#log").prepend(li);
  updateRecent();
}
function openModal(html, locked = false) {
  $("#modal").classList.remove("wide");
  $("#modalBody").innerHTML = html;
  $("#modal").classList.remove("hidden");
  $("#modalClose").style.display = locked ? "none" : "";
}
function closeModal() { $("#modal").classList.add("hidden"); $("#modal").classList.remove("wide"); }

// Rules modal. Numbers (limits, costs, reveals/swaps per stage) are read from CONFIG and STAGES,
// so the text stays correct when they are tuned in data.js.
function stageTableHTML() {
  const zh = Z();
  const rows = STAGES.map((s, i) => {
    const rev = CONFIG.stageRules ? s.reveals : 1, sw = CONFIG.stageRules ? s.swaps : 1;
    const swTxt = sw === 0 ? (zh ? "不换" : "none") : `${sw}${s.key === "seating" && CONFIG.stageRules ? (zh ? "（免费，先换后算）" : " (free, before resolve)") : ""}`;
    return `<tr><td><b>${i + 1} ${L(s)}</b></td><td>${rev}</td><td>${swTxt}</td><td>${CONFIG.stageRules ? L(s.rule) : "—"}</td></tr>`;
  }).join("");
  return `<table class="stage-table"><tr><th>${zh ? "环节" : "Stage"}</th><th>${zh ? "翻牌" : "Reveal"}</th><th>${zh ? "换座" : "Swaps"}</th><th>${zh ? "为什么 / 特别之处" : "Why / special rule"}</th></tr>
    <tr><td><b>${zh ? "开场" : "Opening"}</b></td><td>1</td><td>—</td><td>${zh ? "开场八卦：随机公开一位宾客的秘密。" : "Opening reveal: one random secret is revealed."}</td></tr>${rows}</table>`;
}
function rulesFullHTML() {
  const U = CONFIG.unhappyLimit, SL = CONFIG.scandalLimit, PC = CONFIG.peekCost;
  const totalRev = 1 + STAGES.reduce((a, s) => a + (CONFIG.stageRules ? s.reveals : 1), 0);
  if (Z()) return `<div class="rules"><h2>规则</h2>
  <p><i>猫国公主将与狗国王子成婚。你是公主的挚友，座位安排全权由你负责。每位宾客都有公开的怪癖，也藏着一个喜好（♥）或厌恶（✕）。</i></p>
  <h3>目标</h3><p>走完 5 个环节和最终结算，风波少于 ${SL} 次就获胜。风波任何时候达到 ${SL} 次，立即失败。</p>
  <h3>场地与邻座</h3><ul><li>3 张场地（草地、沙漠、雪山）抽签决定一张。每张都是 4×4：5 个物件（酒台、主桌、乐师台、猫国国旗、狗国国旗）+ 11 个座位。</li><li>只有<b>上下左右</b>算邻座，斜角不算。秘密只看邻座的宾客和物件，不看自己。</li><li>国籍牌按持卡人自己的国籍判断；10 号中立，不算任何人的同国或对方国家。</li></ul>
  <h3>准备</h3><ol><li>抽签决定场地。每位宾客发 1 张秘密卡，你只看到背面的 ♥ / ✕。</li><li>参考怪癖、国籍、♥ / ✕ 和物件位置，把 11 位宾客排进座位。</li><li>开场八卦：随机公开 1 张秘密。</li></ol>
  <h3>婚礼进程</h3><p>每个环节翻几张、换几次座不一样，跟着婚礼的节奏走：</p>${stageTableHTML()}
  <p>送客之后：剩下还没公开的秘密<b>全部翻开</b>，再做最终结算。整场共 11 张秘密，按上表到送客时已公开 ${Math.min(totalRev, GUESTS.length)} 张。</p>
  <h3>每个环节里的动作</h3><ol>
    <li><b>打听（可选）</b>：花 ${PC} 点好感，偷看一张未公开的秘密。只有你知道，不生效。同一位宾客只能打听一次。致辞环节第 1 次免费。</li>
    <li><b>翻牌（必须）</b>：选秘密未公开的宾客翻开，张数见上表。</li>
    <li><b>结算</b>（按顺序）：<br>① <b>喜欢</b>：已公开的 ♥，邻座有它喜欢的 → <b>第一次满足时</b>你得 1 点好感（之后不再给，也不扣）；邻座没有 → 这位宾客 +1 不高兴。<br>② <b>不高兴</b>：攒到 ${U} 个 → 1 次风波，然后清空。<br>③ <b>讨厌</b>：已公开的 ✕ 挨着讨厌的对象 → 1 次风波（每人每次最多 1 次）。不拆开，每次结算都会再来。</li>
    <li><b>换座（必须，次数见上表）</b>：点两位宾客对调座位。<b>两位都 +1 不高兴</b>（入席时免费）。新座位到下一次结算才检查（入席除外，入席是先换后算）。</li>
    <li><b>敬酒（只在祝酒环节，可选）</b>：换座后，每花 1 点好感，让一位宾客去掉 1 个不高兴。</li></ol>
  <h3>好感和不高兴</h3><ul><li><b>好感</b>来源：♥ 第一次被满足。用途：打听、敬酒。</li><li><b>不高兴</b>来源：♥ 没被满足、换座（两位都算）。到 ${U} 个就引发风波。宾客卡上的 ● 是当前数量。</li><li>每次有人加不高兴或出现风波，屏幕上方都会弹出原因；右侧“这个环节发生了什么”可以回看。</li></ul>
  <h3>注意</h3><ul><li><b>自动重抽</b>：宾客不会喜欢或讨厌和自己一样怪癖的人。怪癖牌说的正是持卡人自己的怪癖（例如 09 号登记官随身带秤，拿到“讨厌：随身带秤的人”），或 10 号拿到国籍牌，会自动换一张。打听时就已经换好，所以打听到的就是将来翻开的那张。</li><li>未公开的秘密不参与结算，也不追溯。</li><li>鼠标移到宾客上：高亮邻座；已公开的牌会显示现在满足/冲突；打听过的牌会显示“若公开”会怎样。</li></ul></div>`;
  return `<div class="rules"><h2>Rules</h2>
  <p><i>The Princess of the Cat Kingdom shall wed the Prince of the Dog Kingdom. As her dearest friend, you are in charge of all seating. Every guest has public quirks — and hides one fondness (♥) or aversion (✕).</i></p>
  <h3>Goal</h3><p>Get through the 5 stages and the final check with fewer than ${SL} Scandals. Reaching ${SL} Scandals at any time loses immediately.</p>
  <h3>Venue & neighbors</h3><ul><li>One of 3 venues (Meadow, Desert, Snow) is chosen at random. Each is 4×4: 5 objects (Bar, Head Table, Music Stand, Cat Flag, Dog Flag) + 11 seats.</li><li>Only <b>up, down, left, right</b> are neighbors — no diagonals. A guest's secret is only compared with that guest's neighbors (guests and objects); the guest's own quirks and kingdom never match it.</li><li>Country secrets are judged from the holder's kingdom. Guest 10 (Neutral) is nobody's same or rival country.</li></ul>
  <h3>Setup</h3><ol><li>A venue is chosen at random. Each guest gets 1 secret card, back side up: you see only the ♥ / ✕ on the back.</li><li>Seat all 11 guests using quirks, nationality, ♥ / ✕ and objects.</li><li>Opening reveal: 1 random secret is revealed.</li></ol>
  <h3>The wedding schedule</h3><p>After the Opening come 5 stages, then the Final Check. The stages differ in how many secrets you reveal and how many swaps you make:</p>${stageTableHTML()}
  <p>After Farewell: every secret still hidden is <b>revealed</b>, then the final check. There are 11 secrets; by Farewell ${Math.min(totalRev, GUESTS.length)} are already out.</p>
  <h3>Actions in a stage</h3><ol>
    <li><b>Gossip (optional, any stage)</b>: before or between your reveals, spend ${PC} Happiness to look at the front of a hidden secret. Only you know it; it has no effect until revealed. Each guest can be gossiped about once. In Speeches the first gossip is free; more cost ${PC} Happiness each.</li>
    <li><b>Reveal (required)</b>: flip hidden secrets to their front side — how many is in the table. A hidden secret is never checked in a resolve.</li>
    <li><b>Resolve</b> (in order):<br>① <b>Likes</b>: a revealed ♥ with what it likes next to it → you gain 1 Happiness <b>the first time</b> it's met (no more after that, no penalty); nothing it likes next to it → that guest +1 Unhappiness.<br>② <b>Unhappiness</b>: ${U} Unhappiness → 1 Scandal, then clear.<br>③ <b>Dislikes</b>: a revealed ✕ next to what it dislikes → 1 Scandal (max 1 per guest per resolve). It repeats every resolve until you split them.</li>
    <li><b>Swap (required, count in the table)</b>: click two guests to trade seats. <b>Both gain 1 Unhappiness</b>, because both have to change seats. New seats are checked at the next resolve. Exception — Stage 1 (Seating): its swaps give no Unhappiness and come before the resolve.</li>
    <li><b>Toast (Toasts stage only, optional)</b>: after the swaps, each 1 Happiness removes 1 Unhappiness from a guest.</li></ol>
  <h3>Happiness & Unhappiness</h3><ul><li><b>Happiness</b> comes from a ♥ met for the first time. Spend it on gossip and toasts.</li><li><b>Unhappiness</b> comes from an unmet ♥ and from every swap (both guests). At ${U} it causes a Scandal. The ● on a guest card is the current count.</li><li>Every Unhappiness and Scandal pops up with its reason; "What happened this stage" in the side panel keeps the list.</li></ul>
  <h3>Remember</h3><ul><li><b>Automatic redraw</b>: a guest never likes or dislikes something they have themselves. If a secret names the holder's own quirk (e.g. Guest 09 has "Carries a scale" and draws "DISLIKES: Carries a scale"), or Guest 10 (Neutral) gets a country secret, it is replaced with a card from the draw pile. This happens before a gossip too, so what you peek is what will be revealed.</li><li>Hidden secrets have no effect in a resolve; nothing is applied backwards when they are revealed later.</li><li>Hover a guest: neighbors light up; revealed cards show whether they're met / clashing now; peeked cards show what would happen "if revealed".</li></ul></div>`;
}

function rulesHTML() {
  const zh = Z(), U = CONFIG.unhappyLimit, SL = CONFIG.scandalLimit;
  const full = rulesFullHTML().replace(/^<div class="rules"><h2>[^<]*<\/h2>/, "").replace(/<\/div>$/, "");
  const cheat = zh ? [
    `✦ <b>目标</b>：走完 5 个环节，风波少于 ${SL} 次就赢。`,
    `✦ <b>邻座</b>只看上下左右（物件也算），斜角不算。`,
    `♥ <b>喜欢</b>：挨着 → 第一次满足时你 +1 好感；没挨着 → 宾客 +1 不高兴 ●。攒满 ${U} 个 ● = 1 次风波。`,
    `✕ <b>讨厌</b>：挨着 → 1 次风波，每次结算都会再来，直到拆开。`,
    `✦ <b>每个环节</b>：翻牌 → 结算（自动）→ 换座（两位都 +1 ●）。翻几张、换几次每个环节不同，开始时会告诉你。`,
    `✦ <b>好感</b>用来打听（偷看秘密）和敬酒（消 ●）。`,
  ] : [
    `✦ <b>Goal</b>: finish 5 stages with fewer than ${SL} Scandals.`,
    `✦ <b>Neighbors</b> are up/down/left/right only (objects count), no diagonals.`,
    `♥ <b>Like</b>: next to it → +1 Happiness the first time; not next to it → guest +1 Unhappiness ●. ${U} ● = 1 Scandal.`,
    `✕ <b>Dislike</b>: next to it → 1 Scandal, again every resolve until you split them.`,
    `✦ <b>Each stage</b>: reveal → resolve (automatic) → swap (both guests +1 ●). Counts differ per stage; you're told at the start.`,
    `✦ <b>Happiness</b> pays for gossip (peek a secret) and toasts (remove ●).`,
  ];
  return `<div class="rules"><h2>${zh ? "规则速查" : "Quick rules"}</h2>
    <ul class="cheat">${cheat.map((x) => `<li>${x}</li>`).join("")}</ul>
    <p style="text-align:center"><button class="primary" onclick="openTutorial(0)">${zh ? "看图解教程" : "Illustrated tutorial"}</button>
      ${/^https?:/.test(location.protocol) ? ` <a class="pdf-link" href="${zh ? "Mysterious_Wedding_Rules_zh.pdf" : "Mysterious_Wedding_Rules.pdf"}" target="_blank" rel="noopener">${zh ? "下载规则 PDF" : "Rules PDF"}</a>` : ""}</p>
    <details><summary>${zh ? "完整规则（查细节时再看）" : "Full rules (for details)"}</summary>${full}</details></div>`;
}

// ---------- wire up ----------
// Touch: a long press on a card opens its large preview and never counts as a click.
let pressTimer = null, pressFired = false;
function previewGuest(id) {
  renderDetail(id); // this card only; the real selection is untouched
  const html = $("#detail").innerHTML;
  renderDetail();
  openModal(`<div class="card-preview">${html}<p style="text-align:center"><button onclick="closeModal()">${Z() ? "返回" : "Back"}</button></p></div>`);
}
function bindPress(root) {
  root.addEventListener("touchstart", (e) => {
    const g = e.target.closest("[data-guest]"); if (!g) return;
    pressFired = false;
    clearTimeout(pressTimer);
    pressTimer = setTimeout(() => { pressFired = true; previewGuest(g.dataset.guest); }, 480);
  }, { passive: true });
  ["touchend", "touchmove", "touchcancel"].forEach((ev) => root.addEventListener(ev, () => clearTimeout(pressTimer), { passive: true }));
  root.addEventListener("contextmenu", (e) => { if (e.target.closest("[data-guest]")) e.preventDefault(); });
}
const swallowPress = (e) => { if (pressFired) { pressFired = false; e.preventDefault(); e.stopPropagation(); return true; } return false; };

$("#board").addEventListener("click", (e) => {
  if (swallowPress(e)) return;
  const c = e.target.closest(".cell"); if (c) onCellClick(+c.dataset.cell);
});
$("#board").addEventListener("keydown", (e) => {
  const c = e.target.closest(".cell");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onCellClick(+c.dataset.cell); }
  if (c && (e.key === "v" || e.key === "V") && st.cells[+c.dataset.cell]) previewGuest(st.cells[+c.dataset.cell]);
});
$("#board").addEventListener("mouseover", (e) => {
  if (st.animating) return;
  const g = e.target.closest(".guest"); const id = g ? g.dataset.guest : null;
  if (id !== st.hover) { st.hover = id; render(); }
});
$("#board").addEventListener("mouseleave", () => { if (st.animating) return; st.hover = null; render(); });
$("#board").addEventListener("focusin", (e) => {
  const c = e.target.closest(".cell"); const id = c ? st.cells[+c.dataset.cell] : null;
  if (id && id !== st.hover && !st.animating) { st.hover = id; renderDetail(); }
});
bindPress($("#board"));
bindPress($("#tray"));
$("#tray").addEventListener("click", (e) => {
  if (swallowPress(e)) return;
  const g = e.target.closest(".tray-slot"); if (g) onTrayClick(g.dataset.guest);
});
$("#tray").addEventListener("keydown", (e) => {
  const g = e.target.closest(".tray-slot");
  if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onTrayClick(g.dataset.guest); }
});
$("#tray").addEventListener("mouseover", (e) => {
  const g = e.target.closest(".tray-slot"); const id = g ? g.dataset.guest : null;
  if (id && id !== st.hover) { st.hover = id; renderDetail(); }
});
$("#trayWrap").addEventListener("click", onTrayAreaClick);
$("#rosterClose").onclick = (e) => { e.stopPropagation(); toggleRoster(false); };

// narrow screens: the guest list becomes a drawer above the bottom bar and the card preview moves under the board
const NARROW = window.matchMedia("(max-width: 1079px)");
function toggleRoster(open) {
  const on = open ?? !document.body.classList.contains("roster-open");
  document.body.classList.toggle("roster-open", on);
}
function placePanels() {
  const n = NARROW.matches;
  if (n && $("#detailWrap").parentElement !== $("#belowBoard")) $("#belowBoard").appendChild($("#detailWrap"));
  if (!n && $("#detailWrap").parentElement !== $("#actionPanel")) $("#actionPanel").insertBefore($("#detailWrap"), $("#actions"));
  if (!n) document.body.classList.remove("roster-open");
  if (st) render();
}
// keep room under the page for the fixed bottom bar
if (window.ResizeObserver) new ResizeObserver(() => document.body.style.setProperty("--bar", (NARROW.matches ? $("#actionPanel").offsetHeight : 112) + "px")).observe($("#actionPanel"));
NARROW.addEventListener ? NARROW.addEventListener("change", placePanels) : NARROW.addListener(placePanels);
placePanels();

function closeMenu() { $("#menu").open = false; }
$("#menu").addEventListener("click", (e) => { if (e.target.closest("button")) setTimeout(closeMenu, 0); });
document.addEventListener("click", (e) => { if (!e.target.closest("#menu")) closeMenu(); });
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if ($("#menu").open) { closeMenu(); $("#menuBtn").focus(); return; }
  if (!$("#modal").classList.contains("hidden") && $("#modalClose").style.display !== "none") closeModal();
  else if (document.body.classList.contains("roster-open")) toggleRoster(false);
});
$("#stageBar").onclick = () => openModal(`<div class="rules"><h2>${Z() ? "婚礼进程" : "Wedding schedule"}</h2>${stageTableHTML()}</div>`);

$("#btnLang").onclick = () => { LANG = LANG === "zh" ? "en" : "zh"; render(); if (!$("#modal").classList.contains("hidden")) { if ($("#modalBody .rules")) openModal(rulesHTML()); else if ($("#modalBody .story")) openStory(); else if ($("#modalBody .tut")) openTutorial(+$("#modalBody .tut").dataset.page); } };
$("#btnRules").onclick = () => openModal(rulesHTML());
$("#btnRestart").onclick = () => {
  if (st.phase === "setup" || st.over) return newGame();
  openModal(`<div class="end"><h2>${LANG === "zh" ? "确定重新开始？" : "Restart the game?"}</h2>
    <p class="muted">${LANG === "zh" ? "当前这场婚礼的进度会丢失。" : "This wedding's progress will be lost."}</p>
    <button onclick="closeModal()">${t("b_cancel")}</button> <button class="primary" onclick="newGame()">${t("restart")}</button></div>`);
};
$("#btnStory").onclick = () => openStory();
$("#btnHow").onclick = () => openTutorial(0);
const SPEEDS = [{ d: 1700, zh: "慢", en: "Slow" }, { d: 1100, zh: "中", en: "Normal" }, { d: 500, zh: "快", en: "Fast" }];
function speedLabel() { const sp = SPEEDS.find((x) => x.d === CONFIG.resolveDelay) || SPEEDS[1]; return (Z() ? "速度：" : "Speed: ") + L(sp); }
$("#btnSpeed").onclick = (e) => {
  e.stopPropagation(); // stay in the menu so the player can cycle through speeds
  const i = SPEEDS.findIndex((x) => x.d === CONFIG.resolveDelay);
  CONFIG.resolveDelay = SPEEDS[(i + 1) % SPEEDS.length].d;
  $("#btnSpeed").textContent = speedLabel();
};
$("#modalClose").onclick = closeModal;
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal" && $("#modalClose").style.display !== "none") closeModal(); });

preloadImages().then(() => {
  if (IMG.background) $("#bg").style.backgroundImage = `url("${IMG.background}")`;
  newGame();
});
