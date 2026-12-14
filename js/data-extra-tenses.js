// BÀI TẬP BỔ SUNG — CÁC THÌ (Đề 2 và Đề 3 của mỗi thì). Cần nạp sau data-extra-grammar.js (dùng hàm addExercises).

addExercises(TENSES, "present-simple", [
  {t:"mc", q:"Water ___ at 100 degrees.", o:["boil","boils","boiling"], a:1, e:"Sự thật hiển nhiên, Water = it → boils"},
  {t:"mc", q:"My dad ___ coffee every morning.", o:["drink","drinks"], a:1, e:"My dad = he → drinks"},
  {t:"mc", q:"We ___ to school on Saturday.", o:["don't go","doesn't go"], a:0, e:"We → don't"},
  {t:"mc", q:"She ___ up at 6 every day.", o:["get","gets"], a:1, e:"She → gets"},
  {t:"mc", q:"___ they live in Ha Noi?", o:["Do","Does"], a:0, e:"they → Do"},
  {t:"mc", q:"Does he like cats? – Yes, he ___.", o:["do","does","is"], a:1, e:"Yes, he does."},
  {t:"mc", q:"The sun ___ in the east.", o:["rise","rises"], a:1, e:"Sự thật hiển nhiên: The sun rises"},
  {t:"mc", q:"I usually ___ my teeth before bed.", o:["brush","brushes"], a:0, e:"I → V nguyên mẫu"},
  {t:"mc", q:"Lan ___ not like fish.", o:["do","does"], a:1, e:"Lan = she → does not"},
  {t:"mc", q:"How often ___ you play football?", o:["do","does"], a:0, e:"you → do"},
  {t:"fill", q:"My cat ___ (sleep) a lot.", a:["sleeps"], e:"My cat = it → sleeps"},
  {t:"fill", q:"He ___ (go) swimming on Sundays.", a:["goes"], e:"go → goes"},
  {t:"fill", q:"She ___ (have) two brothers.", a:["has"], e:"have → has"},
  {t:"fill", q:"My mum ___ (wash) the dishes after dinner.", a:["washes"], e:"wash tận cùng sh → washes"},
  {t:"order", w:["never","I","eat","sweets"], a:"I never eat sweets", e:"Trạng từ tần suất đứng trước động từ thường"},
  {t:"order", w:["Does","she","play","the","piano"], a:"Does she play the piano", e:"Does + she + V nguyên mẫu?"}
]);

addExercises(TENSES, "present-continuous", [
  {t:"mc", q:"Be quiet! The baby ___.", o:["sleeps","is sleeping"], a:1, e:"Be quiet! → đang xảy ra"},
  {t:"mc", q:"We ___ English now.", o:["are learning","learn"], a:0, e:"now → hiện tại tiếp diễn"},
  {t:"mc", q:"He ___ a book at the moment.", o:["is reading","reads"], a:0, e:"at the moment → is reading"},
  {t:"mc", q:"What ___ you doing? – I'm drawing.", o:["are","do","is"], a:0, e:"What are you doing?"},
  {t:"mc", q:"Is she cooking? – Yes, she ___.", o:["is","does","are"], a:0, e:"Yes, she is."},
  {t:"mc", q:"They ___ playing now. They're sleeping.", o:["aren't","isn't"], a:0, e:"They → aren't"},
  {t:"mc", q:"Look! It ___.", o:["is snowing","snows"], a:0, e:"Look! → đang xảy ra"},
  {t:"mc", q:"My dad ___ the car right now.", o:["is washing","washes"], a:0, e:"right now → is washing"},
  {t:"fill", q:"I am ___ (write) a letter.", a:["writing"], e:"write → bỏ e → writing"},
  {t:"fill", q:"The children are ___ (run) in the yard.", a:["running"], e:"run → running (gấp đôi n)"},
  {t:"fill", q:"She is ___ (sit) next to me.", a:["sitting"], e:"sit → sitting (gấp đôi t)"},
  {t:"fill", q:"Listen! Mum ___ (sing).", a:["is singing"], e:"Listen! → is singing"},
  {t:"fill", q:"We ___ (have) dinner now.", a:["are having"], e:"have → bỏ e → having"},
  {t:"mc", q:"Every day I walk to school, but today I ___ the bus.", o:["take","am taking"], a:1, e:"Việc đang diễn ra hôm nay, khác thói quen → am taking"},
  {t:"order", w:["are","They","playing","football"], a:"They are playing football", e:"They + are + V-ing"},
  {t:"order", w:["Is","he","watching","TV"], a:"Is he watching TV", e:"Is + he + V-ing?"}
]);

