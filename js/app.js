/* ===== Primary English for Ben — app ===== */
const $ = (s, el = document) => el.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const CONTR = { "don't": "do not", "doesn't": "does not", "didn't": "did not", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "can't": "cannot", "shouldn't": "should not", "mustn't": "must not", "couldn't": "could not", "can not": "cannot", "won't": "will not", "haven't": "have not", "hasn't": "has not", "hadn't": "had not", "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is", "it's": "it is", "let's": "let us" };
const ansNorm = s => { let t = norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g, ""); for (const [k, v] of Object.entries(CONTR)) t = t.split(k).join(v); return t; };
const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[.?!,]/g, "").replace(/\s+/g, " ").trim();

/* ---------- lưu tiến độ ---------- */
const KEY = "peb_progress_v1";
const P = Object.assign({ learned: {}, best: {}, stars: {}, days: [] }, JSON.parse(localStorage.getItem(KEY) || "{}"));
function save() { localStorage.setItem(KEY, JSON.stringify(P)); updateStars(); }
function today() { return new Date().toISOString().slice(0, 10); }
function markDay() { if (!P.days.includes(today())) { P.days.push(today()); save(); } }
function streak() {
  let n = 0, d = new Date();
  while (P.days.includes(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const totalStars = () => Object.values(P.stars).reduce((a, b) => a + b, 0);
function updateStars() { $("#starCount").textContent = totalStars(); }
function learnedCount(tid) { return (P.learned[tid] || []).length; }
function toggleLearned(tid, en) {
  const L = P.learned[tid] = P.learned[tid] || [];
  const i = L.indexOf(en); if (i >= 0) L.splice(i, 1); else L.push(en);
  save(); markDay();
}
function recordScore(key, pct) {
  const st = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
  P.best[key] = Math.max(P.best[key] || 0, pct);
  P.stars[key] = Math.max(P.stars[key] || 0, st);
  save(); markDay(); return st;
}
const starsFor = pre => Math.max(0, ...Object.keys(P.stars).filter(k => k === pre || k.startsWith(pre + "-s")).map(k => P.stars[k]));
const bestFor = pre => { const v = Object.keys(P.best).filter(k => k === pre || k.startsWith(pre + "-s")).map(k => P.best[k]); return v.length ? Math.max(...v) : null; };
const qCount = () => +(localStorage.getItem("peb_qn") || 10);
const starStr = n => "⭐".repeat(n) + "☆".repeat(3 - n);

/* ---------- âm thanh ---------- */
let voice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
  voice = vs.find(v => /en-US/i.test(v.lang) && /female|zira|aria|jenny|samantha|google us/i.test(v.name)) || vs.find(v => /en-US/i.test(v.lang)) || vs[0] || null;
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(text, rate = 0.85) {
  if (!("speechSynthesis" in window)) return toast("Trình duyệt chưa hỗ trợ đọc phát âm 😢");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = rate; if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}
let actx;
function beep(ok) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [660, 880] : [300, 220];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = ok ? "sine" : "square"; o.frequency.value = f;
      g.gain.setValueAtTime(.12, actx.currentTime + i * .12);
      g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + i * .12 + .2);
      o.connect(g).connect(actx.destination); o.start(actx.currentTime + i * .12); o.stop(actx.currentTime + i * .12 + .22);
    });
  } catch (e) { }
}
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2000); }
function confetti() {
  const em = ["🎉", "⭐", "🎈", "✨", "🌟", "🍭"];
  for (let i = 0; i < 28; i++) {
    const s = document.createElement("div"); s.className = "confetti";
    s.textContent = em[i % em.length]; s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = 1.8 + Math.random() * 1.6 + "s"; document.body.appendChild(s);
    setTimeout(() => s.remove(), 3600);
  }
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-say]"); if (b) { e.preventDefault(); e.stopPropagation(); say(b.dataset.say); }
});
const spk = t => `<button class="speak" data-say="${esc(t)}" title="Nghe đọc">🔊</button>`;

