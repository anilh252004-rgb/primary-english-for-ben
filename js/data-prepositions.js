// GIỚI TỪ: thêm "near" vào bài giới từ chỉ vị trí và bài mới "Giới từ chỉ thời gian".
(function () {
const mc = (q, o, a, e) => ({ t: "mc", q, o, a, e });
const fill = (q, a, e) => ({ t: "fill", q, a: [].concat(a), e });
const order = (s, e) => ({ t: "order", w: s.slice(0, -1).split(" "), a: s.slice(0, -1), end: s.slice(-1), e, ask: s });

/* ---------- near ---------- */
const P = GRAMMAR.find(g => g.id === "prepositions");
P.title = "In, on, under, near…";
P.theory = P.theory.replace("</table>", `<tr><td><b>near</b></td><td>ở gần</td><td>My house is <b>near</b> the school.</td></tr></table>
<p class="tip">💡 <b>near</b> = ở gần, có thể cách một đoạn. <b>next to</b> = ngay sát bên cạnh.<br>
The park is <b>near</b> my house. (đi bộ vài phút) · The lamp is <b>next to</b> my bed. (sát giường)<br>
⚠️ Nói <b>near the school</b>, không nói <s>near of the school</s>.</p>`);
P.examples.push(["There is a bookshop near my house.", "Có một hiệu sách gần nhà mình."], ["We live near the sea.", "Chúng mình sống gần biển."], ["Is there a bank near here?", "Có ngân hàng nào gần đây không?"]);
P.exercises.push(
  mc("The bus stop is ___ my house. (ở gần)", ["near", "under", "between"], 0, "ở gần → near"),
  mc("Is there a hospital ___ here? (gần đây)", ["on", "near", "behind"], 1, "near here = gần đây"),
  mc("We live ___ the beach, so we often go swimming.", ["near", "under", "between"], 0, "Sống gần biển nên hay đi bơi → near"),
  mc("Câu nào đúng?", ["The park is near of my school.", "The park is near my school.", "The park near is my school."], 1, "near + nơi chốn, không thêm of"),
  fill("The supermarket is ___ the cinema. (ở gần)", "near", "ở gần → near"),
  fill("Don't play ___ the road. (gần)", "near", "near the road = gần đường"),
  order("There is a lake near my village.", "There is + danh từ + near + nơi chốn"),
  order("My grandparents live near us.", "live near + người / nơi chốn"));

/* ---------- giới từ chỉ thời gian ---------- */
const TIME = {
  id: "time-prepositions", icon: "🕒", title: "In, on, at (time)", vi: "Giới từ chỉ thời gian",
  theory: `<p>Mẹo nhớ: khoảng thời gian từ <b>dài</b> đến <b>ngắn</b> là <b>in → on → at</b>.</p>
<table class="gt"><tr><th>Giới từ</th><th>Dùng với</th><th>Ví dụ</th></tr>
<tr><td><b>in</b></td><td>tháng, năm, mùa, buổi trong ngày</td><td><b>in</b> May · <b>in</b> 2027 · <b>in</b> summer · <b>in</b> the morning</td></tr>
<tr><td><b>on</b></td><td>thứ, ngày tháng, ngày đặc biệt</td><td><b>on</b> Monday · <b>on</b> 2nd September · <b>on</b> my birthday</td></tr>
<tr><td><b>at</b></td><td>giờ, một số cụm cố định</td><td><b>at</b> 7 o'clock · <b>at</b> night · <b>at</b> noon · <b>at</b> the weekend · <b>at</b> Tet</td></tr>
<tr><td><b>before</b></td><td>trước</td><td>I wash my hands <b>before</b> lunch.</td></tr>
<tr><td><b>after</b></td><td>sau</td><td>We play football <b>after</b> school.</td></tr>
<tr><td><b>from … to …</b></td><td>từ … đến …</td><td>I study <b>from</b> Monday <b>to</b> Friday.</td></tr>
<tr><td><b>until</b></td><td>cho đến khi</td><td>The shop is open <b>until</b> 9 o'clock.</td></tr>
<tr><td><b>for</b></td><td>trong (bao lâu)</td><td>I read <b>for</b> thirty minutes.</td></tr></table>
<p class="tip">⚠️ <b>Không</b> dùng in / on / at trước <b>today, tomorrow, yesterday, this, next, last, every</b>: See you <b>next Monday</b>. ✅ See you <s>on next Monday</s>. ❌<br>
⚠️ <b>in the morning</b> nhưng <b>on Monday morning</b>, vì có tên thứ thì dùng <b>on</b>.</p>
<p>❓ Hỏi thời gian: <b>When</b> is your birthday? – It's <b>in</b> June. / <b>What time</b> do you get up? – <b>At</b> six o'clock.</p>`,
  examples: [
    ["I get up at six o'clock.", "Mình thức dậy lúc sáu giờ."],
    ["We have English on Tuesday.", "Chúng mình có môn Tiếng Anh vào thứ Ba."],
    ["My birthday is in June.", "Sinh nhật mình vào tháng Sáu."],
    ["It is hot in summer.", "Trời nóng vào mùa hè."],
    ["I do my homework in the evening.", "Mình làm bài tập vào buổi tối."],
    ["Owls hunt at night.", "Cú đi săn vào ban đêm."],
    ["We visit our grandparents at Tet.", "Chúng mình thăm ông bà vào dịp Tết."],
    ["I brush my teeth before bedtime.", "Mình đánh răng trước giờ đi ngủ."],
    ["We play badminton after school.", "Chúng mình chơi cầu lông sau giờ học."],
    ["The library is open from Monday to Friday.", "Thư viện mở cửa từ thứ Hai đến thứ Sáu."],
    ["Dad works until five o'clock.", "Bố làm việc cho đến năm giờ."],
    ["I practise the piano for twenty minutes.", "Mình tập đàn piano trong hai mươi phút."]],
  exercises: [
    mc("I go to school ___ seven o'clock.", ["at", "on", "in"], 0, "Giờ → at"),
    mc("We have Art ___ Friday.", ["in", "at", "on"], 2, "Thứ trong tuần → on"),
    mc("My birthday is ___ March.", ["on", "in", "at"], 1, "Tháng → in"),
    mc("It is cold ___ winter.", ["in", "on", "at"], 0, "Mùa → in"),
    mc("I have breakfast ___ the morning.", ["at", "in", "on"], 1, "Buổi trong ngày → in the morning"),
    mc("We can see the stars ___ night.", ["in", "on", "at"], 2, "Cụm cố định → at night"),
    mc("Ben was born ___ 2016.", ["in", "on", "at"], 0, "Năm → in"),
    mc("The party is ___ 20th November.", ["in", "on", "at"], 1, "Ngày + tháng → on"),
    mc("I play chess with my dad ___ Sunday morning.", ["in", "on", "at"], 1, "Có tên thứ → on Sunday morning"),
    mc("We eat banh chung ___ Tet.", ["at", "on", "in"], 0, "Dịp lễ → at Tet"),
    mc("I got a robot ___ my birthday.", ["at", "in", "on"], 2, "Ngày đặc biệt → on my birthday"),
    mc("Wash your hands ___ dinner. (trước)", ["after", "before", "until"], 1, "trước → before"),
    mc("We go home ___ school. (sau)", ["after", "before", "at"], 0, "sau → after"),
    mc("I study ___ Monday to Friday.", ["at", "from", "in"], 1, "từ … đến … → from … to …"),
    mc("Câu nào đúng?", ["See you on next Monday.", "See you in next Monday.", "See you next Monday."], 2, "Trước next không dùng in / on / at"),
    mc("Câu nào đúng?", ["I watch TV in the evening.", "I watch TV on the evening.", "I watch TV at the evening."], 0, "in the evening"),
    mc("___ do you get up? – At six o'clock.", ["What time", "Where", "Who"], 0, "Trả lời bằng giờ → What time"),
    fill("The film starts ___ 8 p.m.", "at", "Giờ → at"),
    fill("We go swimming ___ summer.", "in", "Mùa → in"),
    fill("I have a Maths test ___ Thursday.", "on", "Thứ trong tuần → on"),
    fill("My sister was born ___ October.", "in", "Tháng → in"),
    fill("We have lunch ___ noon.", "at", "at noon = vào giữa trưa"),
    fill("Mum drinks coffee ___ the morning.", "in", "in the morning"),
    fill("The zoo is open from 8 a.m. ___ 5 p.m.", ["to", "until"], "from … to …"),
    fill("I brush my teeth ___ breakfast. (sau)", "after", "sau → after"),
    fill("I read books ___ thirty minutes every day. (trong bao lâu)", "for", "for + khoảng thời gian"),
    fill("We stay at the park ___ six o'clock. (cho đến)", ["until", "till"], "cho đến khi → until"),
    order("My birthday is in December.", "in + tháng"),
    order("I play football on Saturday.", "on + thứ"),
    order("She goes to bed at nine o'clock.", "at + giờ"),
    order("We do our homework after dinner.", "after + bữa ăn"),
    order("It is very hot in summer.", "in + mùa")]
};
GRAMMAR.splice(GRAMMAR.indexOf(P) + 1, 0, TIME);
})();
