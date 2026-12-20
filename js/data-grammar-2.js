// BÀI NGỮ PHÁP BỔ SUNG: lượng từ (some/any/many/much/a few/a little) và câu hỏi Wh- nâng cao.
// Nạp sau data-extra-grammar.js. Mỗi bài 24 câu = 3 đề.
(function () {
const QUANT = { id: "quantifiers", icon: "🥛", title: "Some, any, many, much, a few, a little", vi: "Lượng từ: một ít, một vài, nhiều",
  theory: `
<p><b>1. Danh từ đếm được và không đếm được</b></p>
<ul><li><b>Đếm được</b> (có số nhiều): apple → apples, book → books, egg → eggs, friend → friends</li>
<li><b>Không đếm được</b> (không thêm s): <i>water, milk, juice, rice, bread, sugar, salt, cheese, money, time</i></li></ul>
<table class="gt"><tr><th>Từ</th><th>Nghĩa</th><th>Dùng với</th><th>Ví dụ</th></tr>
<tr><td><b>some</b></td><td>một ít, một vài</td><td>câu <b>khẳng định</b>, lời mời / xin</td><td>I have <b>some</b> apples. Would you like <b>some</b> milk?</td></tr>
<tr><td><b>any</b></td><td>nào, chút nào</td><td>câu <b>phủ định</b> và <b>câu hỏi</b></td><td>I don't have <b>any</b> pets. Are there <b>any</b> eggs?</td></tr>
<tr><td><b>many</b></td><td>nhiều</td><td>danh từ <b>đếm được</b></td><td>How <b>many</b> books? I don't have <b>many</b> toys.</td></tr>
<tr><td><b>much</b></td><td>nhiều</td><td>danh từ <b>không đếm được</b></td><td>How <b>much</b> water? We don't have <b>much</b> time.</td></tr>
<tr><td><b>a lot of</b></td><td>rất nhiều</td><td>cả hai loại</td><td>She has <b>a lot of</b> friends. He drinks <b>a lot of</b> milk.</td></tr>
<tr><td><b>a few</b></td><td>một vài (đủ dùng)</td><td>danh từ <b>đếm được</b></td><td>I have <b>a few</b> sweets.</td></tr>
<tr><td><b>few</b></td><td>rất ít (gần như không có)</td><td>danh từ <b>đếm được</b></td><td>He has <b>few</b> friends. He is sad.</td></tr>
<tr><td><b>a little</b></td><td>một chút (đủ dùng)</td><td>danh từ <b>không đếm được</b></td><td>Put <b>a little</b> sugar in the tea.</td></tr>
<tr><td><b>little</b></td><td>rất ít (gần như hết)</td><td>danh từ <b>không đếm được</b></td><td>There is <b>little</b> water left.</td></tr></table>
<p class="tip">💡 Mẹo nhớ: <b>few / a few</b> đi với thứ <b>đếm được</b> (cái kẹo, người bạn). <b>little / a little</b> đi với thứ <b>không đếm được</b> (nước, đường). Có chữ <b>a</b> = vẫn còn một chút, nghĩa tích cực. Không có <b>a</b> = gần như không còn, nghĩa tiêu cực.<br>
💡 Hỏi giá tiền: <b>How much</b> is it? – It's 20,000 dong.</p>`,
  examples: [["There is some milk in the fridge.","Có một ít sữa trong tủ lạnh."],["Are there any bananas?","Có quả chuối nào không?"],["How many students are there in your class?","Lớp bạn có bao nhiêu học sinh?"],["I have a few friends in this street.","Mình có vài người bạn ở phố này."],["Can I have a little sugar, please?","Cho mình xin một chút đường nhé?"]],
  exercises: [
    {t:"mc", q:"There is ___ milk in the glass.", o:["some","any","many"], a:0, e:"Câu khẳng định + milk (không đếm được) → some"},
    {t:"mc", q:"Are there ___ apples in the fridge?", o:["some","any","much"], a:1, e:"Câu hỏi → any"},
    {t:"mc", q:"I don't have ___ money.", o:["some","any","many"], a:1, e:"Câu phủ định → any"},
    {t:"mc", q:"How ___ books do you have?", o:["many","much"], a:0, e:"books đếm được → How many"},
    {t:"mc", q:"How ___ water do you drink every day?", o:["many","much"], a:1, e:"water không đếm được → How much"},
    {t:"mc", q:"I have ___ friends at school. (một vài)", o:["a few","a little"], a:0, e:"friends đếm được → a few"},
    {t:"mc", q:"Can I have ___ sugar, please? (một chút)", o:["a few","a little"], a:1, e:"sugar không đếm được → a little"},
    {t:"fill", q:"Would you like ___ juice? (lời mời)", a:["some"], e:"Lời mời Would you like…? dùng some"},
    {t:"mc", q:"There aren't ___ eggs left.", o:["some","any"], a:1, e:"Câu phủ định → any"},
    {t:"mc", q:"She has ___ toys. (rất nhiều)", o:["a lot of","much"], a:0, e:"Câu khẳng định, toys đếm được → a lot of"},
    {t:"mc", q:"We don't have ___ time.", o:["many","much"], a:1, e:"time không đếm được → much"},
    {t:"mc", q:"There are ___ students in the library. (một vài)", o:["a few","a little"], a:0, e:"students đếm được → a few"},
    {t:"mc", q:"He is sad because he has ___ friends. (rất ít)", o:["few","a few"], a:0, e:"Rất ít, gần như không có (nghĩa buồn) → few"},
    {t:"mc", q:"There is ___ water in the bottle. (gần như hết)", o:["little","a little"], a:0, e:"Gần như hết, không đếm được → little"},
    {t:"fill", q:"Is there ___ bread on the table?", a:["any"], e:"Câu hỏi → any"},
    {t:"fill", q:"How ___ is this T-shirt? – It's 100,000 dong.", a:["much"], e:"Hỏi giá tiền → How much"},
    {t:"mc", q:"I need ___ eggs to make a cake.", o:["some","any"], a:0, e:"Câu khẳng định → some"},
    {t:"mc", q:"There isn't ___ cheese in the fridge.", o:["some","any"], a:1, e:"Câu phủ định → any"},
    {t:"mc", q:"How ___ cats are there?", o:["many","much"], a:0, e:"cats đếm được → How many"},
    {t:"mc", q:"Mum puts ___ salt in the soup. (một chút)", o:["a little","a few"], a:0, e:"salt không đếm được → a little"},
    {t:"fill", q:"There are ___ bananas on the plate. (một vài)", a:["a few"], e:"bananas đếm được → a few"},
    {t:"fill", q:"I drink ___ milk every morning. (một chút)", a:["a little"], e:"milk không đếm được → a little"},
    {t:"order", w:["some","I","have","sweets"], a:"I have some sweets", e:"Câu khẳng định dùng some"},
    {t:"order", w:["any","Do","you","have","pets"], a:"Do you have any pets", e:"Câu hỏi dùng any"}
  ]};

const WH2 = { id: "wh-questions-2", icon: "🔎", title: "Wh- questions 2", vi: "Câu hỏi Wh- nâng cao: Which, Whose, How often…",
  theory: `
<p><b>1. Cấu trúc câu hỏi Wh- với động từ thường</b></p>
<table class="gt"><tr><th>Thì</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>Hiện tại đơn</td><td>Wh- + <b>do / does</b> + S + V?</td><td>Where <b>do</b> you live? What <b>does</b> she like?</td></tr>
<tr><td>Quá khứ đơn</td><td>Wh- + <b>did</b> + S + V?</td><td>What <b>did</b> you eat yesterday?</td></tr>
<tr><td>Hiện tại tiếp diễn</td><td>Wh- + <b>am / is / are</b> + S + V-ing?</td><td>What <b>are</b> you doing?</td></tr>
<tr><td>Tương lai</td><td>Wh- + <b>will</b> + S + V?</td><td>Where <b>will</b> you go tomorrow?</td></tr></table>
<p><b>2. Từ để hỏi mở rộng</b></p>
<table class="gt"><tr><th>Từ hỏi</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>Which</b></td><td>cái nào (chọn trong số có sẵn)</td><td>Which colour do you like, red or blue?</td></tr>
<tr><td><b>Whose</b></td><td>của ai</td><td>Whose bag is this? – It's Lan's.</td></tr>
<tr><td><b>How often</b></td><td>bao lâu một lần</td><td>How often do you swim? – Twice a week.</td></tr>
<tr><td><b>How long</b></td><td>bao lâu (thời gian)</td><td>How long is the film? – Two hours.</td></tr>
<tr><td><b>How far</b></td><td>bao xa</td><td>How far is it to school? – 2 kilometres.</td></tr>
<tr><td><b>How much</b></td><td>bao nhiêu (không đếm được, giá tiền)</td><td>How much is this pen?</td></tr>
<tr><td><b>What … like?</b></td><td>như thế nào (tính cách, thời tiết)</td><td>What is the weather like? What is your teacher like?</td></tr>
<tr><td><b>What … do?</b></td><td>làm nghề gì</td><td>What does your mum do? – She's a nurse.</td></tr></table>
<p class="tip">💡 Khi <b>Who</b> hỏi về <b>người làm việc đó</b> (chủ ngữ), không dùng do/does: <i>Who <b>lives</b> here?</i> (không nói Who does live here?)</p>`,
  examples: [["What does your father do?","Bố bạn làm nghề gì?"],["Where did you go last weekend?","Cuối tuần trước bạn đã đi đâu?"],["Whose book is this?","Quyển sách này của ai?"],["How often do you play football?","Bạn chơi bóng đá bao lâu một lần?"],["What is your best friend like?","Bạn thân của bạn là người thế nào?"]],
  exercises: [
    {t:"mc", q:"___ do you go swimming? – Twice a week.", o:["How often","How long","How far"], a:0, e:"Hỏi bao lâu một lần → How often"},
    {t:"mc", q:"___ bag is this? – It's Lan's.", o:["Who","Whose","Which"], a:1, e:"Hỏi của ai → Whose"},
    {t:"mc", q:"___ colour do you like, red or blue?", o:["Which","Who","Whose"], a:0, e:"Chọn trong số có sẵn → Which"},
    {t:"mc", q:"Where ___ you go last summer?", o:["do","did","does"], a:1, e:"last summer → quá khứ → did"},
    {t:"mc", q:"What ___ your father do? – He's a doctor.", o:["do","does","is"], a:1, e:"your father = he → does"},
    {t:"mc", q:"How ___ is it from your house to school? – 2 kilometres.", o:["far","long","often"], a:0, e:"Hỏi khoảng cách → How far"},
    {t:"fill", q:"What ___ you doing now? – I'm reading.", a:["are"], e:"Đang làm gì → What are you doing?"},
    {t:"order", w:["do","What","you","do","at","weekends"], a:"What do you do at weekends", e:"Wh- + do + you + V?"},
    {t:"mc", q:"How ___ is the film? – Two hours.", o:["long","far","often"], a:0, e:"Hỏi thời gian kéo dài → How long"},
    {t:"mc", q:"What is the weather ___ today? – It's sunny.", o:["like","likes","look"], a:0, e:"What is … like? = như thế nào"},
    {t:"mc", q:"Who ___ in this house? – My grandparents.", o:["live","lives","do live"], a:1, e:"Who làm chủ ngữ → không dùng do/does, động từ thêm s"},
    {t:"mc", q:"When ___ she get up every day?", o:["do","does","did"], a:1, e:"every day → hiện tại; she → does"},
    {t:"mc", q:"What ___ you have for breakfast yesterday?", o:["do","did","are"], a:1, e:"yesterday → did"},
    {t:"mc", q:"How much ___ these shoes?", o:["is","are"], a:1, e:"these shoes (số nhiều) → are"},
    {t:"fill", q:"Where ___ they go tomorrow? – To the zoo.", a:["will"], e:"tomorrow → will"},
    {t:"fill", q:"___ pen is this? – It's mine. (của ai)", a:["whose"], e:"Hỏi của ai → Whose"},
    {t:"mc", q:"Why ___ you late yesterday? – Because I missed the bus.", o:["are","were","did"], a:1, e:"late là tính từ, quá khứ với you → were"},
    {t:"mc", q:"Which ___ do you like best? – Maths.", o:["subject","subjects"], a:0, e:"Which + danh từ số ít khi hỏi chọn 1 môn"},
    {t:"mc", q:"How often ___ he play football?", o:["do","does"], a:1, e:"he → does"},
    {t:"mc", q:"What time ___ the train leave?", o:["do","does"], a:1, e:"the train = it → does"},
    {t:"fill", q:"What ___ your sister like? – She's kind and funny.", a:["is"], e:"What is + người + like? = người đó thế nào"},
    {t:"fill", q:"Who ___ (teach) you English? – Ms Hoa.", a:["teaches"], e:"Who làm chủ ngữ → teaches"},
    {t:"order", w:["did","Where","you","go","yesterday"], a:"Where did you go yesterday", e:"Wh- + did + S + V?"},
    {t:"order", w:["often","How","do","you","read","books"], a:"How often do you read books", e:"How often + do + you + V?"}
  ]};

GRAMMAR.splice(GRAMMAR.findIndex(g => g.id === "plural") + 1, 0, QUANT);
const wh = GRAMMAR.find(g => g.id === "wh-questions");
if (wh) wh.vi = "Từ để hỏi (cơ bản)";
GRAMMAR.splice(GRAMMAR.findIndex(g => g.id === "wh-questions") + 1, 0, WH2);
})();