/* ---------- router ---------- */
const routes = [];
const route = (re, fn) => routes.push([re, fn]);
function render() {
  speechSynthesis && speechSynthesis.cancel && speechSynthesis.cancel();
  const h = location.hash.slice(1) || "/";
  for (const [re, fn] of routes) { const m = h.match(re); if (m) { fn(...m.slice(1)); break; } }
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", h.startsWith("/" + a.dataset.nav) || (a.dataset.nav === "talk" && h.startsWith("/translate")) || (a.dataset.nav === "tenses" && h.startsWith("/tense")) || (a.dataset.nav === "tenses" && h.startsWith("/irregular"))));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);

/* ---------- trang chủ ---------- */
route(/^\/$/, () => {
  const totalWords = TOPICS.reduce((a, t) => a + t.words.length, 0);
  const learned = TOPICS.reduce((a, t) => a + learnedCount(t.id), 0);
  app.innerHTML = `
  <section class="hero">
    <div class="owl">🦉</div>
    <div style="flex:1;min-width:240px">
      <h1>Hello Ben! Let's learn English!</h1>
      <p>Học từ vựng theo chủ đề, ngữ pháp cơ bản và các thì tiếng Anh — vừa học vừa chơi 🎮</p>
    </div>
  </section>
  <div class="statrow">
    <div class="stat"><b>${learned}/${totalWords}</b><span>Từ đã thuộc</span></div>
    <div class="stat"><b>${totalStars()}</b><span>Ngôi sao ⭐</span></div>
    <div class="stat"><b>${streak()} 🔥</b><span>Ngày học liên tiếp</span></div>
    <div class="stat"><b>${TOPICS.length}</b><span>Chủ đề từ vựng</span></div>
  </div>
  <div class="grid big3">
    <a class="card" href="#/vocab"><div class="ic">📚</div><h3>Từ vựng</h3><p>${TOPICS.length} chủ đề · ${totalWords} từ · flashcard, nghe, đánh vần, ghép cặp</p></a>
    <a class="card" href="#/grammar"><div class="ic">🧩</div><h3>Ngữ pháp cơ bản</h3><p>${GRAMMAR.length} bài: to be, a/an, số nhiều, can, giới từ…</p></a>
    <a class="card" href="#/tenses"><div class="ic">⏰</div><h3>Các thì tiếng Anh</h3><p>12 thì + "be going to": công thức, dấu hiệu, ví dụ và bài tập</p></a>
    <a class="card" href="#/talk"><div class="ic">💬</div><h3>Hội thoại & Luyện dịch</h3><p>${DIALOGUES.length} hội thoại: nghe, shadowing, đóng vai, ghi âm · ${TRANSLATIONS.length} đề dịch</p></a>
    <a class="card" href="#/test"><div class="ic">🏆</div><h3>Kiểm tra tổng hợp</h3><p>Làm bài ngẫu nhiên để ôn tập và nhận sao</p></a>
  </div>
  <h2>🌟 Học tiếp nào</h2>
  <div class="grid">${TOPICS.slice(0, 4).map(topicCard).join("")}</div>`;
});

/* ---------- từ vựng ---------- */
function topicCard(t) {
  const n = learnedCount(t.id), pct = Math.round(n / t.words.length * 100);
  const st = Math.max(...["mean", "word", "listen", "spell", "type", "match"].map(m => P.stars[`v-${t.id}-${m}`] || 0));
  return `<a class="card" href="#/vocab/${t.id}" style="border-top:8px solid ${t.color}">
    ${st ? `<span class="starsmall">${"⭐".repeat(st)}</span>` : ""}
    <div class="ic">${t.icon}</div><h3>${t.vi}</h3><p>${t.name} · ${t.words.length} từ</p>
    <div class="bar"><i style="width:${pct}%"></i></div><p style="font-size:13px;margin-top:4px">Đã thuộc ${n}/${t.words.length}</p></a>`;
}
route(/^\/vocab$/, () => {
  app.innerHTML = `<h1>📚 Từ vựng theo chủ đề</h1><p class="sub">Chọn một chủ đề để học. Mỗi chủ đề có 30–50 từ kèm phiên âm, hình minh họa và trò chơi luyện tập. Mỗi tính từ có sẵn dạng so sánh hơn và so sánh nhất.</p>
  <input class="search" id="q" placeholder="🔍 Tìm từ (tiếng Anh hoặc tiếng Việt)…"><div id="sr"></div>
  ${[["", "🌈 Chủ đề cơ bản"], ["noun", "📦 Danh từ theo chủ đề"], ["adj", "✨ Tính từ theo chủ đề"]].map(([k, h]) => `<h2>${h}</h2><div class="grid">${TOPICS.filter(t => (t.group || "") === k).map(topicCard).join("")}</div>`).join("")}`;
  $("#q").addEventListener("input", e => {
    const q = norm(e.target.value);
    if (q.length < 2) return $("#sr").innerHTML = "";
    const hits = [];
    TOPICS.forEach(t => t.words.forEach(w => { if (norm(w.en).includes(q) || norm(w.vi).includes(q)) hits.push([t, w]); }));
    $("#sr").innerHTML = `<div class="words" style="margin-top:12px">${hits.slice(0, 24).map(([t, w]) => wordCard(t, w)).join("") || "<p>Không tìm thấy từ nào.</p>"}</div>`;
  });
});
function wordCard(t, w) {
  const on = (P.learned[t.id] || []).includes(w.en);
  return `<div class="word ${on ? "learned" : ""}">
    <div class="pic">${w.pic}</div>
    <div class="body"><div class="en">${esc(w.en)}</div><div class="ipa">${esc(w.ipa)}</div><div class="vi">${esc(w.vi)}</div>${w.note ? `<div class="note">${esc(w.note)}</div>` : ""}</div>
    ${spk(w.en)}<button class="chk" data-learn="${t.id}|${esc(w.en)}" title="Đánh dấu đã thuộc">✅</button></div>`;
}
const getTopic = id => TOPICS.find(t => t.id === id);
route(/^\/vocab\/([\w-]+)$/, id => {
  const t = getTopic(id); if (!t) return notFound();
  app.innerHTML = `<div class="crumb"><a href="#/vocab">📚 Từ vựng</a> › ${t.vi}</div>
  <h1>${t.icon} ${t.vi} <span style="color:var(--muted);font-size:22px">· ${t.name}</span></h1>
  <p class="sub">Bấm 🔊 để nghe, bấm ✅ khi đã thuộc từ. Sau đó chọn một trò chơi để luyện tập.</p>
  <div class="modes">
    <a class="btn" href="#/vocab/${id}/flash">🃏 Flashcard</a>
    <span style="align-self:center;font-weight:800">Số câu:</span>${[10, 20, 30].map(n => `<button class="btn small ${qCount() === n ? "blue" : "ghost"}" data-qn="${n}">${n}</button>`).join("")}
  </div><div class="modes">
    <a class="btn blue" href="#/vocab/${id}/quiz/mean">📝 Chọn nghĩa</a>
    <a class="btn blue" href="#/vocab/${id}/quiz/word">🖼️ Nhìn hình chọn từ</a>
    <a class="btn green" href="#/vocab/${id}/quiz/listen">🎧 Nghe & chọn</a>
    <a class="btn green" href="#/vocab/${id}/quiz/spell">🔤 Đánh vần</a>
    <a class="btn" href="#/vocab/${id}/quiz/type">⌨️ Gõ từ</a>
    <a class="btn ghost" href="#/vocab/${id}/match">🧠 Ghép cặp</a>
  </div>
  <div class="words" id="wl">${t.words.map(w => wordCard(t, w)).join("")}</div>`;
  app.querySelectorAll("[data-qn]").forEach(b => b.onclick = () => { localStorage.setItem("peb_qn", b.dataset.qn); render(); toast(`Mỗi bài luyện sẽ có ${b.dataset.qn} câu`); });
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-learn]"); if (!b) return;
  const [tid, en] = b.dataset.learn.split("|"); toggleLearned(tid, en);
  b.closest(".word").classList.toggle("learned");
});

