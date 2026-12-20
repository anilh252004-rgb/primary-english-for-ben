// ĐỀ ÔN TẬP HỌC KỲ 1 – TIẾNG ANH 6 (4 đề, theo file "De_on_tap_Tieng_Anh_6_HK1.pdf").
// Bỏ phần I (nghe) vì không có file âm thanh → mỗi đề còn câu 5–40 (36 câu).
// Đáp án do mình tự giải, mỗi câu có giải thích.
(function () {
const S2 = "II. Chọn đáp án đúng (A, B, C, D)";
const S3 = "III. Biển báo / thông báo";
const S4 = "IV. Điền vào đoạn văn";
const S5 = "V. Đọc hiểu";
const S6 = "VI. Dạng đúng của từ trong ngoặc";
const S7 = "VII. Điền cụm từ trong từ điển (tối đa 3 từ)";
const S8 = "VIII. Viết lại câu cùng nghĩa";
const ABCD = ["A","B","C","D"];
const M = (q, o, a, e, x) => Object.assign({ t: "mc", q, o, a: ABCD.indexOf(a), e, html: true }, x || {});
const F = (q, a, e, x) => Object.assign({ t: "fill", q, a, e }, x || {});
const TF = (q, ok, e, x) => Object.assign({ t: "mc", q, o: ["True", "False"], a: ok ? 0 : 1, e }, x || {});
const PRON = "Chọn từ có phần gạch chân phát âm khác:";
const STRESS = "Chọn từ có trọng âm khác:";
const sign = (ic, txt) => `<div class="sign"><div class="sign-ic">${ic}</div><b>${txt}</b></div>`;
const note = txt => `<div class="notice">${txt}</div>`;
const dict = html => `<div class="dict">${html}</div>`;
const tag = (list, sec, ctx) => list.map(x => Object.assign(x, { sec, ctx: ctx || x.ctx }));

/* ======================= ĐỀ 1 ======================= */
const P1_4 = `Da Nang is a famous city in Viet Nam. It is a <b>(21)</b> ___ city with many modern bridges and beautiful sand. Local residents <b>(22)</b> ___ exercise near the river every morning. The famous Han River Market is located <b>(23)</b> ___ the city museum, making it convenient for visitors. The city has many popular tourist <b>(24)</b> ___ like Marble Mountains and Ba Na Hills. At the moment, a group of travelers <b>(25)</b> ___ on the beach. Before going outside in summer, you should apply <b>(26)</b> ___ to protect your skin.`;
const P1_5 = `<b>NEIGHBOURHOOD RULES</b><br>Our neighbourhood is a very nice and happy place to live. Many families live here, and we all want to keep our area clean and safe. To do this, everyone should follow some simple rules every day. First, we must not throw rubbish on the streets or near the houses. We should always put our rubbish in the bins so the streets stay clean and fresh. Second, we should keep quiet, especially at night. Many people work hard during the day, so our neighbours need time to rest and sleep well.<br>Third, we must be very careful when we go out on the roads. Some streets in our neighbourhood are quite narrow and busy, with many children walking to school. Because of this, drivers should always drive slowly and watch the road carefully. Finally, we should be friendly and helpful to our neighbours. We can smile, say hello, help older people carry heavy bags, or keep our shared area clean. By following these easy rules, we can make our neighbourhood a better place for everyone.`;
const D1 = `<b>peace</b> <i>noun</i> /piːs/ – a situation or a period of time in which there is no war or violence<ul><li><b>in peace</b> – The two communities live together in peace.</li><li><b>at peace</b> – The countries have been at peace for more than a century.</li><li><b>the peace movement</b></li><li><b>to bring peace</b></li></ul>`;
const T1 = [
  ...tag([
    M(`5. ${PRON}`, ["i<u>s</u>land","de<u>s</u>ert","noi<u>s</u>y","bu<u>s</u>y"], "A", "island /ˈaɪlənd/ có chữ s câm; các từ còn lại đọc /z/"),
    M(`6. ${PRON}`, ["ch<u>ea</u>p","t<u>ea</u>ch","br<u>ea</u>d","cl<u>ea</u>n"], "C", "bread đọc /e/; cheap, teach, clean đọc /iː/"),
    M(`7. ${STRESS}`, ["expensive","convenient","important","dangerous"], "D", "dangerous nhấn âm 1 (DAN-ger-ous); các từ còn lại nhấn âm 2"),
    M(`8. ${STRESS}`, ["grocery","cathedral","restaurant","cinema"], "B", "cathedral nhấn âm 2 (ca-THE-dral); các từ còn lại nhấn âm 1"),
    M(`9. Tom: "Where is the sofa?" – Hoa: "The sofa is ___ the table and the window."`, ["behind","under","between","opposite"], "C", "between A and B = ở giữa A và B"),
    M(`10. John: "When is Tet this year?" – Mike: "This year, Tet is ___ February."`, ["at","on","to","in"], "D", "in + tháng (in February)"),
    M(`11. Hoa: "Is there any juice left?" – Nam: "Yes. There's ___ orange juice in the fridge."`, ["few","any","many","some"], "D", "Câu khẳng định + juice (không đếm được) → some"),
    M(`12. Teacher: "You ___ come to class on time." – Student: "Yes, I'll be punctual."`, ["must","can","mustn't","can't"], "A", "must = phải (quy định): phải đến lớp đúng giờ"),
    M(`13. Jane: "Do you enjoy living in your new neighbourhood?" – Tim: "Yes, it's very ___. I can walk to school, buy food and catch a bus without going far."`, ["peaceful","crowded","convenient","noisy"], "C", "convenient = thuận tiện (đi học, mua đồ, bắt xe đều gần)"),
    M(`14. Tom: "Are we lost?" – Ben: "I guess so. Let's use the ___ to look for directions."`, ["sleeping bag","plaster","suncream","compass"], "D", "compass = la bàn, dùng để tìm phương hướng"),
    M(`15. Ken: "Tuan Chau is so beautiful!" – Nam: "I agree. It's a popular ___ in Ha Long Bay."`, ["national park","tourist attraction","desert","forest"], "B", "tourist attraction = điểm thu hút khách du lịch"),
    M(`16. Kevin: "I'm looking for milk." – Won: "There ___ some in the fridge."`, ["be","am","is","are"], "C", "milk không đếm được → There is"),
    M(`17. Tu: "Is eight o'clock on Sunday morning OK for our trip to Cuc Phuong National Park?" – Long: "___"`, ["Yes, that's fine with me.","I usually go there.","It's a beautiful national park.","It's far from my house."], "A", "Đáp lại lời hẹn giờ: Yes, that's fine with me. = Được, mình thấy ổn"),
    M(`18. Mai: "Excuse me. Could you tell us the way to the cinema?" – Sam: "___"`, ["Don't do that.","I'm sorry I don't like films.","Sure. Go straight ahead. Then turn right.","I have a class."], "C", "Hỏi đường → chỉ đường: Go straight ahead. Then turn right."),
  ], S2),
  ...tag([
    M("19. What does this sign mean?", ["You can swim in this area with your friends.","You must not swim in this area because it is not safe.","You can play games in the water with your family.","You should go swimming here every afternoon."], "B", "NO SWIMMING = cấm bơi", { ctx: sign("🚫🏊", "NO SWIMMING") }),
    M("20. What does this notice mean?", ["You can take photos of beautiful places every Friday afternoon.","The Photo Club meets every Saturday afternoon.","Students can take photos of mountains every Friday morning.","You can join the Photo Club from 5:00 p.m. to 6:00 p.m."], "A", "Câu lạc bộ họp thứ Sáu, 4–5 giờ chiều, chụp ảnh nơi đẹp trong khu phố", { ctx: note("Our Photo Club meets every Friday! We will take photos of beautiful places in our neighbourhood. We meet in Room 105 from 4:00 p.m. to 5:00 p.m. Come and join us!") }),
  ], S3),
  ...tag([
    M("Chỗ trống (21)", ["mountainous","coastal","narrow","crowded"], "B", "Có cát đẹp, cầu → thành phố ven biển: coastal"),
    M("Chỗ trống (22)", ["usually do","does","did","doing"], "A", "every morning → hiện tại đơn; residents số nhiều → usually do (do exercise = tập thể dục)"),
    M("Chỗ trống (23)", ["under","opposite","between","through"], "B", "opposite = đối diện (between cần 2 vật: between A and B)"),
    M("Chỗ trống (24)", ["activities","buildings","attractions","streets"], "C", "tourist attractions = điểm du lịch hấp dẫn"),
    M("Chỗ trống (25)", ["walked","walks","walk","is walking"], "D", "At the moment → hiện tại tiếp diễn; a group → is walking"),
    M("Chỗ trống (26)", ["suncream","backpack","plaster","scissors"], "A", "suncream = kem chống nắng, bảo vệ da"),
  ], S4, `<div class="passage">${P1_4}</div>`),
  ...tag([
    TF("27. People should put rubbish in the bins.", true, "Bài: We should always put our rubbish in the bins."),
    TF("28. People should make a lot of noise at night.", false, "Bài: we should keep quiet, especially at night."),
    TF("29. Drivers should drive quickly on narrow streets.", false, "Bài: drivers should always drive slowly."),
    TF("30. Helping older people is a good thing to do.", true, "Bài: help older people carry heavy bags."),
    M("31. What is the passage mainly about?", ["The best places in a neighbourhood.","Some rules to make a neighbourhood better.","The problems of living in a city.","Different kinds of roads in a neighbourhood."], "B", "Bài nói về các quy tắc để khu phố tốt hơn"),
    M("32. Which of the following is NOT mentioned in the passage?", ["Keeping the streets clean.","Helping older people.","Planting more trees in the neighbourhood.","Driving slowly on narrow streets."], "C", "Bài không nhắc đến việc trồng cây"),
  ], S5, `<div class="passage">${P1_5}</div>`),
  ...tag([
    F("33. School ___ at 4.30 p.m. every day. [finish]", ["finishes"], "every day → hiện tại đơn; School = it → finishes"),
    F("34. Tam ___ the dishes in the kitchen at present. [wash]", ["is washing"], "at present → hiện tại tiếp diễn: is washing"),
    F("35. Ha Long Bay is the number one natural ___ in Viet Nam. [wonderful]", ["wonder"], "natural wonder = kỳ quan thiên nhiên (cần danh từ)"),
    F("36. The streets here are very ___. There is too much traffic. [noise]", ["noisy"], "Sau very cần tính từ: noise → noisy"),
  ], S6),
  ...tag([
    F("37. Fresh air in the countryside can ___.", ["bring peace"], "can + động từ nguyên mẫu → bring peace"),
    F("38. He just wants to live together with his roommate ___.", ["in peace"], "live together in peace = sống hòa thuận"),
  ], S7, dict(D1)),
  ...tag([
    F("39. The red coat is more expensive than the blue coat.<br>→ The blue coat is ___", ["cheaper than the red coat","less expensive than the red coat","The blue coat is cheaper than the red coat","The blue coat is less expensive than the red coat"], "Đắt hơn ↔ rẻ hơn: cheaper than / less expensive than"),
    F("40. It is a good idea for you to take an umbrella because it might rain.<br>→ You ___", ["should take an umbrella because it might rain","You should take an umbrella because it might rain"], "It is a good idea for you to… = You should…"),
  ], S8),
];

/* ======================= ĐỀ 2 ======================= */
const P2_4 = `Ha Long Bay is a famous natural wonder of Viet Nam, located in Quang Ninh Province. It features thousands of limestone <b>(21)</b> ___ rising from the emerald water. Tourists can explore magnificent caves and enjoy the stunning <b>(22)</b> ___ around the bay. Every day, the tour guide <b>(23)</b> ___ foreign visitors to Sung Sot Cave. The boat docks safely <b>(24)</b> ___ the harbor. Look! The sun <b>(25)</b> ___ brightly over the bay right now. Before going trekking on the islands, remember to pack a heavy <b>(26)</b> ___ to carry your supplies.`;
const P2_5 = `<b>ANGEL FALLS</b><br>Angel Falls is the highest waterfall in the world. It is located in the green jungles of Venezuela, a country in South America. The waterfall is very far from big cities and busy roads, so it is not easy to go there by car or bus. Because of this, the best way to get there is by air. Visitors often take a small plane to see the falls from above.<br>Angel Falls is 3,212 feet high. From far away, it looks like a long silver thread hanging from the white clouds in the sky. Visitors can enjoy the beautiful scenery around the waterfall, with big green trees, clean rivers, and high mountains. The water falls down from a very high cliff and creates a fine spray that shines brightly in the warm sunlight.<br>The waterfall was named after Jimmie Angel, a famous pilot who discovered the falls in 1937. However, local people already knew about the waterfall for a long time and called it Churún Merú.`;
const D2 = `<b>beach</b> <i>noun</i> /biːtʃ/ – an area of sand or small stones, next to the sea or a lake<ul><li><b>on the beach</b> – tourists sunbathing on the beach</li><li><b>to the beach</b> – He decided to go to the beach for a swim.</li><li><b>at the beach</b> – She often spent summer days at the beach.</li><li><b>a sandy beach</b></li></ul>`;
const T2 = [
  ...tag([
    M(`5. ${PRON}`, ["<u>c</u>ity","<u>c</u>entral","<u>c</u>inema","<u>c</u>andy"], "D", "candy đọc /k/; city, central, cinema đọc /s/"),
    M(`6. ${PRON}`, ["w<u>ea</u>ther","t<u>ea</u>cher","s<u>ea</u>food","sp<u>ea</u>ker"], "A", "weather đọc /e/; các từ còn lại đọc /iː/"),
    M(`7. ${STRESS}`, ["natural","fantastic","amazing","museum"], "A", "natural nhấn âm 1 (NA-tu-ral); các từ còn lại nhấn âm 2"),
    M(`8. ${STRESS}`, ["follow","dislike","mountain","compass"], "B", "dislike nhấn âm 2 (dis-LIKE); các từ còn lại nhấn âm 1"),
    M(`9. Anna: "Mum, I can't find my school bag. Where is it?" – Mum: "It's ___ the bookshelf."`, ["under","between","in","behind"], "D", "Không tìm thấy vì cặp bị che → behind (phía sau) giá sách. (between cần 2 vật)"),
    M(`10. Nam: "When is your birthday, Lucy?" – Lucy: "It's ___ December, just before Christmas."`, ["at","on","from","in"], "D", "in + tháng (in December)"),
    M(`11. Peter: "We're going camping tomorrow. Is there ___ water in your backpack?" – Tom: "Yes, there are two bottles."`, ["any","many","a few","an"], "A", "Câu hỏi + water (không đếm được) → any"),
    M(`12. Tour guide: "This cave is very beautiful, but please remember the rules." – Mai: "I know. We ___ write our names on the cave walls."`, ["must","can","mustn't","should"], "C", "mustn't = không được phép (viết lên vách hang)"),
    M(`13. Linda: "Why do you want to move to the countryside?" – Ben: "Because my neighbourhood is too ___. There are cars and motorbikes everywhere, even at night."`, ["peaceful","quiet","convenient","noisy"], "D", "Xe cộ khắp nơi, cả ban đêm → noisy (ồn ào)"),
    M(`14. Nick: "Oh no! It's getting dark, and I can't see anything." – Phong: "Don't worry! I have a ___ in my backpack."`, ["compass","torch","plaster","sleeping bag"], "B", "torch = đèn pin, dùng khi trời tối"),
    M(`15. Alice: "What can we see in the Sahara?" – Mark: "There is sand everywhere, and it hardly ever rains. It's a famous ___."`, ["waterfall","forest","desert","island"], "C", "Cát khắp nơi, hầu như không mưa → desert (sa mạc)"),
    M(`16. Lan: "Why do so many tourists visit Ha Long Bay?" – Hoa: "Because there ___ many beautiful islands there."`, ["are","is","be","am"], "A", "many islands (số nhiều) → there are"),
    M(`17. Minh: "Let's meet at the school gate at seven tomorrow morning for our trip." – Vy: "___"`, ["No, it isn't far from here.","Sorry, I don't know the way.","Yes, the trip was wonderful.","Sure. See you there!"], "D", "Đồng ý lời hẹn: Sure. See you there!"),
    M(`18. Tourist: "Excuse me. Could you tell me the way to the art gallery?" – Nam: "___"`, ["Yes, I often go there on Sundays.","Go straight ahead and turn left. It's next to the post office.","It's a beautiful place to visit.","I like the paintings there very much."], "B", "Hỏi đường → chỉ đường"),
  ], S2),
  ...tag([
    M("19. What does this sign mean?", ["You should use a lot of water when you wash your hands.","You can leave the water running when you go out.","You should use more water to clean your house every day.","You must turn off the tap and save water after using it."], "D", "Biển gạch chéo vòi nước chảy = khóa vòi, tiết kiệm nước", { ctx: sign("🚫🚰", "Don't leave the tap running") }),
    M("20. What does this notice mean?", ["The Sports Club meets every Thursday afternoon at school.","Students can play basketball every Wednesday afternoon.","You can join the Sports Club from 5:00 p.m. to 6:00 p.m.","You can play football at school every Wednesday afternoon."], "D", "Thứ Tư, chơi bóng đá ở sân trường 4–5 giờ chiều", { ctx: note("Join our Sports Club every Wednesday! We play football in the school playground from 4:00 p.m. to 5:00 p.m. Come and have fun with us!") }),
  ], S3),
  ...tag([
    M("Chỗ trống (21)", ["rivers","deserts","islands","waterfalls"], "C", "limestone islands = đảo đá vôi nhô lên khỏi mặt nước"),
    M("Chỗ trống (22)", ["scenery","direction","equipment","neighbourhood"], "A", "stunning scenery = phong cảnh tuyệt đẹp"),
    M("Chỗ trống (23)", ["lead","leads","is leading","led"], "B", "Every day → hiện tại đơn; the tour guide = he/she → leads"),
    M("Chỗ trống (24)", ["on","for","at","with"], "C", "at the harbor = tại bến cảng"),
    M("Chỗ trống (25)", ["is shining","shines","shone","shine"], "A", "Look! … right now → hiện tại tiếp diễn: is shining"),
    M("Chỗ trống (26)", ["compass","calculator","umbrella","suitcase"], "D", "Thứ nặng dùng để đựng đồ (carry your supplies) → suitcase (va li)"),
  ], S4, `<div class="passage">${P2_4}</div>`),
  ...tag([
    TF("27. Angel Falls is the highest waterfall in the world.", true, "Câu đầu bài: Angel Falls is the highest waterfall in the world."),
    TF("28. Angel Falls is located in the jungles of Australia.", false, "Thác ở Venezuela (Nam Mỹ), không phải Úc."),
    TF("29. The best way to reach Angel Falls is by air.", true, "Bài: the best way to get there is by air."),
    TF("30. Jimmie Angel discovered the waterfall in 1973.", false, "Ông phát hiện năm 1937, không phải 1973."),
    M("31. What is the passage mainly about?", ["The life of a famous pilot.","The beauty and history of Angel Falls.","Different waterfalls around the world.","The cities of Venezuela."], "B", "Bài nói về vẻ đẹp và lịch sử của thác Angel"),
    M("32. Which of the following is NOT mentioned in the passage?", ["The height of Angel Falls.","The country where Angel Falls is located.","The number of tourists visiting Angel Falls every year.","The person Angel Falls was named after."], "C", "Bài không nói số lượng khách mỗi năm"),
  ], S5, `<div class="passage">${P2_5}</div>`),
  ...tag([
    F("33. Phong ___ his homework now. [not do]", ["isn't doing","is not doing"], "now → hiện tại tiếp diễn phủ định: isn't doing"),
    F("34. My sister sometimes ___ my mother to do the housework. [help]", ["helps"], "sometimes → hiện tại đơn; my sister = she → helps"),
    F("35. Bac Son Valley is an ___ valley in Lang Son Province. [amaze]", ["amazing"], "an + tính từ + danh từ: amazing (tuyệt vời)"),
    F("36. The ___ in Mui Ne is very beautiful. [scene]", ["scenery"], "The + danh từ: scenery (phong cảnh)"),
  ], S6),
  ...tag([
    F("37. She sunbathed ___ and read her book.", ["on the beach","at the beach"], "sunbathe on the beach = tắm nắng trên bãi biển"),
    F("38. I love walking barefoot on ___ in the afternoon.", ["a sandy beach"], "Đã có on → điền a sandy beach (bãi biển đầy cát)"),
  ], S7, dict(D2)),
  ...tag([
    F("39. Travelling by train is slower than travelling by plane.<br>→ Travelling by plane is ___", ["faster than travelling by train","quicker than travelling by train","Travelling by plane is faster than travelling by train","Travelling by plane is quicker than travelling by train"], "Chậm hơn ↔ nhanh hơn: faster than"),
    F("40. It is not good for children to stay up late playing computer games.<br>→ Children ___", ["shouldn't stay up late playing computer games","should not stay up late playing computer games","Children shouldn't stay up late playing computer games"], "It is not good for… to… = … shouldn't…"),
  ], S8),
];

/* ======================= ĐỀ 3 ======================= */
const P3_4 = `Sapa is a popular tourist destination in the mountainous region of Northwestern Viet Nam. It is well-known for its breathtaking terraced fields and fresh mountain air. Local villagers <b>(21)</b> ___ colorful traditional handicrafts at the weekend market. The town center is situated <b>(22)</b> ___ the valley. Look! A young girl <b>(23)</b> ___ traditional clothes near the church. Remember to wear a thick coat since the weather turns very <b>(24)</b> ___ at night. This town is <b>(25)</b> ___ for its unique cultural heritage. Tourists love interacting with local ethnic minority people who are extremely <b>(26)</b> ___ and welcoming.`;
const P3_5 = `<b>NAM'S NEIGHBOURHOOD</b><br>This week, Nam is staying in a small hotel near a busy shopping area in Ho Chi Minh City. Everything here is very close and easy to find. There are many interesting places near his hotel, such as a cinema, a post office, a big supermarket, and some nice cafés. Nam likes walking around the shops with his family in the afternoon. However, the area is very noisy because there is a lot of traffic during the day and at night. Sometimes it is hard for him to sleep well.<br>In his hometown, Nam lives in a very quiet neighbourhood. It is quite different from the big city. There are some small shops, a school, and a post office near his house, but there isn't a park or a cinema. The streets are narrower than those in the city, but they are cleaner and less crowded. There are not many cars or motorbikes, so the air is also much fresher. Nam likes his hometown because it is peaceful and comfortable.`;
const D3 = `<b>natural</b> <i>adjective</i> /ˈnætʃ.ər.əl/ – existing in nature and not made or changed by humans<ul><li><b>natural beauty</b> – The island is famous for its natural beauty.</li><li><b>natural resources</b> – We should protect our natural resources, such as water and forests.</li><li><b>natural wonders</b> – Ha Long Bay is one of the most beautiful natural wonders in Viet Nam.</li><li><b>natural environment</b> – We must keep our natural environment clean.</li></ul>`;
const T3 = [
  ...tag([
    M(`5. ${PRON}`, ["book<u>s</u>","ruler<u>s</u>","room<u>s</u>","girl<u>s</u>"], "A", "books đọc /s/ (sau âm /k/); các từ còn lại đọc /z/"),
    M(`6. ${PRON}`, ["gr<u>ea</u>t","b<u>ea</u>ch","s<u>ea</u>t","cl<u>ea</u>n"], "A", "great đọc /eɪ/; các từ còn lại đọc /iː/"),
    M(`7. ${STRESS}`, ["beautiful","different","wonderful","exciting"], "D", "exciting nhấn âm 2 (ex-CI-ting); các từ còn lại nhấn âm 1"),
    M(`8. ${STRESS}`, ["helpful","active","polite","friendly"], "C", "polite nhấn âm 2 (po-LITE); các từ còn lại nhấn âm 1"),
    M(`9. Jack: "Your bedroom looks lovely! Where do you keep your favourite books?" – Emma: "They're ___ the shelf above my desk."`, ["between","under","on","in front of"], "C", "on the shelf = trên kệ"),
    M(`10. Helen: "When does the new school year usually start in Viet Nam?" – Mai: "It usually starts ___ September."`, ["in","at","on","to"], "A", "in + tháng (in September)"),
    M(`11. Mum: "We're going to the mountains this weekend. How ___ bottles of water do we need?" – David: "I think six bottles are enough."`, ["much","any","some","many"], "D", "bottles đếm được → How many"),
    M(`12. Teacher: "What should we remember when visiting a national park?" – Lucy: "We ___ put our rubbish in the bins to keep the park clean."`, ["mustn't","must","can't","must to"], "B", "must + V nguyên mẫu (không có to): phải bỏ rác vào thùng"),
    M(`13. Alex: "Is your new neighbourhood a good place to live?" – Linda: "Yes, it's very ___. There are shops, schools and bus stops near my house."`, ["convenient","crowded","boring","polluted"], "A", "Gần cửa hàng, trường, trạm xe → convenient (thuận tiện)"),
    M(`14. Ben: "Ouch! I've got a small cut on my finger." – Nick: "Here's a ___. Put it over the cut."`, ["compass","backpack","plaster","sleeping bag"], "C", "plaster = băng dán cá nhân"),
    M(`15. Mary: "What is that beautiful place in your holiday photo?" – Hoa: "It's Ban Gioc ___. The water falls from high rocks into a river below."`, ["island","desert","valley","waterfall"], "D", "Nước đổ từ vách đá cao → waterfall (thác Bản Giốc)"),
    M(`16. Peter: "Can we buy some food near the campsite?" – Tom: "Yes. There ___ a small shop near the entrance."`, ["are","is","am","be"], "B", "a small shop (số ít) → there is"),
    M(`17. Susan: "Shall we meet outside the cinema at half past six this evening?" – Jane: "___"`, ["Sorry, the cinema is over there.","I usually watch films at home.","That's fine with me. See you then!","The film is very interesting."], "C", "Đồng ý lời hẹn: That's fine with me. See you then!"),
    M(`18. Visitor: "Excuse me. I'm looking for the nearest railway station. Can you help me?" – Phong: "___"`, ["Go past the supermarket. The station is on your right.","I usually travel by train.","The railway station is very crowded today.","You can buy a train ticket there."], "A", "Hỏi đường → chỉ đường"),
  ], S2),
  ...tag([
    M("19. What does this sign mean?", ["Students can use their phones to play games during lessons.","Students should use their phones to take photos of the teacher.","Students must not use their phones while they are in class.","Students can make phone calls when the teacher is teaching."], "C", "NO PHONES IN CLASS = không dùng điện thoại trong lớp", { ctx: sign("📵", "NO PHONES IN CLASS") }),
    M("20. What does this notice mean?", ["You can enjoy games and delicious food at our school this Sunday morning.","The Tet party takes place at our school every Sunday morning.","Students can enjoy delicious food and play games at 7:00 a.m. this Saturday.","You can join a birthday party with your friends at school this Sunday."], "A", "Tiệc Tết sáng Chủ nhật này (8 giờ) ở trường: có trò chơi và đồ ăn ngon", { ctx: note("Come and enjoy our Tet party this Sunday! We will play games, eat delicious food and have fun together. The party starts at 8:00 a.m. at our school. Don't miss it!") }),
  ], S3),
  ...tag([
    M("Chỗ trống (21)", ["sell","sells","sold","selling"], "A", "Thói quen (at the weekend market) → hiện tại đơn; villagers số nhiều → sell"),
    M("Chỗ trống (22)", ["above","behind","in","near"], "C", "situated in the valley = nằm trong thung lũng"),
    M("Chỗ trống (23)", ["wears","is wearing","wore","wear"], "B", "Look! → hiện tại tiếp diễn: is wearing"),
    M("Chỗ trống (24)", ["hot","dry","sunny","cold"], "D", "Mặc áo khoác dày vì ban đêm trời lạnh → cold"),
    M("Chỗ trống (25)", ["famous","quiet","modern","dirty"], "A", "be famous for = nổi tiếng về"),
    M("Chỗ trống (26)", ["selfish","friendly","unfriendly","lazy"], "B", "friendly and welcoming = thân thiện và hiếu khách"),
  ], S4, `<div class="passage">${P3_4}</div>`),
  ...tag([
    TF("27. Nam is staying in a small hotel in Ho Chi Minh City.", true, "Bài: Nam is staying in a small hotel … in Ho Chi Minh City."),
    TF("28. There is a cinema and a supermarket near Nam's hotel.", true, "Bài: such as a cinema, a post office, a big supermarket…"),
    TF("29. Nam's hometown has a big park and a cinema.", false, "Bài: there isn't a park or a cinema."),
    TF("30. The streets in Nam's hometown are wider than those in the city.", false, "Bài: The streets are narrower (hẹp hơn)."),
    M("31. What is the passage mainly about?", ["The famous places in Ho Chi Minh City.","The differences between Nam's hometown and the area near his hotel.","The best hotels in Ho Chi Minh City.","The shopping centres in Nam's hometown."], "B", "Bài so sánh quê Nam và khu gần khách sạn"),
    M(`32. What does the word "they" in paragraph 2 refer to?`, ["The small shops.","The people in Nam's hometown.","The streets in Nam's hometown.","The schools and post offices."], "C", "The streets are narrower…, but they are cleaner → they = những con đường"),
  ], S5, `<div class="passage">${P3_5}</div>`),
  ...tag([
    F("33. Phuong is very good at English, but she ___ Maths much. [not like]", ["doesn't like","does not like"], "Sở thích → hiện tại đơn phủ định; she → doesn't like"),
    F("34. My mom and I ___ to the supermarket at the moment. [go]", ["are going"], "at the moment → hiện tại tiếp diễn; My mom and I = we → are going"),
    F("35. Life in the countryside is very quiet and ___. [peace]", ["peaceful"], "quiet and + tính từ: peaceful (yên bình)"),
    F("36. A lot of ___ come to Ly Son Island every summer. [visit]", ["visitors"], "A lot of + danh từ số nhiều chỉ người: visitors (du khách)"),
  ], S6),
  ...tag([
    F("37. Son Doong Cave is well-known for its ___ in Viet Nam.", ["natural beauty"], "well-known for its natural beauty = nổi tiếng vì vẻ đẹp tự nhiên"),
    F("38. We should plant more trees and reduce pollution to protect our ___.", ["natural environment"], "protect our natural environment = bảo vệ môi trường tự nhiên"),
  ], S7, dict(D3)),
  ...tag([
    F("39. The test in English was easier than the test in Math.<br>→ The test in Math was ___", ["more difficult than the test in English","harder than the test in English","The test in Math was more difficult than the test in English","The test in Math was harder than the test in English"], "Dễ hơn ↔ khó hơn: more difficult than / harder than"),
    F("40. I advise you to review all your lessons carefully before the semester exam.<br>→ You ___", ["should review all your lessons carefully before the semester exam","You should review all your lessons carefully before the semester exam"], "I advise you to… = You should…"),
  ], S8),
];

/* ======================= ĐỀ 4 ======================= */
const P4_4 = `Cuc Phuong National Park is the oldest national park in Viet Nam. It has a huge rainforest home to thousands of rare plants and <b>(21)</b> ___. Every weekend, many researchers <b>(22)</b> ___ the park to study wild plants. Listen! The birds <b>(23)</b> ___ sweetly in the trees right now. The park is an ideal destination for people who love exploring <b>(24)</b> ___. Visitors can stay at a small hotel located <b>(25)</b> ___ the main entrance of the park. Always remember to stay on the path to keep yourself <b>(26)</b> ___ from danger.`;
const P4_5 = `<b>A TRIP TO TRANG AN</b><br>Trang An is a famous natural wonder in Ninh Binh, Viet Nam. It is a great place for a school trip or a family holiday. When visitors come here, they can take a small wooden boat along a long, beautiful river and enjoy the amazing scenery. Local people row the boats slowly so everyone can look around and relax. Along the river, there are many high green mountains and deep, dark caves. Going through the caves is a little scary at first, but it is very exciting and fun for students.<br>Trang An is also famous because people filmed the popular movie Kong: Skull Island there. The air in Trang An is very fresh and clean, and the environment is quiet and peaceful. Visitors can listen to the birds, take beautiful photos, and enjoy nature. They should remember to bring a camera or a phone to take pictures of the wonderful views.<br>If you want to have an interesting adventure with your friends, Trang An is a perfect place to visit!`;
const D4 = `<b>seafood</b> <i>noun</i> /ˈsiː.fuːd/ [uncountable] – fish and other sea creatures, such as crabs, prawns and shellfish, eaten as food<ul><li><b>fresh seafood</b> – You can buy fresh seafood at the local market.</li><li><b>seafood restaurant</b> – We had dinner at a seafood restaurant near the beach.</li><li><b>seafood dishes</b> – This hotel serves a variety of delicious seafood dishes.</li><li><b>seafood allergy</b> – She cannot eat prawns because she has a seafood allergy.</li></ul>`;
const T4 = [
  ...tag([
    M(`5. ${PRON}`, ["lip<u>s</u>","ear<u>s</u>","eye<u>s</u>","arm<u>s</u>"], "A", "lips đọc /s/ (sau âm /p/); các từ còn lại đọc /z/"),
    M(`6. ${PRON}`, ["h<u>u</u>ndred","c<u>u</u>isine","s<u>u</u>mmer","<u>u</u>nder"], "B", "cuisine /kwɪˈziːn/: chữ u đọc /w/; các từ còn lại đọc /ʌ/"),
    M(`7. ${STRESS}`, ["attraction","national","confident","holiday"], "A", "attraction nhấn âm 2 (at-TRAC-tion); các từ còn lại nhấn âm 1"),
    M(`8. ${STRESS}`, ["modern","boring","sporty","behind"], "D", "behind nhấn âm 2 (be-HIND); các từ còn lại nhấn âm 1"),
    M(`9. Dad: "Why are you looking under the sofa, Tony?" – Tony: "I'm looking for my toy car. Oh, here it is! It's ___ the sofa, where I can't see it from the front."`, ["above","behind","on","in front of"], "B", "Không nhìn thấy từ phía trước → behind (phía sau)"),
    M(`10. Kevin: "When are you going to visit your grandparents?" – Anna: "We're going to visit them ___ July, during our summer holiday."`, ["on","at","for","in"], "D", "in + tháng (in July)"),
    M(`11. Sarah: "What are you going to take on our picnic?" – Helen: "I'm going to take ___ bread and cheese for lunch."`, ["some","many","a few","an"], "A", "Câu khẳng định + bread (không đếm được) → some"),
    M(`12. Jack: "Can I give those monkeys some biscuits? They're looking for food." – Park ranger: "No, you ___ feed wild animals. It's against the rules."`, ["must","should","mustn't","can"], "C", "Trái quy định → mustn't (không được phép)"),
    M(`13. Jenny: "Why do you love walking around your neighbourhood in the early morning?" – Lily: "Because it's so ___. There is almost no traffic, and I can hear the birds singing."`, ["modern","peaceful","crowded","noisy"], "B", "Hầu như không có xe, nghe chim hót → peaceful (yên bình)"),
    M(`14. Lucy: "Where are we going to sleep when we go camping?" – Daniel: "You should bring a ___ to keep you warm at night."`, ["sleeping bag","suncream","plaster","compass"], "A", "sleeping bag = túi ngủ, giữ ấm ban đêm"),
    M(`15. Tony: "What did you explore during your trip to Phong Nha?" – Nam: "We went inside a huge ___. It was dark, with amazing rocks inside."`, ["cave","beach","forest","mountain"], "A", "Đi vào bên trong, tối, có đá → cave (hang động)"),
    M(`16. Alice: "Are there any interesting places to visit on the island?" – Mike: "Of course! There ___ several beautiful beaches and fishing villages."`, ["is","be","are","am"], "C", "several beaches (số nhiều) → there are"),
    M(`17. Peter: "Our group needs to finish the travel poster. Is Sunday morning OK for you?" – Mary: "___"`, ["The poster looks really colourful.","Yes, that's a good time for me.","I like travelling with my family.","We need some coloured pencils."], "B", "Đồng ý thời gian: Yes, that's a good time for me."),
    M(`18. Tourist: "Excuse me. Is there a pharmacy near here? I need to buy some medicine." – Lan: "___"`, ["You should drink more water.","I sometimes buy medicine there.","The medicine is not expensive.","Yes. Take the second turning on the left. It's next to the bakery."], "D", "Hỏi đường → chỉ đường"),
  ], S2),
  ...tag([
    M("19. What does this sign mean?", ["You can climb trees and play under them in this area.","You should be careful because trees and branches may fall down.","You can sit under the trees when it is windy or rainy.","You should pick up flowers and leaves from the trees."], "B", "TAKE CARE = hãy cẩn thận, cây và cành có thể rơi", { ctx: sign("🌳⚠️", "TREES AND BRANCHES MAY FALL – TAKE CARE") }),
    M("20. What does this notice mean?", ["The new pet shop sells food for people every Sunday.","The pet shop opens every Saturday on Green Street.","You can buy books and school supplies at the new shop.","You can see lovely animals at the new pet shop this Sunday."], "D", "Chủ nhật này đến cửa hàng thú cưng mới, xem nhiều con vật dễ thương", { ctx: note("<b>NEW PET SHOP</b><br>Come and visit our new pet shop this Sunday! You can see many lovely animals and buy food for your pets. Our shop is on Green Street. We hope to see you there!") }),
  ], S3),
  ...tag([
    M("Chỗ trống (21)", ["vehicles","subjects","tools","animals"], "D", "rare plants and animals = thực vật và động vật quý hiếm"),
    M("Chỗ trống (22)", ["visit","visits","visited","visiting"], "A", "Every weekend → hiện tại đơn; researchers số nhiều → visit"),
    M("Chỗ trống (23)", ["sings","are singing","sang","sing"], "B", "Listen! … right now → hiện tại tiếp diễn; the birds → are singing"),
    M("Chỗ trống (24)", ["traffic","nature","technology","history"], "B", "exploring nature = khám phá thiên nhiên"),
    M("Chỗ trống (25)", ["next to","inside","outside","from"], "A", "located next to the main entrance = nằm cạnh cổng chính"),
    M("Chỗ trống (26)", ["careless","lost","safe","dangerous"], "C", "keep yourself safe from danger = giữ an toàn"),
  ], S4, `<div class="passage">${P4_4}</div>`),
  ...tag([
    TF("27. Trang An is located in Ninh Binh, Viet Nam.", true, "Bài: Trang An is a famous natural wonder in Ninh Binh."),
    TF("28. Visitors can explore Trang An by taking a small wooden boat.", true, "Bài: they can take a small wooden boat along a long, beautiful river."),
    TF("29. There are no mountains or caves in Trang An.", false, "Bài: there are many high green mountains and deep, dark caves."),
    TF("30. The air in Trang An is polluted and the environment is noisy.", false, "Bài: the air is very fresh and clean, the environment is quiet and peaceful."),
    M("31. What is the passage mainly about?", ["The history of famous movies in Viet Nam.","The beauty and interesting activities in Trang An.","Different kinds of mountains in Viet Nam.","The best schools in Ninh Binh."], "B", "Bài nói về vẻ đẹp và hoạt động thú vị ở Tràng An"),
    M("32. Which of the following is NOT mentioned in the passage?", ["Taking a boat along a river.","Visiting beautiful caves.","Staying overnight in a hotel.","Taking photos of the scenery."], "C", "Bài không nói đến việc ngủ lại khách sạn"),
  ], S5, `<div class="passage">${P4_5}</div>`),
  ...tag([
    F("33. Mi is in the pool. She ___ right now. [swim]", ["is swimming"], "right now → hiện tại tiếp diễn; swim → swimming (gấp đôi m)"),
    F("34. My father ___ a cup of coffee every morning. [not drink]", ["doesn't drink","does not drink"], "every morning → hiện tại đơn phủ định; my father = he → doesn't drink"),
    F("35. You need to make a careful ___ before our trip to the mountains. [prepare]", ["preparation"], "a careful + danh từ: preparation (sự chuẩn bị)"),
    F("36. The rocks at Ganh Da Dia are ___. [nature]", ["natural"], "Sau are cần tính từ: natural (tự nhiên)"),
  ], S6),
  ...tag([
    F("37. My father bought some ___ from the fishermen this morning.", ["fresh seafood"], "some fresh seafood = một ít hải sản tươi"),
    F("38. Tom cannot eat crabs or prawns because he has a ___.", ["seafood allergy"], "has a seafood allergy = bị dị ứng hải sản"),
  ], S7, dict(D4)),
  ...tag([
    F("39. Hoi An is more ancient than Da Nang.<br>→ Da Nang is ___", ["less ancient than Hoi An","more modern than Hoi An","newer than Hoi An","Da Nang is less ancient than Hoi An","Da Nang is more modern than Hoi An","Da Nang is newer than Hoi An"], "Cổ hơn ↔ kém cổ hơn: less ancient than (hoặc more modern than)"),
    F("40. It is necessary for students to wear warm clothes when going out in winter.<br>→ Students ___", ["must wear warm clothes when going out in winter","should wear warm clothes when going out in winter","Students must wear warm clothes when going out in winter","Students should wear warm clothes when going out in winter"], "It is necessary for… to… = … must…"),
  ], S8),
];

window.EXAMS_HK1 = [
  { id: "1", title: "Đề 1", topic: "Da Nang · Neighbourhood rules", items: T1 },
  { id: "2", title: "Đề 2", topic: "Ha Long Bay · Angel Falls", items: T2 },
  { id: "3", title: "Đề 3", topic: "Sapa · Nam's neighbourhood", items: T3 },
  { id: "4", title: "Đề 4", topic: "Cuc Phuong · Trang An", items: T4 },
];
})();
