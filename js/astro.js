/* ===== AstroKids: bản đồ sao, nhiệm vụ (3 mini-game), tàu vũ trụ, phòng thú cưng, nghỉ mắt, khu phụ huynh =====
   Mọi dữ liệu nằm trong P.astro (cùng chỗ với tiến độ cũ, lưu ở trình duyệt). */
(function () {
const wait = ms => new Promise(r => setTimeout(r, ms));
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const A = P.astro = Object.assign({ dust: 50 + totalStars() * 5, own: ["c-white"], ship: { color: "c-white", hat: "", wing: "" }, room: [], log: {}, miss: {}, rest: 15, mute: false }, P.astro || {});
const log = () => { const k = dayKey(new Date()); return A.log[k] = A.log[k] || { sec: 0, mission: 0, ex: 0, ok: 0, all: 0 }; };

/* ---------- bụi sao và âm thanh nhẹ ---------- */
updateStars = function () { $("#starCount").textContent = totalStars(); const d = $("#dustCount"); if (d) d.textContent = A.dust; };
function chime(notes, vol = .06, gap = .11) {
  if (A.mute) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * gap;
      o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .32);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .34);
    });
  } catch (e) { }
}
beep = ok => ok ? chime([523, 659, 784]) : chime([392, 440], .04); // chưa đúng: hai nốt êm đi lên, không phải tiếng báo lỗi
function addDust(n, from) {
  if (!n) return; A.dust += n; save();
  const r = from ? from.getBoundingClientRect() : { left: innerWidth / 2 - 30, top: innerHeight / 2, width: 60 };
  const s = document.createElement("div"); s.className = "gain"; s.textContent = `+${n} ✨`; s.style.left = r.left + r.width / 2 - 30 + "px"; s.style.top = r.top + "px";
  document.body.appendChild(s); setTimeout(() => s.remove(), 1100);
}
// bài tập cũ (từ vựng, ngữ pháp, hội thoại…) cũng được thưởng bụi sao
const oldRecord = recordScore;
recordScore = function (key, pct) { const st = oldRecord(key, pct), n = Math.round(pct / 10), L = log(); L.ex++; if (!key.startsWith("f-")) L.game = (L.game || 0) + 1; addDust(n); return st; };

/* ---------- hình vẽ: thú cưng Bông và tàu vũ trụ ---------- */
const petSVG = (mood = "smile") => {
  const eyes = mood === "joy" ? `<path d="M56 74q8-11 16 0M88 74q8-11 16 0" fill="none" stroke="#2E294E" stroke-width="5" stroke-linecap="round"/>`
    : mood === "sleep" ? `<path d="M56 72q8 8 16 0M88 72q8 8 16 0" fill="none" stroke="#2E294E" stroke-width="5" stroke-linecap="round"/>`
    : `<circle cx="64" cy="72" r="7" fill="#2E294E"/><circle cx="96" cy="72" r="7" fill="#2E294E"/><circle cx="66" cy="69" r="2.4" fill="#fff"/><circle cx="98" cy="69" r="2.4" fill="#fff"/>`;
  return `<svg viewBox="0 0 160 190" role="img" aria-label="Bông, mèo phi hành gia">
  <path d="M122 150q30 0 24-30" fill="none" stroke="#FFB26B" stroke-width="12" stroke-linecap="round"/>
  <rect x="44" y="118" width="72" height="58" rx="26" fill="#f4f1ff"/><rect x="28" y="124" width="24" height="38" rx="12" fill="#e2dcfa"/><rect x="108" y="124" width="24" height="38" rx="12" fill="#e2dcfa"/>
  <rect x="50" y="164" width="24" height="22" rx="10" fill="#1B998B"/><rect x="86" y="164" width="24" height="22" rx="10" fill="#1B998B"/>
  <path d="M80 132l5 10 11 1.500-8 8 2 11-10-5-10 5 2-11-8-8 11-1.500z" fill="#FFD166"/>
  <circle cx="80" cy="68" r="58" fill="#8ff0dc" opacity=".28"/>
  <path d="M42 56l2-34 26 18zM118 56l-2-34-26 18z" fill="#FFB26B"/><path d="M49 47l1-15 12 9zM111 47l-1-15-12 9z" fill="#EF476F" opacity=".7"/>
  <ellipse cx="80" cy="74" rx="42" ry="37" fill="#FFC98F"/><ellipse cx="80" cy="90" rx="20" ry="14" fill="#fff4e6"/>
  ${eyes}<path d="M75 82h10l-5 6z" fill="#EF476F"/><path d="M80 88q-6 9-13 3M80 88q6 9 13 3" fill="none" stroke="#2E294E" stroke-width="3" stroke-linecap="round"/>
  <circle cx="50" cy="86" r="6" fill="#EF476F" opacity=".35"/><circle cx="110" cy="86" r="6" fill="#EF476F" opacity=".35"/>
  <circle cx="80" cy="68" r="58" fill="none" stroke="#fff" stroke-width="6"/><path d="M40 44q9-18 28-23" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>
  <path d="M46 116q34 16 68 0" fill="none" stroke="#EF476F" stroke-width="9" stroke-linecap="round"/></svg>`;
};
let gid = 0;
const COLORS = { "c-white": ["#ffffff"], "c-pink": ["#ff9db5"], "c-mint": ["#7ff0cf"], "c-gold": ["#ffd166"], "c-rainbow": ["#ff8fa8", "#ffd166", "#7ff0cf", "#8fb8ff", "#c9a2ff"] };
function shipSVG(s = A.ship) {
  const id = "g" + (++gid), c = COLORS[s.color] || COLORS["c-white"];
  const wing = s.wing === "w-fairy" ? `<g fill="#d9fff5" stroke="#8ff0dc" stroke-width="3" opacity=".95"><ellipse cx="34" cy="112" rx="34" ry="19" transform="rotate(28 34 112)"/><ellipse cx="40" cy="146" rx="26" ry="14" transform="rotate(-14 40 146)"/><ellipse cx="166" cy="112" rx="34" ry="19" transform="rotate(-28 166 112)"/><ellipse cx="160" cy="146" rx="26" ry="14" transform="rotate(14 160 146)"/></g>`
    : s.wing === "w-bolt" ? `<path d="M64 108L8 128l26 8-22 26 54-20zM136 108l56 20-26 8 22 26-54-20z" fill="#FFD166" stroke="#e0a92e" stroke-width="3" stroke-linejoin="round"/>`
    : `<path d="M62 128q-34 12-32 52l36-20zM138 128q34 12 32 52l-36-20z" fill="#EF476F"/>`;
  const hat = { "h-top": "🎩", "h-crown": "👑", "h-bow": "🎀", "h-cap": "🧢" }[s.hat];
  return `<svg viewBox="0 0 200 250" role="img" aria-label="Tàu vũ trụ của em"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${c.map((x, i) => `<stop offset="${c.length > 1 ? i / (c.length - 1) : 0}" stop-color="${x}"/>`).join("")}</linearGradient></defs>
  <path d="M82 196q18 58 36 0z" fill="#FFD166"/><path d="M90 196q10 34 20 0z" fill="#EF476F"/>${wing}
  <path d="M100 34q46 44 42 116-2 32-18 48H76q-16-16-18-48-4-72 42-116z" fill="url(#${id})" stroke="#2E294E" stroke-opacity=".18" stroke-width="4"/>
  <path d="M100 34q22 21 33 50H67q11-29 33-50z" fill="#EF476F"/>
  <circle cx="100" cy="122" r="25" fill="#2E294E"/><circle cx="100" cy="122" r="19" fill="#8ff0dc"/><path d="M89 117q4-10 14-10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <rect x="74" y="188" width="52" height="13" rx="6" fill="#1B998B"/>${hat ? `<text x="100" y="${s.hat === "h-bow" ? 62 : 44}" font-size="46" text-anchor="middle">${hat}</text>` : ""}</svg>`;
}

