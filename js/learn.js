/* ===== Học từ vựng: bộ thẻ flashcard, đặt câu, dịch 5 + 5, trò trí nhớ, đua tên lửa =====
   Mỗi chủ đề chia thành các bộ 10 thẻ. Từ có câu mẫu ở w.s = [tiếng Anh, tiếng Việt] (js/data-vocab-3.js). */
(function () {
const DECK = 10;
const decks = t => Array.from({ length: Math.ceil(t.words.length / DECK) }, (_, n) => t.words.slice(n * DECK, n * DECK + DECK));
const knows = (t, w) => (P.learned[t.id] || []).includes(w.en);
const stars = k => P.stars[k] ? `<span class="tstar">${"⭐".repeat(P.stars[k])}</span>` : "";
const crumb = (t, name) => `<div class="crumb"><a href="#/vocab/${t.id}">⬅️ ${esc(t.vi)}</a> › ${name}</div>`;
const tile = (href, ic, name, note, k) => `<a class="tile2" href="${href}"><span class="ti">${ic}</span><b>${name}</b><small>${note}</small>${stars(k)}</a>`;

/* ---------- danh sách chủ đề ---------- */
const GROUPS = [["new", "🆕 Mới lạ"], ["", "🌈 Cơ bản"], ["noun", "📦 Danh từ"], ["adj", "✨ Tính từ"]];
const topicTile = t => { const n = learnedCount(t.id), N = t.words.length;
  return `<a class="topic" href="#/vocab/${t.id}" style="--c:${t.color}"><span class="ball">${t.icon}</span><b>${esc(t.vi)}</b><span class="bar"><i style="width:${n / N * 100}%"></i></span><small>${n ? `Đã thuộc ${n}/${N}` : `${N} từ`}</small></a>`; };
route(/^\/vocab$/, () => {
  app.innerHTML = `<h1>📚 Từ vựng</h1>
  <input class="search" id="q" aria-label="Tìm từ" placeholder="🔍 Tìm từ tiếng Anh hoặc tiếng Việt"><div id="sr"></div><div id="tabs"></div>
  <h2>🔀 Trộn các chủ đề</h2><div class="tiles">${tile("#/trans/new", "🔁", "Dịch 5 + 5", "từ vựng mới", "vt-new")}${tile("#/make/new", "🧱", "Ghép câu", "từ vựng mới", "vo-new")}${tile("#/write/new", "✍️", "Tự đặt câu", "5 câu", "vw-new")}${tile("#/trans/all", "🌍", "Dịch 5 + 5", "tất cả chủ đề", "vt-all")}</div>`;
  segTabs($("#tabs"), "vocab", GROUPS.map(([k, h]) => [h, () => `<div class="topics">${TOPICS.filter(t => (t.group || "") === k).map(topicTile).join("")}</div>`]));
  $("#q").oninput = e => {
    const q = norm(e.target.value), hits = []; if (q.length < 2) return $("#sr").innerHTML = "";
    TOPICS.forEach(t => t.words.forEach(w => { if (norm(w.en).includes(q) || norm(w.vi).includes(q)) hits.push([t, w]); }));
    $("#sr").innerHTML = `<div class="words" style="margin:12px 0">${hits.slice(0, 24).map(([t, w]) => wordCard(t, w)).join("") || `<p>Không thấy từ này. Em thử gõ ngắn hơn nhé.</p>`}</div>`;
  };
});

/* ---------- trang chủ đề: bộ thẻ trước, trò chơi sau, danh sách thu gọn ---------- */
route(/^\/vocab\/([\w-]+)$/, id => {
  const t = getTopic(id); if (!t) return notFound();
  const D = decks(t), next = D.findIndex(d => d.some(w => !knows(t, w)));
  app.innerHTML = `<div class="crumb"><a href="#/vocab">📚 Từ vựng</a> › ${esc(t.vi)}</div>
  <h1>${t.icon} ${esc(t.vi)}</h1><p class="sub">${esc(t.name)}, ${t.words.length} từ. Học từng bộ 10 thẻ rồi chơi để nhớ lâu.</p>
  <div class="decks">${D.map((d, n) => { const k = d.filter(w => knows(t, w)).length;
    return `<a class="deck2 ${k === d.length ? "done" : ""} ${n === next ? "next" : ""}" href="#/vocab/${id}/flash/${n + 1}"><span class="pics">${d.slice(0, 3).map(w => `<i>${w.pic}</i>`).join("")}</span><b>Bộ thẻ ${n + 1}</b><small>${d.filter(w => w.adv).length > 5 ? "🚀 Nâng cao. " : ""}${k === d.length ? "Thuộc hết rồi!" : `Nhớ ${k}/${d.length} từ`}</small></a>`; }).join("")}</div>
  <h2>🎮 Chơi với từ</h2><div class="tiles">
    ${tile(`#/vocab/${id}/quiz/listen`, "🎧", "Nghe và chọn", "", `v-${id}-listen`)}${tile(`#/vocab/${id}/quiz/word`, "🖼️", "Nhìn hình", "", `v-${id}-word`)}${tile(`#/vocab/${id}/memory`, "🃏", "Lật thẻ trí nhớ", "", `v-${id}-memory`)}${tile(`#/vocab/${id}/race`, "🚀", "Đua tên lửa", "60 giây", `v-${id}-race`)}
    ${tile(`#/vocab/${id}/quiz/mean`, "📝", "Chọn nghĩa", "", `v-${id}-mean`)}${tile(`#/vocab/${id}/match`, "🧠", "Ghép cặp", "", `v-${id}-match`)}${tile(`#/vocab/${id}/quiz/spell`, "🔤", "Đánh vần", "", `v-${id}-spell`)}${tile(`#/vocab/${id}/quiz/type`, "⌨️", "Gõ từ", "", `v-${id}-type`)}</div>
  <h2>✍️ Dùng từ trong câu</h2><div class="tiles">${tile(`#/trans/${id}`, "🔁", "Dịch 5 + 5", "Anh–Việt, Việt–Anh", "vt-" + id)}${tile(`#/make/${id}`, "🧱", "Ghép câu", "5 câu", "vo-" + id)}${tile(`#/write/${id}`, "✍️", "Tự đặt câu", "5 câu", "vw-" + id)}</div>
  <details class="fold"><summary>📖 Xem danh sách ${t.words.length} từ</summary><div class="words">${t.words.map(w => wordCard(t, w)).join("")}</div></details>
  <label class="qn">Số câu mỗi trò chơi<select id="qn">${[10, 20, 30].map(n => `<option ${qCount() === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>`;
  $("#qn").onchange = e => { localStorage.setItem("peb_qn", e.target.value); toast(`Mỗi trò chơi có ${e.target.value} câu`); };
});

/* ---------- flashcard: thẻ chưa nhớ quay lại cuối hàng cho tới khi nhớ hết ---------- */
route(/^\/vocab\/([\w-]+)\/flash(?:\/(\d+))?$/, (id, num) => {
  const t = getTopic(id), D = t && decks(t), n = (+num || 1) - 1; if (!t || !D[n]) return notFound();
  let list = [...D[n]], all = list.length, got = 0, again = 0, busy = false;
  app.innerHTML = `${crumb(t, `Bộ thẻ ${n + 1}`)}<div class="flash-wrap"><div class="pips" id="pips"></div>
    <div class="flash" id="card" tabindex="0" role="button" aria-label="Thẻ từ, bấm để lật"><div class="under"></div><div class="flash-in">
      <div class="face front"><div class="pic"></div><div class="en"></div><div class="ipa"></div><div class="hint">Chạm để lật thẻ</div></div>
      <div class="face back"><div class="vi"></div><div class="note"></div><div class="eg"></div></div></div></div>
    <div class="modes center"><button class="btn ghost" id="no">🔄 Chưa nhớ</button><button class="btn blue" id="sp" aria-label="Nghe từ">🔊</button><button class="btn green" id="yes">✅ Nhớ rồi</button></div>
    <p class="sub center">Vuốt thẻ sang phải khi nhớ rồi, sang trái khi chưa nhớ.</p></div>`;
  const card = $("#card"), inn = $(".flash-in", card), F = s => $(s, card);
  const show = () => {
    const w = list[0]; card.classList.remove("flip"); inn.style.transition = "none"; inn.style.transform = ""; inn.style.opacity = ""; void inn.offsetWidth; inn.style.transition = "";
    F(".front .pic").textContent = w.pic; F(".front .en").textContent = w.en; F(".ipa").textContent = w.ipa; F(".back .vi").textContent = w.vi; F(".note").textContent = w.note || "";
    F(".eg").innerHTML = w.s ? `<b>${esc(w.s[0])}</b> ${spk(w.s[0])}<br>${esc(w.s[1])}` : "";
    $("#pips").innerHTML = Array.from({ length: all }, (_, i) => `<i class="${i < got ? "on" : ""}"></i>`).join(""); busy = false; say(w.en);
  };
  const go = ok => {
    if (busy) return; busy = true; const w = list.shift(); beep(ok);
    if (ok) { got++; if (!knows(t, w)) toggleLearned(id, w.en); } else { again++; list.push(w); if (knows(t, w)) toggleLearned(id, w.en); }
    inn.style.transition = "transform .28s ease-out, opacity .28s"; inn.style.transform = `translateX(${ok ? 130 : -130}%) rotate(${ok ? 14 : -14}deg)`; inn.style.opacity = 0;
    setTimeout(() => card.isConnected && (list.length ? show() : end()), 290);
  };
  const end = () => {
    const pct = Math.round(all / (all + again) * 100); recordScore(`f-${id}-${n + 1}`, Math.max(50, pct)); if (window.__astro) __astro.didDeck(); confetti(); document.onkeydown = null;
    $(".flash-wrap").innerHTML = `<div class="bigstar">🎉</div><h1>Em nhớ cả ${all} từ rồi!</h1>
      <div class="learnt">${D[n].map(w => `<span>${w.pic} ${esc(w.en)} ${spk(w.en)}</span>`).join("")}</div>
      <div class="modes center"><a class="btn" href="#/vocab/${id}/quiz/listen/${n + 1}">🎧 Chơi với ${all} từ này</a>${D[n + 1] ? `<a class="btn blue" href="#/vocab/${id}/flash/${n + 2}">Bộ thẻ ${n + 2}</a>` : ""}<a class="btn ghost" href="#/vocab/${id}">Về chủ đề</a></div>`;
  };
  // vuốt bằng ngón tay hoặc chuột
  let x0 = null, dx = 0;
  card.onpointerdown = e => { if (busy || e.target.closest("button")) return; x0 = e.clientX; dx = 0; };
  card.onpointermove = e => { if (x0 == null) return; dx = e.clientX - x0; if (Math.abs(dx) > 8) { if (!card.hasPointerCapture(e.pointerId)) card.setPointerCapture(e.pointerId); inn.style.transition = "none"; inn.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)${card.classList.contains("flip") ? " rotateY(180deg)" : ""}`; } };
  card.onpointerup = () => { if (x0 == null) return; x0 = null; inn.style.transition = ""; if (Math.abs(dx) > 90) go(dx > 0); else { inn.style.transform = ""; if (Math.abs(dx) < 9) card.classList.toggle("flip"); } };
  card.onpointercancel = () => { x0 = null; inn.style.transition = inn.style.transform = ""; };
  $("#yes").onclick = () => go(true); $("#no").onclick = () => go(false); $("#sp").onclick = () => say(list[0].en);
  document.onkeydown = e => { if (!card.isConnected) return (document.onkeydown = null); if (e.target.closest("button,a,input")) return;
    if (e.key === "ArrowRight") go(true); else if (e.key === "ArrowLeft") go(false); else if (e.key === " " || e.key === "Enter") { e.preventDefault(); card.classList.toggle("flip"); } };
  show();
});

/* ---------- lật thẻ trí nhớ: 6 cặp hình và từ ---------- */
const distinct = (ws, n) => { const ps = new Set(), out = []; for (const w of shuffle(ws)) if (!ps.has(w.pic)) { ps.add(w.pic); out.push(w); if (out.length === n) break; } return out; };
route(/^\/vocab\/([\w-]+)\/memory$/, id => {
  const t = getTopic(id); if (!t) return notFound();
  const ws = distinct(t.words, 6), cards = shuffle(ws.flatMap(w => [{ w, h: w.pic }, { w, h: esc(w.en), txt: 1 }])); let open = [], left = ws.length, turns = 0;
  app.innerHTML = `${crumb(t, "Lật thẻ trí nhớ")}<h1>🃏 Tìm hình và từ giống nhau</h1><div id="mem"><div class="mem">${cards.map((c, i) => `<button data-i="${i}" aria-label="Thẻ ${i + 1}"><span class="bk">⭐</span><span class="ft ${c.txt ? "txt" : ""}">${c.h}</span></button>`).join("")}</div></div>`;
  app.querySelectorAll(".mem button").forEach(b => b.onclick = () => {
    if (open.length === 2 || b.classList.contains("up")) return;
    const c = cards[+b.dataset.i]; b.classList.add("up"); open.push([b, c]); if (c.txt) say(c.w.en); if (open.length < 2) return; turns++;
    const [[x, a], [y, d]] = open;
    if (a.w === d.w) { [x, y].forEach(z => z.classList.add("ok")); beep(true); open = []; say(a.w.en); if (!--left) setTimeout(() => { if (!b.isConnected) return; const pct = Math.min(100, Math.round(100 * (ws.length + 4) / Math.max(turns, ws.length + 4))), st = recordScore(`v-${id}-memory`, pct); confetti(); $("#mem").innerHTML = `<div class="ex">${resultHTML(pct, st, `Em lật ${turns} lượt`, `#/vocab/${id}/memory`, `#/vocab/${id}`)}</div>`; }, 900); }
    else setTimeout(() => { [x, y].forEach(z => z.classList.remove("up")); open = []; }, 950);
  });
});

/* ---------- đua tên lửa: 60 giây, đúng thì bay cao, sai không bị trừ ---------- */
route(/^\/vocab\/([\w-]+)\/race$/, id => {
  const t = getTopic(id); if (!t) return notFound(); const key = `v-${id}-race`, TOP = 15; let ok = 0, left = 60, iv;
  app.innerHTML = `${crumb(t, "Đua tên lửa")}<div class="race"><div class="tower"><span class="moon">🌕</span><span class="rk" id="rk">🚀</span></div><div id="rb" class="rbox"><h1>🚀 Đua lên Mặt Trăng</h1><p>Trả lời đúng ${TOP} câu trong 60 giây để tới nơi. Sai thì chọn lại, không sao cả.</p><p>${P.best[key] != null ? `Kỷ lục của em: <b>${Math.round(P.best[key] * TOP / 100)} câu</b>` : ""}</p><button class="btn" id="st">Xuất phát</button></div></div>`;
  const box = $("#rb"), rk = $("#rk"), fly = () => rk.style.bottom = Math.min(ok / TOP, 1) * 78 + "%";
  const ask = () => { const w = pick(t.words, 1)[0], o = shuffle([w, ...pick(t.words.filter(x => x.en !== w.en && x.vi !== w.vi), 2)]);
    $("#ra").innerHTML = `<div class="ask"><span class="pic">${w.pic}</span><span>${esc(w.vi)}</span></div><div class="picks words one">${o.map((x, i) => `<button data-i="${i}">${esc(x.en)}</button>`).join("")}</div>`;
    $("#ra").querySelectorAll(".picks button").forEach(b => b.onclick = () => { if (o[+b.dataset.i] !== w) { b.classList.add("no"); return beep(false); } ok++; beep(true); fly(); ok >= TOP ? end() : ask(); }); };
  const end = () => { clearInterval(iv); if (!box.isConnected) return; const pct = Math.min(100, Math.round(ok / TOP * 100)), st = recordScore(key, pct); if (ok >= TOP) confetti();
    box.innerHTML = resultHTML(pct, st, ok >= TOP ? "Em đã tới Mặt Trăng!" : `Em trả lời đúng ${ok} câu`, `#/vocab/${id}/race`, `#/vocab/${id}`); };
  $("#st").onclick = () => { box.innerHTML = `<div class="count2" id="tm">60</div><div id="ra"></div>`; ask(); iv = setInterval(() => { if (!box.isConnected) return clearInterval(iv); $("#tm").textContent = --left; if (left <= 0) end(); }, 1000); };
});

/* ---------- kho câu: ưu tiên câu chưa gặp để mỗi lần một khác ---------- */
const NAME = { new: "Từ vựng mới", all: "Tất cả chủ đề" };
const source = id => { const t = getTopic(id); if (!t && !NAME[id]) return null;
  const list = (t ? [t] : TOPICS).flatMap(x => x.words.filter(w => w.s && (id !== "new" || x.group || w.adv)).map(w => ({ w, t: x })));
  return list.length < 10 ? null : { t, list, name: t ? t.vi : NAME[id], back: t ? `#/vocab/${id}` : "#/vocab" }; };
const draw = (S, n) => { const seen = P.seen = P.seen || {}, k = ({ w, t }) => `${t.id}:${t.words.indexOf(w)}`;
  let fresh = S.list.filter(x => !seen[k(x)]); if (fresh.length < n) { S.list.forEach(x => delete seen[k(x)]); const keep = fresh; fresh = [...keep, ...pick(S.list.filter(x => !keep.includes(x)), n - keep.length)]; }
  const out = pick(fresh, n); out.forEach(x => seen[k(x)] = 1); save(); return out; };
const head = (S, ic, name, text) => `<div class="crumb"><a href="${S.back}">⬅️ ${esc(S.name)}</a> › ${name}</div><h1>${ic} ${name}</h1><p class="sub">${text}</p><div id="ex"></div>`;

route(/^\/trans\/([\w-]+)$/, id => {
  const S = source(id); if (!S) return notFound();
  const q = draw(S, 10), it = ({ w }, toEn) => ({ src: w.s[toEn ? 1 : 0], key: w.s[toEn ? 0 : 1], toEn, head: toEn ? "Phần 2: dịch sang tiếng Anh" : "Phần 1: dịch sang tiếng Việt", hint: toEn ? `${w.pic} ${w.en}` : "" });
  app.innerHTML = head(S, "🔁", "Dịch 5 + 5", "5 câu Anh sang Việt, rồi 5 câu Việt sang Anh. Mỗi lần làm là câu khác. Nếu em dịch khác đáp án mẫu, em so sánh rồi tự chấm.");
  __talk.runTranslate($("#ex"), [...q.slice(0, 5).map(x => it(x, false)), ...q.slice(5).map(x => it(x, true))], { key: "vt-" + id, retry: "#/trans/" + id, back: S.back });
});
route(/^\/make\/([\w-]+)$/, id => {
  const S = source(id); if (!S) return notFound();
  app.innerHTML = head(S, "🧱", "Ghép câu", "Bấm lần lượt các từ để xếp thành câu đúng.");
  runExercise($("#ex"), draw(S, 5).map(({ w }) => { const end = w.s[0].slice(-1), a = w.s[0].slice(0, -1); return { t: "order", w: a.split(" "), a, end, vi: w.s[1], ctx: `<div class="notice">${w.pic} <b>${esc(w.en)}</b>: ${esc(w.vi)}</div>`, e: w.s[0], sayAfter: w.s[0] }; }), "vo-" + id, S.back);
});

/* ---------- tự đặt câu: máy kiểm tra 4 điều cơ bản, sau đó cho xem câu mẫu ---------- */
const forms = w => { const p = w.toLowerCase().split(" "), v = h => [h, h + "s", h + "es", h + "ed", h + "d", h + "ing", h.slice(0, -1) + "ing", h.slice(0, -1) + "ies", h.slice(0, -1) + "ied", h + h.slice(-1) + "ing", h + h.slice(-1) + "ed"]; return [...v(p[0]).map(h => [h, ...p.slice(1)].join(" ")), ...v(p[p.length - 1]).map(h => [...p.slice(0, -1), h].join(" "))]; };
const IRR = { go: "went", come: "came", eat: "ate", drink: "drank", sleep: "slept", read: "read", write: "wrote", draw: "drew", sing: "sang", swim: "swam", run: "ran", speak: "spoke", buy: "bought", think: "thought", wear: "wore", lend: "lent", throw: "threw", catch: "caught", find: "found" };
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const uses = (w0, s) => { const w = plain(w0), x = ` ${plain(s).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z'\- ]/g, " ").replace(/\s+/g, " ")} `; return [...forms(w), IRR[w]].filter(Boolean).some(f => x.includes(` ${f} `)); };
route(/^\/write\/([\w-]+)$/, id => {
  const S = source(id); if (!S) return notFound(); const qs = draw(S, 5), mine = []; let i = 0, sum = 0;
  app.innerHTML = head(S, "✍️", "Tự đặt câu", "Em viết một câu có từ đã cho. Máy chỉ kiểm tra những điều cơ bản, nên em so thêm với câu mẫu nhé.");
  const box = $("#ex");
  const step = () => {
    const { w } = qs[i];
    box.innerHTML = `<div class="ex"><div class="ex-top"><span>Câu ${i + 1} / ${qs.length}</span></div><div class="progress"><i style="width:${i / qs.length * 100}%"></i></div>
      <div class="q"><span class="pic">${w.pic}</span><span>${esc(w.en)}</span>${spk(w.en)}<small class="mean">${esc(w.vi)}</small></div>
      <textarea class="tr" id="tr" rows="2" spellcheck="false" placeholder="Viết câu có từ ${esc(w.en)}"></textarea><ul class="checks" id="cl"></ul><div class="feedback" id="fb"></div>
      <div class="ex-foot" id="ft"><button class="btn blue" id="chk">Kiểm tra</button></div></div>`;
    const ta = $("#tr", box), tests = [[`Có từ "${w.en}"`, s => uses(w.en, s)], ["Viết hoa chữ đầu câu", s => /^["'“]?[A-Z]/.test(s)], ["Có dấu . ? hoặc ! ở cuối", s => /[.?!]["'”]?$/.test(s)], ["Dài từ 3 từ trở lên", s => s.split(/\s+/).length > 2]];
    let tried = 0; setTimeout(() => ta.focus(), 50);
    const done = n => { sum += n; mine.push([w, ta.value.trim()]); ta.disabled = true; $("#fb", box).className = "feedback cmp"; $("#fb", box).innerHTML = `💡 <b>Câu mẫu:</b> ${esc(w.s[0])} ${spk(w.s[0])}<br>${esc(w.s[1])}`; $("#ft", box).innerHTML = `<button class="btn" id="nx">Tiếp tục</button>`; $("#nx", box).onclick = () => { i++; i < qs.length ? step() : end(); }; setTimeout(() => $("#nx", box) && $("#nx", box).focus(), 200); };
    const check = () => { const s = ta.value.trim(); if (!s) return toast("Em viết câu trước nhé ✍️"); const r = tests.map(([n, f]) => [n, f(s)]), ok = r.filter(x => x[1]).length;
      $("#cl", box).innerHTML = r.map(([n, y]) => `<li class="${y ? "y" : ""}">${y ? "✅" : "✏️"} ${esc(n)}</li>`).join(""); beep(ok === 4);
      if (ok === 4) return done(tried ? .9 : 1); tried++; if (tried > 1) $("#ft", box).innerHTML = `<button class="btn blue" id="chk">Kiểm tra lại</button><button class="btn ghost" id="sk">Xem câu mẫu</button>`; $("#chk", box).onclick = check; if ($("#sk", box)) $("#sk", box).onclick = () => done(ok / 4); ta.focus(); };
    $("#chk", box).onclick = check; ta.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); check(); } };
  };
  const end = () => { const pct = Math.round(sum / qs.length * 100), st = recordScore("vw-" + id, pct); if (st === 3) confetti();
    box.innerHTML = `<div class="ex">${resultHTML(pct, st, "Em đọc to 5 câu của mình nhé", "#/write/" + id, S.back)}<h3>📒 Câu của em</h3><ul>${mine.map(([w, s]) => `<li><b>${esc(w.en)}</b>: ${esc(s)} ${spk(s)}</li>`).join("")}</ul></div>`; };
  step();
});
window.__learn = { decks, source, draw, uses };
})();
