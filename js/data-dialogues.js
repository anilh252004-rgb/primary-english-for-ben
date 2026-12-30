// HỘI THOẠI SHADOWING & BÀI DỊCH — chuyển từ Hoi_thoai_Shadowing_va_Bai_dich.md.
// Mỗi câu thoại: [nhân vật, tiếng Anh (dấu / là chỗ ngắt hơi), tiếng Việt]. Bài dịch: [câu gốc, đáp án].
const DIALOGUES = [
{ id: "1", title: "New Friend", vi: "Bạn mới", icon: "👋", topic: "Trường học, gia đình", grammar: "to be, Wh- cơ bản", lines: [
  ["Ben", "Hello! I'm Ben. / What's your name?", "Chào bạn! Mình là Ben. Bạn tên gì?"],
  ["Lucy", "Hi, Ben. / My name is Lucy.", "Chào Ben. Mình tên là Lucy."],
  ["Ben", "Where are you from?", "Bạn đến từ đâu?"],
  ["Lucy", "I'm from England.", "Mình đến từ nước Anh."],
  ["Ben", "How old are you?", "Bạn bao nhiêu tuổi?"],
  ["Lucy", "I'm eleven. / And you?", "Mình 11 tuổi. Còn bạn?"],
  ["Ben", "I'm eleven, too. / Who is that woman?", "Mình cũng 11 tuổi. Người phụ nữ kia là ai?"],
  ["Lucy", "She's my mother. / She's a doctor.", "Đó là mẹ mình. Mẹ là bác sĩ."]
] },
{ id: "2", title: "Where Is My Bag?", vi: "Cặp của con đâu?", icon: "🎒", topic: "Ngôi nhà, đồ dùng học tập", grammar: "giới từ, this/that", lines: [
  ["Ben", "Mum, / where is my school bag?", "Mẹ ơi, cặp của con đâu?"],
  ["Mum", "Is it under the desk?", "Nó có ở dưới bàn học không?"],
  ["Ben", "No, it isn't.", "Không ạ."],
  ["Mum", "Look behind the door.", "Con nhìn sau cánh cửa xem."],
  ["Ben", "Here it is! / But where are my books?", "Đây rồi! Nhưng sách của con đâu?"],
  ["Mum", "They're on the sofa, / next to the cat.", "Chúng ở trên ghế sofa, cạnh con mèo."],
  ["Ben", "And is this my pencil case?", "Còn đây có phải hộp bút của con không?"],
  ["Mum", "No, that's your sister's. / Yours is in the kitchen!", "Không, đó là của em con. Của con ở trong bếp!"]
] },
{ id: "3", title: "In the Fridge", vi: "Trong tủ lạnh", icon: "🧊", topic: "Đồ ăn, trái cây", grammar: "there is/are, some/any, a few/a little", lines: [
  ["Ben", "I'm hungry, Dad. / Is there any bread?", "Con đói, bố ơi. Có bánh mì không ạ?"],
  ["Dad", "No, there isn't. / But there are some eggs.", "Không có. Nhưng có vài quả trứng."],
  ["Ben", "Are there any bananas?", "Có quả chuối nào không ạ?"],
  ["Dad", "Yes, there are a few / on the table.", "Có, có vài quả trên bàn."],
  ["Ben", "Great! / Can I have some milk, please?", "Tuyệt! Cho con xin ít sữa được không ạ?"],
  ["Dad", "Sure. / How much milk do you want?", "Được chứ. Con muốn bao nhiêu sữa?"],
  ["Ben", "Just a little, please.", "Một chút thôi ạ."],
  ["Dad", "Here you are. / Drink it slowly!", "Của con đây. Uống từ từ thôi!"]
] },
{ id: "4", title: "My Day", vi: "Một ngày của mình", icon: "⏰", topic: "Hoạt động hằng ngày, thời gian", grammar: "hiện tại đơn", lines: [
  ["Mai", "What time do you get up, Ben?", "Bạn thức dậy lúc mấy giờ, Ben?"],
  ["Ben", "I usually get up at six.", "Mình thường dậy lúc 6 giờ."],
  ["Mai", "Do you have breakfast at home?", "Bạn có ăn sáng ở nhà không?"],
  ["Ben", "Yes, I do. / My mum cooks noodles for me.", "Có. Mẹ nấu mì cho mình."],
  ["Mai", "How do you go to school?", "Bạn đi học bằng gì?"],
  ["Ben", "I go by bike. / And you?", "Mình đi xe đạp. Còn bạn?"],
  ["Mai", "My father takes me to school.", "Bố mình chở mình đi học."],
  ["Ben", "You're lucky! / I'm always tired.", "Bạn may thật! Mình lúc nào cũng mệt."]
] },
{ id: "5", title: "What Are You Doing?", vi: "Bạn đang làm gì?", icon: "🎨", topic: "Hoạt động, thời tiết", grammar: "hiện tại tiếp diễn", lines: [
  ["Nam", "Hi, Ben! / What are you doing?", "Chào Ben! Bạn đang làm gì đấy?"],
  ["Ben", "I'm doing my homework.", "Mình đang làm bài tập về nhà."],
  ["Nam", "Is your sister helping you?", "Em bạn có đang giúp bạn không?"],
  ["Ben", "No, she isn't. / She's watching TV.", "Không. Em đang xem ti vi."],
  ["Nam", "Let's play football!", "Mình đi đá bóng đi!"],
  ["Ben", "Look out of the window. / It's raining!", "Bạn nhìn ra cửa sổ đi. Trời đang mưa!"],
  ["Nam", "Oh no! / I'm wearing my new shoes.", "Ôi không! Mình đang đi giày mới."],
  ["Ben", "Then stay at home / and do your homework!", "Vậy thì ở nhà làm bài tập đi!"]
] },
{ id: "6", title: "At the Sports Club", vi: "Ở câu lạc bộ thể thao", icon: "⚽", topic: "Thể thao, sở thích", grammar: "can/can't, like + V-ing", lines: [
  ["Lucy", "Do you like swimming, Mai?", "Bạn có thích bơi không, Mai?"],
  ["Mai", "Yes, I love it. / Can you swim?", "Có, mình rất thích. Bạn biết bơi không?"],
  ["Lucy", "No, I can't. / But I can play badminton.", "Mình không biết. Nhưng mình chơi được cầu lông."],
  ["Mai", "Really? / I can't play badminton at all.", "Thật à? Mình không biết chơi cầu lông chút nào."],
  ["Lucy", "I can teach you. / It's easy.", "Mình dạy bạn được. Dễ lắm."],
  ["Mai", "Great! / And I can teach you to swim.", "Tuyệt! Còn mình dạy bạn bơi."],
  ["Lucy", "When can we start?", "Khi nào mình bắt đầu được?"],
  ["Mai", "On Saturday morning. / Don't be late!", "Sáng thứ Bảy. Đừng đến muộn nhé!"]
] },
{ id: "7", title: "City or Village?", vi: "Thành phố hay làng quê?", icon: "🌆", topic: "Tính từ về thành phố, địa điểm", grammar: "so sánh hơn", lines: [
  ["Lucy", "Do you like living in the city, Nam?", "Bạn có thích sống ở thành phố không, Nam?"],
  ["Nam", "Yes, but it's noisier / than my grandparents' village.", "Có, nhưng nó ồn hơn làng của ông bà mình."],
  ["Lucy", "Is the village more beautiful?", "Làng quê có đẹp hơn không?"],
  ["Nam", "Yes. / The air is fresher, too.", "Có. Không khí cũng trong lành hơn."],
  ["Lucy", "So the village is better!", "Vậy làng quê tốt hơn rồi!"],
  ["Nam", "Well, the city is more convenient.", "Ừm, thành phố thì thuận tiện hơn."],
  ["Lucy", "Why?", "Tại sao?"],
  ["Nam", "Because my favourite ice cream shop / is here!", "Vì tiệm kem mình thích nhất ở đây!"]
] },
{ id: "8", title: "The Best in the Family", vi: "Nhất nhà", icon: "🏅", topic: "Gia đình, tính từ về con người", grammar: "so sánh nhất", lines: [
  ["Mai", "Who is the tallest / in your family?", "Ai cao nhất nhà bạn?"],
  ["Ben", "My dad is the tallest.", "Bố mình cao nhất."],
  ["Mai", "And who is the funniest?", "Còn ai vui tính nhất?"],
  ["Ben", "My uncle. / He tells the best stories.", "Chú mình. Chú kể chuyện hay nhất."],
  ["Mai", "Who is the most hard-working?", "Ai chăm chỉ nhất?"],
  ["Ben", "My mum, of course.", "Tất nhiên là mẹ mình."],
  ["Mai", "And what about you?", "Còn bạn thì sao?"],
  ["Ben", "I'm the hungriest!", "Mình là người hay đói nhất!"]
] },
{ id: "9", title: "How Far Is It?", vi: "Bao xa?", icon: "🗺️", topic: "Giao thông, địa điểm", grammar: "How far, How long, chỉ đường", lines: [
  ["Lucy", "Excuse me. / Where is the museum?", "Xin lỗi. Bảo tàng ở đâu ạ?"],
  ["Mai", "Go straight ahead, / then turn left.", "Bạn đi thẳng, rồi rẽ trái."],
  ["Lucy", "How far is it from here?", "Từ đây đến đó bao xa?"],
  ["Mai", "It's about two kilometres.", "Khoảng 2 ki-lô-mét."],
  ["Lucy", "How long does it take / on foot?", "Đi bộ mất bao lâu?"],
  ["Mai", "It takes about thirty minutes.", "Mất khoảng 30 phút."],
  ["Lucy", "Is there a bus?", "Có xe buýt không?"],
  ["Mai", "Yes. / The bus stop is opposite the bank.", "Có. Trạm xe buýt ở đối diện ngân hàng."]
] },
{ id: "10", title: "At the Clothes Shop", vi: "Ở cửa hàng quần áo", icon: "👕", topic: "Quần áo, màu sắc, đồ vật", grammar: "How much, these/those, so sánh hơn", lines: [
  ["Mum", "Look at these T-shirts, Ben.", "Nhìn mấy cái áo thun này đi, Ben."],
  ["Ben", "I like the blue one. / How much is it?", "Con thích cái màu xanh. Nó bao nhiêu tiền ạ?"],
  ["Mum", "It's 200,000 dong. / That's expensive!", "200.000 đồng. Đắt quá!"],
  ["Ben", "The green one is cheaper.", "Cái màu xanh lá rẻ hơn ạ."],
  ["Mum", "Yes, but it's too small for you.", "Ừ, nhưng nó quá nhỏ so với con."],
  ["Ben", "How about those T-shirts over there?", "Còn mấy cái áo đằng kia thì sao ạ?"],
  ["Mum", "They're nice, / and they're bigger.", "Chúng đẹp, và to hơn nữa."],
  ["Ben", "Perfect! / Can I have two?", "Hoàn hảo! Con lấy hai cái được không ạ?"]
] },
{ id: "11", title: "Last Weekend", vi: "Cuối tuần trước", icon: "📅", topic: "Con vật, cảm xúc", grammar: "quá khứ đơn", lines: [
  ["Ms Hoa", "What did you do last weekend, Nam?", "Cuối tuần trước em làm gì, Nam?"],
  ["Nam", "I went to the zoo / with my family.", "Em đi sở thú với gia đình ạ."],
  ["Ms Hoa", "Did you see any elephants?", "Em có thấy con voi nào không?"],
  ["Nam", "Yes, I did. / I saw two big elephants.", "Có ạ. Em thấy hai con voi to."],
  ["Ms Hoa", "Were you scared?", "Em có sợ không?"],
  ["Nam", "No, but a monkey took my hat!", "Không ạ, nhưng một con khỉ lấy mũ của em!"],
  ["Ms Hoa", "Oh dear! / What did you do?", "Ôi trời! Rồi em làm gì?"],
  ["Nam", "I gave it a banana, / and it gave me my hat.", "Em cho nó quả chuối, và nó trả mũ cho em."]
] },
{ id: "12", title: "Holiday Plans", vi: "Kế hoạch đi chơi", icon: "🏖️", topic: "Thiên nhiên, du lịch", grammar: "be going to, will", lines: [
  ["Ben", "We're going to visit Da Lat / this summer.", "Hè này nhà mình sẽ đi Đà Lạt."],
  ["Lucy", "Wow! / How are you going to get there?", "Ôi! Nhà bạn sẽ đến đó bằng gì?"],
  ["Ben", "We're going to travel by coach.", "Nhà mình sẽ đi bằng xe khách."],
  ["Lucy", "What are you going to see?", "Bạn sẽ ngắm gì ở đó?"],
  ["Ben", "A waterfall, a lake / and lots of flowers.", "Một thác nước, một cái hồ và rất nhiều hoa."],
  ["Lucy", "It will be cold at night.", "Ban đêm trời sẽ lạnh đấy."],
  ["Ben", "Don't worry. / I'll take a warm jacket.", "Đừng lo. Mình sẽ mang áo khoác ấm."],
  ["Lucy", "Have a great trip!", "Chúc bạn đi chơi vui!"]
] },
{ id: "13", title: "School Rules", vi: "Nội quy trường", icon: "🏫", topic: "Đời sống ở trường", grammar: "must / mustn't, should", lines: [
  ["Ms Hoa", "Ben, you're late again!", "Ben, em lại đi muộn rồi!"],
  ["Ben", "I'm sorry, Ms Hoa. / I missed the bus.", "Em xin lỗi cô Hoa. Em bị lỡ xe buýt ạ."],
  ["Ms Hoa", "You must come to class on time.", "Em phải đến lớp đúng giờ."],
  ["Ben", "Yes, Ms Hoa.", "Vâng, thưa cô."],
  ["Ms Hoa", "And you mustn't use your phone in class.", "Và em không được dùng điện thoại trong lớp."],
  ["Ben", "Sorry. / I'll turn it off now.", "Em xin lỗi. Em tắt ngay đây ạ."],
  ["Ms Hoa", "You should go to bed earlier.", "Em nên đi ngủ sớm hơn."],
  ["Ben", "You're right. / I'll try tonight!", "Cô nói đúng ạ. Tối nay em sẽ cố gắng!"]
] },
{ id: "14", title: "At the Doctor's", vi: "Ở phòng khám", icon: "🩺", topic: "Cơ thể, sức khỏe, cảm xúc", grammar: "have, should/shouldn't", lines: [
  ["Doctor", "Hello, Nam. / What's the matter?", "Chào Nam. Cháu bị sao thế?"],
  ["Nam", "I have a stomach ache.", "Cháu bị đau bụng ạ."],
  ["Doctor", "What did you eat yesterday?", "Hôm qua cháu ăn gì?"],
  ["Nam", "Three burgers / and four ice creams.", "Ba cái bánh burger và bốn cây kem ạ."],
  ["Doctor", "That's too much!", "Nhiều quá!"],
  ["Nam", "What should I do?", "Cháu nên làm gì ạ?"],
  ["Doctor", "You should drink some warm water / and rest.", "Cháu nên uống ít nước ấm và nghỉ ngơi."],
  ["Nam", "OK. / Can I eat ice cream tomorrow?", "Vâng. Ngày mai cháu ăn kem được không ạ?"]
] },
{ id: "15", title: "Dad's Office", vi: "Văn phòng của bố", icon: "🏢", topic: "Văn phòng, công việc", grammar: "Whose, How often, hiện tại đơn", lines: [
  ["Ben", "Your office is so modern, Dad!", "Văn phòng của bố hiện đại quá!"],
  ["Dad", "Thank you. / This is my desk.", "Cảm ơn con. Đây là bàn làm việc của bố."],
  ["Ben", "Whose laptop is that?", "Máy tính xách tay kia là của ai ạ?"],
  ["Dad", "It's my manager's. / She's very kind.", "Của quản lý của bố. Cô ấy rất tốt bụng."],
  ["Ben", "How often do you have meetings?", "Bao lâu bố họp một lần ạ?"],
  ["Dad", "Twice a week, / in the meeting room.", "Hai lần một tuần, trong phòng họp."],
  ["Ben", "Is your job difficult?", "Công việc của bố có khó không ạ?"],
  ["Dad", "Sometimes, / but my colleagues are helpful.", "Thỉnh thoảng, nhưng đồng nghiệp của bố hay giúp đỡ."]
] },
{ id: "16", title: "Have You Ever…?", vi: "Bạn đã bao giờ…?", icon: "🌏", topic: "Địa điểm, trải nghiệm", grammar: "hiện tại hoàn thành (nâng cao)", lines: [
  ["Lucy", "Have you ever been to Ha Long Bay?", "Bạn đã bao giờ đến Vịnh Hạ Long chưa?"],
  ["Mai", "Yes, I have. / I went there last year.", "Rồi. Năm ngoái mình đã đến đó."],
  ["Lucy", "What was it like?", "Ở đó thế nào?"],
  ["Mai", "It's the most beautiful place / I've ever seen.", "Đó là nơi đẹp nhất mình từng thấy."],
  ["Lucy", "I've never seen a cave.", "Mình chưa bao giờ thấy hang động."],
  ["Mai", "There are many caves there.", "Ở đó có nhiều hang động lắm."],
  ["Lucy", "I want to go!", "Mình muốn đi!"],
  ["Mai", "Let's ask our parents!", "Mình hỏi bố mẹ đi!"]
] }
];

