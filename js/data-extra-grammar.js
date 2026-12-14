// BÀI TẬP BỔ SUNG — NGỮ PHÁP (Đề 2 và Đề 3 của mỗi bài)
function addExercises(list, id, items) { const x = list.find(i => i.id === id); if (x) x.exercises.push(...items); }

addExercises(GRAMMAR, "a-an", [
  {t:"mc", q:"It is ___ bird.", o:["a","an"], a:0, e:"bird bắt đầu bằng phụ âm b → a"},
  {t:"mc", q:"I see ___ owl in the tree.", o:["a","an"], a:1, e:"owl bắt đầu bằng âm o → an"},
  {t:"mc", q:"She is ___ artist.", o:["a","an"], a:1, e:"artist bắt đầu bằng âm a → an"},
  {t:"mc", q:"We wait for ___ hour.", o:["a","an"], a:1, e:"hour có h câm, đọc bắt đầu bằng nguyên âm → an"},
  {t:"mc", q:"He wears ___ uniform.", o:["a","an"], a:0, e:"uniform đọc là /juː/ (phụ âm) → a"},
  {t:"mc", q:"There is ___ zebra at the zoo.", o:["a","an"], a:0, e:"zebra bắt đầu bằng phụ âm z → a"},
  {t:"mc", q:"My mum buys ___ onion.", o:["a","an"], a:1, e:"onion bắt đầu bằng âm /ʌ/ → an"},
  {t:"mc", q:"I have ___ new bike.", o:["a","an"], a:0, e:"Nhìn từ đứng ngay sau: new bắt đầu bằng n → a"},
  {t:"mc", q:"It is ___ old house.", o:["a","an"], a:1, e:"Từ đứng ngay sau là old (âm o) → an"},
  {t:"mc", q:"He is ___ astronaut.", o:["a","an"], a:1, e:"astronaut bắt đầu bằng âm a → an"},
  {t:"mc", q:"Lan has ___ kite.", o:["a","an"], a:0, e:"kite bắt đầu bằng phụ âm k → a"},
  {t:"fill", q:"I want ___ avocado.", a:["an"], e:"avocado bắt đầu bằng âm a → an"},
  {t:"fill", q:"That is ___ ant.", a:["an"], e:"ant bắt đầu bằng âm a → an"},
  {t:"fill", q:"My dad drives ___ taxi.", a:["a"], e:"taxi bắt đầu bằng phụ âm t → a"},
  {t:"fill", q:"She eats ___ banana every day.", a:["a"], e:"banana bắt đầu bằng phụ âm b → a"},
  {t:"order", w:["an","is","It","elephant"], a:"It is an elephant", e:"It is + an + elephant"}
]);

addExercises(GRAMMAR, "plural", [
  {t:"fill", q:"one box → two ___", a:["boxes"], e:"Tận cùng x → thêm -es"},
  {t:"fill", q:"one knife → two ___", a:["knives"], e:"Tận cùng fe → -ves"},
  {t:"fill", q:"one woman → three ___", a:["women"], e:"Bất quy tắc: woman → women"},
  {t:"fill", q:"one foot → two ___", a:["feet"], e:"Bất quy tắc: foot → feet"},
  {t:"fill", q:"one strawberry → five ___", a:["strawberries"], e:"Phụ âm + y → -ies"},
  {t:"fill", q:"one dish → two ___", a:["dishes"], e:"Tận cùng sh → thêm -es"},
  {t:"fill", q:"one mouse → three ___", a:["mice"], e:"Bất quy tắc: mouse → mice"},
  {t:"fill", q:"one potato → four ___", a:["potatoes"], e:"Tận cùng o (potato, tomato) → thêm -es"},
  {t:"mc", q:"I have two ___.", o:["dog","dogs","doges"], a:1, e:"Thêm -s: dogs"},
  {t:"mc", q:"There are many ___ in the park.", o:["child","childs","children"], a:2, e:"child → children"},
  {t:"mc", q:"She has three ___.", o:["boxs","boxes","box"], a:1, e:"box → boxes"},
  {t:"mc", q:"We need two ___ for the cake.", o:["eggs","egges","egg"], a:0, e:"egg → eggs"},
  {t:"mc", q:"The ___ are in the field.", o:["cow","cows","cowes"], a:1, e:"cow → cows"},
  {t:"mc", q:"My ___ are cold.", o:["foot","feet","foots"], a:1, e:"foot → feet"},
  {t:"mc", q:"There are two ___ at the door.", o:["mans","men","man"], a:1, e:"man → men"},
  {t:"order", w:["are","These","my","toys"], a:"These are my toys", e:"These are + danh từ số nhiều"}
]);

