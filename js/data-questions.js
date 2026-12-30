// CÂU HỎI WH- (phần 3): How long / How far, Đặt câu hỏi, Trả lời câu hỏi.
// Trường "ask": câu hoàn chỉnh dùng cho trò Ghép câu và Gõ đáp án. Trường "ctx": khung hiện phía trên câu hỏi.
(function () {
const gA = s => `<div class="notice">💬 <b>Câu trả lời:</b> ${s}</div>`;
const gQ = s => `<div class="notice">❓ <b>Câu hỏi:</b> ${s}</div>`;
const pick1 = (ctx, q, o, a, e) => ({ t: "mc", ctx, q, o, a, e, ask: o[a] });
const order = (ctx, s, e) => { const end = s.slice(-1), body = s.slice(0, -1); return { t: "order", ctx, w: body.split(" "), a: body, end, e, ask: s }; };
const write = (ans, a, e) => ({ t: "fill", ctx: gA(ans), q: "Đặt câu hỏi cho phần in đậm (gõ cả câu):", a, e, ask: a[0] + "?" });

/* ---------- thêm ví dụ cho bài cơ bản ---------- */
const base = GRAMMAR.find(g => g.id === "wh-questions");
base.theory += `<p class="tip">💡 Hai kiểu câu hỏi cơ bản:<br>
1) Có <b>am / is / are</b>: Từ hỏi + am/is/are + chủ ngữ? → <i>Where <b>is</b> your bag?</i><br>
2) Có động từ thường: Từ hỏi + <b>do / does</b> + chủ ngữ + động từ gốc? → <i>Where <b>does</b> he live?</i></p>`;
base.examples.push(
  ["What do you do in the evening? – I read books.","Buổi tối bạn làm gì? – Mình đọc sách."],
  ["Who is your English teacher? – Ms Hoa.","Ai là giáo viên tiếng Anh của bạn? – Cô Hoa."],
  ["When do you have Maths? – On Monday.","Khi nào bạn có môn Toán? – Vào thứ Hai."],
  ["Why do you like summer? – Because I can go swimming.","Tại sao bạn thích mùa hè? – Vì mình được đi bơi."],
  ["How do you go to school? – By bike.","Bạn đi học bằng gì? – Bằng xe đạp."],
  ["How many people are there in your family? – Four.","Nhà bạn có mấy người? – Bốn người."]);

/* ---------- How long, How far ---------- */
const HOW = { id: "how-long-far", icon: "⏱️", title: "How long, How far, How often…", vi: "How long, How far và các câu hỏi với How",
  theory: `
<p><b>1. How long: hỏi bao lâu (thời gian) hoặc dài bao nhiêu (độ dài)</b></p>
<table class="gt"><tr><th>Mẫu câu</th><th>Câu hỏi</th><th>Trả lời</th></tr>
<tr><td>Kéo dài bao lâu</td><td><b>How long</b> is the film?</td><td>It's two hours.</td></tr>
<tr><td>Mất bao lâu để làm gì</td><td><b>How long does it take</b> (you) <b>to</b> walk to school?</td><td><b>It takes</b> (me) 15 minutes.</td></tr>
<tr><td>Làm gì trong bao lâu</td><td><b>How long</b> do you study every evening?</td><td><b>For</b> one hour.</td></tr>
<tr><td>Quá khứ</td><td><b>How long</b> did you stay in Hue?</td><td><b>For</b> three days.</td></tr>
<tr><td>Độ dài của vật</td><td><b>How long</b> is this ruler?</td><td>It's 20 centimetres long.</td></tr></table>
<p><b>2. How far: hỏi bao xa (khoảng cách)</b></p>
<table class="gt"><tr><th>Mẫu câu</th><th>Câu hỏi</th><th>Trả lời</th></tr>
<tr><td>Từ A đến B</td><td><b>How far is it from</b> your house <b>to</b> school?</td><td>It's <b>about</b> two kilometres.</td></tr>
<tr><td>Đến một nơi</td><td><b>How far is it to</b> the zoo?</td><td>It's 5 kilometres.</td></tr>
<tr><td>Nơi đó cách bao xa</td><td><b>How far</b> is the bank from here?</td><td>It's 200 metres from here.</td></tr></table>
<p><b>3. Các câu hỏi khác với How</b></p>
<table class="gt"><tr><th>Từ hỏi</th><th>Hỏi về</th><th>Trả lời</th></tr>
<tr><td><b>How often</b></td><td>bao lâu một lần</td><td>every day, once a week, twice a month, never</td></tr>
<tr><td><b>How old</b></td><td>tuổi</td><td>I'm ten (years old).</td></tr>
<tr><td><b>How tall</b></td><td>cao bao nhiêu (người, cây, nhà)</td><td>I'm 1.4 metres tall.</td></tr>
<tr><td><b>How high</b></td><td>cao bao nhiêu (núi)</td><td>It's 3,143 metres high.</td></tr>
<tr><td><b>How heavy</b></td><td>nặng bao nhiêu</td><td>It's 3 kilos.</td></tr>
<tr><td><b>How many</b></td><td>số lượng, đếm được</td><td>Five pens.</td></tr>
<tr><td><b>How much</b></td><td>giá tiền, không đếm được</td><td>It's 20,000 dong.</td></tr></table>
<p class="tip">💡 Nhìn <b>câu trả lời</b> để chọn từ hỏi:<br>
<i>minutes, hours, days</i> → <b>How long</b> &nbsp;·&nbsp; <i>metres, kilometres</i> (khoảng cách) → <b>How far</b> &nbsp;·&nbsp; <i>once, twice, every day</i> → <b>How often</b><br>
💡 Sau <b>How long does it take</b> luôn là <b>to + động từ gốc</b>. Quá khứ: How long <b>did</b> it take? – It <b>took</b> …</p>`,
  examples: [
    ["How long does it take to get to school? – It takes ten minutes.","Đi đến trường mất bao lâu? – Mất mười phút."],
    ["How long does it take you to do your homework?","Bạn làm bài tập về nhà mất bao lâu?"],
    ["How long is the summer holiday? – It's two months.","Kỳ nghỉ hè dài bao lâu? – Hai tháng."],
    ["How long did you stay in Da Lat? – For four days.","Bạn đã ở Đà Lạt bao lâu? – Bốn ngày."],
    ["How long is the Mekong River? – It's about 4,350 kilometres long.","Sông Mê Kông dài bao nhiêu? – Khoảng 4.350 km."],
    ["How far is it from your house to the park? – It's about 500 metres.","Từ nhà bạn đến công viên bao xa? – Khoảng 500 mét."],
    ["How far is the bus stop from here? – It's very near.","Trạm xe buýt cách đây bao xa? – Gần lắm."],
    ["How far can you swim? – I can swim 50 metres.","Bạn bơi được bao xa? – Mình bơi được 50 mét."],
    ["How often do you brush your teeth? – Twice a day.","Bạn đánh răng bao lâu một lần? – Hai lần một ngày."],
    ["How tall is your brother? – He's 1.5 metres tall.","Anh bạn cao bao nhiêu? – Anh ấy cao 1 mét 5."],
    ["How high is Fansipan? – It's 3,143 metres high.","Đỉnh Fansipan cao bao nhiêu? – 3.143 mét."],
    ["How heavy is your school bag? – It's three kilos.","Cặp của bạn nặng bao nhiêu? – Ba ký."]],
  exercises: [
    {t:"mc", q:"___ is it from your house to school? – It's two kilometres.", o:["How long","How far","How often"], a:1, e:"two kilometres là khoảng cách → How far"},
    {t:"mc", q:"___ does it take to walk to the park? – Ten minutes.", o:["How long","How far","How much"], a:0, e:"Ten minutes là thời gian → How long does it take"},
    {t:"mc", q:"___ is the lesson? – It's 45 minutes.", o:["How far","How long","How old"], a:1, e:"45 minutes là thời gian → How long"},
    {t:"mc", q:"___ do you visit your grandparents? – Once a month.", o:["How long","How far","How often"], a:2, e:"Once a month = một lần một tháng → How often"},
    {t:"mc", q:"How far is it ___ Ha Noi to Hai Phong?", o:["from","at","of"], a:0, e:"from A to B = từ A đến B"},
    {t:"mc", q:"How long does it take ___ a cake?", o:["make","making","to make"], a:2, e:"How long does it take + to + động từ gốc"},
    {t:"fill", q:"How ___ is the zoo from here? – It's 5 kilometres.", a:["far"], e:"5 kilometres là khoảng cách → How far"},
    {t:"fill", q:"How ___ is the film? – It's two hours.", a:["long"], e:"two hours là thời gian → How long"},
    {t:"order", w:["How","far","is","it","to","the","beach"], a:"How far is it to the beach", end:"?", e:"How far + is it + to + nơi chốn?"},
    {t:"order", w:["How","long","does","it","take","to","cook","rice"], a:"How long does it take to cook rice", end:"?", e:"How long does it take + to + động từ?"},

    {t:"mc", q:"How long did you stay in Hue? – ___ three days.", o:["For","At","From"], a:0, e:"for + khoảng thời gian"},
    {t:"mc", q:"How long does it take you to get dressed? – It ___ me five minutes.", o:["take","takes","is take"], a:1, e:"It → takes (thêm s)"},
    {t:"mc", q:"___ is this ruler? – It's 20 centimetres long.", o:["How long","How far","How old"], a:0, e:"Độ dài của một vật → How long"},
    {t:"mc", q:"___ is your sister? – She's 1.3 metres tall.", o:["How far","How tall","How long"], a:1, e:"Chiều cao của người → How tall"},
    {t:"mc", q:"___ is your bag? – It's four kilos.", o:["How heavy","How far","How many"], a:0, e:"four kilos là cân nặng → How heavy"},
    {t:"mc", q:"How long ___ the summer holiday?", o:["does","are","is"], a:2, e:"the summer holiday số ít → is"},
    {t:"fill", q:"How long does it ___ to go to Da Nang by plane?", a:["take"], e:"does + động từ gốc → take"},
    {t:"fill", q:"How ___ do you play badminton? – Twice a week.", a:["often"], e:"Twice a week → How often"},
    {t:"order", w:["It","takes","me","ten","minutes","to","walk","to","school"], a:"It takes me ten minutes to walk to school", end:".", e:"It takes + ai + bao lâu + to + động từ"},
    {t:"order", w:["How","far","is","the","library","from","here"], a:"How far is the library from here", end:"?", e:"How far + is + nơi chốn + from here?"},

    {t:"mc", q:"How far is the market from your house? – ___", o:["It's one kilometre.","It's one hour long.","Once a week."], a:0, e:"How far → trả lời bằng khoảng cách", ask:"How far is the market from your house?"},
    {t:"mc", q:"How long does it take to clean your room? – ___", o:["It's 3 metres.","It takes 20 minutes.","Every Sunday."], a:1, e:"How long does it take → It takes + thời gian", ask:"How long does it take to clean your room?"},
    {t:"mc", q:"How often do you wash your hair? – ___", o:["For ten minutes.","Three times a week.","It's 5 kilometres."], a:1, e:"How often → số lần", ask:"How often do you wash your hair?"},
    {t:"mc", q:"How long did the party last? – ___", o:["For three hours.","Three kilometres.","At three o'clock."], a:0, e:"How long → for + khoảng thời gian. At three o'clock trả lời cho What time", ask:"How long did the party last?"},
    {t:"mc", q:"___ can you run? – I can run two kilometres.", o:["How long","How far","How often"], a:1, e:"two kilometres là quãng đường → How far"},
    {t:"fill", q:"How long did it take? – It ___ (take) two hours yesterday.", a:["took"], e:"Quá khứ của take là took"},
    {t:"fill", q:"How long does it take Lan ___ (finish) her homework?", a:["to finish"], e:"take + ai + to + động từ gốc"},
    {t:"fill", q:"How ___ is Mount Everest? – It's 8,849 metres high.", a:["high"], e:"Chiều cao của núi → How high"},
    {t:"order", w:["How","long","did","you","stay","in","Da","Lat"], a:"How long did you stay in Da Lat", end:"?", e:"How long + did + chủ ngữ + động từ gốc?"},
    {t:"order", w:["How","far","is","it","from","Hue","to","Da","Nang"], a:"How far is it from Hue to Da Nang", end:"?", e:"How far is it + from A + to B?"}
  ]};

/* ---------- Đặt câu hỏi ---------- */
const CH = "Chọn câu hỏi đúng cho câu trả lời trên:";
const MAKE = { id: "make-questions", icon: "🙋", title: "Make questions", vi: "Đặt câu hỏi cho câu trả lời",
  theory: `
<p><b>4 bước đặt câu hỏi cho phần in đậm</b></p>
<p>Ví dụ: <i>She goes to school <b>by bus</b>.</i></p>
<ul><li><b>Bước 1.</b> Phần in đậm nói về gì? <i>by bus</i> là phương tiện → chọn <b>How</b>.</li>
<li><b>Bước 2.</b> Chọn trợ động từ: có am/is/are/can thì dùng luôn. Động từ thường thì mượn <b>do / does / did</b>. Ở đây <i>goes</i> → <b>does</b>.</li>
<li><b>Bước 3.</b> Viết chủ ngữ, rồi động từ <b>gốc</b> (goes → go) và phần còn lại, bỏ phần in đậm.</li>
<li><b>Bước 4.</b> Thêm dấu hỏi: <b>How does she go to school?</b></li></ul>
<table class="gt"><tr><th>Phần in đậm nói về</th><th>Từ hỏi</th><th>Câu trả lời → Câu hỏi</th></tr>
<tr><td>đồ vật, sự việc</td><td><b>What</b></td><td>I like <b>apples</b>. → What do you like?</td></tr>
<tr><td>người</td><td><b>Who</b></td><td>He is <b>my uncle</b>. → Who is he?</td></tr>
<tr><td>nơi chốn</td><td><b>Where</b></td><td>They live <b>in Hue</b>. → Where do they live?</td></tr>
<tr><td>thời gian</td><td><b>When</b></td><td>My birthday is <b>in May</b>. → When is your birthday?</td></tr>
<tr><td>giờ</td><td><b>What time</b></td><td>I get up <b>at six</b>. → What time do you get up?</td></tr>
<tr><td>lý do (because)</td><td><b>Why</b></td><td>He is sad <b>because he lost his pen</b>. → Why is he sad?</td></tr>
<tr><td>của ai</td><td><b>Whose</b></td><td>This is <b>Nam's</b> hat. → Whose hat is this?</td></tr>
<tr><td>bao lâu</td><td><b>How long</b></td><td>The film is <b>two hours</b>. → How long is the film?</td></tr>
<tr><td>bao xa</td><td><b>How far</b></td><td>It is <b>2 km</b> to the park. → How far is it to the park?</td></tr>
<tr><td>bao lâu một lần</td><td><b>How often</b></td><td>I swim <b>twice a week</b>. → How often do you swim?</td></tr></table>
<p class="tip">💡 Nhớ đổi ngôi khi hỏi: <b>I / we</b> trong câu trả lời → <b>you</b> trong câu hỏi; <b>my / our</b> → <b>your</b>.<br>
💡 Có does / did rồi thì động từ về dạng gốc: Where does he <b>live</b>? (không viết lives)<br>
💡 <b>Đề 1:</b> chọn câu hỏi. <b>Đề 2:</b> xếp từ thành câu hỏi. <b>Đề 3:</b> tự gõ cả câu hỏi.</p>`,
  examples: [
    ["What do you have for breakfast? – I have bread and milk.","Bạn ăn sáng món gì? – Mình ăn bánh mì và uống sữa."],
    ["Where does your aunt work? – She works in a bank.","Cô của bạn làm việc ở đâu? – Cô làm ở ngân hàng."],
    ["What time does the shop open? – It opens at eight.","Mấy giờ cửa hàng mở cửa? – Mở lúc tám giờ."],
    ["Why are you tired? – Because I played football.","Sao bạn mệt vậy? – Vì mình đã chơi bóng đá."],
    ["Whose shoes are these? – They are Ben's.","Đôi giày này của ai? – Của Ben."],
    ["How does he go to work? – He goes by motorbike.","Chú ấy đi làm bằng gì? – Bằng xe máy."],
    ["What did you do last night? – I watched TV.","Tối qua bạn làm gì? – Mình xem ti vi."],
    ["Who are they talking to? – They are talking to the teacher.","Các bạn ấy đang nói chuyện với ai? – Với cô giáo."]],
  exercises: [
    pick1(gA("I live <b>in Da Nang</b>."), CH, ["Who do you live with?","Where do you live?","When do you live?"], 1, "in Da Nang là nơi chốn → Where"),
    pick1(gA("She is <b>my aunt</b>."), CH, ["Who is she?","Where is she?","How is she?"], 0, "my aunt là người → Who"),
    pick1(gA("I get up <b>at six o'clock</b>."), CH, ["Where do you get up?","Why do you get up?","What time do you get up?"], 2, "at six o'clock là giờ → What time"),
    pick1(gA("He goes to school <b>by bike</b>."), CH, ["How does he go to school?","How does he goes to school?","When does he go to school?"], 0, "Phương tiện → How; sau does dùng động từ gốc go"),
    pick1(gA("It's <b>three kilometres</b> from my house to school."), CH, ["How long is your school?","How often do you go to school?","How far is it from your house to school?"], 2, "three kilometres là khoảng cách → How far"),
    pick1(gA("The film is <b>two hours</b>."), CH, ["How far is the film?","How long is the film?","What time is the film?"], 1, "two hours là thời gian kéo dài → How long"),
    pick1(gA("I am sad <b>because my dog is sick</b>."), CH, ["Why are you sad?","Who is sad?","How are you?"], 0, "because là lý do → Why"),
    pick1(gA("I have <b>two</b> brothers."), CH, ["How old are your brothers?","How much brothers do you have?","How many brothers do you have?"], 2, "Số lượng đếm được → How many"),
    pick1(gA("This is <b>Lan's</b> pen."), CH, ["Who pen is this?","Whose pen is this?","Which pen is this?"], 1, "Lan's = của Lan → Whose"),
    pick1(gA("We play football <b>twice a week</b>."), CH, ["How often do you play football?","How long do you play football?","Where do you play football?"], 0, "twice a week → How often"),

    order(gA("My favourite subject is <b>English</b>."), "What is your favourite subject?", "What + is + chủ ngữ? my → your"),
    order(gA("He lives <b>in Can Tho</b>."), "Where does he live?", "Where + does + he + động từ gốc?"),
    order(gA("My birthday is <b>in October</b>."), "When is your birthday?", "When + is + chủ ngữ? my → your"),
    order(gA("It takes me <b>15 minutes</b> to walk to school."), "How long does it take you to walk to school?", "How long does it take + you + to + động từ?"),
    order(gA("It is <b>500 metres</b> to the bus stop."), "How far is it to the bus stop?", "How far + is it + to + nơi chốn?"),
    order(gA("They are <b>playing chess</b>."), "What are they doing now?", "What + are + they + doing?"),
    order(gA("She went <b>to the zoo</b> yesterday."), "Where did she go yesterday?", "Quá khứ → did + động từ gốc go"),
    order(gA("This T-shirt is <b>90,000 dong</b>."), "How much is this T-shirt?", "Giá tiền → How much"),
    order(gA("My mother is <b>a nurse</b>."), "What does your mother do?", "Hỏi nghề nghiệp: What + does + chủ ngữ + do?"),
    order(gA("I like summer <b>because I can swim</b>."), "Why do you like summer?", "Lý do → Why + do + you + động từ?"),

    write("My name is <b>Ben</b>.", ["What is your name","What's your name"], "Tên là gì → What is your name?"),
    write("I am <b>ten years old</b>.", ["How old are you"], "Tuổi → How old + are you?"),
    write("They live <b>in Hue</b>.", ["Where do they live"], "Nơi chốn → Where + do + they + live?"),
    write("She goes to school <b>by bus</b>.", ["How does she go to school"], "Phương tiện → How + does + she + go…?"),
    write("He gets up <b>at 6.30</b>.", ["What time does he get up","When does he get up"], "Giờ → What time + does + he + get up?"),
    write("The lesson is <b>45 minutes</b>.", ["How long is the lesson"], "Thời gian kéo dài → How long + is + the lesson?"),
    write("It is <b>two kilometres</b> to the park.", ["How far is it to the park","How far is the park"], "Khoảng cách → How far + is it + to the park?"),
    write("I read books <b>every day</b>.", ["How often do you read books","How often do you read"], "every day → How often + do + you + động từ?"),
    write("The cat is <b>under the table</b>.", ["Where is the cat","Where's the cat"], "Vị trí → Where + is + the cat?"),
    write("She is crying <b>because she is hungry</b>.", ["Why is she crying","Why's she crying"], "Lý do → Why + is + she + crying?")
  ]};

/* ---------- Trả lời câu hỏi ---------- */
const CA = "Chọn câu trả lời đúng:";
const ans = (q, s, a, e) => ({ t: "fill", ctx: gQ(q), q: s, a, e, ask: s.replace(/\s*\([^)]*\)/g, "").replace("___", a[0]) });
const ANSWER = { id: "answer-questions", icon: "💬", title: "Answer questions", vi: "Trả lời câu hỏi",
  theory: `
<p><b>Cách trả lời câu hỏi Wh-</b></p>
<ul><li><b>Bước 1.</b> Nhìn từ hỏi để biết cần trả lời về gì.</li>
<li><b>Bước 2.</b> Dùng đúng thì của câu hỏi: do/does → hiện tại, did → quá khứ, are … doing → đang làm.</li>
<li><b>Bước 3.</b> Đổi ngôi: <b>you → I / we</b>, <b>your → my / our</b>.</li></ul>
<table class="gt"><tr><th>Câu hỏi</th><th>Trả lời bằng</th><th>Ví dụ</th></tr>
<tr><td><b>Where</b></td><td>in / on / at + nơi chốn</td><td>I live <b>in Hue</b>.</td></tr>
<tr><td><b>When</b></td><td>in + tháng, on + thứ, at + giờ</td><td><b>On Monday</b>. <b>In June</b>.</td></tr>
<tr><td><b>Why</b></td><td>Because + câu</td><td><b>Because</b> I like it.</td></tr>
<tr><td><b>How</b> (đi lại)</td><td>by + xe, <b>on foot</b> (đi bộ)</td><td>I go <b>by bus</b>.</td></tr>
<tr><td><b>Whose</b></td><td>tên + 's, hoặc mine, yours</td><td>It's <b>Lan's</b>.</td></tr>
<tr><td><b>How long</b></td><td>(for) + khoảng thời gian, It takes…</td><td><b>It takes</b> ten minutes.</td></tr>
<tr><td><b>How far</b></td><td>It's + khoảng cách</td><td><b>It's</b> two kilometres.</td></tr>
<tr><td><b>How often</b></td><td>every day, once / twice a week</td><td><b>Twice</b> a week.</td></tr></table>
<p class="tip">💡 Sau khi học, em tự trả lời miệng các câu này về bản thân:<br>
What is your name? · How old are you? · Where do you live? · How many people are there in your family? · What is your favourite subject? · How do you go to school? · How far is it from your house to school? · How long does it take you to get to school? · What time do you go to bed? · What do you do in your free time?<br>
💡 <b>Đề 1:</b> chọn câu trả lời. <b>Đề 2:</b> xếp từ thành câu trả lời. <b>Đề 3:</b> điền từ còn thiếu.</p>`,
  examples: [
    ["My favourite subject is Science.","Môn mình thích nhất là Khoa học. (What is your favourite subject?)"],
    ["I go to school on foot.","Mình đi bộ đến trường. (How do you go to school?)"],
    ["It takes me ten minutes to get to school.","Mình đến trường mất mười phút. (How long does it take you to get to school?)"],
    ["It's about one kilometre from my house to school.","Từ nhà mình đến trường khoảng một ki-lô-mét. (How far is it from your house to school?)"],
    ["There are five people in my family.","Nhà mình có năm người. (How many people are there in your family?)"],
    ["I go to bed at half past nine.","Mình đi ngủ lúc chín rưỡi. (What time do you go to bed?)"],
    ["In my free time I draw pictures.","Lúc rảnh mình vẽ tranh. (What do you do in your free time?)"],
    ["Because it is fun and easy.","Vì nó vui và dễ. (Why do you like it?)"]],
  exercises: [
    pick1(gQ("Where is your father?"), CA, ["He is a driver.","He is in the garden.","He is forty."], 1, "Where → nơi chốn: in the garden"),
    pick1(gQ("What does your father do?"), CA, ["He is a driver.","He is cooking dinner.","He is at home."], 0, "What does … do? hỏi nghề nghiệp"),
    pick1(gQ("How do you go to school?"), CA, ["At seven o'clock.","It is very big.","I go to school by bike."], 2, "How hỏi phương tiện → by bike"),
    pick1(gQ("How long does it take to cook noodles?"), CA, ["It takes five minutes.","It is five metres long.","I eat noodles every day."], 0, "How long does it take → It takes + thời gian"),
    pick1(gQ("How far is it to the station?"), CA, ["It is ten o'clock.","It is one kilometre.","It takes ten minutes."], 1, "How far → khoảng cách: one kilometre"),
    pick1(gQ("Why are you late?"), CA, ["Because I missed the bus.","At eight o'clock.","I am fine, thank you."], 0, "Why → Because"),
    pick1(gQ("Whose bike is this?"), CA, ["It is new.","It is a bike.","It is my brother's."], 2, "Whose → của ai: my brother's"),
    pick1(gQ("What did you do last Sunday?"), CA, ["I visit my grandma.","I visited my grandma.","I am visiting my grandma."], 1, "did → trả lời bằng quá khứ: visited"),
    pick1(gQ("How often does she go swimming?"), CA, ["She swims for one hour.","She goes by bus.","She goes swimming once a week."], 2, "How often → once a week"),
    pick1(gQ("What are the children doing?"), CA, ["They are flying kites.","They fly kites on Sunday.","They flew kites yesterday."], 0, "are … doing → đang làm: are flying"),

    order(gQ("Where do you live?"), "I live in Ho Chi Minh City.", "Where → in + thành phố"),
    order(gQ("What time does school start?"), "It starts at seven o'clock.", "What time → at + giờ; it → starts"),
    order(gQ("How long does it take you to get home?"), "It takes me twenty minutes.", "It takes + me + thời gian"),
    order(gQ("How far is it from here to the market?"), "It is about two kilometres.", "It is about + khoảng cách"),
    order(gQ("How many books are there on the desk?"), "There are six books on the desk.", "are there → There are + số lượng"),
    order(gQ("Why does he like dogs?"), "Because they are very friendly.", "Why → Because + câu"),
    order(gQ("When is Teachers' Day in Viet Nam?"), "It is on the twentieth of November.", "on + ngày"),
    order(gQ("What did you eat for lunch?"), "I ate chicken and rice.", "did → quá khứ: ate"),
    order(gQ("How often do you clean your room?"), "I clean my room every Saturday.", "How often → every Saturday; your → my"),
    order(gQ("Who is your best friend?"), "My best friend is Minh.", "your → my"),

    ans("Where does she live?", "She ___ (live) in Vung Tau.", ["lives"], "she → lives (thêm s)"),
    ans("What did they do yesterday?", "They ___ (play) football.", ["played"], "did → quá khứ: played"),
    ans("How long does it take to walk to the park?", "It ___ (take) ten minutes.", ["takes"], "It → takes"),
    ans("What are you doing?", "I am ___ (do) my homework.", ["doing"], "Đang làm → am doing"),
    ans("When do you have English?", "I have English ___ Tuesday. (giới từ)", ["on"], "on + thứ trong tuần"),
    ans("When is your birthday?", "My birthday is ___ March. (giới từ)", ["in"], "in + tháng"),
    ans("How does your sister go to work?", "She goes to work ___ car. (giới từ)", ["by"], "by + phương tiện"),
    ans("Why is he happy?", "He is happy ___ he has a new bike. (vì)", ["because"], "Why → because"),
    ans("How long did you stay there?", "I stayed there ___ two weeks. (trong khoảng)", ["for"], "for + khoảng thời gian"),
    ans("Where did you go last summer?", "I ___ (go) to Nha Trang last summer.", ["went"], "did → quá khứ của go là went")
  ]};

GRAMMAR.splice(GRAMMAR.findIndex(g => g.id === "wh-questions-2") + 1, 0, HOW, MAKE, ANSWER);
})();