addExercises(TENSES, "past-simple", [
  {t:"mc", q:"Yesterday I ___ a cake.", o:["make","made"], a:1, e:"make → made"},
  {t:"mc", q:"She ___ happy last night.", o:["was","were"], a:0, e:"She → was"},
  {t:"mc", q:"We ___ to Da Lat last summer.", o:["go","went","goes"], a:1, e:"go → went"},
  {t:"mc", q:"Did you go to school yesterday? – Yes, I ___.", o:["did","do","was"], a:0, e:"Yes, I did."},
  {t:"mc", q:"They ___ come to the party.", o:["didn't","don't"], a:0, e:"Quá khứ phủ định: didn't + V"},
  {t:"mc", q:"My dad ___ a new car last year.", o:["buyed","bought"], a:1, e:"buy → bought (bất quy tắc)"},
  {t:"mc", q:"___ she at home yesterday?", o:["Was","Were","Did"], a:0, e:"she + to be quá khứ → Was"},
  {t:"mc", q:"I ___ TV last night.", o:["watched","watch"], a:0, e:"last night → watched"},
  {t:"mc", q:"He ___ his bike two days ago.", o:["ride","rode"], a:1, e:"ride → rode"},
  {t:"mc", q:"What did you ___ yesterday?", o:["do","did"], a:0, e:"Sau did → V nguyên mẫu"},
  {t:"fill", q:"I ___ (see) a rainbow yesterday.", a:["saw"], e:"see → saw"},
  {t:"fill", q:"Lan ___ (study) hard last week.", a:["studied"], e:"study → studied"},
  {t:"fill", q:"We ___ (stop) at the bus stop.", a:["stopped"], e:"stop → stopped (gấp đôi p)"},
  {t:"fill", q:"They ___ (be) at the zoo last Sunday.", a:["were"], e:"They → were"},
  {t:"order", w:["didn't","He","eat","lunch"], a:"He didn't eat lunch", e:"S + didn't + V"},
  {t:"order", w:["Did","you","visit","Hue"], a:"Did you visit Hue", e:"Did + S + V?"}
]);

addExercises(TENSES, "future-simple", [
  {t:"mc", q:"I ___ you tomorrow.", o:["will see","saw"], a:0, e:"tomorrow → will see"},
  {t:"mc", q:"Maybe it ___ cold tomorrow.", o:["will be","is being"], a:0, e:"Dự đoán → will be"},
  {t:"mc", q:"Will you help me? – Yes, I ___.", o:["will","do","am"], a:0, e:"Yes, I will."},
  {t:"mc", q:"He ___ come to the party. He is ill.", o:["won't","will"], a:0, e:"Bị ốm nên sẽ không đến → won't"},
  {t:"mc", q:"I'm hungry. – I ___ make you a sandwich.", o:["will","am"], a:0, e:"Đề nghị giúp ngay lúc nói → will"},
  {t:"mc", q:"We will ___ to the beach next week.", o:["go","goes","went"], a:0, e:"will + V nguyên mẫu"},
  {t:"mc", q:"___ it be sunny tomorrow?", o:["Will","Is","Does"], a:0, e:"Will + S + V?"},
  {t:"mc", q:"In the future, people ___ live on Mars.", o:["will","are"], a:0, e:"Dự đoán tương lai → will"},
  {t:"fill", q:"I think she ___ (win) the game.", a:["will win"], e:"I think + will + V"},
  {t:"fill", q:"They ___ (be) here soon.", a:["will be"], e:"soon → will be"},
  {t:"fill", q:"Don't worry, I ___ (not/forget).", a:["won't forget","will not forget"], e:"Lời hứa → won't + V"},
  {t:"fill", q:"Will you come? – No, I ___.", a:["won't","will not"], e:"No, I won't."},
  {t:"mc", q:"Next year, I ___ ten years old.", o:["will be","am"], a:0, e:"Next year → will be"},
  {t:"mc", q:"The phone is ringing. – I ___ answer it.", o:["will","did"], a:0, e:"Quyết định ngay lúc nói → will"},
  {t:"order", w:["will","We","win"], a:"We will win", e:"S + will + V"},
  {t:"order", w:["Will","you","be","a","doctor"], a:"Will you be a doctor", e:"Will + S + V?"}
]);