addExercises(GRAMMAR, "to-be", [
  {t:"mc", q:"You ___ my best friend.", o:["am","is","are"], a:2, e:"You → are"},
  {t:"mc", q:"The sky ___ blue.", o:["am","is","are"], a:1, e:"The sky = it → is"},
  {t:"mc", q:"My parents ___ at work.", o:["am","is","are"], a:2, e:"My parents (số nhiều) → are"},
  {t:"mc", q:"I ___ not hungry.", o:["am","is","are"], a:0, e:"I → am"},
  {t:"mc", q:"___ he your brother? – Yes, he is.", o:["Am","Is","Are"], a:1, e:"he → Is"},
  {t:"mc", q:"___ they your cousins? – No, they aren't.", o:["Am","Is","Are"], a:2, e:"they → Are"},
  {t:"mc", q:"Lan and Mai ___ in class 4A.", o:["am","is","are"], a:2, e:"Hai người → are"},
  {t:"mc", q:"The dog ___ under the table.", o:["am","is","are"], a:1, e:"The dog = it → is"},
  {t:"fill", q:"I ___ ten years old.", a:["am"], e:"I → am"},
  {t:"fill", q:"Where ___ my shoes?", a:["are"], e:"my shoes (số nhiều) → are"},
  {t:"fill", q:"Is she a teacher? – No, she ___.", a:["isn't","is not"], e:"Trả lời phủ định: No, she isn't."},
  {t:"fill", q:"Are you a student? – Yes, I ___.", a:["am"], e:"Yes, I am."},
  {t:"fill", q:"My cat ___ (not) black.", a:["isn't","is not"], e:"My cat → is not / isn't"},
  {t:"mc", q:"This book ___ very interesting.", o:["am","is","are"], a:1, e:"This book → is"},
  {t:"order", w:["are","We","in","the","garden"], a:"We are in the garden", e:"We + are + nơi chốn"},
  {t:"order", w:["Is","your","mother","a","nurse"], a:"Is your mother a nurse", e:"Câu hỏi: Is + chủ ngữ + …?"}
]);

addExercises(GRAMMAR, "pronouns", [
  {t:"mc", q:"Mr Nam is a teacher. ___ class is big.", o:["His","Her","Their"], a:0, e:"Mr Nam → his"},
  {t:"mc", q:"My sister and I have a dog. ___ dog is cute.", o:["Our","Their","My"], a:0, e:"My sister and I = we → our"},
  {t:"mc", q:"The bird is in ___ nest.", o:["its","it's","his"], a:0, e:"Con vật → its"},
  {t:"mc", q:"You have a new bag. ___ bag is pink.", o:["You","Your","My"], a:1, e:"you → your"},
  {t:"mc", q:"My grandparents live in Hue. ___ house is old.", o:["Their","There","They"], a:0, e:"they → their (của họ)"},
  {t:"mc", q:"Mai and Lan are sisters. ___ are eight.", o:["They","Their","Them"], a:0, e:"Chủ ngữ số nhiều → They"},
  {t:"mc", q:"This is my brother. ___ is ten.", o:["She","He","It"], a:1, e:"brother → He"},
  {t:"mc", q:"Look at that cat! ___ is very fat.", o:["It","He","She"], a:0, e:"Con vật → It"},
  {t:"mc", q:"My mum loves ___ garden.", o:["her","she","his"], a:0, e:"mum → her"},
  {t:"fill", q:"This is Ben. ___ is my friend.", a:["he"], e:"Ben (con trai) → He"},
  {t:"fill", q:"Is this ___ pencil, Lan? (của bạn)", a:["your"], e:"của bạn → your"},
  {t:"fill", q:"We are in class 3B. ___ teacher is Ms Hoa.", a:["our"], e:"we → our"},
  {t:"fill", q:"The children are playing with ___ toys.", a:["their"], e:"The children = they → their"},
  {t:"mc", q:"This is ___ book. (của Nam)", o:["Nam's","Nams","Nam"], a:0, e:"Sở hữu cách: Nam's"},
  {t:"order", w:["name","My","is","Ben"], a:"My name is Ben", e:"My + name + is…"},
  {t:"order", w:["Their","is","big","house"], a:"Their house is big", e:"Their + danh từ + is + tính từ"}
]);