/* flashcard */
route(/^\/vocab\/([\w-]+)\/flash$/, id => {
  const t = getTopic(id); if (!t) return notFound();
  let list = [...t.words], i = 0;
  app.innerHTML = `<div class="crumb"><a href="#/vocab">📚 Từ vựng</a> › <a href="#/vocab/${id}">${t.vi}</a> › Flashcard</div>
  <h1>🃏 Flashcard: ${t.vi}</h1><p class="sub">Bấm vào thẻ để lật. Phím ← → để chuyển thẻ, phím cách để lật.</p>
  <div class="flash-wrap"><div class="counter" id="fc"></div>
    <div class="flash" id="card"><div class="flash-in">
      <div class="face front"><div class="pic" id="fp"></div><div class="en" id="fe"></div><div class="ipa" id="fi"></div><div class="hint">Bấm để xem nghĩa 👆</div></div>
      <div class="face back"><div class="pic" id="bp"></div><div class="vi" id="bv"></div><div class="note" id="bn" style="color:#c2255c"></div><div class="hint">Bấm để lật lại</div></div>
    </div></div>
    <div class="modes" style="justify-content:center">
      <button class="btn ghost" id="prev">⬅️ Trước</button><button class="btn blue" id="sp">🔊 Nghe</button>
      <button class="btn green" id="know">✅ Đã thuộc</button><button class="btn ghost" id="next">Tiếp ➡️</button>
      <button class="btn ghost" id="mix">🔀 Trộn thẻ</button>
    </div></div>`;
  const card = $("#card");
  function show() {
    const w = list[i]; card.classList.remove("flip");
    $("#fc").textContent = `Thẻ ${i + 1} / ${list.length}`;
    $("#fp").textContent = w.pic; $("#fe").textContent = w.en; $("#fi").textContent = w.ipa;
    $("#bp").textContent = w.pic; $("#bv").textContent = w.vi; $("#bn").textContent = w.note;
    const on = (P.learned[id] || []).includes(w.en);
    $("#know").textContent = on ? "↩️ Bỏ đánh dấu" : "✅ Đã thuộc";
    say(w.en);
  }
  card.onclick = () => card.classList.toggle("flip");
  $("#prev").onclick = () => { i = (i - 1 + list.length) % list.length; show(); };
  $("#next").onclick = () => { i = (i + 1) % list.length; show(); };
  $("#sp").onclick = () => say(list[i].en);
  $("#know").onclick = () => { toggleLearned(id, list[i].en); toast("Đã lưu tiến độ ✔"); i = (i + 1) % list.length; show(); };
  $("#mix").onclick = () => { list = shuffle(list); i = 0; show(); };
  document.onkeydown = e => {
    if (!$("#card")) return (document.onkeydown = null);
    if (e.key === "ArrowRight") $("#next").click(); else if (e.key === "ArrowLeft") $("#prev").click();
    else if (e.key === " ") { e.preventDefault(); card.classList.toggle("flip"); }
  };
  show();
});

/* quiz từ vựng */
const hintOf = en => en.split("").map((c, i) => c === " " ? "  " : /[A-Za-z]/.test(c) ? (i === 0 || en[i - 1] === " " ? c : "_") : c).join(" ");
const MODE_NAME = { mean: "📝 Chọn nghĩa", word: "🖼️ Nhìn hình chọn từ", listen: "🎧 Nghe & chọn", spell: "🔤 Đánh vần", type: "⌨️ Gõ từ" };
route(/^\/vocab\/([\w-]+)\/quiz\/(\w+)$/, (id, mode) => {
  const t = getTopic(id); if (!t || !MODE_NAME[mode]) return notFound();
  const N = qCount(), pool = pick(t.words, N);
  const items = pool.map(w => {
    const others = pick(t.words.filter(x => x.en !== w.en && x.vi !== w.vi), 3);
    if (mode === "mean") { const o = shuffle([w, ...others]); return { t: "mc", q: `${spk(w.en)} <span>${esc(w.en)}</span> <span style="color:var(--muted);font-size:18px">${esc(w.ipa)}</span>`, o: o.map(x => x.vi), a: o.indexOf(w), e: `${w.en} = ${w.vi}`, auto: w.en }; }
    if (mode === "word") { const o = shuffle([w, ...others]); return { t: "mc", q: `<span class="pic">${w.pic}</span><span>${esc(w.vi)}</span>`, o: o.map(x => x.en), a: o.indexOf(w), e: `${w.vi} = ${w.en} ${w.ipa}`, sayAfter: w.en }; }
    if (mode === "listen") { const o = shuffle([w, ...others]); return { t: "mc", q: `<button class="btn blue" data-say="${esc(w.en)}">🔊 Nghe lại</button><span>Em nghe thấy từ nào?</span>`, o: o.map(x => `${x.pic} ${x.en}`), a: o.indexOf(w), e: `Từ vừa đọc: ${w.en} (${w.vi})`, auto: w.en }; }
    if (mode === "type") return { t: "fill", q: `<span class="pic">${w.pic}</span><span>${esc(w.vi)}</span> ${spk(w.en)}<div style="flex-basis:100%;font-size:20px;letter-spacing:4px;color:var(--muted)">💡 ${esc(hintOf(w.en))} <small style="letter-spacing:0">(${w.en.replace(/[^A-Za-z]/g, "").length} chữ cái)</small></div>`, a: [w.en], e: `${w.vi} = ${w.en} ${w.ipa}`, sayAfter: w.en };
    return { t: "spell", word: w, q: `<span class="pic">${w.pic}</span><span>${esc(w.vi)}</span> ${spk(w.en)}`, a: [w.en], e: `${w.vi} = ${w.en}`, auto: w.en };
  });
  app.innerHTML = `<div class="crumb"><a href="#/vocab">📚 Từ vựng</a> › <a href="#/vocab/${id}">${t.vi}</a> › ${MODE_NAME[mode]}</div>
  <h1>${MODE_NAME[mode]}: ${t.vi}</h1><p class="sub">${N} câu ngẫu nhiên (đổi số câu ở trang chủ đề). Đúng từ 90% được 3 sao ⭐⭐⭐</p><div id="ex"></div>`;
  runExercise($("#ex"), items, `v-${id}-${mode}`, `#/vocab/${id}`);
});