/* ---------- hành tinh = chủ đề từ vựng, mỗi ngôi sao = 5 từ ---------- */
const FIRST = ["fruits", "animals", "colours", "numbers", "school"];
const PLANETS = [...FIRST.map(getTopic), ...TOPICS.filter(t => !FIRST.includes(t.id))];
const size = t => Math.ceil(t.words.length / 5);
const isLit = (t, n) => !!P.stars[`m-${t.id}-${n}`];
const lit = t => Array.from({ length: size(t) }, (_, n) => isLit(t, n)).filter(Boolean).length;
const allLit = () => PLANETS.reduce((a, t) => a + lit(t), 0);
const need = t => t.group === "new" ? 0 : Math.max(0, PLANETS.indexOf(t) - FIRST.length + 1) * 3; // 5 hành tinh đầu mở sẵn, sau đó cứ 3 sao mở thêm 1
const open = t => allLit() >= need(t) || lit(t) > 0;
const nextStar = t => { for (let n = 0; n < size(t); n++) if (!isLit(t, n)) return n; return -1; };
const ball = t => `<span class="ball" style="--c:${t.color}">${t.icon}</span>`;

/* ---------- 3 việc hôm nay và hộp quà sticker ---------- */
const STICKERS = [..."🦄🐲🦖🦕🦩🦚🦜🐳🐬🦈🐙🦋🐞🦔🦥🦦🐼🦊🦁🐯🐨🐸🐧🦉🌈🌋🎠🎡🎢🛸🤖👾🧜🧚🧞🦸"];
const firstUndone = () => { const t = TOPICS.find(t => learnedCount(t.id) && learnedCount(t.id) < t.words.length) || TOPICS[0]; return [t, t.words.findIndex(w => !(P.learned[t.id] || []).includes(w.en)) / 10 + 1 | 0]; };
const quests = () => { const L = log(), [t, d] = firstUndone(), m = PLANETS.find(t => open(t) && nextStar(t) >= 0) || PLANETS[0];
  return [["🃏", "Học 1 bộ thẻ", L.deck, `#/vocab/${t.id}/flash/${d || 1}`], ["🚀", "Bay 1 nhiệm vụ", L.mission, `#/mission/${m.id}/${Math.max(0, nextStar(m))}`], ["🎮", "Chơi 1 trò", L.game, `#/vocab/${t.id}/memory`]]; };
const questHTML = () => { const q = quests(), n = q.filter(x => x[2]).length, L = log();
  return `<section class="quest"><div class="qs">${q.map(([i, name, ok, h]) => `<a href="${h}" class="${ok ? "ok" : ""}"><span>${ok ? "✅" : i}</span><b>${name}</b></a>`).join("")}</div>
    ${n === 3 && !L.gift ? `<button class="gift ready" id="gift"><span>🎁</span><b>Mở quà!</b></button>` : `<a class="gift" href="#/album"><span>${L.gift ? "📔" : "🎁"}</span><b>${L.gift ? "Xem bộ sưu tập" : `Còn ${3 - n} việc để mở quà`}</b></a>`}</section>`; };
function openGift() {
  const L = log(); if (L.gift) return; A.stick = A.stick || [];
  const left = STICKERS.filter(x => !A.stick.includes(x)), x = pick(left.length ? left : STICKERS, 1)[0]; L.gift = 1; if (left.length) A.stick.push(x); addDust(20); save(); confetti(); chime([523, 659, 784, 1047]);
  const o = overlay(`<div class="sticker big">${x}</div><h1>${left.length ? "Sticker mới của em!" : "Em đã có đủ sticker rồi!"}</h1><p>Em nhận thêm 20 ✨ Bụi sao. Mai quay lại mở hộp quà khác nhé.</p><div class="modes center"><a class="btn" href="#/album">Dán vào bộ sưu tập</a></div>`);
  $("a", o).onclick = () => o.remove(); $("a", o).focus();
}
route(/^\/album$/, () => { const have = A.stick || [];
  app.innerHTML = `<div class="crumb"><a href="#/">🌌 Bản đồ sao</a> › Bộ sưu tập</div><h1>📔 Bộ sưu tập sticker</h1><p class="sub">Em có ${have.length}/${STICKERS.length} sticker. Mỗi ngày làm đủ 3 việc để mở một hộp quà.</p><div class="album">${STICKERS.map(x => have.includes(x) ? `<span class="sticker">${x}</span>` : `<span class="sticker no" aria-label="Chưa có">?</span>`).join("")}</div>`; });