addExercises(GRAMMAR, "this-that", [
  {t:"mc", q:"___ is my school bag. (ở gần)", o:["This","These","Those"], a:0, e:"1 vật ở gần → This"},
  {t:"mc", q:"Look at ___ birds over there!", o:["that","those","this"], a:1, e:"Nhiều vật ở xa → those"},
  {t:"mc", q:"___ apples here are red.", o:["These","This","That"], a:0, e:"Nhiều vật ở gần (here) → These"},
  {t:"mc", q:"Is ___ your house over there?", o:["these","that","those"], a:1, e:"1 vật ở xa (over there) → that"},
  {t:"mc", q:"What is this? – ___ is a ruler.", o:["It","They","This"], a:0, e:"Trả lời số ít → It is"},
  {t:"mc", q:"Are those your socks? – Yes, ___ are.", o:["it","they","those"], a:1, e:"Trả lời số nhiều → they are"},
  {t:"mc", q:"This ___ my mother.", o:["is","are"], a:0, e:"This + is"},
  {t:"mc", q:"Those ___ my friends.", o:["is","are"], a:1, e:"Those + are"},
  {t:"mc", q:"___ is my brother, Nam. (đứng cạnh mình)", o:["This","These"], a:0, e:"1 người ở gần → This"},
  {t:"fill", q:"___ are my books. (ở gần, số nhiều)", a:["these"], e:"Nhiều vật ở gần → These"},
  {t:"fill", q:"Is ___ a cat? (ở xa) – Yes, it is.", a:["that"], e:"1 vật ở xa → that"},
  {t:"fill", q:"What are ___? (ở xa) – They're kites.", a:["those"], e:"Nhiều vật ở xa → those"},
  {t:"fill", q:"These ___ my new shoes.", a:["are"], e:"These + are"},
  {t:"mc", q:"What ___ these? – They are pencils.", o:["is","are"], a:1, e:"these → are"},
  {t:"order", w:["is","This","a","pen"], a:"This is a pen", e:"This is + a + danh từ"},
  {t:"order", w:["these","Are","your","crayons"], a:"Are these your crayons", e:"Câu hỏi: Are these…?"}
]);

addExercises(GRAMMAR, "there-is", [
  {t:"mc", q:"There ___ some milk in the fridge.", o:["is","are"], a:0, e:"milk không đếm được → is"},
  {t:"mc", q:"There ___ many trees in the park.", o:["is","are"], a:1, e:"many trees → are"},
  {t:"mc", q:"There ___ two bedrooms in my house.", o:["is","are"], a:1, e:"two bedrooms → are"},
  {t:"mc", q:"___ there any eggs? – Yes, there are.", o:["Is","Are"], a:1, e:"eggs (số nhiều) → Are there"},
  {t:"mc", q:"Is there a pen on the desk? – No, there ___.", o:["isn't","aren't"], a:0, e:"Is there…? → No, there isn't."},
  {t:"mc", q:"Are there any cats? – Yes, there ___.", o:["is","are"], a:1, e:"Are there…? → Yes, there are."},
  {t:"mc", q:"There isn't ___ ruler in my bag.", o:["a","any"], a:0, e:"Danh từ số ít → a"},
  {t:"mc", q:"How many windows ___ there?", o:["is","are"], a:1, e:"How many + số nhiều → are"},
  {t:"mc", q:"There ___ a clock on the wall.", o:["is","are"], a:0, e:"a clock → is"},
  {t:"fill", q:"There ___ ten pupils in the playground.", a:["are"], e:"ten pupils → are"},
  {t:"fill", q:"There ___ a lamp next to the bed.", a:["is"], e:"a lamp → is"},
  {t:"fill", q:"___ there a supermarket near here? – Yes, there is.", a:["is"], e:"a supermarket → Is there"},
  {t:"fill", q:"There ___ any cars on the road. (không có)", a:["aren't","are not"], e:"any cars → aren't"},
  {t:"mc", q:"How many people ___ there in your family?", o:["is","are"], a:1, e:"people (số nhiều) → are"},
  {t:"order", w:["is","There","a","cat"], a:"There is a cat", e:"There is + a + danh từ"},
  {t:"order", w:["many","How","books","are","there"], a:"How many books are there", e:"How many + danh từ số nhiều + are there?"}
]);

