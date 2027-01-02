/* ===== Hội thoại: nghe, shadowing, đóng vai, ghi âm, bài tập và luyện dịch ===== */
(function () {
const wait = ms => new Promise(r => setTimeout(r, ms));
const plain = s => s.replace(/\s*\/\s*/g, " ");
const spoken = s => s.replace(/([.,!?…])\s*\/\s*/g, "$1 ").replace(/\s*\/\s*/g, ", ");
const shown = s => esc(s).replace(/ \/ /g, ` <i class="pause">/</i> `);

/* ---------- giọng từng nhân vật ---------- */
const CAST = {
  "Ben": { ic: "👦", pitch: 1.25, male: true }, "Nam": { ic: "🧒", pitch: 1.05, male: true }, "Mai": { ic: "👧", pitch: 1.35 }, "Lucy": { ic: "👱‍♀️", pitch: 1.55 },
  "Mum": { ic: "👩", pitch: 1 }, "Dad": { ic: "👨", pitch: .8, male: true }, "Ms Hoa": { ic: "👩‍🏫", pitch: 1.1 }, "Doctor": { ic: "🧑‍⚕️", pitch: .9, male: true }
};
const castOf = n => CAST[n] || { ic: "🙂", pitch: 1 };
function voiceFor(name) {
  const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
  if (!castOf(name).male) return voice;
  return vs.find(v => /\b(david|mark|guy|male|daniel|alex|george|ryan|christopher)\b/i.test(v.name) && !/female/i.test(v.name)) || voice;
}
const opt = { rate: .85, rep: 1 };
let run = 0; // mỗi lần dừng hoặc chuyển trang thì tăng, lượt đọc cũ tự kết thúc
const stopAll = () => { run++; if ("speechSynthesis" in window) speechSynthesis.cancel(); stopRec(); };
window.addEventListener("hashchange", stopAll);

/* đọc một câu, trả về số mili giây đã đọc */
function speak(name, text) {
  const t0 = Date.now(), guess = 1500 + text.split(" ").length * 650 / opt.rate;
  if (!("speechSynthesis" in window)) return wait(guess).then(() => guess);
  return new Promise(res => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(spoken(text)), c = castOf(name), v = voiceFor(name);
    u.lang = "en-US"; u.rate = opt.rate; u.pitch = c.pitch; if (v) u.voice = v;
    let started = false; u.onstart = () => started = true; speak.keep = u; // giữ tham chiếu để Chrome không bỏ mất sự kiện onend
    const me = run;
    const done = () => {
      clearTimeout(tm); const ms = Date.now() - t0;
      if (started || ms > 400 || me !== run) return res(ms);
      if (!speak.warned) { speak.warned = true; toast("Máy này chưa phát được giọng đọc 🔇 Em đọc theo câu đang sáng nhé"); }
      setTimeout(() => res(guess * .7), guess * .7);
    };
    const tm = setTimeout(done, guess + 4000); // phòng khi trình duyệt không báo đọc xong
    u.onend = done; u.onerror = done; speechSynthesis.speak(u);
  });
}

/* ---------- ghi âm (chỉ nằm trong trình duyệt, không gửi đi) ---------- */
let rec = null; const clips = {};
function stopRec() { if (rec && rec.state !== "inactive") rec.stop(); }
async function toggleRec(key, btn) {
  if (rec) return stopRec();
  if (!navigator.mediaDevices || !window.MediaRecorder) return toast("Trình duyệt này chưa hỗ trợ ghi âm 😢");
  run++; speechSynthesis.cancel();
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (e) { return toast("Em cần cho phép dùng micro để ghi âm 🎙️"); }
  const parts = [], r = rec = new MediaRecorder(stream);
  const limit = setTimeout(stopRec, 20000);
  r.ondataavailable = e => parts.push(e.data);
  r.onstop = () => {
    clearTimeout(limit); stream.getTracks().forEach(t => t.stop()); rec = null;
    if (clips[key]) URL.revokeObjectURL(clips[key]);
    clips[key] = URL.createObjectURL(new Blob(parts, { type: r.mimeType }));
    btn.classList.remove("rec"); btn.textContent = "🎙️";
    const p = btn.parentElement.querySelector("[data-play]"); if (p) p.hidden = false;
  };
  r.start(); btn.classList.add("rec"); btn.textContent = "⏹️";
}

/* ---------- trang danh sách ---------- */
const STEPS = [["📖", "Hiểu", "Đọc cả đoạn và phần tiếng Việt."], ["👂", "Nghe", "Bấm Nghe cả đoạn, nhìn theo câu đang sáng."], ["🗣️", "Đọc đuổi", "Bấm Shadowing, nghe xong nói lại ngay. Làm 3 lần."], ["🎭", "Đóng vai", "Chọn một nhân vật, máy đọc vai còn lại. Sau đó đổi vai."], ["🙈", "Che tiếng Anh", "Bấm Ẩn tiếng Anh, nhìn tiếng Việt và nói lại."]];
const talkStars = id => Object.keys(P.stars).filter(k => k.startsWith(`talk-${id}-`)).reduce((a, k) => a + P.stars[k], 0);
const starTag = n => n ? `<span class="starsmall">⭐ ${n}</span>` : "";
const trCard = t => `<a class="card" href="#/translate/${t.id}">${starTag(P.stars["tr-" + t.id])}<div class="ic">${t.id[0] === "V" ? "🇻🇳" : "🇬🇧"}</div><h3>Đề ${t.id}</h3><p>${esc(t.title)}</p><p><b>${t.items[0][2] ? "2 đoạn văn" : t.items.length + " câu"}</b></p></a>`;
route(/^\/talk$/, () => {
  app.innerHTML = `<h1>💬 Hội thoại & Luyện dịch</h1>
  <p class="sub">Nghe, nói đuổi, đóng vai và ghi âm. Mỗi ngày một đoạn là đủ.</p>
  <div id="tb"></div>
  <details class="fold"><summary>🧭 Cách luyện và lịch 4 tuần</summary><div class="steps">${STEPS.map(([i, h, p], n) => `<div><b>${i} ${n + 1}. ${h}</b><span>${p}</span></div>`).join("")}</div>
  <table class="gt"><tr><th>Tuần</th><th>Hội thoại</th><th>Bài dịch</th></tr>
  <tr><td>1</td><td>1–4</td><td>V1, V2, E1</td></tr><tr><td>2</td><td>5–8</td><td>V3, V4, E2</td></tr><tr><td>3</td><td>9–12</td><td>V5, V6, E3</td></tr><tr><td>4</td><td>13–16</td><td>V7, E4, E5</td></tr></table></details>`;
  segTabs($("#tb"), "talk", [["💬 Hội thoại", () => `<div class="grid">${DIALOGUES.map(d => `<a class="card row" href="#/talk/${d.id}">${starTag(talkStars(d.id))}<div class="ic">${d.icon}</div><div><h3>${d.id}. ${esc(d.title)}</h3><p>${esc(d.vi)}</p></div></a>`).join("")}</div>`],
    ["✍️ Việt sang Anh", () => `<div class="grid">${TRANSLATIONS.filter(t => t.id[0] === "V").map(trCard).join("")}</div>`], ["📖 Anh sang Việt", () => `<div class="grid">${TRANSLATIONS.filter(t => t.id[0] === "E").map(trCard).join("")}</div>`]]);
});

/* ---------- trang một hội thoại ---------- */
route(/^\/talk\/(\d+)$/, id => {
  const n = DIALOGUES.findIndex(d => d.id === id), d = DIALOGUES[n]; if (!d) return notFound();
  const people = [...new Set(d.lines.map(l => l[0]))], next = DIALOGUES[n + 1];
  app.innerHTML = `<div class="crumb"><a href="#/talk">💬 Hội thoại</a> › Bài ${d.id}</div>
  <h1>${d.icon} ${esc(d.title)}</h1><p class="sub">${esc(d.vi)} · <b>Chủ đề:</b> ${esc(d.topic)} · <b>Ngữ pháp:</b> ${esc(d.grammar)}</p>
  <div class="modes">
    <button class="btn blue" data-act="listen">▶️ Nghe cả đoạn</button>
    <button class="btn" data-act="shadow">🗣️ Shadowing</button>
    ${people.map(p => `<button class="btn green" data-role="${esc(p)}">🎭 Em là ${esc(p)}</button>`).join("")}
    <button class="btn ghost" data-act="stop">⏹️ Dừng</button></div>
  <div class="talk-set">
    <label>Tốc độ <select id="tkRate"><option value=".65">🐢 Chậm</option><option value=".85">🚶 Vừa</option><option value="1">🏃 Thường</option></select></label>
    <label>Shadowing <select id="tkRep"><option value="1">1 lần mỗi câu</option><option value="2">2 lần mỗi câu</option><option value="3">3 lần mỗi câu</option></select></label>
    <button class="btn ghost small" data-hide="en">🙈 Ẩn tiếng Anh</button><button class="btn ghost small" data-hide="vi">🙈 Ẩn tiếng Việt</button></div>
  <div id="tkBar" class="talk-bar" aria-live="polite"></div>
  <div class="chat" id="chat">${d.lines.map(([p, en, vi], i) => `<div class="line ${people.indexOf(p) % 2 ? "right" : ""}" data-i="${i}">
      <div class="who">${castOf(p).ic}<small>${esc(p)}</small></div>
      <div class="bub"><div class="en">${shown(en)}</div><div class="vi">${esc(vi)}</div>
      <div class="acts"><button data-line="${i}" title="Nghe câu này">🔊</button><button data-rec="${i}" title="Ghi âm giọng em">🎙️</button><button data-play="${i}" title="Nghe lại giọng em" ${clips[id + "-" + i] ? "" : "hidden"}>▶️ Giọng em</button></div></div></div>`).join("")}</div>
  <p class="sub" style="font-size:14px">Dấu <b>/</b> là chỗ ngắt hơi ngắn. Bấm 🎙️ để ghi âm, bấm lần nữa để dừng. Bản ghi chỉ nằm trên máy này và mất khi tải lại trang.</p>
  <h2>✏️ Bài tập</h2><div id="ex"></div>
  ${next ? `<p style="margin-top:20px"><a class="btn ghost" href="#/talk/${next.id}">Bài tiếp theo: ${esc(next.title)} ➡️</a></p>` : ""}`;

  const chat = $("#chat"), bar = $("#tkBar"), lineEl = i => chat.children[i];
  const mark = (i, cls) => { [...chat.children].forEach(e => e.classList.remove("now", "you", "mine")); if (i != null) { const e = lineEl(i); e.classList.add(...cls.split(" ")); e.scrollIntoView({ block: "center", behavior: "smooth" }); } };
  const idle = msg => { mark(null); bar.innerHTML = msg || ""; };
  $("#tkRate").value = String(opt.rate).replace(/^0/, ""); $("#tkRep").value = opt.rep;
  $("#tkRate").onchange = e => opt.rate = +e.target.value; $("#tkRep").onchange = e => opt.rep = +e.target.value;

  async function listen() {
    stopAll(); const me = run;
    for (let i = 0; i < d.lines.length; i++) {
      mark(i, "now"); bar.innerHTML = `👂 Đang nghe câu ${i + 1}/${d.lines.length}`;
      await speak(d.lines[i][0], d.lines[i][1]); if (me !== run) return;
      await wait(350); if (me !== run) return;
    }
    idle("👏 Nghe xong rồi! Giờ thử <b>Shadowing</b> nhé.");
  }
  async function shadow() {
    stopAll(); const me = run;
    for (let i = 0; i < d.lines.length; i++) for (let r = 0; r < opt.rep; r++) {
      const [p, en] = d.lines[i], lap = opt.rep > 1 ? ` (lần ${r + 1}/${opt.rep})` : "";
      mark(i, "now"); bar.innerHTML = `👂 Nghe câu ${i + 1}/${d.lines.length}${lap}`;
      const ms = await speak(p, en); if (me !== run) return;
      mark(i, "you"); bar.innerHTML = `🗣️ <b>Em nói lại nào!</b>${lap}`;
      await wait(Math.min(12000, Math.max(1800, ms * 1.3 + 700))); if (me !== run) return;
    }
    recordScore(`talk-${id}-shadow`, 50); updateStars(); idle("🎉 Xong một lượt shadowing, em được ⭐! Luyện thêm hoặc chuyển sang <b>Đóng vai</b>."); confetti();
  }
  async function role(who) {
    stopAll(); const me = run;
    for (let i = 0; i < d.lines.length; i++) {
      const [p, en] = d.lines[i];
      if (p !== who) { mark(i, "now"); bar.innerHTML = `👂 ${castOf(p).ic} ${esc(p)} đang nói`; await speak(p, en); if (me !== run) return; await wait(300); }
      else {
        mark(i, "you mine");
        await new Promise(next => {
          bar.innerHTML = `🎭 <b>Đến lượt em (${esc(who)})!</b> Nhìn tiếng Việt và nói tiếng Anh. <button class="btn small ghost" id="tkHint">💡 Xem câu</button> <button class="btn small green" id="tkOk">✅ Nói xong</button>`;
          $("#tkHint").onclick = () => { lineEl(i).classList.remove("mine"); speak(p, en); };
          $("#tkOk").onclick = next;
        });
      }
      if (me !== run) return;
    }
    recordScore(`talk-${id}-role-${who.replace(/\W/g, "")}`, 50); updateStars(); idle(`🎉 Giỏi lắm! Em đã đóng xong vai ${esc(who)} và được ⭐. Đổi vai thử nhé.`); confetti();
  }
  app.querySelectorAll("[data-act]").forEach(b => b.onclick = () => ({ listen, shadow, stop: () => { stopAll(); idle(); } })[b.dataset.act]());
  app.querySelectorAll("[data-role]").forEach(b => b.onclick = () => role(b.dataset.role));
  app.querySelectorAll("[data-hide]").forEach(b => b.onclick = () => {
    const k = b.dataset.hide, on = chat.classList.toggle("hide-" + k);
    b.textContent = `${on ? "👀 Hiện" : "🙈 Ẩn"} tiếng ${k === "en" ? "Anh" : "Việt"}`;
  });
  chat.addEventListener("click", async e => {
    const b = e.target.closest("button"), l = e.target.closest(".line");
    if (!b) { if (l) l.classList.toggle("peek"); return; } // chạm vào câu đang ẩn để xem
    if (b.dataset.line) { stopAll(); const me = run, i = +b.dataset.line; mark(i, "now"); bar.innerHTML = ""; await speak(d.lines[i][0], d.lines[i][1]); if (me === run) mark(null); }
    else if (b.dataset.rec) toggleRec(`${id}-${b.dataset.rec}`, b);
    else if (b.dataset.play) { run++; speechSynthesis.cancel(); new Audio(clips[`${id}-${b.dataset.play}`]).play(); }
  });
  exercises($("#ex"), d);
});

/* ---------- bài tập từ hội thoại ---------- */
const sentences = d => d.lines.flatMap(([p, en, vi], i) => plain(en).split(/(?<=[.!?])\s+/).map(s => ({ s, p, vi, i })));
function orderItems(d) {
  return sentences(d).map(({ s, p, vi, i }) => ({ s, p, vi, i, w: s.replace(/[.!?…]+$/, "").split(" ") })).filter(x => x.w.length >= 3 && x.w.length <= 10)
    .map(x => ({ t: "order", w: x.w, a: x.w.join(" "), end: (x.s.match(/[.!?…]+$/) || [""])[0], ctx: `<div class="notice">${castOf(x.p).ic} <b>${esc(x.p)}:</b> ${esc(x.vi)}</div>`, e: "" }));
}
const SMALL = new Set("the and but for you are your with this that is it's i'm she he they we to in on at of a an my me do does did not have has what where who how why when can".split(" "));
function gapItems(d) {
  return d.lines.map(([p, en, vi]) => {
    const text = plain(en), words = text.match(/[A-Za-z'’-]+/g).filter(w => w.length > 2);
    const pool = words.filter(w => !SMALL.has(w.toLowerCase())), w = pick(pool.length ? pool : words, 1)[0];
    if (!w) return null;
    const gap = esc(text).replace(new RegExp(`(^|[^A-Za-z'])${esc(w)}(?![A-Za-z'])`), `$1<u>${w[0]}${" _".repeat(w.length - 1)}</u>`);
    return { t: "fill", auto: spoken(en), ctx: `<div class="notice">💡 ${esc(vi)}</div>`, q: `<span>${castOf(p).ic} ${gap}</span> ${spk(spoken(en))}`, a: [w], e: plain(en) };
  }).filter(Boolean);
}
function replyItems(d) {
  const others = DIALOGUES.filter(x => x !== d).flatMap(x => x.lines.map(l => plain(l[1]))).filter(s => s.split(" ").length >= 4);
  return d.lines.slice(0, -1).map(([p, en], i) => {
    const right = plain(d.lines[i + 1][1]), o = shuffle([right, ...pick(others.filter(s => s !== right), 2)]);
    return { t: "mc", auto: spoken(en), ctx: `<div class="notice">${d.icon} <b>${esc(d.title)}</b><br>${castOf(p).ic} <b>${esc(p)}:</b> ${esc(plain(en))}</div>`, q: `${esc(d.lines[i + 1][0])} nói gì tiếp theo?`, o, a: o.indexOf(right), e: d.lines[i + 1][2] };
  });
}
function exercises(box, d) {
  const kinds = [["gap", "🎧 Nghe và điền từ", "blue", gapItems], ["reply", "💬 Chọn câu đáp lại", "green", replyItems], ["order", "🧱 Xếp thành câu", "", orderItems]];
  box.innerHTML = `<div class="modes">${kinds.map(([k, h, c]) => `<button class="btn ${c}" data-k="${k}">${h} ${"⭐".repeat(P.stars[`talk-${d.id}-${k}`] || 0)}</button>`).join("")}</div>`;
  box.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
    stopAll(); const k = kinds.find(x => x[0] === b.dataset.k);
    runExercise(box, k[3](d), `talk-${d.id}-${k[0]}`, "#/talk/" + d.id); box.scrollIntoView({ block: "start", behavior: "smooth" });
  });
}

/* ---------- luyện dịch ---------- */
// đáp án "A. (B.)": A là đáp án chính, B là cách khác. Ngoặc bắt đầu bằng … chỉ là một phần câu.
const accepted = s => { const m = s.match(/^(.*?)\s*\(([^)]*)\)\s*$/); return m ? [m[1], ...(/^…/.test(m[2]) ? [] : [m[2]])] : [s]; };
route(/^\/translate\/([VE]\d)$/, id => {
  const n = TRANSLATIONS.findIndex(t => t.id === id), t = TRANSLATIONS[n]; if (!t) return notFound();
  const toEn = id[0] === "V", next = TRANSLATIONS[n + 1];
  app.innerHTML = `<div class="crumb"><a href="#/talk">💬 Hội thoại & Luyện dịch</a> › Đề ${id}</div><h1>${toEn ? "✍️" : "📖"} Đề ${id}. ${esc(t.title)}</h1>
  <p class="sub">${toEn ? "Dịch sang tiếng Anh. Từ trong ngoặc là gợi ý." : "Dịch sang tiếng Việt."} Nếu em dịch khác đáp án mẫu, em so sánh rồi tự chấm nhé.</p><div id="ex"></div>`;
  runTranslate($("#ex"), t.items.map(([src, key, head]) => ({ src, key, head, toEn, para: !!head })), { key: "tr-" + id, retry: "#/translate/" + id, back: "#/talk", more: next ? `<p><a class="btn ghost" href="#/translate/${next.id}">Đề ${next.id}</a></p>` : "" });
});
// so bản dịch tiếng Việt: bỏ qua dấu câu, hoa thường và cách xưng hô (mình / em / tôi / tớ)
const viNorm = s => norm(s).replace(/["“”:;()…]/g, "").split(" ").map(w => ["tôi", "em", "tớ", "mình"].includes(w) ? "mình" : w).join(" ").replace(/chúng (mình|ta)/g, "chúng mình").trim();
/* items: {src, key, toEn, head?, para?, hint?} */
function runTranslate(box, items, opt) {
  let i = 0, score = 0; const again = [];
  const q = () => {
    const { src, key, head, toEn, para, hint } = items[i];
    box.innerHTML = `<div class="ex"><div class="ex-top"><span>${para ? "Đoạn" : "Câu"} ${i + 1} / ${items.length}</span><span>✅ ${score}</span></div>
      <div class="progress"><i style="width:${i / items.length * 100}%"></i></div>
      ${head ? `<div class="sec">${esc(head)}</div>` : ""}<div class="q q-sm"><span>${esc(src)}</span>${toEn ? "" : spk(src)}</div>${hint ? `<p class="hintw">💡 Dùng từ: <b>${esc(hint)}</b></p>` : ""}
      <textarea id="tr" class="tr" rows="${para ? 7 : 2}" spellcheck="false" placeholder="${toEn ? "Gõ câu tiếng Anh…" : "Gõ câu tiếng Việt…"}"></textarea>
      <div class="feedback" id="fb"></div><div class="ex-foot" id="ft" style="gap:10px;flex-wrap:wrap"><button class="btn blue" id="chk">Kiểm tra</button></div></div>`;
    const ta = $("#tr", box), fb = $("#fb", box), ft = $("#ft", box); setTimeout(() => ta.focus(), 50);
    const go = pts => { score += pts; if (pts < 1) again.push(items[i]); i++; i < items.length ? q() : end(); };
    const check = () => {
      const mine = ta.value.trim(); if (!mine) return toast("Em viết câu dịch trước nhé ✍️");
      ta.disabled = true;
      if (toEn ? accepted(key).some(a => ansNorm(a) === ansNorm(mine)) : viNorm(key) === viNorm(mine)) {
        beep(true); fb.className = "feedback ok"; fb.innerHTML = `🎉 Đúng rồi! ${spk(toEn ? accepted(key)[0] : src)}`;
        ft.innerHTML = `<button class="btn" id="nx">Tiếp tục ➡️</button>`; $("#nx", ft).onclick = () => go(1); setTimeout(() => { const b = $("#nx", ft); if (b) b.focus(); }, 200); return;
      }
      // tô các từ trong đáp án mẫu mà em chưa dùng
      const have = new Set(ansNorm(mine).split(" "));
      const alt = toEn && key.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
      const model = toEn ? (alt ? alt[1] : key).split(" ").map(w => ansNorm(w).split(" ").every(x => !x || have.has(x)) ? esc(w) : `<mark>${esc(w)}</mark>`).join(" ") : esc(key);
      fb.className = "feedback cmp"; fb.innerHTML = `🔎 <b>Đáp án mẫu:</b> ${model} ${toEn ? spk(accepted(key)[0]) : ""}${alt ? `<br><b>Cách khác:</b> ${esc(alt[2])}` : ""}${toEn ? `<br><small>Từ tô vàng là từ em viết khác hoặc còn thiếu.</small>` : ""}<br>So với đáp án mẫu, câu của em thế nào?`;
      ft.innerHTML = `<button class="btn ghost" data-p="0">❌ Chưa đúng</button><button class="btn blue" data-p="0.5">🙂 Gần đúng</button><button class="btn green" data-p="1">✅ Đúng ý</button>`;
      ft.querySelectorAll("[data-p]").forEach(b => b.onclick = () => go(+b.dataset.p));
    };
    $("#chk", box).onclick = check; if (!para) ta.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); check(); } };
  };
  const end = () => {
    const pct = Math.round(score / items.length * 100), st = recordScore(opt.key, pct); updateStars(); if (st === 3) confetti();
    box.innerHTML = `<div class="ex">${resultHTML(pct, st, `Được ${score}/${items.length} điểm`, opt.retry, opt.back)}
      ${again.length ? `<h3>📌 Xem lại</h3><ul>${again.map(x => `<li>${esc(x.src)}<br><b>${esc(x.key)}</b></li>`).join("")}</ul>` : ""}
      ${opt.more || ""}</div>`;
  };
  q();
}
window.__talk = { runTranslate, viNorm, toggleRec, stopRec, clips, orderItems, gapItems, replyItems, accepted };
})();