/* ghép cặp */
route(/^\/vocab\/([\w-]+)\/match$/, id => {
  const t = getTopic(id); if (!t) return notFound();
  app.innerHTML = `<div class="crumb"><a href="#/vocab">📚 Từ vựng</a> › <a href="#/vocab/${id}">${t.vi}</a> › Ghép cặp</div>
  <h1>🧠 Ghép cặp: ${t.vi}</h1><p class="sub">Bấm 1 từ tiếng Anh rồi bấm nghĩa tiếng Việt tương ứng. Mỗi lượt 6 cặp.</p>
  <div class="ex"><div class="ex-top"><span id="mr"></span><span id="mm"></span></div><div class="match" id="mg"></div></div>`;
  const rounds = { 10: 3, 20: 4, 30: 5 }[qCount()] || 3, words = pick(t.words, rounds * 6); let r = 0, miss = 0, sel = null, done = 0;
  function round() {
    const set = words.slice(r * 6, r * 6 + 6); done = 0; sel = null;
    $("#mr").textContent = `Lượt ${r + 1} / ${rounds}`; $("#mm").textContent = `Sai: ${miss}`;
    $("#mg").innerHTML = `<div class="col">${shuffle(set).map(w => `<button class="mcard" data-k="${esc(w.en)}" data-s="en">${esc(w.en)}</button>`).join("")}</div>
      <div class="col">${shuffle(set).map(w => `<button class="mcard" data-k="${esc(w.en)}" data-s="vi">${w.pic} ${esc(w.vi)}</button>`).join("")}</div>`;
    $("#mg").querySelectorAll(".mcard").forEach(b => b.onclick = () => {
      if (b.dataset.s === "en") say(b.dataset.k);
      if (!sel || sel.dataset.s === b.dataset.s) { sel && sel.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
      if (sel.dataset.k === b.dataset.k) {
        beep(true); sel.classList.add("done"); b.classList.add("done"); sel = null;
        if (++done === 6) setTimeout(() => { r++; r < rounds ? round() : finish(); }, 400);
      } else {
        beep(false); miss++; $("#mm").textContent = `Sai: ${miss}`;
        [sel, b].forEach(x => { x.classList.add("bad"); setTimeout(() => x.classList.remove("bad", "sel"), 400); }); sel = null;
      }
    });
  }
  function finish() {
    const pct = Math.max(0, Math.round((rounds * 6 - miss) / (rounds * 6) * 100)), st = recordScore(`v-${id}-match`, pct);
    if (st === 3) confetti();
    $("#mg").outerHTML = resultHTML(pct, st, `Sai ${miss} lần`, `#/vocab/${id}/match`, `#/vocab/${id}`);
  }
  round();
});

/* ---------- bộ máy làm bài tập dùng chung ---------- */
function resultHTML(pct, st, extra, retry, back) {
  const msg = st === 3 ? "Xuất sắc! Em giỏi quá! 🎉" : st === 2 ? "Rất tốt! Cố thêm chút nữa nhé! 💪" : st === 1 ? "Khá rồi! Ôn lại rồi làm lại nhé! 📖" : "Không sao, mình học lại rồi thử lần nữa nhé! 🌱";
  return `<div class="result"><div class="big">${st === 3 ? "🏆" : st >= 1 ? "🎈" : "🐣"}</div>
   <div class="rstars">${starStr(st)}</div><div class="score">${pct}%</div><p>${msg}<br><small>${extra || ""}</small></p>
   <div class="modes" style="justify-content:center"><a class="btn" href="${retry}" onclick="setTimeout(render,0)">🔁 Làm lại</a><a class="btn ghost" href="${back}" onclick="setTimeout(render,0)">⬅️ Quay lại</a></div></div>`;
}
function runExercise(box, items, key, back) {
  let i = 0, right = 0; const wrong = [];
  function q() {
    const it = items[i];
    box.innerHTML = `<div class="ex"><div class="ex-top"><span>Câu ${i + 1} / ${items.length}</span><span>✅ ${right}</span></div>
      <div class="progress"><i style="width:${i / items.length * 100}%"></i></div>
      ${it.sec ? `<div class="sec">${esc(it.sec)}</div>` : ""}${it.ctx ? `<div class="ctx">${it.ctx}</div>` : ""}<div class="q${it.ctx || it.sec ? " q-sm" : ""}">${it.t === "order" ? `🧱 Sắp xếp thành câu đúng:${it.vi ? `<div style="flex-basis:100%;font-size:17px;color:var(--muted);font-weight:700">💡 Nghĩa: ${esc(it.vi)}</div>` : ""}` : it.q.includes("<") ? it.q : esc(it.q)}</div>
      <div id="area"></div><div class="feedback" id="fb"></div>
      <div class="ex-foot"><button class="btn" id="go" style="display:none">Tiếp tục ➡️</button></div></div>`;
    const area = $("#area", box), fb = $("#fb", box), go = $("#go", box);
    if (it.auto) setTimeout(() => say(it.auto), 250);
    const finish = (ok, correctText) => {
      beep(ok); if (ok) right++; else wrong.push([it, correctText]);
      fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.innerHTML = (ok ? "🎉 Đúng rồi! " : `😅 Chưa đúng. Đáp án: <b>${esc(correctText)}</b>. `) + (it.e ? `<br>💡 ${esc(it.e)}` : "");
      if (it.sayAfter) say(it.sayAfter);
      go.style.display = "inline-flex"; setTimeout(() => go.focus(), 200);
      go.onclick = () => { i++; i < items.length ? q() : end(); };
    };
    if (it.t === "mc") {
      area.innerHTML = `<div class="opts">${it.o.map((o, k) => `<button class="opt" data-k="${k}">${String.fromCharCode(65 + k)}. ${it.html ? o : esc(o)}</button>`).join("")}</div>`;
      area.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        if (go.style.display !== "none") return;
        const k = +b.dataset.k, ok = k === it.a;
        b.classList.add(ok ? "ok" : "bad"); area.querySelectorAll(".opt")[it.a].classList.add("ok");
        finish(ok, String(it.o[it.a]).replace(/<[^>]+>/g, ""));
      });
    } else if (it.t === "fill") {
      area.innerHTML = `<div class="fill"><input id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ đáp án…"><button class="btn blue" id="chk">Kiểm tra</button></div>`;
      const inp = $("#inp", area); setTimeout(() => inp.focus(), 50);
      const check = () => {
        if (go.style.display !== "none" || !inp.value.trim()) return;
        const ok = it.a.some(a => ansNorm(a) === ansNorm(inp.value));
        inp.classList.add(ok ? "ok" : "bad"); inp.disabled = true; finish(ok, it.a[0]);
      };
      $("#chk", area).onclick = check; inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); check(); } };
    } else if (it.t === "order" || it.t === "spell") {
      const isSpell = it.t === "spell";
      const parts = isSpell ? it.word.en.replace(/ /g, "␣").split("") : it.w;
      let tiles = shuffle(parts.map((p, k) => ({ p, k })));
      if (!isSpell && tiles.map(x => x.p).join(" ") === it.a) tiles = tiles.reverse();
      const chosen = [];
      area.innerHTML = `<div class="answer-line" id="ans"></div><div class="tiles" id="tl"></div>
        <div class="modes"><button class="btn ghost small" id="clr">↩️ Xóa</button><button class="btn blue" id="chk">Kiểm tra</button></div>`;
      const draw = () => {
        $("#ans", area).innerHTML = (chosen.map((c, n) => `<button class="tile" data-n="${n}">${esc(c.p)}</button>`).join("") || `<span style="color:var(--muted)">Bấm vào các từ bên dưới để ghép câu…</span>`) + (it.end && chosen.length ? `<b style="font-size:24px">${esc(it.end)}</b>` : "");
        $("#tl", area).innerHTML = tiles.map(c => `<button class="tile ${chosen.includes(c) ? "used" : ""}" data-k="${c.k}">${esc(c.p)}</button>`).join("");
      };
      area.onclick = e => {
        if (go.style.display !== "none") return;
        const b = e.target.closest(".tile"); if (!b) return;
        if (b.dataset.n !== undefined) chosen.splice(+b.dataset.n, 1);
        else { const c = tiles.find(x => x.k == b.dataset.k); if (!chosen.includes(c)) chosen.push(c); }
        draw();
      };
      $("#clr", area).onclick = () => { chosen.length = 0; draw(); };
      $("#chk", area).onclick = () => {
        if (go.style.display !== "none" || !chosen.length) return;
        const got = isSpell ? chosen.map(c => c.p).join("").replace(/␣/g, " ") : chosen.map(c => c.p).join(" ");
        const target = isSpell ? it.word.en : it.a;
        finish(ansNorm(got) === ansNorm(target), target + (it.end || ""));
        if (!isSpell) say(target);
      };
      draw();
    }
  }
  function end() {
    const pct = Math.round(right / items.length * 100), st = recordScore(key, pct);
    if (st === 3) confetti();
    box.innerHTML = `<div class="ex">${resultHTML(pct, st, `Đúng ${right}/${items.length} câu`, location.hash, back)}
      ${wrong.length ? `<div class="review"><b>📌 Các câu cần xem lại:</b><ul>${wrong.map(([it, a]) => `<li>${it.t === "order" ? esc(it.a) : it.q.includes("<") ? esc(it.e) : esc(it.q)} → <b>${esc(a)}</b></li>`).join("")}</ul></div>` : ""}</div>`;
  }
  q();
}