addExercises(GRAMMAR, "have-has", [
  {t:"mc", q:"We ___ English on Monday.", o:["have","has"], a:0, e:"We → have"},
  {t:"mc", q:"The rabbit ___ long ears.", o:["have","has"], a:1, e:"The rabbit = it → has"},
  {t:"mc", q:"My parents ___ a car.", o:["have","has"], a:0, e:"My parents = they → have"},
  {t:"mc", q:"Nam ___ a sister.", o:["have","has"], a:1, e:"Nam = he → has"},
  {t:"mc", q:"___ she have a pet?", o:["Do","Does"], a:1, e:"she → Does"},
  {t:"mc", q:"Do you have a ruler? – Yes, I ___.", o:["do","does","have"], a:0, e:"Do you…? → Yes, I do."},
  {t:"mc", q:"Does your dad have a bike? – No, he ___.", o:["don't","doesn't"], a:1, e:"he → doesn't"},
  {t:"mc", q:"I ___ have a brother.", o:["don't","doesn't"], a:0, e:"I → don't"},
  {t:"mc", q:"She doesn't ___ a computer.", o:["has","have"], a:1, e:"Sau doesn't → have"},
  {t:"fill", q:"It ___ four legs.", a:["has"], e:"It → has"},
  {t:"fill", q:"They ___ a big garden.", a:["have"], e:"They → have"},
  {t:"fill", q:"My grandma ___ grey hair.", a:["has"], e:"My grandma = she → has"},
  {t:"fill", q:"Do they have a dog? – No, they ___.", a:["don't","do not"], e:"No, they don't."},
  {t:"mc", q:"Mai and I ___ a new teacher.", o:["have","has"], a:0, e:"Mai and I = we → have"},
  {t:"order", w:["have","I","two","cats"], a:"I have two cats", e:"I + have + …"},
  {t:"order", w:["your","Does","brother","have","a","bike"], a:"Does your brother have a bike", e:"Does + chủ ngữ + have…?"}
]);

addExercises(GRAMMAR, "can", [
  {t:"mc", q:"Birds ___ fly.", o:["can","can't"], a:0, e:"Chim bay được → can"},
  {t:"mc", q:"A baby ___ drive a car.", o:["can","can't"], a:1, e:"Em bé không lái xe được → can't"},
  {t:"mc", q:"She can ___ English well.", o:["speak","speaks","speaking"], a:0, e:"can + V nguyên mẫu"},
  {t:"mc", q:"Can your brother swim? – No, he ___.", o:["can","can't","isn't"], a:1, e:"No, he can't."},
  {t:"mc", q:"___ I sit here? – Yes, you can.", o:["Can","Do","Am"], a:0, e:"Xin phép: Can I…?"},
  {t:"mc", q:"My dog can ___.", o:["jump","jumps"], a:0, e:"can + V nguyên mẫu"},
  {t:"mc", q:"Can you ___ the guitar?", o:["play","plays"], a:0, e:"can + V nguyên mẫu"},
  {t:"mc", q:"A fish ___ swim.", o:["can","can't"], a:0, e:"Cá bơi được → can"},
  {t:"mc", q:"I ___ ride a bike yet. I'm learning now.", o:["can","can't"], a:1, e:"Đang học, chưa biết → can't"},
  {t:"fill", q:"Can they dance? – Yes, they ___.", a:["can"], e:"Yes, they can."},
  {t:"fill", q:"Can he cook? – No, he ___.", a:["can't","cannot"], e:"No, he can't."},
  {t:"fill", q:"Monkeys ___ climb trees. (có thể)", a:["can"], e:"có thể → can"},
  {t:"mc", q:"What can you do? – I ___ draw.", o:["can","am","do"], a:0, e:"I can + V"},
  {t:"order", w:["Can","you","sing"], a:"Can you sing", e:"Can + chủ ngữ + V?"},
  {t:"order", w:["can","Elephants","swim"], a:"Elephants can swim", e:"Chủ ngữ + can + V"},
  {t:"order", w:["can't","He","run","fast"], a:"He can't run fast", e:"Chủ ngữ + can't + V"}
]);