let restLeft = () => A.rest ? Math.max(1, Math.ceil((A.rest * 60 - sess) / 60)) : 0;
routes.unshift([/^\/$/, () => {
  const now = PLANETS.find(t => open(t) && nextStar(t) >= 0 && lit(t) > 0) || PLANETS.find(t => open(t) && nextStar(t) >= 0);
  const locked = PLANETS.find(t => !open(t));
  app.innerHTML = `<section class="deck"><div class="pet">${petSVG()}</div>
    <div class="talkbox"><h1>Chào phi hành gia Ben!</h1><p>Mình là Bông. ${allLit() ? `Em đã thắp sáng <b>${allLit()} ngôi sao</b> rồi đó.` : "Mỗi nhiệm vụ xong là một ngôi sao sáng lên."}</p>
      <div class="chips">${now ? `<a class="btn" href="#/mission/${now.id}/${nextStar(now)}">🚀 Bay tới ${esc(now.vi)}</a>` : ""}</div>
      <div class="chips"><a class="chip" href="#/ship">🛠️ Tàu và phòng</a><a class="chip" href="#/album">📔 Sticker</a><button class="chip" id="eye">👀 ${A.rest ? `Nghỉ mắt sau ${restLeft()} phút` : "Nghỉ mắt ngay"}</button><a class="chip" href="#/parent">👨‍👩‍👧 Phụ huynh</a></div></div>
    <a class="myship" href="#/ship" aria-label="Nâng cấp tàu">${shipSVG()}</a></section>
  ${questHTML()}
  <h2>🌌 Bản đồ sao</h2><div id="maps"></div>`;
  const hint = locked ? `<p class="sub">Thắp thêm ${need(locked) - allLit()} ngôi sao để mở ${signOf(locked) ? "chòm sao " + signOf(locked).vi : esc(locked.vi)}.</p>` : "";
  const sky = f => `<div class="zmap">${PLANETS.filter(t => signOf(t) && f(signOf(t))).map(zCard).join("")}</div>`;
  segTabs($("#maps"), "map", [["🪐 Hành tinh mới", () => `<div class="galaxy">${PLANETS.filter(t => !signOf(t)).map(t => `<a class="planet ${lit(t) === size(t) ? "full" : ""}" href="#/planet/${t.id}">${ball(t)}<b>${esc(t.vi)}</b><small>⭐ ${lit(t)}/${size(t)}</small></a>`).join("")}</div>`],
    ["♈ Hoàng đạo", () => hint + sky(z => !z.half)], ["🐾 Linh vật", () => hint + sky(z => z.half)]]);
  const gift = $("#gift"); if (gift) gift.onclick = openGift;
  $("#eye").onclick = () => showRest();
}]);