addExercises(TENSES, "going-to", [
  {t:"mc", q:"We ___ going to watch a film tonight.", o:["are","is","am"], a:0, e:"We → are going to"},
  {t:"mc", q:"She ___ going to visit her grandma.", o:["is","are"], a:0, e:"She → is going to"},
  {t:"mc", q:"Look! The cat is going to ___ the fish.", o:["eat","eats","eating"], a:0, e:"going to + V nguyên mẫu"},
  {t:"mc", q:"Are you going to play football? – Yes, I ___.", o:["am","do","will"], a:0, e:"Yes, I am."},
  {t:"mc", q:"I'm not going to ___ late.", o:["be","am","being"], a:0, e:"going to + be"},
  {t:"mc", q:"What are you going to ___ tomorrow?", o:["do","does","doing"], a:0, e:"going to + V nguyên mẫu"},
  {t:"mc", q:"The sky is dark. It ___ rain.", o:["is going to","goes to"], a:0, e:"Có dấu hiệu → is going to"},
  {t:"mc", q:"They ___ going to travel next summer.", o:["are","is"], a:0, e:"They → are going to"},
  {t:"fill", q:"He ___ going to be a pilot.", a:["is"], e:"He → is going to"},
  {t:"fill", q:"I am going to ___ (buy) a new book.", a:["buy"], e:"going to + V nguyên mẫu"},
  {t:"fill", q:"We are ___ to have a picnic.", a:["going"], e:"be going to"},
  {t:"fill", q:"Is she going to sing? – No, she ___.", a:["isn't","is not"], e:"No, she isn't."},
  {t:"order", w:["going","is","She","to","dance"], a:"She is going to dance", e:"S + is going to + V"},
  {t:"order", w:["Are","you","going","to","swim"], a:"Are you going to swim", e:"Are + you + going to + V?"}
]);

addExercises(TENSES, "present-perfect", [
  {t:"mc", q:"I have ___ that film.", o:["see","saw","seen"], a:2, e:"have + V3 (seen)"},
  {t:"mc", q:"She ___ lived here since 2019.", o:["have","has"], a:1, e:"She → has"},
  {t:"mc", q:"Have you finished? – Yes, I ___.", o:["have","did","am"], a:0, e:"Yes, I have."},
  {t:"mc", q:"We haven't eaten lunch ___.", o:["yet","already","just"], a:0, e:"Câu phủ định cuối câu dùng yet"},
  {t:"mc", q:"He has ___ arrived.", o:["just","yet"], a:0, e:"just = vừa mới, đứng giữa has và V3"},
  {t:"mc", q:"Have you ___ been to Ha Long Bay?", o:["ever","yet"], a:0, e:"Đã từng bao giờ → ever"},
  {t:"mc", q:"They have known me ___ ten years.", o:["for","since"], a:0, e:"for + khoảng thời gian"},
  {t:"mc", q:"My mum has ___ the dishes.", o:["wash","washed"], a:1, e:"has + V3 (washed)"},
  {t:"fill", q:"I have ___ (write) a letter.", a:["written"], e:"write → written"},
  {t:"fill", q:"She has ___ (be) ill since Monday.", a:["been"], e:"be → been"},
  {t:"fill", q:"We have ___ (go) to the park.", a:["gone"], e:"go → gone"},
  {t:"fill", q:"___ he done his homework? (Have/Has)", a:["has"], e:"he → Has"},
  {t:"order", w:["have","I","never","seen","snow"], a:"I have never seen snow", e:"S + have + never + V3"},
  {t:"order", w:["has","She","lost","her","key"], a:"She has lost her key", e:"S + has + V3"}
]);