addExercises(GRAMMAR, "prepositions", [
  {t:"mc", q:"The dog is ___ the box. (bên trong)", o:["in","on","under"], a:0, e:"bên trong → in"},
  {t:"mc", q:"My hat is ___ my head.", o:["in","on","under"], a:1, e:"Đội trên đầu → on"},
  {t:"mc", q:"The shoes are ___ the bed. (bên dưới)", o:["on","under","in"], a:1, e:"bên dưới → under"},
  {t:"mc", q:"I sit ___ Lan. (bên cạnh)", o:["next to","between","behind"], a:0, e:"bên cạnh → next to"},
  {t:"mc", q:"The tree is ___ the house. (phía sau)", o:["in front of","behind","on"], a:1, e:"phía sau → behind"},
  {t:"mc", q:"There is a car ___ the school. (phía trước)", o:["in front of","behind","under"], a:0, e:"phía trước → in front of"},
  {t:"mc", q:"The cat is ___ the dog and the rabbit.", o:["next","between","on"], a:1, e:"ở giữa hai con → between … and …"},
  {t:"mc", q:"The fish is ___ the water.", o:["in","on"], a:0, e:"Ở trong nước → in"},
  {t:"mc", q:"___ is my bag? – It's on the chair.", o:["Where","What","Who"], a:0, e:"Hỏi vị trí → Where"},
  {t:"mc", q:"The clock is ___ the wall.", o:["on","in"], a:0, e:"Treo trên tường → on"},
  {t:"fill", q:"The ball is ___ the table. (bên dưới)", a:["under"], e:"bên dưới → under"},
  {t:"fill", q:"The teacher is ___ the classroom. (bên trong)", a:["in"], e:"bên trong → in"},
  {t:"fill", q:"The cup is ___ the table. (ở trên)", a:["on"], e:"ở trên mặt bàn → on"},
  {t:"fill", q:"My house is next ___ the park.", a:["to"], e:"next to = bên cạnh"},
  {t:"order", w:["is","The","cat","on","the","sofa"], a:"The cat is on the sofa", e:"Chủ ngữ + is + on + nơi chốn"},
  {t:"order", w:["Where","is","my","pen"], a:"Where is my pen", e:"Where + is + danh từ số ít?"}
]);

addExercises(GRAMMAR, "wh-questions", [
  {t:"mc", q:"___ is your favourite colour? – Blue.", o:["What","Who","Where"], a:0, e:"Hỏi cái gì → What"},
  {t:"mc", q:"___ is that man? – He's my uncle.", o:["Who","What","When"], a:0, e:"Hỏi người → Who"},
  {t:"mc", q:"___ are you? – I'm fine, thank you.", o:["How","What","Who"], a:0, e:"Hỏi thăm sức khỏe → How"},
  {t:"mc", q:"___ time is it? – It's 8 o'clock.", o:["What","When","How"], a:0, e:"What time = mấy giờ"},
  {t:"mc", q:"___ do you go to school? – By bus.", o:["How","What","Why"], a:0, e:"Hỏi phương tiện, cách thức → How"},
  {t:"mc", q:"How ___ legs does a spider have? – Eight.", o:["many","old","much"], a:0, e:"Đếm được → How many"},
  {t:"mc", q:"___ do you like cats? – Because they're cute.", o:["Why","What","Where"], a:0, e:"Hỏi lý do → Why"},
  {t:"mc", q:"___ is the cat? – It's under the bed.", o:["Where","When","Who"], a:0, e:"Hỏi vị trí → Where"},
  {t:"mc", q:"___ do you get up? – At 6 o'clock.", o:["What time","Where","Who"], a:0, e:"Hỏi giờ → What time"},
  {t:"fill", q:"___ old are you? – I'm nine.", a:["how"], e:"How old = bao nhiêu tuổi"},
  {t:"fill", q:"___ is your name? – My name is Ben.", a:["what"], e:"What is your name?"},
  {t:"fill", q:"___ is your birthday? – It's in June.", a:["when"], e:"Hỏi thời gian → When"},
  {t:"fill", q:"___ do you live? – I live in Da Nang.", a:["where"], e:"Hỏi nơi chốn → Where"},
  {t:"mc", q:"___ is your best friend? – Nam.", o:["Who","What","How"], a:0, e:"Hỏi người → Who"},
  {t:"order", w:["How","are","you"], a:"How are you", e:"How + are + you?"},
  {t:"order", w:["Where","do","you","live"], a:"Where do you live", e:"Where + do + you + live?"}
]);