/* ---------- chòm sao của một hành tinh ---------- */
let justLit = null, unlocked = null;
// 12 chủ đề đầu dùng chòm sao hoàng đạo (js/zodiac.js), 15 chủ đề sau dùng linh vật (js/mascots.js);
// chủ đề nào thêm sau này mà chưa có hình thì tạm xếp sao uốn lượn
const signOf = t => MY_STARS.find(z => z.topic === t.id) || ZODIAC.find(z => ZODIAC_TOPIC[z.id] === t.id);
const buddyOf = z => ZODIAC_MASCOTS.find(m => m.id === z.id); // linh vật của cung hoàng đạo
const mascotBox = (m, done = 1) => `<svg viewBox="-22 -10 144 122" role="img" aria-label="${esc(m.vi)}">${mascotSVG(m, done)}</svg>`;
const greet = (m, text) => `<div class="greet"><div class="pal">${mascotBox(m)}</div><div class="say">${text}</div></div>`;
const starsAt = (z, ...box) => (z.half ? myStarPoints : zodiacPoints)(z, ...box);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
// hộp vẽ trong khung rộng 400; Kim Ngưu và Bạch Dương chừa chỗ cho hình con vật
const BOX = { taurus: [30, 24, 288, 140], aries: [82, 72, 243, 112.5] };
const MBOX = [62, 40, 276, 276];
function winding(t) {
  let h = [...t.id].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7); const rnd = () => (h = h * 1103515245 + 12345 >>> 0) / 4294967296, N = size(t);
  const p = Array.from({ length: N }, (_, i) => { const r = i / 3 | 0, c = r % 2 ? 2 - i % 3 : i % 3; return [66 + c * 134 + (rnd() - .5) * 34, 62 + r * 122 + (rnd() - .5) * 44]; });
  return { p, m: p.map((_, i) => i), lead: p.map((_, i) => i), lines: p.slice(1).map((_, i) => [i, i + 1]), R: 36, H: Math.ceil(N / 3) * 122 + 10 };
}
/* Trả về: p = vị trí sao, m = sao thuộc nhiệm vụ nào, lead = sao mang số của từng nhiệm vụ, lines = nét nối */
function layout(t) {
  const z = signOf(t); if (!z) return winding(t);
  const N = size(t); let p = starsAt(z, ...(z.half ? MBOX : BOX[z.id] || [48, 40, 304, 250])), lines = z.lines.map(l => [...l]), m;
  if (p.length < N) { // ít sao hơn bài: thêm sao nhỏ ở giữa nét dài nhất, rồi đánh số lại theo đường nối
    while (p.length < N) { let b = 0; lines.forEach((l, i) => { if (dist(p[l[0]], p[l[1]]) > dist(p[lines[b][0]], p[lines[b][1]])) b = i; }); const [i, j] = lines[b]; p.push([(p[i][0] + p[j][0]) / 2, (p[i][1] + p[j][1]) / 2]); lines.splice(b, 1, [i, p.length - 1], [p.length - 1, j]); }
    m = []; let k = 0; const go = i => { m[i] = k++; lines.forEach(([a, b]) => { if (a === i && m[b] == null) go(b); if (b === i && m[a] == null) go(a); }); }; go(0);
  } else m = p.map((_, i) => Math.floor(i * N / p.length)); // nhiều sao hơn bài: mỗi bài thắp một nhóm sao
  const lead = []; for (let n = 0; n < N; n++) { const far = i => Math.min(1e4, ...lead.map(j => dist(p[i], p[j]))); lead.push(m.map((x, i) => x === n ? i : -1).filter(i => i >= 0).sort((a, b) => far(b) - far(a))[0]); }
  // giãn nhẹ những sao nằm sát nhau để ngón tay bé bấm trúng
  const L = new Set(lead), gap = (i, j) => L.has(i) && L.has(j) ? 50 : L.has(i) || L.has(j) ? 32 : 17;
  for (let k = 0; k < 300; k++) { let moved = false; for (let i = 0; i < p.length; i++) for (let j = 0; j < i; j++) { const d = dist(p[i], p[j]) || .01, g = gap(i, j); if (d < g - .2) { moved = true; const u = (g - d) / 2 / d, x = (p[i][0] - p[j][0]) * u, y = (p[i][1] - p[j][1]) * u; p[i] = [p[i][0] + x, p[i][1] + y]; p[j] = [p[j][0] - x, p[j][1] - y]; } } p.forEach(q => { q[0] = Math.min(370, Math.max(30, q[0])); q[1] = Math.max(30, q[1]); }); if (!moved) break; }
  return { p, m, lead, lines, R: 22, z, H: Math.max({ taurus: 205, aries: 235 }[z.id] || 0, ...p.map(q => q[1] + 38)) };
}
// hình con vật mờ phía sau; tọa độ gốc theo bản phác thảo rồi thu nhỏ cho khớp hộp vẽ
function beast(z, H, done) {
  if (z.half) return `<g transform="translate(${MBOX[0]} ${MBOX[1]}) scale(${MBOX[2] / 100})">${mascotSVG(z, done)}</g>`;
  if (z.id === "taurus") {
    const p = zodiacPoints(z, 110, 215, 720, 350), t1 = p[5], t2 = p[8], x = (p[2][0] + p[7][0]) / 2, y = (p[4][1] + p[2][1]) / 2;
    return `<g transform="translate(-14 -62) scale(.4)"><g fill="#8f83d6" opacity=".42"><ellipse cx="${x + 215}" cy="${y + 62}" rx="185" ry="104"/><rect x="${x + 75}" y="${y + 100}" width="40" height="125" rx="18"/><rect x="${x + 135}" y="${y + 110}" width="36" height="112" rx="17"/><rect x="${x + 290}" y="${y + 100}" width="38" height="122" rx="18"/><rect x="${x + 345}" y="${y + 80}" width="38" height="142" rx="18"/></g>
    <path d="M${x + 392} ${y + 40}q52 34 34 110" fill="none" stroke="#8f83d6" stroke-width="12" stroke-linecap="round" opacity=".6"/><path d="M${x + 48} ${y - 46}Q${x - 60} ${y - 150} ${t1}Q${x - 130} ${y - 70} ${x - 14} ${y - 22}ZM${x - 20} ${y - 34}Q${x - 150} ${y - 70} ${t2}Q${x - 170} ${y + 10} ${x - 52} ${y + 4}Z" fill="#fff" opacity=".3"/>
    <g transform="rotate(-24 ${x} ${y})"><ellipse cx="${x + 98}" cy="${y + 12}" rx="44" ry="19" fill="#a99ee6" opacity=".7"/><ellipse cx="${x}" cy="${y + 16}" rx="94" ry="72" fill="#6d61b8"/><ellipse cx="${x - 92}" cy="${y + 34}" rx="52" ry="42" fill="#d9d2ff"/></g>
    <circle cx="${x - 92}" cy="${y + 62}" r="7" fill="#2E294E"/><circle cx="${x - 60}" cy="${y + 54}" r="7" fill="#2E294E"/><path d="M${x - 94} ${y + 88}q20 14 44-4" stroke="#2E294E" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${x - 52}" cy="${y + 4}" r="13" fill="#fff"/><circle cx="${x - 55}" cy="${y + 5}" r="7" fill="#2E294E"/></g>`;
  }
  if (z.id === "aries") return `<g transform="translate(-12.5 -31.5) scale(.45)"><g opacity=".3" fill="#c9bfff"><ellipse cx="430" cy="380" rx="210" ry="118"/><circle cx="300" cy="300" r="66"/><circle cx="400" cy="275" r="70"/><circle cx="510" cy="290" r="64"/><circle cx="700" cy="370" r="80"/><path d="M660 440Q700 520 746 438Z"/><rect x="310" y="470" width="34" height="80" rx="16"/><rect x="520" y="470" width="34" height="80" rx="16"/></g><path d="M700 350q-56-84-96-20q-24 60 28 66q36-4 22-36" fill="none" stroke="#c9bfff" stroke-width="22" stroke-linecap="round" opacity=".45"/><circle cx="722" cy="362" r="8" fill="#2E294E"/></g>`;
  return `<g opacity=".17" transform="translate(${200 - 50 * 2.1} ${H / 2 - 54 * 2.1}) scale(2.1)" aria-hidden="true">${mascotSVG(buddyOf(z))}</g>`;
}
const zCard = t => { // thẻ chòm sao trên bản đồ
  const z = signOf(t), p = starsAt(z, ...(z.half ? [14, 9, 172, 82] : [14, 12, 172, 76])), N = size(t), ok = open(t);
  const on = i => isLit(t, Math.floor(i * N / p.length));
  const sky = `<svg viewBox="0 0 200 100" aria-hidden="true">${z.half ? `<g transform="translate(59 9) scale(.82)">${mascotSVG(z, lit(t) / N)}</g>` : ""}${z.lines.map(([i, j]) => `<path d="M${p[i]}L${p[j]}" stroke="${on(i) && on(j) ? "#FFD166" : "#9d94d6"}" stroke-width="2.2" stroke-linecap="round" ${on(i) && on(j) ? "" : `stroke-dasharray="1.5 4.5"`}/>`).join("")}${p.map(([x, y], i) => `<path d="${starPath(x, y, 7.5)}" fill="${on(i) ? "#FFD166" : "#5b5294"}" stroke="${on(i) ? "#fff3cf" : "#b3aae6"}" stroke-width="1.2"/>`).join("")}</svg>`;
  const body = `${z.half ? "" : `<span class="zi">${mascotBox(buddyOf(z), lit(t) / N)}</span>`}${sky}<b>${esc(z.vi)} <i>${z.en}</i></b><small>${t.icon} ${esc(t.vi)}</small><small>${ok ? `⭐ ${lit(t)}/${N}` : `🔒 cần ${need(t)} sao`}</small>`;
  return ok ? `<a class="zcard ${lit(t) === N ? "full" : ""}" href="#/planet/${t.id}">${body}</a>` : `<div class="zcard lock">${body}</div>`;
};
const starPath = (x, y, R) => "M" + Array.from({ length: 10 }, (_, k) => { const r = k % 2 ? R * .56 : R, a = Math.PI * (k / 5 - .5); return (x + r * Math.cos(a)).toFixed(1) + " " + (y + r * Math.sin(a)).toFixed(1); }).join("L") + "Z";
route(/^\/planet\/([\w-]+)$/, id => {
  const t = getTopic(id); if (!t) return notFound(); if (!open(t)) { location.hash = "#/"; return; }
  const g = layout(t), z = g.z, nx = nextStar(t), fresh = justLit && justLit.id === id ? justLit.n : -1; justLit = null;
  app.innerHTML = `<div class="crumb"><a href="#/">🌌 Bản đồ sao</a> › ${esc(t.vi)}</div>
  <h1>${z ? `${z.ic || t.icon} ${esc(z.vi)} <span class="en-name">${z.en}</span> ${spk(z.en)}` : `${t.icon} Chòm sao ${esc(t.vi)}`}</h1><p class="sub">${z ? `Chủ đề ${esc(t.vi)}. ` : ""}${nx < 0 ? "Em đã thắp sáng cả chòm sao! Bấm vào ngôi sao để chơi lại." : `Đã sáng ${lit(t)}/${size(t)} sao. Bấm vào ngôi sao đang nhấp nháy.`}</p>
  <svg class="sky" viewBox="0 0 400 ${Math.ceil(g.H)}">${z ? beast(z, g.H, lit(t) / size(t)) : ""}
  ${g.lines.map(([i, j]) => { const a = g.m[i], b = g.m[j], on = isLit(t, a) && isLit(t, b); return `<line class="${on ? "ray" : "dim"} ${on && (fresh === a || fresh === b) ? "new" : ""}" x1="${g.p[i][0]}" y1="${g.p[i][1]}" x2="${g.p[j][0]}" y2="${g.p[j][1]}"/>`; }).join("")}
  ${g.p.map(([x, y], i) => g.lead.includes(i) ? "" : `<g class="mini ${isLit(t, g.m[i]) ? "on" : ""} ${g.m[i] === fresh ? "new" : ""}"><path class="st" d="${starPath(x, y, 10)}" stroke-linejoin="round"/></g>`).join("")}
  ${g.lead.map((i, n) => { const [x, y] = g.p[i], R = g.R, on = isLit(t, n), can = on || n === nx, s = `<g class="${on ? "on" : ""} ${n === nx ? "next" : ""} ${n === fresh ? "new" : ""}"><circle cx="${x}" cy="${y}" r="${R + 3}" fill="transparent"/><path class="st" d="${starPath(x, y, R)}" stroke-linejoin="round"/><text x="${x}" y="${y + (R > 30 ? 7 : 5.5)}" font-size="${R > 30 ? 19 : 15}" fill="${can ? "#2E294E" : "#fff"}">${n + 1}</text></g>`;
    return can ? `<a href="#/mission/${id}/${n}" aria-label="Nhiệm vụ ${n + 1}${on ? ", đã sáng" : ""}">${s}</a>` : s; }).join("")}</svg>
  ${z && !z.half ? greet(buddyOf(z), nx < 0 ? `Mình là <b>${esc(buddyOf(z).vi)}</b>. Cảm ơn em đã thắp sáng cả chòm sao!` : `Mình là <b>${esc(buddyOf(z).vi)}</b>. Thắp thêm ${size(t) - lit(t)} ngôi sao nữa giúp mình nhé!`) : ""}
  <div class="modes" style="justify-content:center;margin-top:22px">${nx >= 0 ? `<a class="btn" href="#/mission/${id}/${nx}">🚀 Nhiệm vụ ${nx + 1}</a>` : ""}<a class="btn ghost" href="#/vocab/${id}">🃏 Học flashcard</a></div>`;
  if (fresh >= 0) { setTimeout(() => chime([659, 784, 988, 1175]), 900); if (nx < 0) setTimeout(confetti, 1200); }
  if (unlocked) { const u = unlocked; unlocked = null; const at = location.hash; setTimeout(() => location.hash === at && flight(u), fresh >= 0 ? 2600 : 300); }
});
/* ---------- 4 bạn linh vật đón bé ở các trang học ---------- */
const HELLO = {
  grammar: ["Hi! I'm Mit!", "Mình là <b>Vịt Mít</b>. Em chọn một bài, đọc ví dụ rồi làm bài tập cùng mình nhé!"],
  tenses: ["Hello! I'm Snowy!", "Mình là <b>Gấu Tuyết</b>. Em học thì hiện tại đơn trước nhé!"],
  talk: ["Hi! I'm Candy!", "Mình là <b>Cún Kẹo</b>. Em nghe trước, rồi nói theo mình thật to nào!"],
  test: ["Hello! I'm Dreamy!", "Mình là <b>Bướm Mơ</b>. Cứ bình tĩnh làm từng câu, sai thì mình học lại!"] };
FRIENDS.forEach(m => {
  const rt = routes.find(([re]) => re.test("/" + m.page)), old = rt[1];
  rt[1] = (...a) => { old(...a); const at = $(".sub", app) || $("h1", app); at.insertAdjacentHTML("afterend", greet(m, `${HELLO[m.page][1]} ${spk(HELLO[m.page][0])}`)); };
});
function overlay(html) { const o = document.createElement("div"); o.className = "over"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.innerHTML = `<div class="in">${html}</div>`; document.body.appendChild(o); return o; }
function flight(t) {
  const o = overlay(`<h1>${signOf(t) ? `Bay tới chòm sao ${signOf(t).vi}!` : "Bay sang hành tinh mới!"}</h1><div class="route"><div class="fly">${shipSVG()}</div>${ball(t)}</div><p>Em đủ sao để tới <b>${esc(t.vi)}</b> rồi.</p>
    <div class="modes" style="justify-content:center"><button class="btn" data-go>🪐 Đáp xuống</button><button class="btn ghost" data-no>Để sau</button></div>`);
  chime([392, 523, 659, 784, 1047], .05, .2);
  $("[data-go]", o).onclick = () => { o.remove(); location.hash = "#/planet/" + t.id; }; $("[data-no]", o).onclick = () => o.remove(); $("[data-go]", o).focus();
}

/* ---------- nhiệm vụ: 6 câu, 3 dạng chơi ---------- */
const YAY = ["Giỏi quá!", "Tuyệt vời!", "Chuẩn luôn!", "Bông thích quá!", "Đúng rồi nè!"], TRY = ["Gần đúng rồi, thử lại nhé!", "Không sao, nghe lại nào!", "Mình thử hình khác nha!", "Cứ từ từ, em làm được!"];
const any = a => a[Math.random() * a.length | 0];
route(/^\/mission\/([\w-]+)\/(\d+)$/, (id, num) => {
  const t = getTopic(id), n = +num; if (!t || n >= size(t)) return notFound(); if (!open(t)) { location.hash = "#/"; return; }
  const words = t.words.slice(n * 5, n * 5 + 5), w = shuffle(words);
  const kinds = ["listen", "listen", "rock", "rock", "word", "speak"], qs = kinds.map((k, i) => ({ k, w: w[i] || any(words) }));
  let i = 0, got = 0;
  app.innerHTML = `<div class="crumb"><a href="#/planet/${id}">⬅️ ${esc(t.vi)}</a> › Nhiệm vụ ${n + 1}</div>
  <div class="game"><div class="game-top"><div class="dots">${qs.map(() => "<i>⭐</i>").join("")}</div></div><div id="play"></div>
  <div class="buddy"><div class="pet" id="pet">${petSVG()}</div><div class="say" id="bub" aria-live="polite"></div></div></div>`;
  const box = $("#play"), live = () => box.isConnected, pet = $("#pet"), bub = $("#bub");
  const mood = (m, text) => { pet.innerHTML = petSVG(m); pet.classList.toggle("joy", m === "joy"); bub.innerHTML = text; };
  const others = x => { const o = [], ps = new Set([x.pic]), vs = new Set([x.vi]); for (const y of shuffle(t.words)) if (!ps.has(y.pic) && !vs.has(y.vi) && y.en !== x.en) { ps.add(y.pic); vs.add(y.vi); o.push(y); if (o.length === 3) break; } return o; };
  const dots = () => app.querySelectorAll(".dots i").forEach((d, k) => d.className = k < i ? "on" : k === i ? "now" : "");
  const right = async (x, first, el) => {
    const pts = first ? 10 : 5; got += pts; const L = log(); L.all++; if (first) L.ok++; else A.miss[x.en] = (A.miss[x.en] || 0) + 1;
    beep(true); addDust(pts, el); mood("joy", `${any(YAY)} <b>${esc(x.en)}</b> là <b>${esc(x.vi)}</b>.`); i++; dots();
    await wait(450); if (!live()) return; say(x.en); await wait(1500); if (live()) step();
  };
  const oops = x => { beep(false); mood("smile", any(TRY)); setTimeout(() => live() && say(x.en), 450); };
  function step() {
    if (i >= qs.length) return finish(); dots();
    const { k, w: x } = qs[i]; let first = true, lock = false;
    if (k === "listen" || k === "word") {
      const o = shuffle([x, ...others(x)]), pics = k === "listen";
      box.innerHTML = `<div class="ask">${pics ? `<button class="ear" aria-label="Nghe từ">🔊</button><button class="btn ghost small" id="see">👁️ Xem chữ</button>` : `<span class="pic">${x.pic}</span><button class="ear" aria-label="Nghe từ">🔊</button>`}</div>
        <div class="picks ${pics ? "" : "words"}">${o.map((y, j) => `<button data-j="${j}" ${pics ? `aria-label="Hình ${j + 1}"` : ""}>${pics ? y.pic : esc(y.en)}</button>`).join("")}</div>`;
      mood("smile", pics ? "Nghe rồi chạm vào hình đúng nhé!" : "Hình này tiếng Anh là gì nhỉ?");
      $(".ear", box).onclick = () => say(x.en); if (pics) { setTimeout(() => live() && say(x.en), 350); $("#see", box).onclick = e => e.target.outerHTML = `<b>${esc(x.en)}</b>`; }
      box.querySelectorAll(".picks button").forEach(b => b.onclick = () => {
        if (lock) return;
        if (o[+b.dataset.j] === x) { lock = true; b.classList.add("yes"); right(x, first, b); } else { first = false; b.classList.add("no"); oops(x); }
      });
    } else if (k === "rock") {
      const o = shuffle([x, ...others(x)]), pos = [[4, 5], [54, 11], [8, 41], [51, 47]];
      box.innerHTML = `<div class="ask"><span class="pic">${x.pic}</span><span>${esc(x.vi)}</span>${spk(x.en)}</div><div class="belt">${o.map((y, j) => `<button class="rock" data-j="${j}" style="left:${pos[j][0]}%;top:${pos[j][1]}%">${esc(y.en)}</button>`).join("")}<div class="gun">${shipSVG()}</div></div>`;
      mood("smile", "Bắn thiên thạch mang từ đúng nào!");
      const belt = $(".belt", box);
      box.querySelectorAll(".rock").forEach(b => b.onclick = () => {
        if (lock) return;
        const B = belt.getBoundingClientRect(), r = b.getBoundingClientRect(), x0 = B.width / 2, y0 = B.height - 90, dx = r.left - B.left + r.width / 2 - x0, dy = r.top - B.top + r.height / 2 - y0;
        const beam = document.createElement("div"); beam.className = "beam"; beam.style.cssText = `left:${x0}px;top:${y0}px;width:${Math.hypot(dx, dy)}px;transform:rotate(${Math.atan2(dy, dx)}rad)`; belt.appendChild(beam); setTimeout(() => beam.remove(), 380);
        if (o[+b.dataset.j] === x) { lock = true; right(x, first, b); b.classList.add("boom"); } else { first = false; b.classList.add("dodge"); oops(x); }
      });
    } else {
      const key = `m-${id}-${n}`;
      box.innerHTML = `<div class="speakbox"><div class="pic">${x.pic}</div><div class="en">${esc(x.en)}</div><div>${esc(x.ipa)} · ${esc(x.vi)}</div>
        <div class="row"><button class="ear" aria-label="Nghe mẫu">🔊</button></div>
        <div class="row"><button class="btn pink" id="mic" title="Ghi âm giọng em">🎙️</button><button class="btn ghost" data-play="1" hidden>▶️ Nghe giọng em</button><button class="btn green" id="said">✅ Em nói xong</button></div></div>`;
      mood("smile", `Nói cùng Bông nào: <b>${esc(x.en)}</b>! Em ghi âm để nghe lại cũng được.`); setTimeout(() => live() && say(x.en), 350);
      $(".ear", box).onclick = () => say(x.en); $("#mic", box).onclick = e => __talk.toggleRec(key, e.currentTarget);
      $("[data-play]", box).onclick = () => { new Audio(__talk.clips[key]).play(); mood("joy", "Giọng em hay quá!"); };
      $("#said", box).onclick = e => { if (lock) return; lock = true; __talk.stopRec(); right(x, true, e.currentTarget); };
    }
  }
  function finish() {
    const again = isLit(t, n), before = allLit(), bonus = again ? 10 : 20, wasOpen = new Set(PLANETS.filter(open));
    P.stars[`m-${id}-${n}`] = 1; log().mission++; markDay(); got += bonus; addDust(bonus); save();
    if (allLit() > before) unlocked = PLANETS.find(p => !wasOpen.has(p) && open(p)) || null;
    confetti(); chime([523, 659, 784, 1047]); mood("joy", again ? "Em ôn lại giỏi quá!" : "Một ngôi sao mới nè! Đưa nó lên trời thôi!");
    box.innerHTML = `<div class="speakbox"><div class="bigstar">🌟</div><h1>${again ? "Ôn bài xong rồi!" : "Em có một ngôi sao mới!"}</h1><p>+${got} ✨ Bụi sao</p>
      <div class="learnt">${words.map(x => `<span>${x.pic} ${esc(x.en)} ${spk(x.en)}</span>`).join("")}</div>
      <div class="row"><button class="btn" id="up">✨ ${again ? "Về chòm sao" : "Thắp sáng chòm sao"}</button></div></div>`;
    $("#up", box).onclick = () => { if (!again) justLit = { id, n }; location.hash = "#/planet/" + id; };
  }
  step();
});

/* ---------- tàu vũ trụ và phòng của Bông ---------- */
const SHOP = [
  { kind: "color", name: "🎨 Màu sơn", items: [["c-white", "Trắng", 0], ["c-pink", "Hồng", 40], ["c-mint", "Bạc hà", 40], ["c-gold", "Vàng", 60], ["c-rainbow", "Cầu vồng", 150]] },
  { kind: "hat", name: "🎩 Mũ cho tàu", items: [["h-cap", "Mũ lưỡi trai", 50, "🧢"], ["h-bow", "Nơ hồng", 50, "🎀"], ["h-top", "Mũ ảo thuật", 70, "🎩"], ["h-crown", "Vương miện", 120, "👑"]] },
  { kind: "wing", name: "🧚 Cánh", items: [["w-bolt", "Cánh tia chớp", 80, "⚡"], ["w-fairy", "Cánh tiên", 120, "🧚"]] }];
const ROOM = [["r-bed", "Giường êm", 60, "🛏️", "left:4%;bottom:6%;font-size:84px"], ["r-plant", "Chậu cây", 30, "🪴", "right:4%;bottom:10%;font-size:60px"], ["r-pic", "Tranh hành tinh", 40, "🖼️", "left:12%;top:10%;font-size:58px"], ["r-moon", "Đèn trăng", 50, "🌙", "right:12%;top:8%;font-size:52px"], ["r-tele", "Kính thiên văn", 90, "🔭", "right:20%;bottom:20%;font-size:58px"], ["r-ball", "Quả bóng", 30, "⚽", "left:34%;bottom:3%;font-size:34px"], ["r-fish", "Bể cá", 70, "🐠", "left:36%;top:34%;font-size:42px"], ["r-bear", "Gấu bông", 60, "🧸", "left:27%;bottom:26%;font-size:44px"]];
let tab = "ship";
route(/^\/ship$/, () => {
  const good = (id, name, price, icon, use) => { const own = !price || A.own.includes(id); return `<button class="good ${use ? "use" : ""}" data-id="${id}" data-price="${price}">${COLORS[id] ? `<span class="sw" style="background:linear-gradient(${[...COLORS[id], ...COLORS[id]].slice(0, Math.max(2, COLORS[id].length)).join(",")})"></span>` : `<span class="i">${icon}</span>`}${name}<small>${use ? "Đang dùng" : own ? "Đã có" : `✨ ${price}`}</small></button>`; };
  const inRoom = r => A.room.includes(r[0]);
  app.innerHTML = `<div class="crumb"><a href="#/">🌌 Bản đồ sao</a> › Tàu và phòng</div><h1>🛠️ Xưởng của phi hành gia</h1><p class="sub">Em có <b>${A.dust} ✨ Bụi sao</b>. Làm nhiệm vụ hoặc bài tập để có thêm.</p>
  <div class="modes"><button class="btn ${tab === "ship" ? "" : "ghost"}" data-tab="ship">🚀 Tàu vũ trụ</button><button class="btn ${tab === "room" ? "" : "ghost"}" data-tab="room">🏠 Phòng của Bông</button></div>
  <div class="dock"><div class="stage">${tab === "ship" ? shipSVG() : `<div class="room">${ROOM.filter(inRoom).map(r => `<span class="it" style="${r[4]}">${r[3]}</span>`).join("")}<div class="pet">${petSVG(A.room.length ? "joy" : "smile")}</div></div>`}</div>
  <div>${tab === "ship" ? SHOP.map(g => `<h2 style="margin-top:0">${g.name}</h2><div class="shop">${g.items.map(x => good(x[0], x[1], x[2], x[3], A.ship[g.kind] === x[0])).join("")}</div>`).join("") : `<h2 style="margin-top:0">🧸 Đồ trong phòng</h2><div class="shop">${ROOM.map(r => good(r[0], r[1], r[2], r[3], inRoom(r))).join("")}</div>`}</div></div>`;
  app.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
  app.querySelectorAll(".good").forEach(b => b.onclick = () => {
    const id = b.dataset.id, price = +b.dataset.price, own = !price || A.own.includes(id);
    if (!own) { if (A.dust < price) { beep(false); return toast(`Còn thiếu ${price - A.dust} ✨ nữa thôi, làm thêm nhiệm vụ nhé!`); } A.dust -= price; A.own.push(id); chime([523, 784, 1047]); confetti(); }
    if (id[0] === "r") { const k = A.room.indexOf(id); if (k < 0) A.room.push(id); else A.room.splice(k, 1); }
    else { const kind = { c: "color", h: "hat", w: "wing" }[id[0]]; A.ship[kind] = A.ship[kind] === id && kind !== "color" ? "" : id; }
    const y = scrollY; save(); render(); scrollTo(0, y);
  });
});

/* ---------- hẹn giờ nghỉ mắt: chỉ đếm khi đang học, không cắt ngang nhiệm vụ ---------- */
let sess = 0, act = Date.now(), resting = false;
["pointerdown", "keydown", "scroll"].forEach(e => window.addEventListener(e, () => act = Date.now(), { passive: true }));
function tick(s) {
  if (document.hidden || resting || Date.now() - act > 120000) return;
  sess += s; log().sec += s; if (sess % 60 < s) save();
  if (A.rest && sess >= A.rest * 60 && !/^#\/mission/.test(location.hash) && !document.querySelector(".over,.rec")) showRest();
}
setInterval(() => tick(5), 5000);
function showRest() {
  if (resting) return; resting = true; if ("speechSynthesis" in window) speechSynthesis.cancel();
  let c = 20; const o = overlay(`<div class="pet">${petSVG("sleep")}</div><h1>Nghỉ mắt cùng Bông nhé!</h1><p>Em nhìn ra xa ngoài cửa sổ, chớp mắt chậm rãi và vươn vai.</p><div class="count">${c}</div><button class="btn" hidden>😊 Em nghỉ xong rồi</button>`);
  const b = $("button", o), n = $(".count", o);
  const iv = setInterval(() => { n.textContent = --c; if (c <= 0) { clearInterval(iv); n.textContent = "👏"; b.hidden = false; b.focus(); chime([523, 659]); } }, 1000);
  b.onclick = () => { o.remove(); resting = false; sess = 0; act = Date.now(); if (location.hash.length < 3) render(); };
}

/* ---------- khu phụ huynh ---------- */
let passed = false; window.addEventListener("hashchange", () => { if (location.hash !== "#/parent") passed = false; });
route(/^\/parent$/, () => {
  if (!passed) {
    const a = 12 + Math.random() * 8 | 0, b = 3 + Math.random() * 6 | 0;
    app.innerHTML = `<div class="panel gate"><h2>👨‍👩‍👧 Khu vực phụ huynh</h2><p>Người lớn giải giúp phép tính này để vào:</p><p style="font-size:30px;font-weight:900">${a} × ${b} = ?</p><form><input inputmode="numeric" aria-label="Kết quả" autocomplete="off"><button class="btn">Mở</button></form><p id="gm"></p><a href="#/">⬅️ Về bản đồ sao</a></div>`;
    $("form", app).onsubmit = e => { e.preventDefault(); if (+$("input", app).value === a * b) { passed = true; render(); } else { render(); $("#gm").textContent = "Chưa khớp, mời thử phép tính mới."; } };
    $("input", app).focus(); return;
  }
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [["CN", "T2", "T3", "T4", "T5", "T6", "T7"][d.getDay()], A.log[dayKey(d)] || { sec: 0, mission: 0, ex: 0, ok: 0, all: 0 }]; });
  const sum = k => days.reduce((a, [, l]) => a + l[k], 0), mins = days.map(([, l]) => Math.round(l.sec / 60)), top = Math.max(10, ...mins);
  const miss = Object.entries(A.miss).sort((a, b) => b[1] - a[1]).slice(0, 8);
  app.innerHTML = `<div class="crumb"><a href="#/">🌌 Bản đồ sao</a> › Phụ huynh</div><h1>👨‍👩‍👧 Khu vực phụ huynh</h1>
  <div class="panel"><h2>Báo cáo 7 ngày qua</h2>
    <p><b>${sum("sec") < 60 ? "Dưới 1" : Math.round(sum("sec") / 60)} phút</b> học trong <b>${days.filter(([, l]) => l.sec || l.mission || l.ex).length} ngày</b>, <b>${sum("mission")}</b> nhiệm vụ, <b>${sum("ex")}</b> bài tập khác. ${sum("all") ? `Trong nhiệm vụ, bé trả lời đúng ngay lần đầu <b>${Math.round(sum("ok") / sum("all") * 100)}%</b>.` : ""}</p>
    <div class="week" role="img" aria-label="Số phút học mỗi ngày: ${days.map(([n], i) => `${n} ${mins[i]}`).join(", ")}">${days.map(([n], i) => `<div>${mins[i] || ""}<i style="height:${mins[i] / top * 100}px"></i>${n}</div>`).join("")}</div><small>Số phút học mỗi ngày. Chỉ tính lúc bé đang thao tác trên trang.</small>
    <h3>Từ nên ôn thêm</h3><p>${miss.length ? miss.map(([w]) => `<b>${esc(w)}</b>`).join(" · ") : "Chưa có từ nào bé hay nhầm."}</p></div>
  <div class="panel"><h2>Cài đặt</h2>
    <label class="set">👀 Nhắc nghỉ mắt sau<select id="sRest">${[[15, "15 phút"], [20, "20 phút"], [0, "Tắt"]].map(([v, n]) => `<option value="${v}" ${A.rest === v ? "selected" : ""}>${n}</option>`).join("")}</select></label>
    <label class="set">🔔 Âm thanh hiệu ứng<select id="sMute"><option value="">Bật</option><option value="1" ${A.mute ? "selected" : ""}>Tắt</option></select></label>
    <div class="set">Xem thử màn hình nghỉ mắt<button class="btn small" id="sTry">👀 Xem thử</button></div>
    <div class="set"><span>Xóa toàn bộ tiến độ<br><small>Mất hết sao, Bụi sao và đồ đã mua. Không khôi phục được.</small></span><button class="btn ghost small" id="sReset">🗑️ Xóa</button></div></div>
  <p class="sub">Mọi dữ liệu, kể cả ghi âm, chỉ nằm trên máy này. Web không gửi thông tin của bé đi đâu.</p>`;
  $("#sRest").onchange = e => { A.rest = +e.target.value; sess = 0; save(); toast("Đã lưu"); }; $("#sMute").onchange = e => { A.mute = !!e.target.value; save(); toast("Đã lưu"); };
  $("#sTry").onclick = showRest; $("#sReset").onclick = () => { if (confirm("Xóa hết tiến độ học? Không khôi phục được.")) { localStorage.removeItem(KEY); location.reload(); } };
});
window.__astro = { didDeck: () => { const L = log(); L.deck = (L.deck || 0) + 1; save(); }, layout, signOf, A, PLANETS, size, lit, open, need, tick, showRest, setSess: v => sess = v };
})();