addExercises(TENSES, "present-perfect-continuous", [
  {t:"mc", q:"She has been ___ for an hour.", o:["cry","crying","cried"], a:1, e:"been + V-ing"},
  {t:"mc", q:"We ___ been waiting since 8 am.", o:["have","has"], a:0, e:"We → have"},
  {t:"mc", q:"How long has he ___ playing?", o:["been","be"], a:0, e:"has been + V-ing"},
  {t:"mc", q:"I'm tired because I have been ___.", o:["running","run"], a:0, e:"been + V-ing"},
  {t:"mc", q:"It ___ been snowing all night.", o:["has","have"], a:0, e:"It → has"},
  {t:"mc", q:"They have been studying ___ two hours.", o:["for","since"], a:0, e:"for + khoảng thời gian"},
  {t:"mc", q:"He has been working here ___ 2020.", o:["for","since"], a:1, e:"since + mốc thời gian"},
  {t:"fill", q:"I have been ___ (read) this book all day.", a:["reading"], e:"been + V-ing"},
  {t:"fill", q:"She ___ been talking on the phone for 30 minutes.", a:["has"], e:"She → has been"},
  {t:"fill", q:"We have ___ living here for 5 years.", a:["been"], e:"have been + V-ing"},
  {t:"order", w:["been","I","have","waiting"], a:"I have been waiting", e:"S + have been + V-ing"},
  {t:"order", w:["has","She","been","cooking"], a:"She has been cooking", e:"S + has been + V-ing"}
]);

addExercises(TENSES, "past-continuous", [
  {t:"mc", q:"I ___ reading when Mum called.", o:["was","were"], a:0, e:"I → was"},
  {t:"mc", q:"What were you doing at 9 pm? – I ___ sleeping.", o:["was","were"], a:0, e:"I → was"},
  {t:"mc", q:"While I was walking, it ___ to rain.", o:["started","was starting"], a:0, e:"Việc xen vào → quá khứ đơn"},
  {t:"mc", q:"They ___ playing football at 4 pm yesterday.", o:["were","was"], a:0, e:"They → were"},
  {t:"mc", q:"She was ___ a bath when the phone rang.", o:["having","had"], a:0, e:"was + V-ing"},
  {t:"mc", q:"___ he studying at 8 last night?", o:["Was","Were"], a:0, e:"he → Was"},
  {t:"mc", q:"We weren't ___ TV.", o:["watching","watch"], a:0, e:"weren't + V-ing"},
  {t:"fill", q:"At 7 am yesterday, I ___ (have) breakfast.", a:["was having"], e:"I → was having"},
  {t:"fill", q:"The children ___ (sing) when the teacher came in.", a:["were singing"], e:"The children → were singing"},
  {t:"fill", q:"It ___ (rain) all morning yesterday.", a:["was raining"], e:"It → was raining"},
  {t:"order", w:["were","We","walking","home"], a:"We were walking home", e:"S + were + V-ing"},
  {t:"order", w:["Was","she","sleeping"], a:"Was she sleeping", e:"Was + S + V-ing?"}
]);

addExercises(TENSES, "past-perfect", [
  {t:"mc", q:"When we arrived, the film ___.", o:["had started","starts"], a:0, e:"Phim bắt đầu trước khi đến → had + V3"},
  {t:"mc", q:"She had ___ her homework before dinner.", o:["finished","finish"], a:0, e:"had + V3"},
  {t:"mc", q:"I ___ never seen a panda before I went to the zoo.", o:["had","have"], a:0, e:"Trước một việc trong quá khứ → had"},
  {t:"mc", q:"After they had ___, they went to bed.", o:["eaten","ate"], a:0, e:"had + V3 (eaten)"},
  {t:"mc", q:"He was sad because he ___ his bike.", o:["had lost","loses"], a:0, e:"Mất xe trước khi buồn → had lost"},
  {t:"fill", q:"Before I came, they ___ (leave).", a:["had left"], e:"had + V3 (left)"},
  {t:"fill", q:"She had ___ (go) home when I called.", a:["gone"], e:"go → gone"},
  {t:"mc", q:"___ you had breakfast before you went to school?", o:["Had","Have"], a:0, e:"Câu hỏi: Had + S + V3?"},
  {t:"order", w:["had","He","eaten","lunch"], a:"He had eaten lunch", e:"S + had + V3"},
  {t:"order", w:["had","They","gone","home"], a:"They had gone home", e:"S + had + V3"}
]);