const TRANSLATIONS = [
{ id: "V1", title: "To be, this/that, giới từ, there is/are", items: [
  ["Mình là học sinh.", "I am a student. (I'm a pupil.)"],
  ["Mẹ mình là y tá.", "My mother is a nurse."],
  ["Đây là cái thước của mình.", "This is my ruler."],
  ["Những cái kia là bút chì của bạn ấy (cô ấy).", "Those are her pencils."],
  ["Quyển sách ở trên bàn học.", "The book is on the desk."],
  ["Con mèo ở dưới ghế sofa.", "The cat is under the sofa."],
  ["Có một cái đèn cạnh giường.", "There is a lamp next to the bed."],
  ["Có 30 học sinh trong lớp mình.", "There are thirty students in my class."],
  ["Thư viện ở đâu?", "Where is the library?"],
  ["Họ không ở trong bếp.", "They are not in the kitchen. (They aren't in the kitchen.)"]
] },
{ id: "V2", title: "Hiện tại đơn, can, like + V-ing", items: [
  ["Mình thức dậy lúc 6 giờ mỗi ngày.", "I get up at six o'clock every day."],
  ["Anh trai mình thích chơi bóng rổ.", "My brother likes playing basketball."],
  ["Cô ấy không uống cà phê.", "She doesn't drink coffee."],
  ["Bạn có thích đọc sách không?", "Do you like reading books?"],
  ["Bố mình đi làm bằng xe máy.", "My father goes to work by motorbike."],
  ["Mình biết bơi, nhưng mình không biết nấu ăn.", "I can swim, but I can't cook."],
  ["Bạn có thể nói tiếng Anh không?", "Can you speak English?"],
  ["Họ luôn ăn trưa ở căn tin.", "They always have lunch in the canteen."],
  ["Lớp học bắt đầu lúc mấy giờ?", "What time does the class start?"],
  ["Em gái mình không thích dậy sớm.", "My sister doesn't like getting up early."]
] },
{ id: "V3", title: "Hiện tại tiếp diễn, some/any, a few/a little, How many/much", items: [
  ["Mình đang làm bài tập về nhà.", "I am doing my homework."],
  ["Nhìn kìa! Con khỉ đang ăn chuối.", "Look! The monkey is eating a banana. (… is eating bananas.)"],
  ["Các bạn đang chơi ở sân trường phải không?", "Are you playing in the school yard? (… in the playground?)"],
  ["Trời không mưa bây giờ.", "It isn't raining now."],
  ["Có một ít sữa trong tủ lạnh.", "There is some milk in the fridge."],
  ["Mình không có cây bút nào.", "I don't have any pens."],
  ["Mình có một vài người bạn ở Đà Nẵng.", "I have a few friends in Da Nang."],
  ["Cho mình xin một chút đường nhé? (Can I have…)", "Can I have a little sugar, please?"],
  ["Bạn có bao nhiêu quyển sách?", "How many books do you have?"],
  ["Cái áo khoác này bao nhiêu tiền?", "How much is this jacket?"]
] },
{ id: "V4", title: "So sánh hơn, so sánh nhất", items: [
  ["Mai cao hơn Lucy.", "Mai is taller than Lucy."],
  ["Thành phố ồn ào hơn làng quê.", "The city is noisier than the village."],
  ["Quyển sách này thú vị hơn quyển kia.", "This book is more interesting than that one."],
  ["Cặp của mình nặng hơn cặp của bạn.", "My bag is heavier than your bag. (… than yours.)"],
  ["Hôm nay nóng hơn hôm qua.", "Today is hotter than yesterday."],
  ["Ben cao bằng Nam. (as … as)", "Ben is as tall as Nam."],
  ["Bố mình là người cao nhất trong gia đình.", "My father is the tallest in my family."],
  ["Đây là câu hỏi khó nhất.", "This is the most difficult question. (… the hardest question.)"],
  ["Cô ấy là học sinh giỏi nhất lớp mình.", "She is the best student in my class."],
  ["Hạ Long là một trong những nơi đẹp nhất ở Việt Nam.", "Ha Long is one of the most beautiful places in Viet Nam."]
] },
{ id: "V5", title: "Câu hỏi Wh-, How long, How far, How often", items: [
  ["Từ nhà bạn đến trường bao xa?", "How far is it from your house to school?"],
  ["Khoảng 3 ki-lô-mét.", "It's about three kilometres."],
  ["Đi xe buýt mất bao lâu?", "How long does it take by bus?"],
  ["Mất 15 phút.", "It takes fifteen minutes."],
  ["Bạn bao lâu đi bơi một lần?", "How often do you go swimming?"],
  ["Hai lần một tuần.", "Twice a week."],
  ["Cái điện thoại này là của ai?", "Whose phone is this?"],
  ["Mẹ bạn làm nghề gì?", "What does your mother do? (What is your mother's job?)"],
  ["Tại sao bạn buồn?", "Why are you sad?"],
  ["Bạn thích màu nào hơn, đỏ hay xanh dương?", "Which colour do you prefer, red or blue? (Which colour do you like more, red or blue?)"]
] },
{ id: "V6", title: "Quá khứ đơn, tương lai, must/should", items: [
  ["Hôm qua mình đã đi sở thú.", "I went to the zoo yesterday."],
  ["Mình đã nhìn thấy một con hổ to.", "I saw a big tiger."],
  ["Tối qua bạn đã làm gì?", "What did you do last night?"],
  ["Cô ấy đã không đến trường hôm thứ Hai.", "She didn't go to school on Monday."],
  ["Tuần sau mình sẽ đi thăm ông bà. (be going to)", "I'm going to visit my grandparents next week."],
  ["Mình nghĩ ngày mai trời sẽ mưa. (will)", "I think it will rain tomorrow."],
  ["Bạn phải đến lớp đúng giờ.", "You must come to class on time."],
  ["Chúng ta không được vứt rác trên đường.", "We mustn't throw rubbish on the street."],
  ["Bạn nên uống nhiều nước.", "You should drink a lot of water."],
  ["Bạn không nên đi ngủ muộn.", "You shouldn't go to bed late."]
] },
{ id: "V7", title: "Dịch đoạn văn", items: [
  ["Mình tên là Nam. Gia đình mình có bốn người. Bố mình là kỹ sư và mẹ mình là giáo viên. Mẹ là người bận rộn nhất nhà. Em gái mình nhỏ hơn mình ba tuổi. Em ấy thích vẽ. Mình yêu gia đình mình.", "My name is Nam. There are four people in my family. My father is an engineer and my mother is a teacher. My mother is the busiest person in my family. My sister is three years younger than me. She likes drawing. I love my family.", "Đoạn A: Gia đình mình"],
  ["Mùa hè năm ngoái, gia đình mình đã đi Nha Trang. Chúng mình đi bằng tàu hỏa. Bãi biển rất đẹp và nước ấm. Mình đã bơi mỗi ngày và ăn nhiều hải sản. Năm sau chúng mình sẽ đi Phú Quốc.", "Last summer, my family went to Nha Trang. We went by train. The beach was very beautiful and the water was warm. I swam every day and ate a lot of seafood. Next year, we are going to visit Phu Quoc.", "Đoạn B: Chuyến đi biển"]
] },
{ id: "E1", title: "Trường học và gia đình", items: [
  ["My classroom is on the second floor.", "Lớp học của mình ở tầng hai. (Theo cách nói của người Anh, second floor là tầng ba ở miền Bắc, lầu hai ở miền Nam.)"],
  ["There are twenty desks and a big board in the room.", "Có 20 cái bàn học và một cái bảng to trong phòng."],
  ["Our English teacher is friendly and patient.", "Giáo viên tiếng Anh của chúng mình thân thiện và kiên nhẫn."],
  ["Whose dictionary is this?", "Quyển từ điển này là của ai?"],
  ["My cousin doesn't like Maths, but he is good at Music.", "Anh họ mình không thích môn Toán, nhưng anh ấy giỏi môn Âm nhạc."],
  ["We mustn't run in the library.", "Chúng ta không được chạy trong thư viện."],
  ["She always does her homework before dinner.", "Bạn ấy (cô ấy) luôn làm bài tập về nhà trước bữa tối."],
  ["My grandparents live in a small village.", "Ông bà mình sống ở một ngôi làng nhỏ."],
  ["How many subjects do you have on Monday?", "Thứ Hai bạn có bao nhiêu môn học?"],
  ["My best friend is more hard-working than me.", "Bạn thân nhất của mình chăm chỉ hơn mình."]
] },
{ id: "E2", title: "Thành phố và địa điểm", items: [
  ["The post office is between the bank and the bakery.", "Bưu điện ở giữa ngân hàng và tiệm bánh."],
  ["Go straight ahead and turn right at the traffic lights.", "Đi thẳng rồi rẽ phải ở chỗ đèn giao thông."],
  ["This is the busiest street in the city.", "Đây là con phố nhộn nhịp nhất thành phố."],
  ["How long does it take to get to the airport?", "Đi đến sân bay mất bao lâu?"],
  ["There aren't any parks near my house.", "Không có công viên nào gần nhà mình."],
  ["The new shopping mall is more modern than the old market.", "Trung tâm mua sắm mới hiện đại hơn khu chợ cũ."],
  ["It is not far from here. You can walk.", "Nó không xa đây. Bạn có thể đi bộ."],
  ["The streets are narrow and crowded.", "Những con đường hẹp và đông đúc."],
  ["Many tourists visit this pagoda every year.", "Nhiều du khách đến thăm ngôi chùa này mỗi năm."],
  ["The countryside is quieter and more peaceful than the city.", "Vùng quê yên tĩnh và thanh bình hơn thành phố."]
] },
{ id: "E3", title: "Công việc và văn phòng", items: [
  ["My aunt works in an office.", "Cô (dì) mình làm việc ở văn phòng."],
  ["She is having a meeting with her manager now.", "Cô ấy đang họp với quản lý của mình."],
  ["The printer is broken, so he can't print the report.", "Máy in bị hỏng nên anh ấy không in được báo cáo."],
  ["A good colleague is helpful and reliable.", "Một đồng nghiệp tốt thì hay giúp đỡ và đáng tin cậy."],
  ["My father's job is tiring, but he likes it.", "Công việc của bố mình mệt, nhưng bố thích nó."],
  ["How often do you check your email?", "Bạn bao lâu kiểm tra email một lần?"],
  ["There are a few folders in the drawer.", "Có một vài bìa đựng tài liệu trong ngăn kéo."],
  ["He wants to be a pilot in the future.", "Cậu ấy muốn trở thành phi công trong tương lai."],
  ["The nurse works at night and sleeps during the day.", "Cô y tá làm việc ban đêm và ngủ ban ngày."],
  ["She is the most experienced person in the team.", "Cô ấy là người có nhiều kinh nghiệm nhất trong nhóm."]
] },
{ id: "E4", title: "Các thì và câu dài hơn", items: [
  ["What were you doing at eight o'clock last night?", "Lúc 8 giờ tối qua bạn đang làm gì?"],
  ["I was reading when my mother came home.", "Mình đang đọc sách thì mẹ về nhà."],
  ["We're going to have a party next Sunday.", "Chủ nhật tuần sau chúng mình sẽ tổ chức một bữa tiệc."],
  ["Have you ever eaten Japanese food?", "Bạn đã bao giờ ăn món Nhật chưa?"],
  ["I have lived in this house for five years.", "Mình đã sống ở ngôi nhà này được 5 năm."],
  ["If you are tired, you should take a break.", "Nếu bạn mệt, bạn nên nghỉ một lát."],
  ["She bought a new dress because it was her birthday.", "Cô ấy đã mua một chiếc váy mới vì hôm đó là sinh nhật cô ấy."],
  ["My brother will be a doctor one day.", "Một ngày nào đó anh trai (em trai) mình sẽ là bác sĩ."],
  ["It is a good idea to take an umbrella.", "Bạn nên mang theo ô (dù). / Mang theo ô là ý hay."],
  ["Travelling by plane is faster but more expensive than travelling by train.", "Đi máy bay nhanh hơn nhưng đắt hơn đi tàu hỏa."]
] },
{ id: "E5", title: "Dịch đoạn văn", items: [
  ["My school is not very big, but it is beautiful. There is a library, a computer room and a large playground. My favourite place is the library because it is the quietest place in the school. I go there three times a week. My friends like playing football, but I like reading stories.", "Trường mình không lớn lắm nhưng đẹp. Trường có một thư viện, một phòng máy tính và một sân chơi rộng. Nơi mình thích nhất là thư viện vì đó là nơi yên tĩnh nhất trường. Mình đến đó ba lần một tuần. Các bạn mình thích đá bóng, còn mình thích đọc truyện.", "Đoạn C: My School"],
  ["Yesterday it rained all day. I stayed at home with my sister. First, we made some cakes, but they were too sweet. Then we watched a funny film. In the evening, my father came home with a pizza. It was the best rainy day ever!", "Hôm qua trời mưa cả ngày. Mình ở nhà với em gái (chị gái). Đầu tiên, hai chị em làm vài cái bánh, nhưng bánh ngọt quá. Sau đó chúng mình xem một bộ phim hài. Buổi tối, bố về nhà mang theo một cái pizza. Đó là ngày mưa tuyệt nhất từ trước đến nay!", "Đoạn D: A Rainy Day"]
] }
];
