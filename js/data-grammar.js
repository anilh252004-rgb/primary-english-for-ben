// NGỮ PHÁP CƠ BẢN CHO HỌC SINH TIỂU HỌC
// Dạng bài tập: mc = trắc nghiệm (a = vị trí đáp án đúng, đếm từ 0)
//               fill = điền từ (a = danh sách đáp án được chấp nhận)
//               order = sắp xếp từ thành câu (a = câu đúng)
const GRAMMAR = [
{ id: "a-an", icon: "🔤", title: "A / An", vi: "Mạo từ a và an",
  theory: `
<p>Dùng <b>a</b> hoặc <b>an</b> trước danh từ <b>số ít, đếm được</b> để nói "một".</p>
<ul>
<li><b>an</b> + từ bắt đầu bằng <b>âm</b> nguyên âm: <b>a, e, i, o, u</b> → <i>an apple, an egg, an ice cream, an orange, an umbrella</i></li>
<li><b>a</b> + các từ còn lại → <i>a cat, a book, a pen, a banana</i></li>
</ul>
<p class="tip">💡 Mẹo: nhìn vào <b>âm đọc</b> chứ không chỉ chữ cái. <i>an hour</i> (h câm), <i>a uniform</i> (đọc là /juː/).</p>`,
  examples: [["I have a dog.","Mình có một con chó."],["She eats an apple.","Bạn ấy ăn một quả táo."],["It is an elephant.","Nó là một con voi."]],
  exercises: [
    {t:"mc", q:"I have ___ orange.", o:["a","an"], a:1, e:"orange bắt đầu bằng âm o → an"},
    {t:"mc", q:"This is ___ pencil.", o:["a","an"], a:0, e:"pencil bắt đầu bằng phụ âm p → a"},
    {t:"mc", q:"It is ___ egg.", o:["a","an"], a:1, e:"egg bắt đầu bằng âm e → an"},
    {t:"mc", q:"My dad is ___ doctor.", o:["a","an"], a:0, e:"doctor bắt đầu bằng phụ âm d → a"},
    {t:"mc", q:"I want ___ ice cream.", o:["a","an"], a:1, e:"ice bắt đầu bằng âm i → an"},
    {t:"mc", q:"She has ___ umbrella.", o:["a","an"], a:1, e:"umbrella bắt đầu bằng âm /ʌ/ → an"},
    {t:"fill", q:"There is ___ cat on the sofa.", a:["a"], e:"cat bắt đầu bằng phụ âm → a"},
    {t:"fill", q:"He is ___ engineer.", a:["an"], e:"engineer bắt đầu bằng âm e → an"}
  ]},
{ id: "plural", icon: "🍎🍎", title: "Plural nouns", vi: "Danh từ số nhiều",
  theory: `
<p>Khi có từ <b>2 trở lên</b>, danh từ đổi sang số nhiều:</p>
<ul>
<li>Thường thêm <b>-s</b>: book → book<b>s</b>, cat → cat<b>s</b></li>
<li>Tận cùng <b>s, x, ch, sh, o</b> thêm <b>-es</b>: bus → bus<b>es</b>, box → box<b>es</b>, watch → watch<b>es</b>, tomato → tomato<b>es</b></li>
<li>Phụ âm + <b>y</b> → bỏ y thêm <b>-ies</b>: baby → bab<b>ies</b>, strawberry → strawberr<b>ies</b> (nhưng boy → boys)</li>
<li><b>f/fe</b> → <b>-ves</b>: knife → kni<b>ves</b>, leaf → lea<b>ves</b></li>
</ul>
<p><b>Danh từ bất quy tắc</b> (phải học thuộc): man → <b>men</b>, woman → <b>women</b>, child → <b>children</b>, foot → <b>feet</b>, tooth → <b>teeth</b>, mouse → <b>mice</b>, sheep → <b>sheep</b>, fish → <b>fish</b>.</p>`,
  examples: [["I have two cats.","Mình có hai con mèo."],["There are three boxes.","Có ba cái hộp."],["The children are playing.","Bọn trẻ đang chơi."]],
  exercises: [
    {t:"fill", q:"one book → two ___", a:["books"], e:"Thêm -s"},
    {t:"fill", q:"one bus → three ___", a:["buses"], e:"Tận cùng s → thêm -es"},
    {t:"fill", q:"one baby → four ___", a:["babies"], e:"Phụ âm + y → -ies"},
    {t:"fill", q:"one child → many ___", a:["children"], e:"Bất quy tắc: child → children"},
    {t:"mc", q:"I brush my ___ every morning.", o:["tooths","teeth","teeths"], a:1, e:"tooth → teeth"},
    {t:"mc", q:"There are five ___ in the box.", o:["watchs","watches","watch"], a:1, e:"Tận cùng ch → -es"},
    {t:"mc", q:"Look at those ___!", o:["sheeps","sheep","sheepes"], a:1, e:"sheep giữ nguyên ở số nhiều"},
    {t:"fill", q:"one toy → two ___", a:["toys"], e:"Nguyên âm + y → chỉ thêm -s"}
  ]},
{ id: "to-be", icon: "🙋", title: "Verb to be: am / is / are", vi: "Động từ to be",
  theory: `
<p><b>to be</b> nghĩa là "là, thì, ở". Chia theo chủ ngữ:</p>
<table class="gt"><tr><th>Chủ ngữ</th><th>to be</th><th>Viết tắt</th></tr>
<tr><td>I</td><td>am</td><td>I'm</td></tr>
<tr><td>He / She / It / 1 người, 1 vật</td><td>is</td><td>he's, she's, it's</td></tr>
<tr><td>You / We / They / nhiều người, nhiều vật</td><td>are</td><td>you're, we're, they're</td></tr></table>
<p>➖ Phủ định: thêm <b>not</b>: I am not, she <b>isn't</b>, they <b>aren't</b>.</p>
<p>❓ Câu hỏi: đưa am/is/are lên đầu: <b>Is</b> she a teacher? – Yes, she is. / No, she isn't.</p>`,
  examples: [["I am nine years old.","Mình 9 tuổi."],["She is my sister.","Bạn ấy là chị gái mình."],["They are in the classroom.","Họ ở trong lớp học."],["Are you happy? – Yes, I am.","Bạn có vui không? – Có."]],
  exercises: [
    {t:"mc", q:"I ___ a student.", o:["am","is","are"], a:0, e:"I đi với am"},
    {t:"mc", q:"My mother ___ a nurse.", o:["am","is","are"], a:1, e:"My mother = she → is"},
    {t:"mc", q:"We ___ friends.", o:["am","is","are"], a:2, e:"We đi với are"},
    {t:"mc", q:"The cats ___ under the table.", o:["am","is","are"], a:2, e:"The cats (số nhiều) → are"},
    {t:"fill", q:"It ___ a red ball.", a:["is"], e:"It → is"},
    {t:"fill", q:"___ you nine years old? – Yes, I am.", a:["are"], e:"Câu hỏi với you → Are"},
    {t:"mc", q:"He ___ not tall.", o:["am","is","are"], a:1, e:"He → is"},
    {t:"order", w:["is","My","brother","eight"], a:"My brother is eight", e:"Chủ ngữ + is + tuổi"}
  ]},
{ id: "pronouns", icon: "👉", title: "I, my, me…", vi: "Đại từ & Tính từ sở hữu",
  theory: `
<table class="gt"><tr><th>Đại từ (chủ ngữ)</th><th>Tính từ sở hữu (của…)</th><th>Nghĩa</th></tr>
<tr><td>I</td><td>my</td><td>của tôi</td></tr>
<tr><td>you</td><td>your</td><td>của bạn</td></tr>
<tr><td>he</td><td>his</td><td>của anh ấy</td></tr>
<tr><td>she</td><td>her</td><td>của cô ấy</td></tr>
<tr><td>it</td><td>its</td><td>của nó</td></tr>
<tr><td>we</td><td>our</td><td>của chúng tôi</td></tr>
<tr><td>they</td><td>their</td><td>của họ</td></tr></table>
<p>Tính từ sở hữu luôn đứng <b>trước danh từ</b>: <i>my book, her bag, our school</i>.</p>
<p>Sở hữu cách với tên người: thêm <b>'s</b> → <i>Nam's bike</i> (xe đạp của Nam).</p>`,
  examples: [["This is my pen.","Đây là bút của mình."],["Her name is Lan.","Tên bạn ấy là Lan."],["They love their dog.","Họ yêu con chó của họ."]],
  exercises: [
    {t:"mc", q:"I have a cat. ___ cat is white.", o:["My","Your","His"], a:0, e:"I → my"},
    {t:"mc", q:"She is my friend. ___ name is Mai.", o:["His","Her","Its"], a:1, e:"She → her"},
    {t:"mc", q:"Tom has a bike. ___ bike is blue.", o:["His","Her","Their"], a:0, e:"Tom (con trai) → his"},
    {t:"mc", q:"We love ___ teacher.", o:["our","we","us"], a:0, e:"We → our"},
    {t:"fill", q:"They are students. ___ school is big. (của họ)", a:["their"], e:"They → their"},
    {t:"mc", q:"The dog is wagging ___ tail.", o:["it's","its","it"], a:1, e:"its = của nó (không có dấu ')"},
    {t:"fill", q:"What is ___ name? – My name is Nam. (của bạn)", a:["your"], e:"you → your"},
    {t:"order", w:["is","This","Lan's","bag"], a:"This is Lan's bag", e:"Sở hữu cách: Lan's bag"}
  ]},
{ id: "this-that", icon: "📍", title: "This / That / These / Those", vi: "Đây, đó, những cái này, những cái kia",
  theory: `
<table class="gt"><tr><th></th><th>Ở gần 👇</th><th>Ở xa 👉</th></tr>
<tr><td><b>Số ít</b></td><td><b>this</b> (cái này) + is</td><td><b>that</b> (cái kia) + is</td></tr>
<tr><td><b>Số nhiều</b></td><td><b>these</b> (những cái này) + are</td><td><b>those</b> (những cái kia) + are</td></tr></table>
<p>Hỏi: <b>What is this?</b> – It's a ruler. &nbsp; <b>What are those?</b> – They're birds.</p>`,
  examples: [["This is my mum.","Đây là mẹ mình."],["That is a big tree.","Kia là một cái cây to."],["These are my books.","Đây là những quyển sách của mình."],["Those are kites.","Kia là những con diều."]],
  exercises: [
    {t:"mc", q:"___ is my pencil. (ở gần)", o:["This","These","Those"], a:0, e:"1 vật ở gần → This"},
    {t:"mc", q:"___ are my shoes. (ở gần)", o:["This","That","These"], a:2, e:"Nhiều vật ở gần → These"},
    {t:"mc", q:"Look! ___ is a plane in the sky.", o:["That","Those","These"], a:0, e:"1 vật ở xa → That"},
    {t:"mc", q:"___ are birds on the tree. (ở xa)", o:["That","Those","This"], a:1, e:"Nhiều vật ở xa → Those"},
    {t:"mc", q:"What are these? – ___ are crayons.", o:["It","They","This"], a:1, e:"Số nhiều → They are"},
    {t:"fill", q:"These ___ my friends.", a:["are"], e:"These + are"},
    {t:"fill", q:"What ___ that? – It's a clock.", a:["is"], e:"that + is"},
    {t:"order", w:["are","Those","cows","big"], a:"Those are big cows", e:"Those + are + tính từ + danh từ số nhiều"}
  ]},
{ id: "there-is", icon: "🏠", title: "There is / There are", vi: "Có (cái gì ở đâu)",
  theory: `
<ul><li><b>There is</b> + danh từ số ít: <i>There is a bed in my room.</i></li>
<li><b>There are</b> + danh từ số nhiều: <i>There are two chairs.</i></li></ul>
<p>➖ There <b>isn't</b> a… / There <b>aren't</b> any…</p>
<p>❓ <b>Is there</b> a lamp? – Yes, there is. &nbsp;|&nbsp; <b>Are there</b> any books? – No, there aren't.</p>
<p>❓ Hỏi số lượng: <b>How many</b> + danh từ số nhiều + <b>are there</b>? → <i>How many cats are there?</i></p>`,
  examples: [["There is a fan in the living room.","Có một cái quạt trong phòng khách."],["There are four people in my family.","Gia đình mình có bốn người."],["Is there a park near your house?","Gần nhà bạn có công viên không?"]],
  exercises: [
    {t:"mc", q:"There ___ a cat on the bed.", o:["is","are"], a:0, e:"a cat (số ít) → is"},
    {t:"mc", q:"There ___ three apples.", o:["is","are"], a:1, e:"three apples (số nhiều) → are"},
    {t:"mc", q:"___ there a TV in your bedroom?", o:["Is","Are"], a:0, e:"a TV → Is there"},
    {t:"mc", q:"How many students ___ there in your class?", o:["is","are"], a:1, e:"How many + số nhiều → are"},
    {t:"fill", q:"There ___ five people in my family.", a:["are"], e:"five people → are"},
    {t:"fill", q:"There ___ a big tree in the garden.", a:["is"], e:"a big tree → is"},
    {t:"mc", q:"There aren't ___ chairs in the kitchen.", o:["some","any","a"], a:1, e:"Phủ định dùng any"},
    {t:"order", w:["are","There","two","windows"], a:"There are two windows", e:"There are + số + danh từ số nhiều"}
  ]},
{ id: "have-has", icon: "🎁", title: "Have / Has", vi: "Có (sở hữu)",
  theory: `
<ul><li><b>I / You / We / They</b> + <b>have</b>: <i>I have a bike.</i></li>
<li><b>He / She / It</b> + <b>has</b>: <i>She has long hair.</i></li></ul>
<p>➖ I <b>don't have</b>… / He <b>doesn't have</b>… (sau doesn't dùng <b>have</b>, không dùng has)</p>
<p>❓ <b>Do</b> you have a pet? – Yes, I do. &nbsp;|&nbsp; <b>Does</b> she have a brother? – No, she doesn't.</p>`,
  examples: [["I have two brothers.","Mình có hai anh trai."],["My cat has green eyes.","Con mèo của mình có mắt màu xanh."],["Do you have a pencil?","Bạn có bút chì không?"]],
  exercises: [
    {t:"mc", q:"I ___ a new school bag.", o:["have","has"], a:0, e:"I → have"},
    {t:"mc", q:"My sister ___ a doll.", o:["have","has"], a:1, e:"My sister = she → has"},
    {t:"mc", q:"They ___ a big house.", o:["have","has"], a:0, e:"They → have"},
    {t:"mc", q:"He doesn't ___ a dog.", o:["have","has"], a:0, e:"Sau doesn't → have"},
    {t:"mc", q:"___ you have a kite?", o:["Do","Does"], a:0, e:"you → Do"},
    {t:"fill", q:"The elephant ___ big ears.", a:["has"], e:"The elephant = it → has"},
    {t:"fill", q:"___ your brother have a bike? (Do/Does)", a:["does"], e:"your brother = he → Does"},
    {t:"order", w:["has","She","long","hair"], a:"She has long hair", e:"She + has + …"}
  ]},
{ id: "can", icon: "💪", title: "Can / Can't", vi: "Có thể / Không thể",
  theory: `
<p><b>can</b> + động từ nguyên mẫu: nói về <b>khả năng</b> (biết làm gì) hoặc <b>xin phép</b>.</p>
<ul><li>✅ I <b>can</b> swim. – Mình biết bơi.</li>
<li>❌ She <b>can't</b> (cannot) ride a bike.</li>
<li>❓ <b>Can</b> you sing? – Yes, I can. / No, I can't.</li>
<li>🙏 <b>Can I</b> go out? – Con ra ngoài được không ạ?</li></ul>
<p class="tip">💡 can dùng giống nhau cho mọi chủ ngữ, <b>không thêm s</b>: He can (không viết He cans), sau can động từ không thêm s: He can <b>swim</b> (không viết swims).</p>`,
  examples: [["I can draw a cat.","Mình có thể vẽ một con mèo."],["Birds can fly.","Chim có thể bay."],["Penguins can't fly.","Chim cánh cụt không bay được."]],
  exercises: [
    {t:"mc", q:"He can ___ very fast.", o:["run","runs","running"], a:0, e:"can + động từ nguyên mẫu"},
    {t:"mc", q:"Fish ___ swim.", o:["can","cans","is can"], a:0, e:"can không đổi"},
    {t:"mc", q:"___ you play the piano? – Yes, I can.", o:["Do","Can","Are"], a:1, e:"Trả lời Yes, I can → hỏi bằng Can"},
    {t:"mc", q:"A fish ___ walk.", o:["can","can't"], a:1, e:"Cá không đi bộ được → can't"},
    {t:"fill", q:"Can she dance? – Yes, she ___.", a:["can"], e:"Trả lời ngắn: Yes, she can."},
    {t:"fill", q:"___ I open the window, please?", a:["can"], e:"Xin phép: Can I…?"},
    {t:"order", w:["can","My","sing","sister"], a:"My sister can sing", e:"Chủ ngữ + can + V"},
    {t:"order", w:["can't","I","swim"], a:"I can't swim", e:"Chủ ngữ + can't + V"}
  ]},
{ id: "prepositions", icon: "📦", title: "In, on, under…", vi: "Giới từ chỉ vị trí",
  theory: `
<table class="gt"><tr><th>Giới từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>in</b></td><td>ở trong</td><td>The cat is <b>in</b> the box. 📦</td></tr>
<tr><td><b>on</b></td><td>ở trên (chạm mặt)</td><td>The book is <b>on</b> the table.</td></tr>
<tr><td><b>under</b></td><td>ở dưới</td><td>The ball is <b>under</b> the chair.</td></tr>
<tr><td><b>next to</b></td><td>bên cạnh</td><td>Lan sits <b>next to</b> Mai.</td></tr>
<tr><td><b>behind</b></td><td>phía sau</td><td>The dog is <b>behind</b> the door.</td></tr>
<tr><td><b>in front of</b></td><td>phía trước</td><td>The car is <b>in front of</b> the house.</td></tr>
<tr><td><b>between</b></td><td>ở giữa (2 vật)</td><td>The lamp is <b>between</b> the bed and the sofa.</td></tr></table>
<p>❓ Hỏi vị trí: <b>Where is</b> the cat? – It's under the bed. / <b>Where are</b> my shoes? – They're behind the door.</p>`,
  examples: [["My bag is on the chair.","Cặp của mình ở trên ghế."],["The fish are in the water.","Những con cá ở trong nước."],["The school is next to the park.","Trường học ở cạnh công viên."]],
  exercises: [
    {t:"mc", q:"The milk is ___ the fridge. (bên trong)", o:["in","on","under"], a:0, e:"bên trong → in"},
    {t:"mc", q:"The cat is sleeping ___ the bed. (bên dưới)", o:["on","under","in"], a:1, e:"bên dưới → under"},
    {t:"mc", q:"The picture is ___ the wall.", o:["on","in","under"], a:0, e:"Treo trên tường → on the wall"},
    {t:"mc", q:"The bank is ___ the school and the zoo.", o:["next to","between","behind"], a:1, e:"Giữa 2 nơi → between … and …"},
    {t:"fill", q:"The teacher stands in ___ of the class. (phía trước)", a:["front"], e:"in front of = phía trước"},
    {t:"mc", q:"___ are my socks? – They're under the bed.", o:["What","Where","Who"], a:1, e:"Hỏi vị trí → Where"},
    {t:"fill", q:"The garden is ___ the house. (phía sau)", a:["behind"], e:"phía sau → behind"},
    {t:"order", w:["is","The","ball","under","table","the"], a:"The ball is under the table", e:"Chủ ngữ + is + giới từ + nơi chốn"}
  ]},
{ id: "wh-questions", icon: "❓", title: "Wh- questions", vi: "Từ để hỏi",
  theory: `
<table class="gt"><tr><th>Từ hỏi</th><th>Hỏi về</th><th>Ví dụ</th></tr>
<tr><td><b>What</b></td><td>cái gì</td><td>What is your name?</td></tr>
<tr><td><b>Who</b></td><td>ai</td><td>Who is she? – She's my aunt.</td></tr>
<tr><td><b>Where</b></td><td>ở đâu</td><td>Where do you live?</td></tr>
<tr><td><b>When</b></td><td>khi nào</td><td>When is your birthday?</td></tr>
<tr><td><b>Why</b></td><td>tại sao</td><td>Why are you sad? – Because…</td></tr>
<tr><td><b>How</b></td><td>thế nào</td><td>How are you?</td></tr>
<tr><td><b>How old</b></td><td>bao nhiêu tuổi</td><td>How old are you?</td></tr>
<tr><td><b>How many</b></td><td>bao nhiêu (đếm được)</td><td>How many books do you have?</td></tr>
<tr><td><b>What colour</b></td><td>màu gì</td><td>What colour is it?</td></tr>
<tr><td><b>What time</b></td><td>mấy giờ</td><td>What time is it? – It's 7 o'clock.</td></tr></table>`,
  examples: [["How old are you? – I'm ten.","Bạn bao nhiêu tuổi? – Mình 10 tuổi."],["Where is your school? – It's in Thu Duc.","Trường bạn ở đâu? – Ở Thủ Đức."],["What colour is your bag? – It's pink.","Cặp bạn màu gì? – Màu hồng."]],
  exercises: [
    {t:"mc", q:"___ is your teacher? – Ms Hoa.", o:["What","Who","Where"], a:1, e:"Hỏi người → Who"},
    {t:"mc", q:"___ old is your brother? – He's twelve.", o:["How","What","When"], a:0, e:"How old = bao nhiêu tuổi"},
    {t:"mc", q:"___ is your birthday? – It's in May.", o:["Where","When","Who"], a:1, e:"Hỏi thời gian → When"},
    {t:"mc", q:"___ do you live? – In Ho Chi Minh City.", o:["Where","What","How"], a:0, e:"Hỏi nơi chốn → Where"},
    {t:"mc", q:"How ___ cats do you have? – Two.", o:["much","many","old"], a:1, e:"Đếm được → How many"},
    {t:"fill", q:"What ___ is it? – It's red. (màu)", a:["colour","color"], e:"What colour…?"},
    {t:"mc", q:"___ are you crying? – Because I'm hurt.", o:["Why","What","Who"], a:0, e:"Hỏi lý do → Why, trả lời Because"},
    {t:"order", w:["your","What","is","name"], a:"What is your name", e:"Từ hỏi + to be + chủ ngữ"}
  ]},
{ id: "like-imperative", icon: "❤️", title: "Like + V-ing & Imperatives", vi: "Thích làm gì & Câu mệnh lệnh",
  theory: `
<p><b>1. Thích làm gì:</b> like / love / enjoy / hate + <b>V-ing</b></p>
<ul><li>I <b>like swimming</b>. – Mình thích bơi.</li><li>She <b>doesn't like</b> cooking.</li><li><b>Do you like</b> reading? – Yes, I do.</li></ul>
<p><b>2. Mời / đề nghị:</b> <b>Would you like</b> + danh từ / to V? → <i>Would you like some milk?</i> – Yes, please. / No, thank you.</p>
<p><b>3. Câu mệnh lệnh:</b> dùng động từ nguyên mẫu đứng đầu câu.</p>
<ul><li>✅ <b>Open</b> your book. &nbsp; <b>Sit</b> down, please.</li><li>❌ <b>Don't</b> + V: <b>Don't run</b> in the classroom.</li><li>👫 Rủ cùng làm: <b>Let's</b> + V → <i>Let's play football!</i></li></ul>`,
  examples: [["I love drawing.","Mình rất thích vẽ."],["Stand up, please.","Mời đứng lên."],["Don't talk in class.","Không nói chuyện trong lớp."],["Let's go to the zoo!","Cùng đi sở thú nào!"]],
  exercises: [
    {t:"mc", q:"I like ___ football.", o:["play","playing","plays"], a:1, e:"like + V-ing"},
    {t:"mc", q:"She loves ___.", o:["dance","dancing","dances"], a:1, e:"love + V-ing"},
    {t:"mc", q:"___ your book, please.", o:["Open","Opening","Opens"], a:0, e:"Mệnh lệnh: V nguyên mẫu đứng đầu"},
    {t:"mc", q:"___ run in the classroom!", o:["Not","Don't","No"], a:1, e:"Cấm: Don't + V"},
    {t:"mc", q:"Let's ___ to the park.", o:["go","going","goes"], a:0, e:"Let's + V nguyên mẫu"},
    {t:"fill", q:"Would you like some juice? – Yes, ___.", a:["please"], e:"Đồng ý lịch sự: Yes, please."},
    {t:"fill", q:"My brother enjoys ___ (read) comics.", a:["reading"], e:"enjoy + V-ing"},
    {t:"order", w:["like","Do","you","swimming"], a:"Do you like swimming", e:"Do + you + like + V-ing?"}
  ]},
{ id: "compare", icon: "📏", title: "Comparatives & Superlatives", vi: "So sánh hơn & So sánh nhất",
  theory: `
<table class="gt"><tr><th>Tính từ</th><th>So sánh hơn</th><th>So sánh nhất</th></tr>
<tr><td>Ngắn: tall, small</td><td>tall<b>er than</b></td><td><b>the</b> tall<b>est</b></td></tr>
<tr><td>Tận cùng e: nice, large</td><td>nice<b>r</b></td><td>the nice<b>st</b></td></tr>
<tr><td>Phụ âm + y: happy, easy</td><td>happ<b>ier</b></td><td>the happ<b>iest</b></td></tr>
<tr><td>1 nguyên âm + 1 phụ âm: big, hot</td><td>bi<b>gg</b>er</td><td>the bi<b>gg</b>est</td></tr>
<tr><td>Dài: beautiful, expensive</td><td><b>more</b> beautiful</td><td><b>the most</b> beautiful</td></tr>
<tr><td>Bất quy tắc: good / bad</td><td><b>better / worse</b></td><td><b>the best / the worst</b></td></tr></table>`,
  examples: [["An elephant is bigger than a dog.","Con voi to hơn con chó."],["My dad is the tallest in my family.","Bố mình cao nhất nhà."],["This book is more interesting than that one.","Quyển này hay hơn quyển kia."]],
  exercises: [
    {t:"mc", q:"A giraffe is ___ than a horse.", o:["tall","taller","tallest"], a:1, e:"So sánh hơn: tall + er + than"},
    {t:"mc", q:"The cheetah is ___ animal on land.", o:["the fastest","faster","fast"], a:0, e:"So sánh nhất: the + -est"},
    {t:"fill", q:"An elephant is ___ (big) than a mouse.", a:["bigger"], e:"big → bigger (gấp đôi g)"},
    {t:"fill", q:"Today is ___ (hot) than yesterday.", a:["hotter"], e:"hot → hotter"},
    {t:"mc", q:"This dress is ___ than that one.", o:["beautifuller","more beautiful","most beautiful"], a:1, e:"Tính từ dài → more …"},
    {t:"mc", q:"Lan is the ___ student in my class.", o:["good","better","best"], a:2, e:"good → better → the best"},
    {t:"fill", q:"I am ___ (happy) now.", a:["happier"], e:"happy → happier"},
    {t:"order", w:["is","My","bike","newer","than","yours"], a:"My bike is newer than yours", e:"A + is + adj-er + than + B"}
  ]}
];