addExercises(TENSES, "past-perfect-continuous", [
  {t:"mc", q:"I ___ been waiting for an hour when the bus came.", o:["had","have"], a:0, e:"had been + V-ing"},
  {t:"mc", q:"She was tired because she had been ___.", o:["working","work"], a:0, e:"been + V-ing"},
  {t:"mc", q:"They had been ___ for two hours before it rained.", o:["playing","played"], a:0, e:"been + V-ing"},
  {t:"mc", q:"He had ___ studying all night.", o:["been","be"], a:0, e:"had been + V-ing"},
  {t:"fill", q:"We had been ___ (walk) for an hour.", a:["walking"], e:"been + V-ing"},
  {t:"fill", q:"It ___ been raining before we went out.", a:["had"], e:"had been + V-ing"},
  {t:"order", w:["had","She","been","crying"], a:"She had been crying", e:"S + had been + V-ing"},
  {t:"order", w:["been","We","had","running"], a:"We had been running", e:"S + had been + V-ing"}
]);

addExercises(TENSES, "future-continuous", [
  {t:"mc", q:"This time tomorrow, I ___ on a plane.", o:["will be flying","fly"], a:0, e:"This time tomorrow → will be + V-ing"},
  {t:"mc", q:"At 10 am tomorrow, we will be ___ Maths.", o:["studying","study"], a:0, e:"will be + V-ing"},
  {t:"mc", q:"Will you be ___ at 8 pm? – Yes, I will.", o:["working","work"], a:0, e:"will be + V-ing"},
  {t:"mc", q:"Don't call at 9. I ___ sleeping.", o:["will be","am"], a:0, e:"Thời điểm trong tương lai → will be + V-ing"},
  {t:"mc", q:"This time next week, they will ___ swimming.", o:["be","being"], a:0, e:"will + be + V-ing"},
  {t:"fill", q:"At noon tomorrow, she will be ___ (eat) lunch.", a:["eating"], e:"be + V-ing"},
  {t:"fill", q:"I ___ be waiting for you at the gate.", a:["will"], e:"will be + V-ing"},
  {t:"order", w:["will","They","be","playing"], a:"They will be playing", e:"S + will be + V-ing"}
]);

addExercises(TENSES, "future-perfect", [
  {t:"mc", q:"By 6 pm, I ___ my homework.", o:["will have done","do"], a:0, e:"By + thời gian tương lai → will have + V3"},
  {t:"mc", q:"By next year, she will have ___ the book.", o:["written","wrote"], a:0, e:"will have + V3 (written)"},
  {t:"mc", q:"They will ___ arrived by noon.", o:["have","has"], a:0, e:"will luôn đi với have"},
  {t:"mc", q:"By the time you come, we ___ dinner.", o:["will have cooked","cooked"], a:0, e:"By the time → will have + V3"},
  {t:"mc", q:"Will you have ___ by Friday?", o:["finished","finish"], a:0, e:"will have + V3"},
  {t:"fill", q:"By 2035, I will have ___ (grow) up.", a:["grown"], e:"grow → grown"},
  {t:"fill", q:"She will ___ left by then.", a:["have"], e:"will have + V3"},
  {t:"order", w:["will","I","have","finished"], a:"I will have finished", e:"S + will have + V3"}
]);

addExercises(TENSES, "future-perfect-continuous", [
  {t:"mc", q:"By 5 pm, she will have been ___ for 3 hours.", o:["working","worked"], a:0, e:"been + V-ing"},
  {t:"mc", q:"By June, we ___ been learning English for a year.", o:["will have","have"], a:0, e:"will have been + V-ing"},
  {t:"mc", q:"By next month, he will have been ___ here for 10 years.", o:["living","lived"], a:0, e:"been + V-ing"},
  {t:"fill", q:"By noon, I will have been ___ (wait) for 2 hours.", a:["waiting"], e:"been + V-ing"},
  {t:"fill", q:"They will have ___ playing for an hour by 4 pm.", a:["been"], e:"will have been + V-ing"},
  {t:"order", w:["will","She","have","been","studying"], a:"She will have been studying", e:"S + will have been + V-ing"}
]);
