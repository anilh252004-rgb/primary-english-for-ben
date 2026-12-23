// SO SÁNH HƠN & SO SÁNH NHẤT (mở rộng): thêm lý thuyết, ví dụ cho bài "compare" và 3 bài mới.
// Muốn thêm tính từ mẫu: thêm 1 dòng vào COMPARE_GROUPS (tính từ|nghĩa|so sánh hơn|so sánh nhất).
(function () {
const COMPARE_GROUPS = [
  { name: "1. Tính từ ngắn: thêm -er / -est", words: `
tall|cao (người, cây, nhà)|taller|tallest
short|thấp, ngắn|shorter|shortest
long|dài|longer|longest
small|nhỏ|smaller|smallest
old|già, cũ|older|oldest
young|trẻ|younger|youngest
new|mới|newer|newest
fast|nhanh|faster|fastest
slow|chậm|slower|slowest
cheap|rẻ|cheaper|cheapest
strong|khỏe|stronger|strongest
weak|yếu|weaker|weakest
cold|lạnh|colder|coldest
warm|ấm|warmer|warmest
high|cao (núi, giá)|higher|highest
low|thấp (độ cao, giá)|lower|lowest
clean|sạch|cleaner|cleanest
quiet|yên tĩnh|quieter|quietest
kind|tốt bụng|kinder|kindest` },
  { name: "2. Tận cùng là e: chỉ thêm -r / -st", words: `
nice|đẹp, dễ thương|nicer|nicest
large|rộng, lớn|larger|largest
safe|an toàn|safer|safest
wide|rộng (bề ngang)|wider|widest
brave|dũng cảm|braver|bravest
cute|đáng yêu|cuter|cutest` },
  { name: "3. Một nguyên âm + một phụ âm: gấp đôi phụ âm cuối", words: `
big|to|bigger|biggest
hot|nóng|hotter|hottest
fat|béo|fatter|fattest
thin|gầy, mỏng|thinner|thinnest
wet|ướt|wetter|wettest
sad|buồn|sadder|saddest` },
  { name: "4. Tận cùng là phụ âm + y: đổi y thành i, thêm -er / -est", words: `
happy|vui|happier|happiest
easy|dễ|easier|easiest
heavy|nặng|heavier|heaviest
busy|bận, đông đúc|busier|busiest
noisy|ồn ào|noisier|noisiest
dirty|bẩn|dirtier|dirtiest
funny|buồn cười|funnier|funniest
pretty|xinh|prettier|prettiest
lucky|may mắn|luckier|luckiest
hungry|đói|hungrier|hungriest` },
  { name: "5. Tính từ dài: thêm more / most ở trước", words: `
beautiful|đẹp|more beautiful|most beautiful
expensive|đắt|more expensive|most expensive
difficult|khó|more difficult|most difficult
interesting|thú vị|more interesting|most interesting
important|quan trọng|more important|most important
dangerous|nguy hiểm|more dangerous|most dangerous
comfortable|thoải mái|more comfortable|most comfortable
famous|nổi tiếng|more famous|most famous
modern|hiện đại|more modern|most modern
exciting|hào hứng|more exciting|most exciting
delicious|ngon|more delicious|most delicious
careful|cẩn thận|more careful|most careful
popular|phổ biến|more popular|most popular
convenient|thuận tiện|more convenient|most convenient
crowded|đông đúc|more crowded|most crowded
peaceful|yên bình|more peaceful|most peaceful` },
  { name: "6. Bất quy tắc: phải học thuộc", words: `
good|tốt, giỏi|better|best
bad|tệ, dở|worse|worst
far|xa|farther|farthest
many / much|nhiều|more|most
little|ít|less|least` }
].map(g => ({ name: g.name, words: g.words.trim().split("\n").map(l => { const [a, vi, c, s] = l.split("|"); return { a, vi, c, s }; }) }));
const ALL = COMPARE_GROUPS.flatMap(g => g.words);

const wordTable = `<table class="gt"><tr><th>Tính từ</th><th>Nghĩa</th><th>So sánh hơn</th><th>So sánh nhất</th></tr>${COMPARE_GROUPS.map(g =>
  `<tr><th colspan="4" style="text-align:left">${g.name}</th></tr>` + g.words.map(w => `<tr><td><b>${w.a}</b></td><td>${w.vi}</td><td>${w.c}</td><td>the ${w.s}</td></tr>`).join("")).join("")}</table>`;

/* ---------- mở rộng bài tổng hợp có sẵn ---------- */
const base = GRAMMAR.find(g => g.id === "compare");
base.title = "Comparatives & Superlatives";
base.vi = "So sánh hơn & So sánh nhất (tổng hợp)";
base.theory = `
<p><b>So sánh hơn</b> dùng khi so <b>2</b> người hoặc vật. <b>So sánh nhất</b> dùng khi so <b>từ 3 trở lên</b>.</p>
<p>Ví dụ với 3 bạn: Nam cao 1m30, Lan cao 1m35, Ben cao 1m40.<br>→ Lan is <b>taller than</b> Nam. Ben is <b>the tallest</b> of the three.</p>` + base.theory + `
<p class="tip">💡 Ba lỗi hay gặp:<br>
❌ more taller → ✅ <b>taller</b> (không dùng cả more và -er)<br>
❌ He is tallest in my class → ✅ He is <b>the</b> tallest in my class<br>
❌ She is taller that me → ✅ She is taller <b>than</b> me</p>
<p>Học kỹ từng phần ở 3 bài tiếp theo: So sánh hơn, So sánh nhất và Bảng ${ALL.length} tính từ mẫu.</p>`;
base.examples.push(
  ["My sister is younger than me.","Em gái mình nhỏ tuổi hơn mình."],
  ["Winter is colder than autumn.","Mùa đông lạnh hơn mùa thu."],
  ["This is the easiest question in the test.","Đây là câu dễ nhất trong bài kiểm tra."],
  ["Sunday is the best day of the week.","Chủ nhật là ngày tuyệt nhất trong tuần."],
  ["The red bag is cheaper than the blue one.","Cái cặp đỏ rẻ hơn cái cặp xanh."],
  ["Football is the most popular sport in my school.","Bóng đá là môn thể thao được yêu thích nhất trường mình."]);

/* ---------- bài: so sánh hơn ---------- */
const COMP = { id: "comparative", icon: "⚖️", title: "Comparatives: -er than / more … than", vi: "So sánh hơn (và so sánh bằng)",
  theory: `
<table class="gt"><tr><th>Mẫu câu</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>Tính từ ngắn</td><td>A + is/are + adj<b>-er than</b> + B</td><td>A car is <b>faster than</b> a bike.</td></tr>
<tr><td>Tính từ dài</td><td>A + is/are + <b>more</b> + adj + <b>than</b> + B</td><td>Gold is <b>more expensive than</b> silver.</td></tr>
<tr><td>Kém hơn</td><td>A + is/are + <b>less</b> + adj + <b>than</b> + B</td><td>The village is <b>less crowded than</b> the city.</td></tr>
<tr><td>Hơn nhiều</td><td><b>much</b> + so sánh hơn</td><td>An elephant is <b>much bigger than</b> a cat.</td></tr>
<tr><td>Bằng nhau</td><td>A + is/are + <b>as</b> + adj + <b>as</b> + B</td><td>Nam is <b>as tall as</b> Minh.</td></tr>
<tr><td>Không bằng</td><td>A + is/are + <b>not as</b> + adj + <b>as</b> + B</td><td>A bus is <b>not as fast as</b> a train.</td></tr>
<tr><td>Câu hỏi</td><td><b>Which / Who</b> + is + so sánh hơn, A <b>or</b> B?</td><td><b>Which</b> is <b>bigger</b>, a lion <b>or</b> a cat?</td></tr></table>
<p class="tip">💡 Giữa <b>as … as</b> dùng tính từ gốc: as <b>tall</b> as, không viết as taller as.<br>
💡 Viết lại câu cùng nghĩa: đổi chỗ A và B rồi dùng từ trái nghĩa.<br>
<i>The red coat is more expensive than the blue coat.</i> = <i>The blue coat is <b>cheaper than</b> the red coat.</i><br>
💡 Cặp trái nghĩa hay dùng: big – small, tall – short, long – short, old – young, old – new, fast – slow, easy – difficult, cheap – expensive, noisy – quiet, clean – dirty, hot – cold, heavy – light.</p>`,
  examples: [["My room is smaller than your room.","Phòng mình nhỏ hơn phòng bạn."],["Hue is quieter than Ho Chi Minh City.","Huế yên tĩnh hơn Thành phố Hồ Chí Minh."],["The new library is more modern than the old one.","Thư viện mới hiện đại hơn thư viện cũ."],["Today is much hotter than yesterday.","Hôm nay nóng hơn hôm qua nhiều."],["Lan is as tall as her mother.","Lan cao bằng mẹ."],["My bike is not as new as yours.","Xe đạp của mình không mới bằng xe của bạn."],["A plane is more comfortable than a bus.","Máy bay thoải mái hơn xe buýt."],["Which is heavier, a book or a pen?","Cái nào nặng hơn, quyển sách hay cây bút?"],["This exercise is less difficult than that one.","Bài tập này ít khó hơn bài kia."],["Ben is better at Maths than me.","Ben giỏi Toán hơn mình."]],
  exercises: [
    {t:"mc", q:"My father is ___ than my mother.", o:["older","oldest","more old"], a:0, e:"old là tính từ ngắn → older than"},
    {t:"mc", q:"A train is ___ than a bike.", o:["more fast","faster","fastest"], a:1, e:"fast → faster than"},
    {t:"mc", q:"This hotel is ___ than that one.", o:["comfortabler","most comfortable","more comfortable"], a:2, e:"comfortable là tính từ dài → more comfortable than"},
    {t:"mc", q:"The river is longer ___ the road.", o:["that","than","then"], a:1, e:"So sánh hơn luôn đi với than"},
    {t:"fill", q:"The city is ___ (noisy) than the village.", a:["noisier"], e:"noisy: đổi y thành i, thêm er → noisier"},
    {t:"fill", q:"My school bag is ___ (heavy) than my brother's bag.", a:["heavier"], e:"heavy → heavier"},
    {t:"fill", q:"English is ___ (interesting) than Maths for me.", a:["more interesting"], e:"Tính từ dài → more interesting"},
    {t:"fill", q:"A pen is ___ (thin) than a marker.", a:["thinner"], e:"thin: gấp đôi n → thinner"},
    {t:"order", w:["My","house","is","larger","than","your","house"], a:"My house is larger than your house", e:"A + is + larger than + B"},
    {t:"order", w:["Gold","is","more","expensive","than","silver"], a:"Gold is more expensive than silver", e:"A + is + more + adj + than + B"},

    {t:"mc", q:"Nam is as ___ as Minh.", o:["tall","taller","tallest"], a:0, e:"Giữa as … as dùng tính từ gốc: tall"},
    {t:"mc", q:"An elephant is ___ bigger than a cat.", o:["very","much","more"], a:1, e:"much + so sánh hơn = hơn nhiều"},
    {t:"mc", q:"Which is ___, a lion or a cat?", o:["big","bigger","biggest"], a:1, e:"Hỏi so sánh 2 vật → bigger"},
    {t:"mc", q:"My marks this term are ___ than last term. I am sad.", o:["better","worse","bad"], a:1, e:"Buồn vì điểm tệ hơn: bad → worse"},
    {t:"mc", q:"A bus is not as fast ___ a train.", o:["than","as","so"], a:1, e:"not as … as = không bằng"},
    {t:"fill", q:"The new road is ___ (wide) than the old road.", a:["wider"], e:"wide tận cùng e → chỉ thêm r: wider"},
    {t:"fill", q:"Swimming in the sea is ___ (dangerous) than swimming in the pool.", a:["more dangerous"], e:"Tính từ dài → more dangerous"},
    {t:"fill", q:"My house is ___ (far) from school than your house.", a:["farther","further"], e:"far bất quy tắc → farther (hoặc further)"},
    {t:"order", w:["Lan","is","as","tall","as","her","mother"], a:"Lan is as tall as her mother", e:"A + is + as + adj + as + B"},
    {t:"order", w:["The","village","is","less","crowded","than","the","city"], a:"The village is less crowded than the city", e:"less + adj + than = ít … hơn"},

    {t:"mc", q:"My cousin is ___ me. (tall)", o:["more taller than","taller than","taller that"], a:1, e:"Không dùng cả more và -er; phải dùng than"},
    {t:"mc", q:"The library is ___ than the canteen, so I study there.", o:["quieter","noisier","dirtier"], a:0, e:"Học bài thì cần chỗ yên tĩnh hơn → quieter"},
    {t:"mc", q:"This T-shirt is 50,000 dong. That T-shirt is 90,000 dong. This one is ___.", o:["more expensive","cheaper","older"], a:1, e:"50.000 ít hơn 90.000 → rẻ hơn: cheaper"},
    {t:"mc", q:"I have ___ books than my sister.", o:["many","more","most"], a:1, e:"many → more … than"},
    {t:"fill", q:"The red coat is more expensive than the blue coat. The blue coat is ___ than the red coat. (cheap)", a:["cheaper"], e:"Trái nghĩa với expensive là cheap → cheaper"},
    {t:"fill", q:"The cat is bigger than the mouse. The mouse is ___ than the cat. (small)", a:["smaller"], e:"Trái nghĩa với big là small → smaller"},
    {t:"fill", q:"Maths is more difficult than Art. Art is ___ than Maths. (easy)", a:["easier"], e:"Trái nghĩa với difficult là easy → easier"},
    {t:"fill", q:"Ben runs fast, but Nam is a ___ (good) runner than Ben.", a:["better"], e:"good bất quy tắc → better"},
    {t:"order", w:["Today","is","much","hotter","than","yesterday"], a:"Today is much hotter than yesterday", e:"much + so sánh hơn"},
    {t:"order", w:["My","bike","is","not","as","new","as","yours"], a:"My bike is not as new as yours", e:"not as + adj + as = không … bằng"}
  ]};

/* ---------- bài: so sánh nhất ---------- */
const SUP = { id: "superlative", icon: "🥇", title: "Superlatives: the -est / the most …", vi: "So sánh nhất",
  theory: `
<table class="gt"><tr><th>Mẫu câu</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>Tính từ ngắn</td><td><b>the</b> + adj<b>-est</b></td><td>Ben is <b>the tallest</b> boy in my class.</td></tr>
<tr><td>Tính từ dài</td><td><b>the most</b> + adj</td><td>It is <b>the most beautiful</b> beach in Viet Nam.</td></tr>
<tr><td>Kém nhất</td><td><b>the least</b> + adj</td><td>This is <b>the least expensive</b> pen in the shop.</td></tr>
<tr><td>Một trong những … nhất</td><td><b>one of the</b> + so sánh nhất + <b>danh từ số nhiều</b></td><td>Ha Long Bay is <b>one of the most famous places</b> in Viet Nam.</td></tr>
<tr><td>Câu hỏi</td><td><b>Who / What / Which</b> + is + the …-est?</td><td><b>What</b> is <b>the longest</b> river in the world?</td></tr></table>
<table class="gt"><tr><th>Dùng in hay of?</th><th>Đi với</th><th>Ví dụ</th></tr>
<tr><td><b>in</b></td><td>nơi chốn, nhóm (class, family, city, world)</td><td>the tallest <b>in</b> my family, the biggest <b>in</b> the world</td></tr>
<tr><td><b>of</b></td><td>số lượng, khoảng thời gian (three, all, year)</td><td>the youngest <b>of</b> the three, the hottest day <b>of</b> the year</td></tr></table>
<p class="tip">💡 Luôn có <b>the</b> trước so sánh nhất. Nếu đã có <i>my, your, his, her…</i> thì bỏ the: <b>my best</b> friend, không viết my the best friend.<br>
💡 Dấu hiệu nhận biết: <i>in the world, in my class, in my family, of all, of the three, ever</i>.</p>`,
  examples: [["Mount Everest is the highest mountain in the world.","Everest là ngọn núi cao nhất thế giới."],["The blue whale is the biggest animal in the world.","Cá voi xanh là loài vật to nhất thế giới."],["Mai is the youngest of the three sisters.","Mai là em út trong ba chị em."],["This is the busiest street in the city.","Đây là con phố đông đúc nhất thành phố."],["Ha Long Bay is one of the most famous places in Viet Nam.","Vịnh Hạ Long là một trong những nơi nổi tiếng nhất Việt Nam."],["She is the friendliest teacher in my school.","Cô là giáo viên thân thiện nhất trường mình."],["What is the largest room in your house?","Phòng nào rộng nhất trong nhà bạn?"],["It was the worst day of my holiday.","Đó là ngày tệ nhất trong kỳ nghỉ của mình."],["Tom is my best friend.","Tom là bạn thân nhất của mình."],["This is the least expensive pen in the shop.","Đây là cây bút ít đắt nhất trong cửa hàng."]],
  exercises: [
    {t:"mc", q:"Ben is ___ boy in my class.", o:["taller","the tallest","tallest"], a:1, e:"So sánh nhất phải có the: the tallest"},
    {t:"mc", q:"This is ___ dress in the shop.", o:["the most beautiful","the beautifulest","more beautiful"], a:0, e:"beautiful là tính từ dài → the most beautiful"},
    {t:"mc", q:"The blue whale is the biggest animal ___ the world.", o:["of","in","on"], a:1, e:"in the world (nơi chốn)"},
    {t:"mc", q:"Mai is the youngest ___ the three sisters.", o:["of","in","at"], a:0, e:"of + số lượng: of the three sisters"},
    {t:"fill", q:"It is the ___ (long) river in the world.", a:["longest"], e:"long → the longest"},
    {t:"fill", q:"This is the ___ (large) room in the house.", a:["largest"], e:"large tận cùng e → thêm st: the largest"},
    {t:"fill", q:"Today is the ___ (happy) day of my life.", a:["happiest"], e:"happy: đổi y thành i, thêm est → happiest"},
    {t:"fill", q:"July is the ___ (hot) month of the year here.", a:["hottest"], e:"hot: gấp đôi t → hottest"},
    {t:"order", w:["He","is","the","strongest","man","in","the","village"], a:"He is the strongest man in the village", e:"S + is + the + adj-est + danh từ + in + nơi chốn"},
    {t:"order", w:["This","is","the","most","difficult","question"], a:"This is the most difficult question", e:"the most + tính từ dài + danh từ"},

    {t:"mc", q:"She is my ___ friend.", o:["the best","best","better"], a:1, e:"Đã có my thì bỏ the: my best friend"},
    {t:"mc", q:"Ha Long Bay is one of the most famous ___ in Viet Nam.", o:["place","places","a place"], a:1, e:"one of the + so sánh nhất + danh từ số nhiều"},
    {t:"mc", q:"It was ___ film ever. I wanted to go home.", o:["the best","the worst","the worse"], a:1, e:"Muốn về nhà vì phim dở nhất → the worst"},
    {t:"mc", q:"What is ___ city in your country?", o:["the biggest","bigger","the bigest"], a:0, e:"big gấp đôi g → the biggest"},
    {t:"mc", q:"Who is ___ person in your office?", o:["the busyest","the busiest","the most busy"], a:1, e:"busy: đổi y thành i → the busiest"},
    {t:"fill", q:"Health is the ___ (important) thing in life.", a:["most important"], e:"Tính từ dài → the most important"},
    {t:"fill", q:"She is the ___ (good) singer in our school.", a:["best"], e:"good bất quy tắc → the best"},
    {t:"fill", q:"That is the ___ (dirty) street in the city.", a:["dirtiest"], e:"dirty → the dirtiest"},
    {t:"order", w:["What","is","the","highest","mountain","in","Viet","Nam"], a:"What is the highest mountain in Viet Nam", e:"What + is + the + adj-est + danh từ?"},
    {t:"order", w:["Mai","is","the","youngest","in","her","family"], a:"Mai is the youngest in her family", e:"the youngest + in + family"},

    {t:"mc", q:"Nam is ___ in my class. (tall)", o:["tallest","the most tall","the tallest"], a:2, e:"tall ngắn → the tallest, luôn có the"},
    {t:"mc", q:"Nam has 5 pens, Lan has 8 and Ben has 12. Ben has the ___ pens.", o:["more","most","many"], a:1, e:"So 3 người → the most"},
    {t:"mc", q:"Bike: 20 km/h. Car: 60 km/h. Plane: 900 km/h. The plane is ___.", o:["faster","the fastest","the slowest"], a:1, e:"So 3 thứ, máy bay nhanh nhất → the fastest"},
    {t:"mc", q:"I have two brothers. Tom is ___ than Jack.", o:["taller","the tallest","tall"], a:0, e:"Chỉ so 2 người và có than → taller"},
    {t:"fill", q:"The Saigon Zoo is one of the ___ (old) zoos in the world.", a:["oldest"], e:"one of the oldest + danh từ số nhiều"},
    {t:"fill", q:"This is the ___ (comfortable) chair in the office.", a:["most comfortable"], e:"Tính từ dài → the most comfortable"},
    {t:"fill", q:"It was the ___ (bad) storm of the year.", a:["worst"], e:"bad bất quy tắc → the worst"},
    {t:"fill", q:"No one in my class is funnier than Ben. Ben is the ___ student in my class. (funny)", a:["funniest"], e:"Không ai vui tính hơn Ben = Ben vui tính nhất → funniest"},
    {t:"order", w:["Football","is","the","most","popular","sport","here"], a:"Football is the most popular sport here", e:"the most + popular + danh từ"},
    {t:"order", w:["It","is","the","quietest","place","in","the","city"], a:"It is the quietest place in the city", e:"the quietest + danh từ + in + nơi chốn"}
  ]};

/* ---------- bài: bảng tính từ mẫu, bài tập sinh từ bảng ---------- */
const IRR = { "good": ["gooder", "goodest"], "bad": ["badder", "baddest"], "far": ["farer", "farest"], "many / much": ["manyer", "muchest"], "little": ["littler", "littlest"] };
const longWord = w => w.c === "more " + w.a;
const drill = ALL.map((w, i) => {
  const irr = IRR[w.a];
  const rule = irr ? "Bất quy tắc, cần học thuộc" : longWord(w) ? "Tính từ dài: more / the most" : "Tính từ ngắn: -er / the -est";
  const e = `${w.a} (${w.vi}) → ${w.c} → the ${w.s}. ${rule}`;
  if (i % 3 === 0) return { t: "fill", q: `So sánh hơn của "${w.a}" (${w.vi}) là: ___`, a: w.a === "far" ? [w.c, "further"] : [w.c, w.c + " than"], e };
  if (i % 3 === 1) return { t: "fill", q: `So sánh nhất của "${w.a}" (${w.vi}) là: the ___`, a: w.a === "far" ? [w.s, "furthest"] : [w.s, "the " + w.s], e };
  const wrong = irr ? irr[0] : longWord(w) ? w.a + "er" : "more " + w.a;
  const o = [w.c, w.s, wrong], r = (i / 3 | 0) % 3;
  const opts = [...o.slice(r), ...o.slice(0, r)];
  return { t: "mc", q: `Chọn dạng so sánh HƠN đúng của "${w.a}" (${w.vi}):`, o: opts, a: opts.indexOf(w.c), e };
});
const WORDS = { id: "compare-words", icon: "📋", title: `${ALL.length} common adjectives`, vi: `Bảng ${ALL.length} tính từ mẫu: so sánh hơn & nhất`,
  theory: `<p>Học theo 6 nhóm quy tắc. Che 2 cột bên phải, tự đọc to dạng so sánh hơn và so sánh nhất rồi mở ra kiểm tra.</p>${wordTable}
<p class="tip">💡 Mỗi ngày học 1 nhóm. <b>quiet</b> có hai cách đều đúng, hay gặp nhất là <b>quieter</b>. <b>far</b> có hai cách: <b>farther / farthest</b> hoặc <b>further / furthest</b>.</p>`,
  examples: [["My brother is stronger than me.","Anh trai mình khỏe hơn mình."],["The park is safer than the street.","Công viên an toàn hơn đường phố."],["February is the shortest month of the year.","Tháng Hai là tháng ngắn nhất trong năm."],["This box is heavier than that box.","Cái hộp này nặng hơn cái hộp kia."],["It is the cutest puppy in the pet shop.","Đó là chú chó con đáng yêu nhất cửa hàng thú cưng."],["Our classroom is cleaner than the playground.","Lớp học sạch hơn sân chơi."],["Mum makes the most delicious cakes in the world.","Mẹ làm bánh ngon nhất thế giới."],["Living in the city is more convenient than living in the village.","Sống ở thành phố thuận tiện hơn sống ở làng quê."],["The market is more crowded at the weekend.","Chợ đông hơn vào cuối tuần."],["Ben is the luckiest boy in the game.","Ben là cậu bé may mắn nhất trong trò chơi."],["The countryside is more peaceful than the city.","Vùng quê yên bình hơn thành phố."],["This is the most important lesson in the book.","Đây là bài quan trọng nhất trong sách."]],
  exercises: drill };

GRAMMAR.splice(GRAMMAR.indexOf(base) + 1, 0, COMP, SUP, WORDS);
})();