/* ---------- ngữ pháp ---------- */
route(/^\/grammar$/, () => {
  app.innerHTML = `<h1>🧩 Ngữ pháp cơ bản</h1><p class="sub">Mỗi bài gồm: lý thuyết dễ hiểu → ví dụ có phát âm → bài tập có giải thích.</p>
  <div class="grid">${GRAMMAR.map((g, n) => `<a class="card" href="#/grammar/${g.id}">${starsFor("g-" + g.id) ? `<span class="starsmall">${"⭐".repeat(starsFor("g-" + g.id))}</span>` : ""}
    <div class="ic">${g.icon}</div><h3>Bài ${n + 1}. ${g.title}</h3><p>${g.vi} · ${g.exercises.length} câu</p></a>`).join("")}</div>`;
});
function examplesHTML(ex) {
  return `<div class="exlist">${ex.map(([en, vi]) => `<div class="exitem">${spk(en)}<div class="t"><b>${esc(en)}</b><i>${esc(vi)}</i></div></div>`).join("")}</div>`;
}
route(/^\/grammar\/([\w-]+)$/, id => {
  const g = GRAMMAR.find(x => x.id === id); if (!g) return notFound();
  const n = GRAMMAR.indexOf(g), nx = GRAMMAR[n + 1];
  app.innerHTML = `<div class="crumb"><a href="#/grammar">🧩 Ngữ pháp</a> › Bài ${n + 1}</div>
  <h1>${g.icon} ${g.title}</h1><p class="sub">${g.vi}</p>
  <div class="lesson"><h2 style="margin-top:0">📖 Lý thuyết</h2>${g.theory}</div>
  <div class="lesson"><h2 style="margin-top:0">💬 Ví dụ</h2>${examplesHTML(g.examples)}</div>
  <div class="lesson"><h2 style="margin-top:0">✏️ Bài tập (${g.exercises.length} câu · 3 đề)</h2><div id="ex"></div></div>
  ${nx ? `<a class="btn ghost" href="#/grammar/${nx.id}">Bài tiếp: ${nx.title} ➡️</a>` : ""}`;
  exerciseSets($("#ex"), g, "g-" + id, "#/grammar/" + id);
});