addExercises(GRAMMAR, "like-imperative", [
  {t:"mc", q:"He likes ___ comics.", o:["read","reading","reads"], a:1, e:"like + V-ing"},
  {t:"mc", q:"We love ___ in the sea.", o:["swim","swimming","swims"], a:1, e:"love + V-ing (swim → swimming)"},
  {t:"mc", q:"Do you like ___? – Yes, I do.", o:["cook","cooking"], a:1, e:"like + V-ing"},
  {t:"mc", q:"___ quiet, please!", o:["Be","Is","Are"], a:0, e:"Câu mệnh lệnh dùng Be + tính từ"},
  {t:"mc", q:"Don't ___ the door!", o:["open","opening","opens"], a:0, e:"Don't + V nguyên mẫu"},
  {t:"mc", q:"Let's ___ hide-and-seek!", o:["play","playing","plays"], a:0, e:"Let's + V nguyên mẫu"},
  {t:"mc", q:"___ down, please.", o:["Sit","Sitting","Sits"], a:0, e:"Mệnh lệnh: V nguyên mẫu đứng đầu"},
  {t:"mc", q:"She doesn't like ___ up early.", o:["get","getting","gets"], a:1, e:"like + V-ing"},
  {t:"mc", q:"Would you like ___ apple?", o:["an","a"], a:0, e:"apple bắt đầu bằng âm a → an"},
  {t:"mc", q:"Would you like some cake? – No, ___.", o:["thank you","please","yes"], a:0, e:"Từ chối lịch sự: No, thank you."},
  {t:"fill", q:"___ talk in the library! (cấm)", a:["don't","do not"], e:"Cấm làm gì → Don't + V"},
  {t:"fill", q:"Let's ___ (go) to the cinema.", a:["go"], e:"Let's + V nguyên mẫu"},
  {t:"fill", q:"My sister loves ___ (sing).", a:["singing"], e:"love + V-ing"},
  {t:"fill", q:"I hate ___ (wash) the dishes.", a:["washing"], e:"hate + V-ing"},
  {t:"order", w:["Let's","play","football"], a:"Let's play football", e:"Let's + V"},
  {t:"order", w:["Don't","run","in","class"], a:"Don't run in class", e:"Don't + V"}
]);

addExercises(GRAMMAR, "compare", [
  {t:"mc", q:"A plane is ___ than a car.", o:["fast","faster","fastest"], a:1, e:"So sánh hơn: fast → faster"},
  {t:"mc", q:"Who is ___ in your family?", o:["the tallest","taller","tall"], a:0, e:"So sánh nhất trong nhóm → the tallest"},
  {t:"mc", q:"Today is ___ day of the year.", o:["the hottest","hotter","hot"], a:0, e:"So sánh nhất: the hottest"},
  {t:"mc", q:"My bag is ___ than yours.", o:["heavy","heavier","heaviest"], a:1, e:"heavy → heavier"},
  {t:"mc", q:"Maths is ___ than Art for me.", o:["more difficult","difficulter","most difficult"], a:0, e:"Tính từ dài → more difficult"},
  {t:"mc", q:"This is the ___ film I have ever seen.", o:["bad","worse","worst"], a:2, e:"bad → worse → the worst"},
  {t:"mc", q:"My cat is ___ than my dog.", o:["smaller","small","smallest"], a:0, e:"small → smaller"},
  {t:"mc", q:"Ha Noi is ___ than Hue.", o:["big","bigger","biggest"], a:1, e:"big → bigger"},
  {t:"fill", q:"A lion is ___ (strong) than a cat.", a:["stronger"], e:"strong → stronger"},
  {t:"fill", q:"Lan is ___ (good) at English than me.", a:["better"], e:"good → better"},
  {t:"fill", q:"The blue whale is the ___ (big) animal.", a:["biggest"], e:"big → the biggest"},
  {t:"fill", q:"Summer is ___ (warm) than winter.", a:["warmer"], e:"warm → warmer"},
  {t:"fill", q:"This puzzle is ___ (easy) than that one.", a:["easier"], e:"easy → easier"},
  {t:"mc", q:"Fansipan is the ___ mountain in Viet Nam.", o:["highest","higher","high"], a:0, e:"So sánh nhất: the highest"},
  {t:"order", w:["is","Nam","taller","than","Minh"], a:"Nam is taller than Minh", e:"A + is + adj-er + than + B"},
  {t:"order", w:["the","She","is","best","student"], a:"She is the best student", e:"S + is + the best + danh từ"}
]);