/* ---------- các thì ---------- */
route(/^\/tenses$/, () => {
  const cardT = t => `<a class="card" href="#/tense/${t.id}">${starsFor("t-" + t.id) ? `<span class="starsmall">${"⭐".repeat(starsFor("t-" + t.id))}</span>` : ""}
     <div class="ic">${t.icon}</div><span class="tag ${t.level === "basic" ? "" : "adv"}">${t.level === "basic" ? "Tiểu học" : "Nâng cao"}</span>
     <h3>${t.vi}</h3><p>${t.name}</p></a>`;
  app.innerHTML = `<h1>⏰ Các thì trong tiếng Anh</h1>
  <p class="sub">Học sinh tiểu học cần nắm chắc <b>5 thì cơ bản</b> trước. Các thì nâng cao để học dần khi lên lớp lớn hơn.</p>
  <div class="modes"><a class="btn" href="#/tense-summary">📋 Bảng tổng hợp các thì</a><a class="btn blue" href="#/irregular">📒 Động từ bất quy tắc</a><a class="btn green" href="#/test">🏆 Kiểm tra các thì</a></div>
  <h2>🌱 Thì cơ bản (tiểu học)</h2><div class="grid">${TENSES.filter(t => t.level === "basic").map(cardT).join("")}</div>
  <h2>🚀 Thì nâng cao</h2><div class="grid">${TENSES.filter(t => t.level !== "basic").map(cardT).join("")}</div>`;
});
route(/^\/tense\/([\w-]+)$/, id => {
  const t = TENSES.find(x => x.id === id); if (!t) return notFound();
  const n = TENSES.indexOf(t), nx = TENSES[n + 1];
  app.innerHTML = `<div class="crumb"><a href="#/tenses">⏰ Các thì</a> › ${t.vi}</div>
  <h1>${t.icon} ${t.vi}</h1><p class="sub">${t.name} · <span class="tag ${t.level === "basic" ? "" : "adv"}">${t.level === "basic" ? "Tiểu học" : "Nâng cao"}</span></p>
  <div class="lesson"><h2 style="margin-top:0">🧮 Công thức</h2>
    <div class="formula"><div class="fbox aff"><h4>✅ Khẳng định</h4>${t.form.aff}</div><div class="fbox neg"><h4>❌ Phủ định</h4>${t.form.neg}</div><div class="fbox ask"><h4>❓ Nghi vấn</h4>${t.form.q}</div></div></div>
  <div class="lesson"><h2 style="margin-top:0">🎯 Cách dùng</h2><ul>${t.uses.map(u => `<li>${u}</li>`).join("")}</ul>
    <h3>🔍 Dấu hiệu nhận biết</h3><div class="signals">${t.signals.map(s => `<span>${esc(s)}</span>`).join("")}</div>
    <p class="tip" style="margin-top:14px">💡 ${t.notes}</p></div>
  <div class="lesson"><h2 style="margin-top:0">💬 Ví dụ</h2>${examplesHTML(t.examples)}</div>
  <div class="lesson"><h2 style="margin-top:0">✏️ Bài tập (${t.exercises.length} câu · 3 đề)</h2><div id="ex"></div></div>
  ${nx ? `<a class="btn ghost" href="#/tense/${nx.id}">Thì tiếp: ${nx.vi} ➡️</a>` : ""}`;
  exerciseSets($("#ex"), t, "t-" + id, "#/tense/" + id);
});
route(/^\/tense-summary$/, () => {
  app.innerHTML = `<div class="crumb"><a href="#/tenses">⏰ Các thì</a> › Bảng tổng hợp</div><h1>📋 Bảng tổng hợp các thì</h1>
  <p class="sub">Công thức khẳng định và dấu hiệu nhận biết của từng thì.</p>
  <div class="lesson scroll-x"><table class="gt"><tr><th>Thì</th><th>Công thức (khẳng định)</th><th>Dấu hiệu</th><th>Ví dụ</th></tr>
  ${TENSES.map(t => `<tr><td><a href="#/tense/${t.id}"><b>${t.vi}</b></a><br><small>${t.name}</small><br><span class="tag ${t.level === "basic" ? "" : "adv"}">${t.level === "basic" ? "Tiểu học" : "Nâng cao"}</span></td>
  <td>${t.form.aff}</td><td>${t.signals.slice(0, 4).map(esc).join(", ")}</td><td>${esc(t.examples[0][0])}</td></tr>`).join("")}</table></div>`;
});
route(/^\/irregular$/, () => {
  app.innerHTML = `<div class="crumb"><a href="#/tenses">⏰ Các thì</a> › Động từ bất quy tắc</div><h1>📒 Động từ bất quy tắc</h1>
  <p class="sub">V1 = nguyên mẫu · V2 = quá khứ đơn · V3 = quá khứ phân từ (dùng trong các thì hoàn thành). Bấm 🔊 để nghe cả 3 dạng.</p>
  <input class="search" id="q" placeholder="🔍 Tìm động từ…">
  <div class="modes"><button class="btn green" id="quiz">✏️ Luyện tập 10 câu</button></div>
  <div class="lesson scroll-x"><table class="gt" id="tb"></table></div><div id="ex"></div>`;
  const draw = f => $("#tb").innerHTML = `<tr><th></th><th>V1</th><th>V2</th><th>V3</th><th>Nghĩa</th></tr>` +
    IRREGULAR.filter(r => !f || r.join(" ").toLowerCase().includes(f)).map(r => `<tr><td>${spk(r[0] + ", " + r[1] + ", " + r[2])}</td><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
  draw(""); $("#q").oninput = e => draw(e.target.value.toLowerCase().trim());
  $("#quiz").onclick = () => {
    const items = pick(IRREGULAR, 10).map(r => Math.random() < .5
      ? { t: "fill", q: `Quá khứ (V2) của "${r[0]}" (${r[3]}) là gì?`, a: r[1].split(" / "), e: `${r[0]} → ${r[1]} → ${r[2]}` }
      : { t: "fill", q: `Quá khứ phân từ (V3) của "${r[0]}" (${r[3]}) là gì?`, a: r[2].split(" / "), e: `${r[0]} → ${r[1]} → ${r[2]}` });
    $("#ex").scrollIntoView({ behavior: "smooth" }); runExercise($("#ex"), items, "irregular", "#/irregular");
  };
});

/* ---------- kiểm tra tổng hợp ---------- */
route(/^\/test$/, () => {
  app.innerHTML = `<h1>🏆 Kiểm tra tổng hợp</h1><p class="sub">Chọn loại bài kiểm tra. Mỗi lần làm, câu hỏi được lấy ngẫu nhiên nên lần nào cũng khác.</p>
  <div class="grid big3">
    <a class="card" href="#/test/hk1" style="background:#fff4d6"><div class="ic">📝</div><h3>Đề ôn HK1 – Tiếng Anh 6</h3><p>4 đề ôn thi học kỳ 1 lớp 6 (36 câu/đề)</p></a>
    <a class="card" href="#/test/run/vocab"><div class="ic">📚</div><h3>Từ vựng tổng hợp</h3><p>20 câu từ tất cả chủ đề</p>${P.stars["test-vocab"] ? `<span class="starsmall">${"⭐".repeat(P.stars["test-vocab"])}</span>` : ""}</a>
    <a class="card" href="#/test/run/grammar"><div class="ic">🧩</div><h3>Ngữ pháp tổng hợp</h3><p>15 câu từ ${GRAMMAR.length} bài ngữ pháp</p>${P.stars["test-grammar"] ? `<span class="starsmall">${"⭐".repeat(P.stars["test-grammar"])}</span>` : ""}</a>
    <a class="card" href="#/test/run/basic"><div class="ic">⏰</div><h3>5 thì cơ bản</h3><p>15 câu: hiện tại đơn, tiếp diễn, quá khứ đơn, tương lai</p>${P.stars["test-basic"] ? `<span class="starsmall">${"⭐".repeat(P.stars["test-basic"])}</span>` : ""}</a>
    <a class="card" href="#/test/run/order"><div class="ic">🧱</div><h3>Ghép câu tổng hợp</h3><p>15 câu xáo trộn từ ngữ pháp và các thì</p>${P.stars["test-order"] ? `<span class="starsmall">${"⭐".repeat(P.stars["test-order"])}</span>` : ""}</a>
    <a class="card" href="#/test/run/alltenses"><div class="ic">🚀</div><h3>Tất cả các thì</h3><p>20 câu từ cả ${TENSES.length} thì</p>${P.stars["test-alltenses"] ? `<span class="starsmall">${"⭐".repeat(P.stars["test-alltenses"])}</span>` : ""}</a>
  </div>`;
});
route(/^\/test\/hk1$/, () => {
  const card = (href, ic, h, p, k) => `<a class="card" href="${href}"><div class="ic">${ic}</div><h3>${h}</h3><p>${p}</p>${P.stars[k] ? `<span class="starsmall">${"⭐".repeat(P.stars[k])}</span>` : ""}${P.best[k] != null ? `<p><b>Cao nhất: ${P.best[k]}%</b></p>` : ""}</a>`;
  app.innerHTML = `<div class="crumb"><a href="#/test">🏆 Kiểm tra</a> › Đề ôn HK1 lớp 6</div><h1>📝 Đề ôn tập HK1 – Tiếng Anh 6</h1>
  <p class="sub">Theo đề ôn tập của trường (4 đề). Mỗi đề làm theo đúng thứ tự từ câu 5 đến câu 40: phát âm, trọng âm, chọn đáp án, biển báo, điền đoạn văn, đọc hiểu, dạng đúng của từ, từ điển, viết lại câu. Phần I (nghe) không có file âm thanh nên được bỏ qua.</p>
  <div class="grid">${EXAMS_HK1.map(x => card(`#/test/hk1/${x.id}`, "📄", x.title, `${x.items.length} câu · ${x.topic}`, "hk1-" + x.id)).join("")}
  ${card("#/test/hk1/mix", "🎲", "Trộn 4 đề", "20 câu ngẫu nhiên từ cả 4 đề", "hk1-mix")}
  ${card("#/test/hk1/write", "⌨️", "Chỉ phần tự luận", "15 câu gõ đáp án: dạng từ, từ điển, viết lại câu", "hk1-write")}</div>`;
});
route(/^\/test\/hk1\/(\w+)$/, id => {
  const all = EXAMS_HK1.flatMap(x => x.items);
  let items, title;
  if (id === "mix") { items = pick(all, 20); title = "🎲 Trộn 4 đề"; }
  else if (id === "write") { items = pick(all.filter(x => x.t === "fill"), 15); title = "⌨️ Phần tự luận"; }
  else { const ex = EXAMS_HK1.find(x => x.id === id); if (!ex) return notFound(); items = ex.items; title = "📄 " + ex.title; }
  app.innerHTML = `<div class="crumb"><a href="#/test">🏆 Kiểm tra</a> › <a href="#/test/hk1">Đề ôn HK1 lớp 6</a> › ${title}</div><h1>${title}</h1><p class="sub">${items.length} câu. Câu nào chưa đúng sẽ có giải thích ngay bên dưới.</p><div id="ex"></div>`;
  runExercise($("#ex"), items, "hk1-" + id, "#/test/hk1");
});
route(/^\/test\/run\/(\w+)$/, kind => {
  let items, title;
  if (kind === "vocab") {
    title = "📚 Từ vựng tổng hợp";
    const all = TOPICS.flatMap(t => t.words.map(w => ({ t, w })));
    items = pick(all, 20).map(({ t, w }) => {
      const o = shuffle([w, ...pick(t.words.filter(x => x.en !== w.en && x.vi !== w.vi), 3)]);
      return Math.random() < .5
        ? { t: "mc", q: `${spk(w.en)} <span>${esc(w.en)}</span>`, o: o.map(x => x.vi), a: o.indexOf(w), e: `${w.en} = ${w.vi}` }
        : { t: "mc", q: `<span class="pic">${w.pic}</span><span>${esc(w.vi)}</span>`, o: o.map(x => x.en), a: o.indexOf(w), e: `${w.vi} = ${w.en}`, sayAfter: w.en };
    });
  } else if (kind === "grammar") { title = "🧩 Ngữ pháp tổng hợp"; items = pick(GRAMMAR.flatMap(g => g.exercises), 15); }
  else if (kind === "basic") { title = "⏰ 5 thì cơ bản"; items = pick(TENSES.filter(t => t.level === "basic").flatMap(t => t.exercises), 15); }
  else if (kind === "order") { title = "🧱 Ghép câu tổng hợp"; items = pick([...GRAMMAR, ...TENSES.filter(t => t.level === "basic")].flatMap(buildOrderItems), 15); }
  else if (kind === "alltenses") { title = "🚀 Tất cả các thì"; items = pick(TENSES.flatMap(t => t.exercises), 20); }
  else return notFound();
  app.innerHTML = `<div class="crumb"><a href="#/test">🏆 Kiểm tra</a> › ${title}</div><h1>${title}</h1><p class="sub">${items.length} câu ngẫu nhiên.</p><div id="ex"></div>`;
  runExercise($("#ex"), items, "test-" + kind, "#/test");
});

/* ---------- tiến độ ---------- */
route(/^\/progress$/, () => {
  app.innerHTML = `<h1>📈 Tiến độ của em</h1>
  <div class="statrow"><div class="stat"><b>${totalStars()}</b><span>Ngôi sao</span></div><div class="stat"><b>${streak()} 🔥</b><span>Ngày liên tiếp</span></div><div class="stat"><b>${P.days.length}</b><span>Tổng số ngày đã học</span></div></div>
  <h2>📚 Từ vựng</h2><div class="grid">${TOPICS.map(topicCard).join("")}</div>
  <h2>🧩 Ngữ pháp & ⏰ Các thì</h2>
  <div class="lesson"><table class="gt"><tr><th>Bài</th><th>Điểm cao nhất</th><th>Sao</th></tr>
  ${[...GRAMMAR.map(g => ["g-" + g.id, "Ngữ pháp: " + g.title, "#/grammar/" + g.id]), ...TENSES.map(t => ["t-" + t.id, "Thì: " + t.vi, "#/tense/" + t.id])]
    .map(([k, n, h]) => `<tr><td><a href="${h}">${esc(n)}</a></td><td>${bestFor(k) != null ? bestFor(k) + "%" : "—"}</td><td>${starStr(starsFor(k))}</td></tr>`).join("")}</table></div>
  <button class="btn ghost small" id="reset">🗑️ Xóa toàn bộ tiến độ</button>`;
  $("#reset").onclick = () => { if (confirm("Xóa hết tiến độ học? Không khôi phục được.")) { localStorage.removeItem(KEY); location.reload(); } };
});

/* ghép câu: tạo câu hoàn chỉnh từ ví dụ + bài tập (điền sẵn đáp án) rồi xáo trộn các từ */
function buildOrderItems(lesson) {
  const out = [], seen = new Set();
  // lấy đúng một câu: câu chứa chỗ trống (nếu có), bỏ phần hội thoại "– trả lời" và câu phụ
  const pickPart = q => { const parts = String(q).split(/\s+–\s+|(?<=[.!?])\s+(?=[A-Z_])/); return parts.find(p => p.includes("___")) || parts[0]; };
  const QW = /^(is|are|am|was|were|do|does|did|can|will|would|have|has|had|what|where|who|when|why|how|which|whose)\b/i;
  const add = (sentence, vi, e, ctx) => {
    let s = String(sentence).replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
    if (!s || /→|___|–|\/|"/.test(s)) return;
    const m = s.match(/[.?!]+$/), end = m ? m[0] : (QW.test(s) ? "?" : ".");
    let body = s.replace(/[.?!]+$/, "").trim();
    body = body.charAt(0).toUpperCase() + body.slice(1);
    const words = body.split(" ");
    if (words.length < 3 || words.length > 10) return;
    const k = norm(body); if (seen.has(k)) return; seen.add(k);
    out.push({ t: "order", w: words, a: body, end, vi: vi || "", e: e || "", ctx });
  };
  lesson.examples.forEach(([en, vi]) => add(en.includes(" – ") ? pickPart(en) : en, en.includes(" – ") ? "" : vi, "Câu ví dụ trong bài học"));
  lesson.exercises.forEach(x => {
    if (x.ask) add(x.ask, "", x.e, x.ctx);
    else if (x.t === "order") add(x.a + (x.end || ""), "", x.e, x.ctx);
    else if (x.t === "mc") add(pickPart(x.q).replace("___", x.o[x.a]), "", x.e);
    else if (x.t === "fill") add(pickPart(x.q).replace("___", x.a[0]), "", x.e);
  });
  return out;
}
function toTyping(x) {
  if (x.ask && x.t !== "fill") return { t: "fill", ctx: x.ctx, q: "Gõ lại thành câu đúng: " + shuffle(x.ask.replace(/[.?!]+$/, "").split(" ")).join(" / "), a: [x.ask], e: x.e };
  if (x.t === "mc") { const ans = x.o[x.a], n = ans.split(" ").length; return { t: "fill", q: x.q + (n > 1 ? ` (${n} từ)` : ""), a: [ans], e: x.e }; }
  if (x.t === "order") return { t: "fill", q: "Gõ lại thành câu đúng: " + shuffle(x.w).join(" / "), a: [x.a], e: x.e };
  return x;
}
function exerciseSets(box, lesson, key, back) {
  const all = lesson.exercises, orders = buildOrderItems(lesson);
  const size = Math.ceil(all.length / 3), sets = [0, 1, 2].map(n => all.slice(n * size, n * size + size)).filter(x => x.length);
  box.innerHTML = `<p>Chọn đề để làm. Mỗi đề có điểm và sao riêng.</p><div class="modes">
    ${sets.map((s, n) => `<button class="btn ${["", "blue", "green"][n]}" data-set="${n}">📝 Đề ${n + 1} (${s.length} câu) ${P.stars[key + "-s" + (n + 1)] ? "⭐".repeat(P.stars[key + "-s" + (n + 1)]) : ""}</button>`).join("")}
    <button class="btn ghost" data-set="rand">🎲 Ngẫu nhiên 10 câu</button><button class="btn ghost" data-set="all">📚 Làm tất cả (${all.length} câu)</button></div>
    <p style="margin-top:14px"><b>🧱 Ghép câu:</b> các từ bị xáo trộn, em bấm lần lượt để xếp thành câu đúng (có ${orders.length} câu).</p>
    <p style="margin-top:14px"><b>⌨️ Gõ đáp án:</b> không có lựa chọn sẵn, em tự gõ từ còn thiếu hoặc gõ lại cả câu.</p>
    <div class="modes"><button class="btn blue" data-set="type">⌨️ Gõ đáp án (10 câu) ${P.stars[key + "-stype"] ? "⭐".repeat(P.stars[key + "-stype"]) : ""}</button>
    <button class="btn" style="background:#9b5de5;box-shadow:0 4px 0 #7b3fc4" data-set="order">🧱 Ghép câu (${Math.min(10, orders.length)} câu) ${P.stars[key + "-sorder"] ? "⭐".repeat(P.stars[key + "-sorder"]) : ""}</button></div>`;
  box.querySelectorAll("[data-set]").forEach(b => b.onclick = () => {
    const v = b.dataset.set;
    if (v === "order") runExercise(box, pick(orders, 10), key + "-sorder", back);
    else if (v === "type") runExercise(box, pick(all, 10).map(toTyping), key + "-stype", back);
    else if (v === "rand") runExercise(box, pick(all, 10), key + "-srand", back);
    else if (v === "all") runExercise(box, shuffle(all), key + "-sall", back);
    else runExercise(box, shuffle(sets[+v]), key + "-s" + (+v + 1), back);
  });
}
function notFound() { app.innerHTML = `<h1>🙈 Không tìm thấy trang</h1><a class="btn" href="#/">Về trang chủ</a>`; }

// js/start.js gọi render() sau khi mọi trang (kể cả talk.js) đã đăng ký
