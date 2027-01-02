// Câu mẫu, từ nâng cao và chủ đề mới. File này do _soan_thao/ghep.mjs tạo.
(function () {
const parse = s => { const o = {}; let k; s.trim().split("\n").forEach(l => l[0] === "#" ? o[k = l.slice(1)] = [] : o[k].push(l.split("|"))); return o; };
// từ|câu tiếng Anh|câu tiếng Việt
const SENT = parse(`#family
father|My father drives a blue car to work.|Bố mình lái chiếc ô tô màu xanh dương đi làm.
mother|Can your mother cook chicken soup?|Mẹ bạn có biết nấu súp gà không?
parents|We visited a big zoo with our parents yesterday.|Hôm qua chúng mình đi thăm sở thú lớn cùng bố mẹ.
brother|My older brother is playing football in the garden.|Anh trai mình đang chơi đá bóng ngoài vườn.
sister|There is a pink doll for my little sister.|Có một con búp bê màu hồng dành cho em gái mình.
grandfather|My grandfather reads the newspaper every morning.|Ông mình đọc báo vào mỗi buổi sáng.
grandmother|Does your grandmother grow flowers in the garden?|Bà của bạn có trồng hoa trong vườn không?
cousin|My cousin visited us last Sunday.|Anh họ mình đã đến thăm chúng mình vào Chủ nhật trước.
baby|Look at that cute baby smiling at us!|Nhìn em bé đáng yêu đang cười với chúng mình kìa!
family|I love having dinner with my family.|Mình thích ăn tối cùng gia đình mình.
friend|They are singing a happy song with their friend.|Các bạn ấy đang hát một bài hát vui cùng người bạn của mình.
neighbour|Our neighbour gave us some sweet mangoes.|Hàng xóm đã cho chúng mình vài quả xoài ngọt.
grandparents|We visited our grandparents in the countryside last weekend.|Cuối tuần trước chúng mình đã về quê thăm ông bà.
uncle|My uncle works as a bus driver.|Chú mình làm nghề lái xe buýt.
aunt|Does your aunt live near the big lake?|Cô của bạn có sống gần hồ lớn không?
son|That kind farmer has one little son.|Bác nông dân tốt bụng đó có một cậu con trai nhỏ.
daughter|Mrs Lan is teaching her daughter to swim.|Cô Lan đang dạy con gái mình tập bơi.
husband|Her husband cooked a warm pot of soup.|Chồng cô ấy đã nấu một nồi canh nóng.
wife|The baker made a sweet cake for his wife.|Chú thợ làm bánh đã làm một chiếc bánh ngọt tặng vợ.
dad|My dad can fix my broken bicycle.|Bố mình có thể sửa chiếc xe đạp bị hỏng của mình.
mum|Is your mum reading in the living room?|Mẹ bạn đang đọc sách ở phòng khách phải không?
grandson|Grandpa gave his grandson a wooden toy boat.|Ông đã tặng cháu trai một chiếc thuyền gỗ đồ chơi.
granddaughter|Grandma is knitting a scarf for her granddaughter.|Bà đang đan một chiếc khăn quàng cho cháu gái.
twins|Those two smiling girls are twins.|Hai bạn gái đang cười kia là chị em sinh đôi đấy.
nephew|My aunt bought a bright kite for her nephew.|Cô mình đã mua một chiếc diều rực rỡ tặng cháu trai.
niece|Uncle Minh took his little niece to the zoo.|Chú Minh đã đưa cháu gái nhỏ đi sở thú.
child|Every child needs enough sleep every night.|Mỗi đứa trẻ đều cần ngủ đủ giấc mỗi đêm.
children|There are many happy children in the park.|Trong công viên có rất nhiều em nhỏ vui vẻ.
man|A tall man is carrying a heavy box.|Một người đàn ông cao lớn đang bê một chiếc thùng nặng.
woman|That friendly woman sells fresh flowers here.|Người phụ nữ thân thiện kia bán hoa tươi ở đây.
#school
school|I walk to school with my sister every morning.|Mình đi bộ đến trường cùng em gái mỗi sáng.
classroom|There are twenty wooden desks in our classroom.|Trong lớp học của chúng mình có hai mươi chiếc bàn gỗ.
teacher|Our teacher is writing new words on the board.|Cô giáo của chúng mình đang viết từ mới lên bảng.
student|Every student must wear a clean uniform.|Mỗi học sinh đều phải mặc đồng phục sạch sẽ.
book|Did you borrow this comic book yesterday?|Hôm qua bạn có mượn quyển truyện tranh này không?
pencil|Can I borrow your yellow pencil for Art?|Mình mượn chiếc bút chì màu vàng của bạn cho giờ Mĩ thuật nhé?
ruler|She drew a straight line with a ruler.|Bạn ấy đã vẽ một đường thẳng bằng thước kẻ.
school bag|My school bag feels very heavy today.|Hôm nay cặp sách của mình thấy nặng quá.
library|We can read many picture books in the library.|Chúng mình có thể đọc nhiều sách tranh trong thư viện.
homework|They finished all their homework before dinner.|Các bạn ấy đã làm xong hết bài tập về nhà trước bữa tối.
English|Do you enjoy learning English at school?|Bạn có thích học môn Tiếng Anh ở trường không?
playground|The children are running around the playground now.|Các bạn nhỏ đang chạy quanh sân chơi kìa.
notebook|I opened my clean notebook for English class.|Mình mở quyển vở sạch đẹp ra cho tiết Tiếng Anh.
pen|Can I use your blue pen today?|Hôm nay mình dùng chiếc bút mực xanh của bạn được không?
eraser|There is a white eraser inside my bag.|Có một cục tẩy màu trắng ở trong cặp của mình.
crayon|She is colouring a sunflower with a yellow crayon.|Bạn ấy đang tô màu hoa hướng dương bằng bút sáp màu vàng.
pencil case|My new pencil case has a cute bear on it.|Hộp bút mới của mình có in hình chú gấu đáng yêu.
desk|We cleaned our wooden desks after school.|Chúng mình đã lau sạch bàn học bằng gỗ sau giờ tan trường.
chair|Please push your chair under the table.|Bạn hãy đẩy ghế vào dưới gầm bàn nhé.
board|The teacher wrote three maths problems on the board.|Cô giáo đã viết ba bài toán lên bảng.
scissors|These small scissors can cut colourful paper easily.|Chiếc kéo nhỏ này có thể cắt giấy màu thật dễ dàng.
glue|We need some glue for our art project.|Chúng mình cần một ít keo dán cho bài tập mĩ thuật.
paper|He folded a sheet of white paper into a boat.|Bạn ấy đã gấp một tờ giấy trắng thành chiếc thuyền.
map|There is a large map of Vietnam on the wall.|Trên tường có treo một tấm bản đồ Việt Nam lớn.
computer|My brother is learning to type on the computer.|Em trai mình đang tập gõ chữ trên máy tính.
lesson|Did you enjoy our science lesson this morning?|Sáng nay bạn có thích bài học khoa học của chúng mình không?
Maths|I love solving fun number puzzles in Maths.|Mình rất thích giải những câu đố số vui trong môn Toán.
Science|We learn about green plants in Science.|Chúng mình học về các loài cây xanh trong môn Khoa học.
Music|Our class sings cheerful songs during Music.|Lớp chúng mình hát những bài hát vui tươi trong giờ Âm nhạc.
Art|What did you paint in Art yesterday?|Hôm qua bạn đã vẽ gì trong giờ Mĩ thuật thế?
sharpener|May I borrow your pink sharpener for a moment?|Mình mượn cái gọt bút chì màu hồng của bạn một lát nhé?
marker|She drew a bright star with a green marker.|Bạn ấy đã vẽ một ngôi sao rực rỡ bằng bút dạ xanh.
chalk|There is a box of white chalk near the board.|Có một hộp phấn trắng ở gần cái bảng.
dictionary|I check new English words in my dictionary.|Mình tra các từ tiếng Anh mới trong quyển từ điển của mình.
calculator|My older sister uses a small calculator for Maths.|Chị gái mình dùng một chiếc máy tính bỏ túi nhỏ cho môn Toán.
timetable|Look at the class timetable before packing your bag.|Hãy xem thời khóa biểu của lớp trước khi soạn cặp sách nhé.
subject|Which school subject do you like best?|Ở trường bạn thích môn học nào nhất?
Vietnamese|We read lovely poems in Vietnamese class.|Chúng mình đọc những bài thơ hay trong tiết Tiếng Việt.
History|They are learning about ancient kings in History.|Các bạn ấy đang học về các vị vua xưa trong môn Lịch sử.
Geography|We learn about big rivers around the world in Geography.|Chúng mình học về những dòng sông lớn trên thế giới trong môn Địa lí.
PE|Students wear comfortable sports shoes for PE.|Học sinh đi giày thể thao thoải mái trong giờ Thể dục.
IT|Do you like drawing pictures during IT class?|Bạn có thích vẽ tranh trong giờ Tin học không?
classmate|My classmate shared her red pencil with me.|Bạn cùng lớp đã cho mình dùng chung chiếc bút chì đỏ.
headteacher|Our headteacher spoke kindly at the morning assembly.|Cô hiệu trưởng của chúng mình đã phát biểu thật ấm áp trong giờ chào cờ.
test|I studied hard for our English test.|Mình đã học rất chăm chỉ cho bài kiểm tra Tiếng Anh.
exercise|Can you finish this short exercise before noon?|Bạn có thể làm xong bài tập ngắn này trước buổi trưa không?
break time|The children play fun games during break time.|Các bạn nhỏ chơi những trò chơi vui nhộn vào giờ ra chơi.
gym|There are ten basketballs inside our school gym.|Trong phòng thể dục của trường mình có mười quả bóng rổ.
canteen|We are eating warm noodles in the school canteen.|Chúng mình đang ăn mì nóng ở căng tin trường.
computer room|Our class walks quietly to the computer room.|Lớp chúng mình đi bộ thật trật tự tới phòng máy tính.
#animals
dog|My dog loves chasing a tennis ball.|Chú chó của mình rất thích đuổi theo quả bóng quần vợt.
cat|There is a white cat sleeping on the sofa.|Có một chú mèo trắng đang ngủ trên ghế sô-pha.
bird|A small bird sang outside my window this morning.|Sáng nay một chú chim nhỏ đã hót ngoài cửa sổ phòng mình.
fish|Can you see those orange fish in the pond?|Bạn có thấy mấy con cá màu cam dưới ao không?
rabbit|That cute rabbit is eating a fresh carrot.|Chú thỏ đáng yêu kia đang ăn một củ cà rốt tươi.
elephant|An elephant can spray water with its long trunk.|Một chú voi có thể phun nước bằng chiếc vòi dài của nó.
tiger|We saw a sleeping tiger at the zoo.|Chúng mình đã thấy một con hổ đang ngủ ở sở thú.
monkey|Look at the clever monkey climbing that tall tree!|Nhìn chú khỉ lanh lợi đang trèo lên cái cây cao kia kìa!
giraffe|Why does a giraffe have such a long neck?|Tại sao hươu cao cổ lại có cái cổ dài như vậy nhỉ?
frog|The green frog jumped onto a lily pad.|Chú ếch xanh đã nhảy lên một chiếc lá súng.
penguin|Penguins live in very cold places near the sea.|Chim cánh cụt sống ở những nơi rất lạnh gần biển.
dolphin|Dolphins can swim very fast in the ocean.|Cá heo có thể bơi rất nhanh dưới đại dương.
mouse|A tiny grey mouse ran under the cupboard.|Một chú chuột xám bé xíu đã chạy xuống dưới gầm tủ.
chicken|There are five brown chickens pecking grains outside.|Có năm con gà màu nâu đang mổ thóc ở ngoài sân.
duck|Look at those yellow ducks swimming across the pond!|Nhìn mấy chú vịt vàng đang bơi ngang qua ao kìa!
cow|That spotted cow gives fresh milk every morning.|Cô bò khoang kia cho sữa tươi vào mỗi buổi sáng.
pig|The fat pink pig is sleeping in the mud.|Chú lợn hồng béo tròn đang ngủ trong vũng bùn.
horse|A strong brown horse can gallop very fast.|Một chú ngựa nâu khỏe mạnh có thể phi nước đại rất nhanh.
sheep|Fluffy white sheep are eating grass on the hill.|Những chú cừu trắng bông đang gặm cỏ trên đồi.
goat|Can that little mountain goat climb rocky hills?|Chú dê núi nhỏ kia có thể trèo lên đồi đá không?
buffalo|A big buffalo is resting near the rice field.|Một chú trâu lớn đang nghỉ ngơi gần cánh đồng lúa.
lion|We heard a loud lion roar at the zoo.|Chúng mình đã nghe thấy tiếng sư tử gầm vang ở sở thú.
bear|That huge brown bear loves eating sweet honey.|Chú gấu nâu khổng lồ kia rất thích ăn mật ong ngọt.
zebra|Every zebra has black stripes across its white body.|Mỗi chú ngựa vằn đều có những sọc đen trên thân trắng.
crocodile|A green crocodile is lying quietly by the river.|Một con cá sấu xanh đang nằm im bên bờ sông.
snake|That long snake moves silently through the dry leaves.|Con rắn dài kia trườn lặng lẽ qua đám lá khô.
turtle|A slow sea turtle swam past our wooden boat.|Một chú rùa biển chậm rãi đã bơi ngang qua thuyền gỗ của chúng mình.
butterfly|A colourful butterfly landed softly on my hand.|Một chú bướm nhiều màu sắc đã đậu nhẹ lên tay mình.
bee|Busy yellow bees make sweet honey from flowers.|Những chú ong vàng chăm chỉ làm ra mật ngọt từ hoa.
kangaroo|A mother kangaroo carries her baby in a pouch.|Mẹ chuột túi bế em bé của mình trong chiếc túi trước bụng.
#colours
red|I picked a shiny red apple from the basket.|Mình đã chọn một quả táo đỏ bóng từ trong giỏ.
blue|The sky looks bright blue after the rain.|Bầu trời trông xanh trong sau cơn mưa.
green|There are many green leaves on the mango tree.|Có rất nhiều lá xanh trên cây xoài.
yellow|My mum bought a bunch of yellow bananas.|Mẹ mình đã mua một nải chuối vàng.
purple|She is wearing a pretty purple hat today.|Hôm nay bạn ấy đội một chiếc mũ màu tím rất xinh.
pink|Do you like this soft pink blanket?|Bạn có thích chiếc chăn mềm màu hồng này không?
colour|What is your favourite colour in the world?|Màu sắc yêu thích nhất trên đời của bạn là gì?
rainbow|We saw a bright rainbow over the hills.|Chúng mình đã thấy một chiếc cầu vồng rực rỡ trên những ngọn đồi.
circle|I drew a big circle in my notebook.|Mình đã vẽ một hình tròn lớn vào vở của mình.
square|A chessboard has sixty-four little squares on it.|Một bàn cờ vua có sáu mươi tư ô vuông nhỏ.
triangle|How many sides does a triangle have?|Một hình tam giác có mấy cạnh vậy?
star|I cut a gold star out of paper.|Mình đã cắt một hình ngôi sao màu vàng kim từ giấy.
orange|I painted a bright orange sun in the sky.|Mình đã vẽ một ông mặt trời màu cam rực rỡ trên bầu trời.
brown|My puppy has soft brown fur on its ears.|Chú cún của mình có bộ lông màu nâu mềm mượt trên tai.
black|He is wearing shiny black shoes for school.|Bạn ấy đang đi đôi giày màu đen bóng loáng đến trường.
white|There are fluffy white clouds floating above us.|Có những đám mây màu trắng xốp đang trôi phía trên chúng mình.
grey|A big grey elephant walked slowly past the trees.|Một chú voi lớn màu xám đã bước chậm rãi ngang qua hàng cây.
gold|Our team won a shiny gold medal yesterday.|Hôm qua đội chúng mình đã giành được một huy chương màu vàng kim sáng loáng.
silver|My mum gave me a tiny silver bell.|Mẹ đã tặng mình một chiếc chuông nhỏ màu bạc.
dark|Do you like this dark blue raincoat?|Bạn có thích chiếc áo mưa màu xanh đậm này không?
light|She painted her bedroom walls light green.|Bạn ấy đã sơn tường phòng ngủ màu xanh lá nhạt.
rectangle|Our classroom door has the shape of a rectangle.|Cánh cửa lớp học của chúng mình có dạng hình chữ nhật.
heart|I cut a red paper heart for my mum.|Mình đã cắt một hình trái tim bằng giấy màu đỏ tặng mẹ.
oval|A chicken egg looks like a smooth white oval.|Một quả trứng gà trông giống một hình bầu dục màu trắng nhẵn mịn.
diamond|We made a colourful kite shaped like a diamond.|Chúng mình đã làm một chiếc diều nhiều màu có hình thoi.
cube|This bright plastic cube has six flat sides.|Khối hình lập phương bằng nhựa sáng màu này có sáu mặt phẳng.
line|Can you draw a neat straight line here?|Bạn có thể vẽ một đường thẳng ngay ngắn ở đây không?
shape|What shape is that shiny brass mirror?|Chiếc gương đồng sáng bóng kia có hình dạng gì vậy?
big|We saw a big whale swimming in the sea.|Chúng mình đã thấy một chú cá voi lớn đang bơi ngoài biển.
small|A small yellow bird is building its nest.|Một chú chim vàng nhỏ bé đang làm tổ.
#numbers
one|There is only one biscuit left on the plate.|Trên đĩa chỉ còn đúng một chiếc bánh quy thôi.
three|My cat had three tiny kittens last month.|Tháng trước mèo nhà mình sinh được ba chú mèo con bé xíu.
five|I can count to five in English.|Mình có thể đếm đến năm bằng tiếng Anh.
seven|There are seven days in every week.|Mỗi tuần đều có bảy ngày.
ten|We need ten paper cups for the party.|Chúng mình cần mười chiếc cốc giấy cho bữa tiệc.
twelve|A clock shows twelve numbers around its face.|Một chiếc đồng hồ có mười hai con số quanh mặt.
fifteen|Our break time lasts fifteen minutes every morning.|Giờ ra chơi của chúng mình kéo dài mười lăm phút mỗi sáng.
twenty|Can you jump twenty times without stopping?|Bạn có thể nhảy bật hai mươi cái không nghỉ không?
fifty|This storybook has fifty colourful pages inside.|Quyển truyện này có năm mươi trang đầy màu sắc ở bên trong.
one hundred|She scored one hundred points in the game.|Bạn ấy đã ghi được một trăm điểm trong trò chơi.
first|Who won the first prize at the race?|Ai đã giành giải nhất trong cuộc đua vậy?
second|My classroom is on the second floor.|Lớp học của mình nằm ở tầng hai.
two|Every bicycle has two round rubber wheels.|Mỗi chiếc xe đạp đều có hai bánh xe cao su tròn.
four|There are four colourful seasons in a year.|Một năm có bốn mùa đầy màu sắc.
six|Every ant has six tiny legs for walking.|Mỗi chú kiến đều có sáu chiếc chân nhỏ xíu để bò.
eight|A garden spider has eight thin legs.|Một con nhện ngoài vườn có tám chiếc chân mảnh.
nine|Our school library opens at nine o'clock.|Thư viện trường mình mở cửa lúc chín giờ.
eleven|A football team has eleven players on the pitch.|Một đội bóng đá có mười một cầu thủ trên sân.
thirteen|My cousin turned thirteen years old last week.|Tuần trước anh họ mình đã tròn mười ba tuổi.
fourteen|There are fourteen days in two full weeks.|Hai tuần trọn vẹn có mười bốn ngày.
sixteen|I counted sixteen pretty shells on the sand.|Mình đã đếm được mười sáu vỏ ốc xinh xắn trên bãi cát.
seventeen|We planted seventeen small flower pots at school.|Chúng mình đã trồng mười bảy chậu hoa nhỏ ở trường.
eighteen|My older brother is eighteen years old today.|Hôm nay anh trai mình tròn mười tám tuổi.
nineteen|She picked nineteen ripe cherries from the basket.|Bạn ấy đã nhặt mười chín quả anh đào chín từ trong giỏ.
thirty|April always has thirty days every year.|Năm nào tháng Tư cũng có ba mươi ngày.
forty|There are forty pupils sitting in this hall.|Có bốn mươi bạn học sinh đang ngồi trong hội trường này.
sixty|One full hour has sixty minutes.|Một giờ trọn vẹn có sáu mươi phút.
seventy|My grandfather turned seventy years old last month.|Tháng trước ông mình đã tròn bảy mươi tuổi.
eighty|This picture book costs eighty thousand dong.|Quyển sách tranh này có giá tám mươi nghìn đồng.
ninety|Can you count by tens up to ninety?|Bạn có thể đếm cách mười cho đến chín mươi không?
#food
rice|We eat hot rice with fish for dinner.|Chúng mình ăn cơm nóng với cá vào bữa tối.
bread|My dad bought fresh bread from the bakery.|Bố mình đã mua bánh mì tươi ở tiệm bánh.
noodles|Would you like a warm bowl of noodles?|Bạn có muốn ăn một bát mì nóng hổi không?
egg|Mum is frying an egg in the kitchen.|Mẹ đang rán trứng ở trong bếp.
soup|This vegetable soup smells really wonderful!|Món canh rau này thơm tuyệt vời luôn!
cake|They baked a chocolate cake for her birthday.|Các bạn ấy đã nướng một chiếc bánh sô-cô-la cho sinh nhật bạn ấy.
biscuit|Can I have one crunchy biscuit after lunch?|Sau bữa trưa mình ăn một chiếc bánh quy giòn nhé?
ice cream|Children love eating cold ice cream in summer.|Trẻ con rất thích ăn kem mát lạnh vào mùa hè.
water|Remember to drink enough clean water every day.|Hãy nhớ uống đủ nước sạch mỗi ngày nhé.
milk|I drink a glass of warm milk before bed.|Mình uống một cốc sữa ấm trước khi đi ngủ.
breakfast|What did you eat for breakfast today?|Hôm nay bạn đã ăn gì vào bữa sáng vậy?
hungry|I feel very hungry after swimming class.|Mình thấy rất đói bụng sau giờ học bơi.
beef|My mum is cooking tender beef stew tonight.|Tối nay mẹ mình đang nấu món bò hầm mềm ngon.
pork|Grandma bought fresh pork at the morning market.|Bà đã mua thịt lợn tươi ở chợ sáng.
shrimp|We ate grilled shrimp near the sunny beach.|Chúng mình đã ăn tôm nướng ở gần bãi biển đầy nắng.
sweets|Eating too many sweets is bad for teeth.|Ăn quá nhiều kẹo không tốt cho răng đâu nhé.
chocolate|Would you like a cup of hot chocolate?|Bạn có muốn uống một cốc sô-cô-la nóng không?
pizza|Our family ordered a warm cheese pizza together.|Gia đình mình đã cùng gọi một chiếc bánh pi-za phô mai nóng hổi.
hamburger|He is eating a big hamburger with lettuce.|Bạn ấy đang ăn một chiếc bánh hăm-bơ-gơ lớn kẹp rau xà lách.
chips|We shared a plate of hot crispy chips.|Chúng mình đã cùng ăn một đĩa khoai tây chiên nóng giòn.
sandwich|I packed an egg sandwich for our picnic.|Mình đã chuẩn bị một chiếc bánh mì kẹp trứng cho buổi dã ngoại.
cheese|There is some yellow cheese in the fridge.|Trong tủ lạnh có một ít phô mai màu vàng.
salt|Dad added a pinch of salt to the soup.|Bố đã thêm một nhúm muối vào nồi canh.
sugar|Do you put white sugar in your lemonade?|Bạn có cho đường trắng vào nước chanh của mình không?
juice|I love drinking cold orange juice after running.|Mình rất thích uống nước ép cam mát lạnh sau khi chạy bộ.
tea|My grandfather drinks warm green tea every afternoon.|Ông mình uống trà xanh ấm vào mỗi buổi chiều.
coffee|The smell of fresh coffee fills the kitchen.|Mùi cà phê thơm lừng lan tỏa khắp gian bếp.
lunch|What are we having for lunch today?|Hôm nay chúng mình ăn món gì cho bữa trưa thế?
dinner|Our whole family eats dinner together at seven.|Cả gia đình mình cùng ăn bữa tối lúc bảy giờ.
thirsty|I feel really thirsty after playing football.|Mình thấy rất khát nước sau khi chơi đá bóng.
#fruits
apple|She sliced a sweet apple for her snack.|Bạn ấy đã cắt một quả táo ngọt để ăn nhẹ.
banana|A monkey is peeling a ripe banana now.|Một chú khỉ đang bóc một quả chuối chín kìa.
grapes|There are some purple grapes in the fridge.|Trong tủ lạnh có một ít nho tím.
mango|My aunt grows sweet mangoes in her garden.|Cô mình trồng những quả xoài ngọt trong vườn.
watermelon|We shared a juicy watermelon on the beach.|Chúng mình đã cùng ăn một quả dưa hấu mọng nước trên bãi biển.
strawberry|Do you want fresh strawberries on your cake?|Bạn có muốn thêm dâu tây tươi lên bánh không?
coconut|I drank cool coconut water on our trip.|Mình đã uống nước dừa mát lạnh trong chuyến đi của chúng mình.
carrot|Can you wash these two carrots for me?|Bạn rửa giúp mình hai củ cà rốt này được không?
tomato|My mum puts red tomatoes in the salad.|Mẹ mình cho cà chua đỏ vào món rau trộn.
potato|They are boiling potatoes for dinner right now.|Các bạn ấy đang luộc khoai tây cho bữa tối ngay lúc này.
corn|I love eating grilled corn in winter.|Mình rất thích ăn ngô nướng vào mùa đông.
pumpkin|That farmer grew a huge pumpkin this autumn.|Mùa thu này bác nông dân ấy trồng được một quả bí ngô khổng lồ.
pineapple|A ripe yellow pineapple smells wonderfully sweet.|Một quả dứa chín vàng có mùi thơm ngọt tuyệt vời.
lemon|She squeezed a sour yellow lemon into water.|Bạn ấy đã vắt một quả chanh vàng chua vào nước.
pear|There is a crunchy green pear in my lunchbox.|Trong hộp cơm trưa của mình có một quả lê xanh giòn.
peach|This soft pink peach tastes really juicy!|Quả đào màu hồng mềm này mọng nước và ngon thật đấy!
cherry|Mum put a bright red cherry on my cake.|Mẹ đã đặt một quả anh đào đỏ tươi lên chiếc bánh của mình.
papaya|Our garden has two tall papaya trees.|Vườn nhà mình có hai cây đu đủ cao.
kiwi|A green kiwi has tiny black seeds inside.|Một quả kiwi xanh có những hạt đen bé xíu bên trong.
avocado|My sister loves drinking creamy avocado smoothies.|Chị gái mình rất thích uống sinh tố bơ béo ngậy.
melon|Dad sliced a cool sweet melon after dinner.|Bố đã bổ một quả dưa lưới ngọt mát sau bữa tối.
cabbage|Grandma is chopping fresh green cabbage for soup.|Bà đang thái bắp cải xanh tươi để nấu canh.
cucumber|I like eating crisp cucumber slices with rice.|Mình thích ăn những lát dưa chuột giòn cùng cơm.
onion|Chopping a big onion sometimes makes people cry.|Thái một củ hành tây lớn đôi khi khiến mọi người chảy nước mắt.
garlic|We add crushed garlic to fried morning glory.|Chúng mình thêm tỏi giã vào món rau muống xào.
broccoli|Steamed broccoli looks like tiny green trees.|Súp lơ xanh hấp trông giống như những cái cây xanh bé xíu.
pepper|Does this vegetable salad have crunchy red pepper?|Món rau trộn này có ớt chuông đỏ giòn không?
mushroom|White mushrooms grew quickly after the warm rain.|Những cây nấm trắng mọc lên thật nhanh sau cơn mưa ấm.
beans|We planted three green beans in a cup.|Chúng mình đã trồng ba hạt đậu xanh trong một chiếc cốc.
peas|Little round green peas rolled across my plate.|Mấy hạt đậu Hà Lan xanh tròn nhỏ lăn khắp đĩa của mình.
#body
head|Put this helmet on your head before cycling.|Hãy đội mũ bảo hiểm lên đầu trước khi đạp xe nhé.
hair|My little sister has very long black hair.|Em gái mình có mái tóc đen rất dài.
eye|She closed her eyes to make a wish.|Bạn ấy nhắm mắt lại để ước một điều ước.
ear|A rabbit has two long ears.|Một chú thỏ có hai cái tai dài.
nose|That funny clown has a bright red nose.|Chú hề vui tính kia có chiếc mũi đỏ rực.
mouth|The dentist asked me to open my mouth.|Nha sĩ bảo mình há miệng ra.
teeth|We brush our teeth twice every day.|Chúng mình đánh răng hai lần mỗi ngày.
hand|Wash your hands with soap before eating.|Hãy rửa tay bằng xà phòng trước khi ăn nhé.
leg|He hurt his left leg during the match.|Bạn ấy bị đau chân trái trong trận đấu.
feet|My feet feel cold without warm socks.|Chân mình thấy lạnh khi không đi tất ấm.
headache|Mum stayed in bed with a bad headache.|Mẹ phải nằm nghỉ trên giường vì bị đau đầu nặng.
fever|Does the little boy have a high fever?|Cậu bé có bị sốt cao không?
face|I wash my face with cool water every morning.|Mình rửa mặt bằng nước mát mỗi buổi sáng.
tooth|My little brother lost a baby tooth yesterday.|Hôm qua em trai mình bị rụng một chiếc răng sữa.
tongue|A cute puppy licked my hand with its tongue.|Một chú cún đáng yêu đã liếm tay mình bằng cái lưỡi của nó.
neck|Wear a warm wool scarf around your neck.|Hãy quàng một chiếc khăn len ấm quanh cổ nhé.
shoulder|He carried his heavy backpack on one shoulder.|Bạn ấy đeo chiếc ba lô nặng trên một bên vai.
arm|Stretch both arms high up towards the sky.|Hãy vươn cao cả hai cánh tay lên bầu trời nhé.
finger|We have ten fingers on our two hands.|Chúng mình có mười ngón tay trên hai bàn tay.
foot|She tapped her right foot to the lively music.|Bạn ấy gõ nhịp bàn chân phải theo điệu nhạc sôi động.
toe|I wiggled my toes in the warm beach sand.|Mình ngoe nguẩy mấy ngón chân trong bãi cát biển ấm áp.
knee|He scraped his left knee while riding fast.|Bạn ấy bị trầy đầu gối trái khi đạp xe nhanh.
stomach|My stomach always rumbles loudly before lunch.|Cái bụng của mình lúc nào cũng kêu ọc ọc trước bữa trưa.
body|Daily exercise keeps your whole body healthy.|Tập thể dục hằng ngày giúp toàn bộ cơ thể bạn khỏe mạnh.
toothache|The boy visited the dentist for his toothache.|Cậu bé đã đi khám nha sĩ vì bị đau răng.
stomachache|She rested quietly because of a mild stomachache.|Bạn ấy nằm nghỉ yên tĩnh vì bị đau bụng nhẹ.
cold|Drink warm ginger tea when you catch a cold.|Hãy uống trà gừng ấm khi bạn bị cảm lạnh nhé.
tired|My legs feel tired after climbing the hill.|Đôi chân mình thấy mệt mỏi sau khi leo đồi.
happy|Our puppy looks happy whenever we come home.|Chú cún nhà mình trông rất vui vẻ mỗi khi chúng mình về nhà.
sad|Do not feel sad about losing one game.|Đừng buồn vì thua một ván chơi nhé.
#feelings
happy|I feel so happy on my birthday!|Vào ngày sinh nhật mình thấy vui ơi là vui!
sad|Why does that little girl look so sad?|Tại sao cô bé kia trông buồn thế nhỉ?
angry|Our dog never gets angry with children.|Chú chó nhà mình chẳng bao giờ tức giận với trẻ con cả.
scared|My brother was scared of the loud thunder.|Em trai mình đã sợ tiếng sấm nổ to.
excited|We are very excited about the school trip!|Chúng mình đang rất hào hứng với chuyến dã ngoại của trường!
tired|They felt tired after playing football all afternoon.|Các bạn ấy thấy mệt sau khi đá bóng suốt cả buổi chiều.
sleepy|Are you feeling sleepy already?|Bạn đã thấy buồn ngủ rồi sao?
surprised|She was surprised by the lovely birthday gift.|Bạn ấy đã rất ngạc nhiên trước món quà sinh nhật xinh xắn.
proud|My parents are proud of my good marks.|Bố mẹ mình rất tự hào về điểm số tốt của mình.
friendly|Everyone in our new neighbourhood is very friendly.|Mọi người trong khu phố mới của chúng mình đều rất thân thiện.
kind|That kind lady helped me find my cat.|Cô tốt bụng đó đã giúp mình tìm lại chú mèo.
brave|Firefighters are brave people who save lives.|Lính cứu hỏa là những người dũng cảm cứu giúp mọi người.
bored|He felt bored waiting indoors during the rain.|Bạn ấy thấy chán khi phải chờ trong nhà lúc trời mưa.
worried|My mum looked worried when I arrived late.|Mẹ mình trông rất lo lắng khi mình về muộn.
nervous|I felt a bit nervous before the singing contest.|Mình cảm thấy hơi hồi hộp trước cuộc thi hát.
shy|That shy kitten hid behind the wooden chair.|Chú mèo con nhút nhát kia trốn sau chiếc ghế gỗ.
calm|Take a deep breath to stay calm.|Hãy hít thở thật sâu để giữ bình tĩnh nhé.
relaxed|We felt completely relaxed listening to gentle music.|Chúng mình thấy hoàn toàn thư giãn khi nghe nhạc êm dịu.
lonely|The new pupil never feels lonely in our class.|Bạn học sinh mới không bao giờ thấy cô đơn trong lớp mình.
upset|She was upset because her paper kite tore.|Bạn ấy buồn bực vì con diều giấy của mình bị rách.
confused|The little boy looked confused by the difficult riddle.|Cậu bé trông bối rối trước câu đố khó.
embarrassed|He felt embarrassed after tripping on the rug.|Bạn ấy thấy xấu hổ sau khi vấp vào tấm thảm.
jealous|Good friends do not feel jealous of each other.|Bạn bè tốt không ghen tị với nhau đâu.
funny|Grandpa told us a really funny story tonight.|Tối nay ông đã kể cho chúng mình một câu chuyện thật hài hước.
cheerful|Our postman always greets everyone with a cheerful smile.|Chú đưa thư lúc nào cũng chào mọi người bằng nụ cười vui tươi.
grumpy|My brother gets grumpy without an afternoon nap.|Em trai mình hay cáu kỉnh nếu không ngủ trưa.
fine|I am feeling fine after resting all morning.|Mình thấy khỏe hẳn rồi sau khi nghỉ ngơi cả buổi sáng.
great|We had a great picnic beside the lake!|Chúng mình đã có một buổi dã ngoại tuyệt vời bên bờ hồ!
love|Children feel safe when surrounded by family love.|Trẻ nhỏ thấy an toàn khi sống trong tình yêu thương của gia đình.
feeling|Sharing your feelings with parents is always helpful.|Chia sẻ cảm xúc của bạn với bố mẹ lúc nào cũng có ích.
#clothes
shirt|My brother is ironing his white shirt now.|Anh trai mình đang là chiếc áo sơ mi trắng.
T-shirt|I like wearing a cool T-shirt in summer.|Mình thích mặc một chiếc áo phông mát mẻ vào mùa hè.
dress|She wore a yellow dress to the party.|Bạn ấy đã mặc một chiếc váy vàng đến bữa tiệc.
trousers|These blue trousers are too long for me.|Chiếc quần dài màu xanh này quá dài so với mình.
jacket|Can you zip up your warm winter jacket?|Bạn kéo khóa chiếc áo khoác mùa đông ấm áp lên được không?
hat|Wear a sun hat on the beach today.|Hôm nay nhớ đội mũ che nắng khi ra bãi biển nhé.
shoes|There are two pairs of shoes near the door.|Có hai đôi giày để ở gần cửa.
socks|Where did I put my clean socks?|Mình đã để đôi tất sạch ở đâu rồi nhỉ?
scarf|Grandma knitted a woollen scarf for me.|Bà đã đan cho mình một chiếc khăn len quàng cổ.
uniform|We wear our school uniform from Monday to Friday.|Chúng mình mặc đồng phục trường từ thứ Hai đến thứ Sáu.
raincoat|Put on your raincoat before going outside.|Hãy mặc áo mưa vào trước khi ra ngoài nhé.
umbrella|My mum carries a small umbrella in her bag.|Mẹ mình luôn mang theo một chiếc ô nhỏ trong túi xách.
skirt|My little sister is wearing a pink pleated skirt.|Em gái mình đang mặc một chiếc chân váy xếp ly màu hồng.
jeans|These dark blue jeans have two deep pockets.|Chiếc quần bò màu xanh đậm này có hai túi sâu.
shorts|I wear light cotton shorts on hot summer days.|Mình mặc quần đùi vải bông mát vào những ngày hè nóng.
coat|Put on your thick wool coat before going outside.|Hãy mặc chiếc áo choàng len dày của bạn trước khi ra ngoài nhé.
sweater|Grandma knitted a cosy red sweater for me.|Bà đã đan tặng mình một chiếc áo len đỏ ấm áp.
cap|Does your brother wear a cap in the sun?|Anh trai bạn có đội mũ lưỡi trai khi trời nắng không?
boots|Yellow rubber boots keep feet dry in the rain.|Đôi ủng cao su màu vàng giữ cho chân khô ráo khi trời mưa.
sandals|We wore comfortable brown sandals to the beach.|Chúng mình đã đi những đôi dép quai hậu màu nâu thật thoải mái ra biển.
gloves|There are two warm gloves in my coat pocket.|Trong túi áo choàng của mình có một đôi găng tay ấm.
pyjamas|He changes into clean striped pyjamas before sleeping.|Bạn ấy thay bộ đồ ngủ kẻ sọc sạch sẽ trước khi đi ngủ.
swimsuit|She packed her bright blue swimsuit for swimming class.|Bạn ấy đã cất bộ đồ bơi màu xanh dương rực rỡ cho giờ học bơi.
glasses|My grandfather wears reading glasses for the newspaper.|Ông mình đeo kính mắt khi đọc báo.
bag|Mum carries a soft leather bag to work.|Mẹ xách một chiếc túi xách bằng da mềm đi làm.
watch|Look at my new watch to see the time!|Nhìn chiếc đồng hồ đeo tay mới của mình để xem giờ kìa!
belt|Dad fastened a neat black belt around his trousers.|Bố thắt một chiếc thắt lưng màu đen gọn gàng quanh quần dài.
button|A tiny white button fell off my school shirt.|Một chiếc cúc áo màu trắng bé xíu bị rơi khỏi áo đi học của mình.
pocket|I found a shiny coin inside my jacket pocket.|Mình tìm thấy một đồng xu sáng bóng trong túi áo khoác của mình.
wear|Students wear neat white shirts on Monday mornings.|Học sinh mặc áo sơ mi trắng gọn gàng vào sáng thứ Hai.
#house
house|Our family lives in a cosy yellow house.|Gia đình mình sống trong một ngôi nhà màu vàng ấm cúng.
living room|We are watching a cartoon in the living room.|Chúng mình đang xem phim hoạt hình ở phòng khách.
bedroom|My bedroom has a desk near the window.|Phòng ngủ của mình có một chiếc bàn học gần cửa sổ.
kitchen|Dad is making pancakes in the kitchen now.|Bố đang làm bánh kếp ở trong bếp kìa.
bathroom|Is there a clean towel in the bathroom?|Trong phòng tắm có khăn mặt sạch không?
garden|They planted three rose bushes in the garden.|Các bạn ấy đã trồng ba bụi hoa hồng trong vườn.
window|We opened the bedroom window for fresh air.|Chúng mình đã mở cửa sổ phòng ngủ cho thoáng khí.
bed|I always make my bed in the morning.|Mình luôn dọn giường vào buổi sáng.
sofa|My grandfather took a nap on the soft sofa.|Ông mình đã chợp mắt một lát trên chiếc ghế sô-pha êm ái.
table|There is a vase of flowers on the table.|Có một lọ hoa đặt trên mặt bàn.
fridge|Can you get some cold milk from the fridge?|Bạn lấy một ít sữa lạnh trong tủ lạnh giúp mình nhé?
clock|The round clock on the wall stopped working.|Chiếc đồng hồ tròn treo trên tường đã ngừng chạy rồi.
room|Sunlight shines brightly into my tidy room every morning.|Ánh nắng chiếu rực rỡ vào căn phòng gọn gàng của mình mỗi sáng.
door|Please close the wooden front door gently.|Bạn hãy khép nhẹ cánh cửa gỗ phía trước nhé.
wall|We hung colourful paper lanterns along the wall.|Chúng mình đã treo những chiếc đèn lồng giấy nhiều màu dọc bức tường.
floor|My brother is sweeping the kitchen floor right now.|Em trai mình đang quét sàn nhà bếp ngay lúc này.
roof|Two grey pigeons are resting on the red roof.|Hai chú chim bồ câu xám đang đậu nghỉ trên mái nhà đỏ.
stairs|Walk carefully down the steep wooden stairs.|Hãy bước cẩn thận xuống cầu thang gỗ dốc nhé.
lamp|I always switch on my desk lamp before reading.|Mình luôn bật đèn bàn lên trước khi đọc sách.
television|Our family watched a nature film on television yesterday.|Hôm qua gia đình mình đã xem một bộ phim về thiên nhiên trên ti vi.
cooker|Grandma is heating soup on the clean cooker.|Bà đang hâm nóng canh trên chiếc bếp nấu sạch sẽ.
sink|There are three empty bowls in the kitchen sink.|Có ba chiếc bát trống ở trong bồn rửa bếp.
bath|My little sister loves playing with ducks in the bath.|Em gái mình rất thích chơi với vịt đồ chơi trong bồn tắm.
mirror|She smiled happily at herself in the big mirror.|Bạn ấy mỉm cười thật tươi trước chiếc gương lớn.
wardrobe|I hang my clean school uniforms inside the wardrobe.|Mình treo những bộ đồng phục đi học sạch sẽ vào trong tủ quần áo.
picture|Did you paint that lovely mountain picture yourself?|Bạn tự vẽ bức tranh ngọn núi xinh đẹp kia đấy à?
fan|Can you turn on the ceiling fan for us?|Bạn bật giúp chúng mình chiếc quạt trần lên được không?
bookshelf|There are many comic books on my wooden bookshelf.|Trên chiếc giá sách gỗ của mình có rất nhiều truyện tranh.
cupboard|Mum keeps clean ceramic plates inside that white cupboard.|Mẹ cất những chiếc đĩa sứ sạch trong chiếc tủ đựng đồ màu trắng kia.
flat|Our aunt lives in a cosy flat downtown.|Cô của chúng mình sống trong một căn hộ ấm cúng ở trung tâm thành phố.
#jobs
doctor|The kind doctor checked my little brother carefully.|Bác sĩ tốt bụng đã khám cho em trai mình rất cẩn thận.
nurse|A friendly nurse gave me a bandage.|Một cô y tá thân thiện đã dán băng cá nhân cho mình.
farmer|Farmers work hard in the green rice fields.|Các bác nông dân làm việc vất vả trên những cánh đồng lúa xanh.
driver|Our bus driver always greets us with a smile.|Bác tài xế xe buýt luôn chào chúng mình bằng một nụ cười.
cook|My uncle works as a cook in a hotel.|Chú mình làm đầu bếp ở một khách sạn.
police officer|That police officer is helping children cross the road.|Chú cảnh sát kia đang giúp các bạn nhỏ sang đường.
firefighter|Firefighters rushed to stop the big fire.|Các chú lính cứu hỏa đã nhanh chóng đến dập tắt đám cháy lớn.
pilot|Would you like to become a pilot someday?|Sau này bạn có muốn trở thành phi công không?
singer|She wants to be a famous singer.|Bạn ấy muốn trở thành một ca sĩ nổi tiếng.
artist|That talented artist painted a picture of the sea.|Người họa sĩ tài năng đó đã vẽ một bức tranh về biển.
engineer|My aunt is an engineer who designs bridges.|Cô mình là kỹ sư chuyên thiết kế những cây cầu.
dentist|I visit the dentist twice a year.|Mình đi khám nha sĩ hai lần mỗi năm.
worker|That factory worker checks every wooden toy carefully.|Cô công nhân nhà máy đó kiểm tra từng món đồ chơi gỗ thật cẩn thận.
dancer|The graceful dancer twirled across the bright stage.|Vũ công duyên dáng xoay người trên sân khấu rực rỡ.
writer|That famous writer creates exciting stories for children.|Nhà văn nổi tiếng đó sáng tác những câu chuyện hấp dẫn cho thiếu nhi.
vet|A gentle vet looked after our sick puppy yesterday.|Hôm qua một bác sĩ thú y hiền hậu đã chăm sóc chú cún bị ốm của nhà mình.
astronaut|An astronaut floats lightly inside a space station.|Một phi hành gia bay lơ lửng nhẹ nhàng bên trong trạm vũ trụ.
scientist|That clever scientist studies tiny sea creatures.|Nhà khoa học thông minh đó nghiên cứu những sinh vật biển bé xíu.
footballer|The young footballer kicked the ball into the net.|Cầu thủ bóng đá trẻ tuổi đã sút quả bóng vào lưới.
shop assistant|A helpful shop assistant found my shoe size quickly.|Một cô nhân viên bán hàng nhiệt tình đã tìm cỡ giày cho mình thật nhanh.
postman|The friendly postman delivered a letter this morning.|Sáng nay chú đưa thư thân thiện đã mang đến một lá thư.
builder|Two strong builders are putting bricks on the wall.|Hai chú thợ xây khỏe mạnh đang xếp gạch lên bức tường.
fisherman|The early fisherman sailed out before sunrise.|Bác ngư dân dậy sớm đã ra khơi trước lúc mặt trời mọc.
mechanic|My uncle is a skilled car mechanic.|Chú mình là một người thợ sửa máy ô tô lành nghề.
office worker|Every office worker in that building uses a computer.|Mọi nhân viên văn phòng trong tòa nhà kia đều dùng máy tính.
musician|A talented musician played lovely piano melodies tonight.|Tối nay một nhạc sĩ tài năng đã chơi những giai điệu đàn pi-a-nô du dương.
reporter|The television reporter interviewed our smiling school team.|Cô phóng viên truyền hình đã phỏng vấn đội tuyển trường mình đang mỉm cười.
waiter|A polite waiter brought warm soup to our table.|Một anh phục vụ lịch sự đã mang canh nóng đến bàn của chúng mình.
baker|The village baker wakes up before dawn every day.|Bác thợ làm bánh trong làng thức dậy trước bình minh mỗi ngày.
job|What dream job would you like in the future?|Trong tương lai bạn muốn làm nghề nghiệp mơ ước nào?
#weather
weather|What is the weather like in Hanoi today?|Thời tiết ở Hà Nội hôm nay thế nào nhỉ?
sunny|It is a sunny day for a picnic!|Hôm nay là một ngày có nắng thật đẹp để đi dã ngoại!
rainy|We stayed indoors on a rainy afternoon.|Chúng mình ở trong nhà vào một buổi chiều có mưa.
windy|It gets very windy near the sea.|Ở gần biển trời thường có gió rất mạnh.
snowy|Children build snowmen on snowy winter days.|Trẻ em thường đắp người tuyết vào những ngày mùa đông có tuyết.
hot|The weather feels very hot in July.|Thời tiết vào tháng Bảy nóng lắm.
cold|Wear thick gloves on cold winter mornings.|Hãy đeo găng tay dày vào những buổi sáng mùa đông lạnh giá nhé.
warm|We sat by the warm fire last night.|Tối qua chúng mình ngồi bên bếp lửa ấm áp.
sun|The sun rises in the east every morning.|Mặt trời mọc ở hướng đông mỗi buổi sáng.
cloud|Look at that fluffy white cloud above us!|Nhìn đám mây trắng bông xốp ở phía trên chúng mình kìa!
spring|Many colourful flowers bloom in spring.|Rất nhiều loài hoa rực rỡ nở rộ vào mùa xuân.
summer|We always go swimming in summer.|Chúng mình luôn đi bơi vào mùa hè.
cloudy|The afternoon sky looks quite cloudy today.|Bầu trời buổi chiều hôm nay trông khá nhiều mây.
stormy|Fishing boats stay safely in the harbour during stormy weather.|Tàu đánh cá ở yên an toàn trong bến cảng khi thời tiết có bão.
foggy|Drivers turn on their headlights on foggy mornings.|Các bác tài xế bật đèn pha vào những buổi sáng có sương mù.
cool|A gentle breeze makes the evening feel cool.|Một làn gió nhẹ khiến buổi tối thật mát mẻ.
rain|Soft summer rain watered all the garden flowers.|Cơn mưa mùa hè dịu nhẹ đã tưới mát tất cả hoa trong vườn.
wind|Strong wind lifted our colourful kites high up.|Gió mạnh đã nâng những con diều nhiều màu của chúng mình bay lên cao.
snow|Thick white snow covers high mountains in winter.|Tuyết trắng dày phủ kín những ngọn núi cao vào mùa đông.
sky|Look at the pink clouds across the evening sky!|Nhìn những đám mây màu hồng trên bầu trời buổi chiều kìa!
thunder|Loud thunder rumbled across the dark grey clouds.|Tiếng sấm vang rền khắp những đám mây xám đen.
lightning|Bright lightning flashed suddenly over the distant hills.|Tia chớp sáng lóe bất ngờ trên những ngọn đồi phía xa.
storm|We closed all windows tightly before the big storm.|Chúng mình đã đóng kín tất cả cửa sổ trước cơn bão lớn.
temperature|The temperature drops slightly after sunset.|Nhiệt độ giảm nhẹ sau khi mặt trời lặn.
season|Which season brings bright yellow apricot blossoms here?|Mùa nào mang đến những bông hoa mai vàng rực ở đây nhỉ?
autumn|Dry orange leaves fall slowly during autumn.|Những chiếc lá màu cam khô rơi chầm chậm vào mùa thu.
winter|Children in northern Vietnam wear warm coats in winter.|Các bạn nhỏ ở miền Bắc Việt Nam mặc áo choàng ấm vào mùa đông.
dry season|Southern Vietnam enjoys sunny skies during the dry season.|Miền Nam Việt Nam có bầu trời đầy nắng vào mùa khô.
rainy season|Always carry a raincoat during the rainy season.|Hãy luôn mang theo áo mưa trong mùa mưa nhé.
moon|The full moon shines brightly during the Mid-Autumn Festival.|Mặt trăng tròn chiếu sáng rực rỡ vào dịp Tết Trung Thu.
#time
Monday|We have Maths class on Monday morning.|Chúng mình có tiết Toán vào sáng thứ Hai.
Friday|Our school holds music club every Friday.|Trường mình tổ chức câu lạc bộ âm nhạc vào mỗi thứ Sáu.
Saturday|I play badminton with my dad on Saturday.|Mình chơi cầu lông với bố vào thứ Bảy.
Sunday|My family visits our grandparents every Sunday.|Gia đình mình đến thăm ông bà vào mỗi Chủ nhật.
January|January is the first month of the year.|Tháng Một là tháng đầu tiên trong năm.
May|Our summer holiday starts at the end of May.|Kỳ nghỉ hè của chúng mình bắt đầu vào cuối tháng Năm.
today|Are you going to the library today?|Hôm nay bạn có đi thư viện không?
yesterday|I lost my favourite eraser yesterday.|Hôm qua mình làm mất cục tẩy yêu thích rồi.
tomorrow|We will have a Science test tomorrow.|Ngày mai chúng mình sẽ có bài kiểm tra môn Khoa học.
morning|The birds sing sweetly in the morning.|Những chú chim hót líu lo vào buổi sáng.
evening|My dad reads stories to me every evening.|Bố mình đọc truyện cho mình nghe vào mỗi buổi tối.
birthday|My best friend invited me to her birthday party.|Bạn thân nhất của mình đã mời mình đến dự tiệc sinh nhật.
Tuesday|Our class has double Maths on Tuesday mornings.|Lớp chúng mình có hai tiết Toán vào sáng thứ Ba.
Wednesday|We practise singing in the music room every Wednesday.|Chúng mình tập hát ở phòng âm nhạc vào mỗi thứ Tư.
Thursday|My swimming lesson starts at five on Thursday.|Buổi học bơi của mình bắt đầu lúc năm giờ ngày thứ Năm.
February|February is the shortest month of the year.|Tháng Hai là tháng ngắn nhất trong năm.
March|Our school holds a fun sports day in March.|Trường mình tổ chức ngày hội thể thao thật vui vào tháng Ba.
April|Warm spring rain often falls gently in April.|Những cơn mưa xuân ấm áp thường rơi nhẹ vào tháng Tư.
June|Our long summer holiday begins in June.|Kỳ nghỉ hè dài của chúng mình bắt đầu vào tháng Sáu.
July|My family travelled to Da Nang last July.|Tháng Bảy năm ngoái gia đình mình đã đi du lịch Đà Nẵng.
August|We bought fresh notebooks for school in August.|Chúng mình đã mua những quyển vở mới cho năm học vào tháng Tám.
September|A brand new school year starts every September.|Một năm học hoàn toàn mới bắt đầu vào mỗi tháng Chín.
October|Cool autumn winds blow softly through October.|Những cơn gió mùa thu mát mẻ thổi nhè nhẹ suốt tháng Mười.
November|Vietnamese students celebrate Teachers' Day in November.|Học sinh Việt Nam chào mừng Ngày Nhà giáo vào tháng Mười Một.
December|December is the very last month of every year.|Tháng Mười Hai là tháng cuối cùng của mỗi năm.
day|Every sunny day brings fresh energy for learning.|Mỗi ngày nắng đẹp đều mang lại nguồn năng lượng mới cho việc học.
week|We visit the public library twice a week.|Chúng mình đến thư viện công cộng hai lần một tuần.
month|My parents take us to the zoo every month.|Bố mẹ đưa chúng mình đi sở thú mỗi tháng một lần.
year|There are twelve months in one full year.|Có mười hai tháng trong một năm trọn vẹn.
afternoon|Children play badminton outside every afternoon.|Các bạn nhỏ chơi cầu lông ngoài trời vào mỗi buổi chiều.
#transport
car|Our new car is parked outside the gate.|Chiếc ô tô mới của nhà mình đang đỗ ngoài cổng.
bus|Many children go to school by bus.|Nhiều bạn nhỏ đi học bằng xe buýt.
bike|Can you ride a bike without training wheels?|Bạn có biết đi xe đạp không cần bánh phụ chưa?
train|The fast train arrived at the station on time.|Chuyến tàu hỏa nhanh đã đến nhà ga đúng giờ.
plane|Look at that huge plane flying across the sky!|Nhìn chiếc máy bay khổng lồ đang bay ngang bầu trời kia kìa!
boat|We rowed a small wooden boat on the lake.|Chúng mình đã chèo một con thuyền gỗ nhỏ trên hồ.
ship|A big cargo ship sailed into the harbour.|Một con tàu thủy chở hàng lớn đã tiến vào bến cảng.
hospital|The ambulance drove quickly to the hospital.|Chiếc xe cứu thương đã chạy thật nhanh tới bệnh viện.
supermarket|Mum is buying fresh vegetables at the supermarket.|Mẹ đang mua rau tươi ở siêu thị.
zoo|Did you see the baby elephant at the zoo?|Bạn có thấy chú voi con ở sở thú không?
park|There are lots of tall trees in the park.|Trong công viên có rất nhiều cây cao.
beach|We built a giant sandcastle on the beach.|Chúng mình đã xây một lâu đài cát khổng lồ trên bãi biển.
motorbike|My father rides his red motorbike to work.|Bố mình đi chiếc xe máy màu đỏ đến chỗ làm.
taxi|We took a green taxi to the airport.|Chúng mình đã đi một chiếc xe tắc-xi màu xanh lá ra sân bay.
truck|A big yellow truck is carrying fresh fruit.|Một chiếc xe tải lớn màu vàng đang chở trái cây tươi.
helicopter|Look at that loud helicopter flying over the beach!|Nhìn chiếc máy bay trực thăng kêu to đang bay qua bãi biển kìa!
underground|Many city workers travel quickly by underground every day.|Nhiều người làm việc ở thành phố đi lại thật nhanh bằng tàu điện ngầm mỗi ngày.
scooter|My aunt parked her white scooter near the gate.|Cô mình đã đỗ chiếc xe tay ga màu trắng ở gần cổng.
ambulance|Cars move aside when an ambulance passes by.|Ô tô đều nhường đường khi một chiếc xe cứu thương chạy qua.
fire engine|A bright red fire engine raced down the street.|Một chiếc xe cứu hỏa màu đỏ rực lao nhanh xuống phố.
police car|That blue police car has flashing lights on top.|Chiếc xe cảnh sát màu xanh kia có đèn nhấp nháy trên nóc.
road|Tall shady trees grow along our village road.|Những hàng cây cao râm mát mọc dọc theo con đường làng của chúng mình.
street|Our quiet street looks pretty with glowing lanterns.|Đường phố yên tĩnh của chúng mình trông thật đẹp với những chiếc đèn lồng phát sáng.
bridge|A long silver bridge crosses the wide river.|Một cây cầu màu bạc dài bắc ngang dòng sông rộng.
traffic light|Always stop carefully at a red traffic light.|Hãy luôn dừng lại cẩn thận khi gặp đèn giao thông màu đỏ nhé.
bus stop|Three students are waiting patiently at the bus stop.|Ba bạn học sinh đang kiên nhẫn chờ ở trạm xe buýt.
airport|Huge silver planes take off from the airport.|Những chiếc máy bay lớn màu bạc cất cánh từ sân bay.
station|Our train left the busy station right on time.|Chuyến tàu của chúng mình đã rời nhà ga nhộn nhịp đúng giờ.
cinema|We watched a cartoon film at the cinema yesterday.|Hôm qua chúng mình đã xem một bộ phim hoạt hình ở rạp chiếu phim.
museum|Our class saw ancient pottery inside the history museum.|Lớp chúng mình đã xem đồ gốm cổ bên trong bảo tàng lịch sử.
post office|Grandma sent a postcard from the local post office.|Bà đã gửi một tấm bưu thiếp từ bưu điện địa phương.
bank|My mother works at a tall bank downtown.|Mẹ mình làm việc tại một ngân hàng cao tầng ở trung tâm.
market|You can buy fresh vegetables at this morning market.|Bạn có thể mua rau tươi tại khu chợ sáng này.
bookshop|I found an exciting comic inside the corner bookshop.|Mình đã tìm thấy một quyển truyện tranh hấp dẫn trong hiệu sách ở góc phố.
pharmacy|Dad bought cough syrup at the nearby pharmacy.|Bố đã mua si-rô ho ở hiệu thuốc gần nhà.
restaurant|Our family celebrated Grandpa's birthday at a cosy restaurant.|Gia đình mình đã mừng sinh nhật ông ở một nhà hàng ấm cúng.
café|They are drinking cold iced tea at that café.|Các bạn ấy đang uống trà đá mát lạnh tại quán cà phê kia.
hotel|Our seaside hotel has a view of blue waves.|Khách sạn ven biển của chúng mình có tầm nhìn ra những con sóng xanh.
police station|There is a clean police station across the square.|Có một đồn cảnh sát sạch đẹp nằm bên kia quảng trường.
fire station|Red trucks wait inside the city fire station.|Những chiếc xe màu đỏ luôn sẵn sàng bên trong trạm cứu hỏa thành phố.
swimming pool|Children splash happily inside the cool swimming pool.|Các bạn nhỏ vẫy nước vui vẻ trong bể bơi mát lạnh.
stadium|Thousands of fans cheered loudly inside the huge stadium.|Hàng nghìn cổ động viên reo hò vang dội bên trong sân vận động khổng lồ.
village|My grandparents live in a peaceful green village.|Ông bà mình sống ở một làng quê xanh mát và yên bình.
city|Ho Chi Minh City has many bright wide streets.|Thành phố Hồ Chí Minh có nhiều con đường rộng rãi sáng đẹp.
shopping mall|We bought winter jackets at the new shopping mall.|Chúng mình đã mua áo khoác mùa đông ở trung tâm mua sắm mới.
pagoda|An ancient wooden pagoda stands beside the quiet lake.|Một ngôi chùa gỗ cổ kính nằm bên cạnh mặt hồ yên tĩnh.
church|Soft bells rang clearly from the old stone church.|Tiếng chuông ngân vang trong trẻo từ ngôi nhà thờ đá cổ.
farm|Uncle Binh raises thirty white ducks on his farm.|Chú Bình nuôi ba mươi con vịt trắng trên trang trại của chú ấy.
factory|This modern factory produces colourful notebooks for students.|Nhà máy hiện đại này sản xuất những quyển vở nhiều màu cho học sinh.
bakery|Warm bread smells wonderful outside that small bakery.|Mùi bánh mì nóng thơm nức ngay bên ngoài tiệm bánh nhỏ kia.
#hobbies
football|The boys are playing football on the grass.|Các bạn nam đang chơi bóng đá trên bãi cỏ.
badminton|Do you want to play badminton with me?|Bạn có muốn chơi cầu lông cùng mình không?
swimming|Swimming helps me stay strong every summer.|Bơi lội giúp mình luôn khỏe mạnh vào mỗi mùa hè.
cycling|My family enjoys cycling along the quiet river.|Gia đình mình rất thích đạp xe dọc theo dòng sông yên tĩnh.
chess|My grandfather taught me how to play chess.|Ông mình đã dạy mình cách chơi cờ vua.
kite|They are flying a colourful kite in the field.|Các bạn ấy đang thả một con diều nhiều màu sắc ngoài cánh đồng.
robot|My brother built a tiny robot from cardboard.|Em trai mình đã làm một chú người máy bé xíu bằng bìa cứng.
drawing|She won a prize for her drawing.|Bạn ấy đã giành giải thưởng nhờ bức tranh vẽ của mình.
reading|I love reading adventure stories before sleep.|Mình thích đọc truyện phiêu lưu trước khi đi ngủ.
camping|We went camping near a forest last weekend.|Cuối tuần trước chúng mình đã đi cắm trại gần một khu rừng.
guitar|Can your cousin play the acoustic guitar?|Anh họ bạn có biết chơi đàn ghi-ta không?
hobby|What is your favourite hobby after school?|Sở thích yêu thích nhất của bạn sau giờ học là gì?
basketball|My tall cousin plays basketball every Sunday afternoon.|Anh họ cao lớn của mình chơi bóng rổ vào mỗi chiều Chủ nhật.
volleyball|Our friends are playing beach volleyball on the sand.|Các bạn của chúng mình đang chơi bóng chuyền bãi biển trên cát.
tennis|Does your father play tennis with his neighbours?|Bố bạn có chơi quần vợt cùng các bác hàng xóm không?
table tennis|Two boys are playing table tennis in the hall.|Hai bạn nam đang chơi bóng bàn trong hội trường.
running|Morning running helps my grandfather stay very healthy.|Chạy bộ buổi sáng giúp ông mình luôn thật khỏe mạnh.
skipping|The girls enjoy skipping together in the school yard.|Các bạn nữ rất thích cùng nhau nhảy dây ngoài sân trường.
hide-and-seek|We love playing hide-and-seek behind those big bushes.|Chúng mình rất thích chơi trốn tìm sau mấy bụi cây lớn kia.
ball|Kick the striped ball towards the wooden goal!|Hãy đá quả bóng kẻ sọc về phía khung thành gỗ đi!
doll|My little sister sewed a dress for her doll.|Em gái mình đã may một chiếc váy cho con búp bê của em ấy.
puzzle|We finished a giant animal puzzle on the carpet.|Chúng mình đã hoàn thành một trò xếp hình động vật khổng lồ trên thảm.
teddy bear|She hugs her fluffy teddy bear every night.|Bạn ấy ôm chú gấu bông mềm mịn vào mỗi tối.
yo-yo|Can you do a cool trick with a yo-yo?|Bạn có thể biểu diễn một động tác hay với con quay yo-yo không?
painting|I love painting colourful flowers in my free time.|Mình rất thích vẽ màu những bông hoa rực rỡ lúc rảnh rỗi.
singing|My cousin enjoys singing on the school stage.|Anh họ mình rất thích ca hát trên sân khấu trường.
dancing|My sister practises folk dancing at the youth club.|Chị gái mình tập nhảy múa dân gian ở câu lạc bộ thiếu nhi.
cooking|My brother enjoys cooking together with our mum.|Anh trai mình rất thích nấu ăn cùng với mẹ.
fishing|Grandpa likes peaceful fishing beside the green river.|Ông thích câu cá yên bình bên dòng sông xanh.
piano|She plays gentle songs on the black piano.|Bạn ấy chơi những bản nhạc dịu dàng trên cây đàn pi-a-nô màu đen.
#actions
get up|I get up at six o'clock every morning.|Mình thức dậy lúc sáu giờ mỗi buổi sáng.
have breakfast|We have breakfast together before leaving for school.|Chúng mình ăn sáng cùng nhau trước khi đi học.
eat|Pandas eat fresh bamboo leaves every day.|Gấu trúc ăn lá tre tươi mỗi ngày.
drink|Do you drink orange juice in the morning?|Bạn có uống nước ép cam vào buổi sáng không?
play|The kittens are playing with a ball of yarn.|Mấy chú mèo con đang chơi với một cuộn len.
read|My sister is reading a funny comic book.|Chị gái mình đang đọc một quyển truyện tranh hài hước.
swim|Can ducks swim across the wide pond?|Những chú vịt có thể bơi ngang qua cái ao rộng không?
walk|We walked slowly through the quiet forest.|Chúng mình đã đi bộ chậm rãi qua khu rừng yên tĩnh.
watch TV|My grandpa likes to watch TV after dinner.|Ông mình thích xem ti vi sau bữa tối.
do homework|I always do homework in my study corner.|Mình luôn làm bài tập về nhà ở góc học tập của mình.
ride a bike|He learnt to ride a bike last summer.|Mùa hè năm ngoái bạn ấy đã học cách đạp xe đạp.
water the plants|My mum asked me to water the plants.|Mẹ mình nhờ mình tưới cây.
brush teeth|Dentists teach children how to brush teeth cleanly.|Các bác sĩ nha khoa dạy trẻ em cách đánh răng sạch sẽ.
wash|We wash fresh fruit carefully before eating it.|Chúng mình rửa hoa quả tươi thật cẩn thận trước khi ăn.
go|My parents go to the market every Sunday morning.|Bố mẹ mình đi chợ vào mỗi sáng Chủ nhật.
come|Did your cousins come to your birthday party?|Các anh chị em họ của bạn có đến dự tiệc sinh nhật của bạn không?
sleep|Little kittens sleep peacefully inside that warm basket.|Mấy chú mèo con ngủ thật ngon trong chiếc giỏ ấm kia.
write|I write thank-you cards for my teachers.|Mình viết những tấm thiệp cảm ơn tặng các thầy cô giáo.
draw|Can you draw a smiling dragon in chalk?|Bạn có thể vẽ một chú rồng đang cười bằng phấn không?
sing|Our whole class loves to sing folk songs.|Cả lớp chúng mình rất thích hát các bài dân ca.
dance|The happy children dance around the glowing campfire.|Các bạn nhỏ vui vẻ nhảy múa quanh đống lửa trại rực sáng.
run|Fast brown deer run lightly across the green meadow.|Những chú hươu nâu nhanh nhẹn chạy nhẹ nhàng qua đồng cỏ xanh.
jump|Green frogs can jump high over wet rocks.|Những chú ếch xanh có thể bật nhảy cao qua mấy tảng đá ướt.
listen|Good students listen carefully during every classroom lesson.|Học sinh ngoan luôn lắng nghe chăm chú trong mỗi tiết học.
speak|We practise how to speak English clearly together.|Chúng mình cùng nhau luyện tập cách nói tiếng Anh thật rõ ràng.
study|My sister likes to study quietly in the library.|Chị gái mình thích học bài yên tĩnh trong thư viện.
clean|They are cleaning the dusty classroom windows now.|Các bạn ấy đang lau chùi những ô cửa sổ lớp học bụi bặm.
help|I always help my grandmother water her tiny garden.|Mình luôn giúp đỡ bà tưới khu vườn nhỏ của bà.
open|Please open your reading books to page twelve.|Các bạn hãy mở sách tập đọc ra trang mười hai nhé.
close|Remember to close the fridge door tightly.|Hãy nhớ đóng chặt cửa tủ lạnh lại nhé.
buy|Did you buy colourful crayons at the bookshop?|Bạn có mua bút sáp màu ở hiệu sách không?
go to bed|I always go to bed at nine o'clock.|Mình luôn đi ngủ lúc chín giờ.
wake up|Our loud rooster helps everyone wake up early.|Chú gà trống gáy to nhà mình giúp mọi người thức giấc sớm.
take a shower|I take a shower right after my sports practice.|Mình tắm vòi sen ngay sau buổi tập thể thao.
get dressed|Little children learn to get dressed by themselves.|Các bạn nhỏ tập tự mặc quần áo cho mình.
comb hair|This smooth wooden brush helps us comb hair gently.|Chiếc lược gỗ mịn này giúp chúng mình chải tóc thật nhẹ nhàng.
make the bed|Do you make the bed every morning?|Mỗi sáng bạn có tự dọn giường không?
have lunch|Our classmates have lunch together at eleven thirty.|Các bạn cùng lớp chúng mình ăn trưa cùng nhau lúc mười một giờ rưỡi.
have dinner|We usually have dinner together around seven o'clock.|Chúng mình thường ăn tối cùng nhau vào khoảng bảy giờ.
cook|My father can cook tasty fried rice very quickly.|Bố mình có thể nấu món cơm rang ngon thật nhanh.
feed the cat|It is my turn to feed the cat tonight.|Tối nay đến lượt mình cho mèo ăn rồi.
climb|Clever brown squirrels climb tall trees with ease.|Những chú sóc nâu lanh lợi trèo lên cây cao thật dễ dàng.
fly a kite|We can fly a kite on windy afternoons.|Chúng mình có thể thả diều vào những buổi chiều nhiều gió.
take photos|Tourists love to take photos beside the old bridge.|Khách du lịch rất thích chụp ảnh bên cạnh cây cầu cổ.
talk|Good friends talk happily while walking home together.|Bạn bè thân thiết nói chuyện vui vẻ khi cùng nhau đi bộ về nhà.
laugh|Everyone started to laugh at the silly puppet show.|Mọi người bắt đầu bật cười thành tiếng trước buổi diễn múa rối ngộ nghĩnh.
cry|The sleepy baby began to cry for milk.|Em bé buồn ngủ bắt đầu khóc đòi sữa.
think|Please think carefully before choosing your final answer.|Bạn hãy suy nghĩ thật cẩn thận trước khi chọn đáp án cuối cùng nhé.
sit down|All the children sit down neatly on the mat.|Tất cả các bạn nhỏ ngồi xuống ngay ngắn trên tấm chiếu.
stand up|Students stand up politely when the teacher arrives.|Học sinh đứng lên lễ phép khi cô giáo bước vào.
#n-office
office|My mum works in a bright city office.|Mẹ mình làm việc ở một văn phòng sáng sủa trong thành phố.
laptop|Dad bought a new laptop for his work.|Bố đã mua một chiếc máy tính xách tay mới để làm việc.
keyboard|He is typing fast on the black keyboard.|Anh ấy đang gõ thật nhanh trên chiếc bàn phím màu đen.
mouse|Click the computer mouse to open this picture.|Hãy bấm chuột máy tính để mở bức tranh này nhé.
screen|Do not sit too close to the screen.|Đừng ngồi quá gần màn hình nhé.
printer|The noisy printer ran out of white paper.|Chiếc máy in ồn ào đã hết giấy trắng rồi.
telephone|Who is calling on the office telephone now?|Ai đang gọi đến chiếc điện thoại bàn ở văn phòng thế nhỉ?
mobile phone|My aunt forgot her mobile phone at home.|Cô mình đã để quên điện thoại di động ở nhà.
email|Our teacher sent an email to my parents.|Cô giáo của chúng mình đã gửi một thư điện tử cho bố mẹ mình.
envelope|She put the birthday card inside an envelope.|Bạn ấy đã bỏ tấm thiệp sinh nhật vào trong phong bì.
file|There is a thick blue file on his desk.|Có một tập hồ sơ màu xanh dày trên bàn làm việc của chú ấy.
folder|Keep your homework sheets in this yellow folder.|Hãy cất các tờ bài tập của bạn vào bìa đựng tài liệu màu vàng này nhé.
document|My uncle is checking an important document now.|Chú mình đang kiểm tra một tài liệu quan trọng.
report|We wrote a short report about sea animals.|Chúng mình đã viết một báo cáo ngắn về các loài động vật biển.
notepad|I write new English words in my notepad.|Mình ghi những từ tiếng Anh mới vào sổ ghi chép của mình.
calendar|Look at the wall calendar to check the date.|Hãy nhìn lên lịch treo tường để xem ngày nhé.
paper clip|Use a metal paper clip to hold these pages.|Hãy dùng một chiếc kẹp giấy kim loại để kẹp mấy trang này lại nhé.
pin|She stuck the poster up with a pin.|Bạn ấy đã ghim tờ áp phích lên bằng một chiếc đinh ghim.
stamp|Did you put a stamp on that letter?|Bạn đã dán tem lên bức thư đó chưa?
drawer|My rulers are inside the top desk drawer.|Mấy chiếc thước kẻ của mình nằm trong ngăn kéo trên cùng của bàn.
bin|Throw your empty plastic bottle into the bin.|Hãy bỏ chai nhựa rỗng của bạn vào thùng rác nhé.
meeting room|Five people are talking inside the meeting room.|Năm người đang nói chuyện trong phòng họp.
lift|We took the lift to the ninth floor.|Chúng mình đã đi thang máy lên tầng chín.
key|Have you seen the silver key to the gate?|Bạn có thấy chiếc chìa khóa màu bạc mở cổng không?
briefcase|My grandfather carried a brown leather briefcase.|Ông mình từng xách một chiếc cặp tài liệu bằng da màu nâu.
coffee machine|There is a shiny coffee machine in the kitchen.|Trong bếp có một chiếc máy pha cà phê bóng loáng.
headphones|I wear my headphones when listening to music.|Mình đeo tai nghe khi nghe nhạc.
camera|Our family brought a camera on the holiday.|Gia đình mình đã mang theo máy ảnh trong kỳ nghỉ.
lock|Dad fixed the rusty lock on our door.|Bố đã sửa chiếc ổ khóa bị gỉ trên cửa nhà mình.
reception|Visitors must sign their names at the reception.|Khách đến thăm phải ký tên tại quầy lễ tân.
#n-work
work|My parents come home from work at six.|Bố mẹ mình đi làm về nhà lúc sáu giờ.
boss|His boss praised him for finishing early.|Sếp của anh ấy đã khen anh ấy vì hoàn thành sớm.
manager|The shop manager welcomed us with a smile.|Người quản lý cửa hàng đã chào đón chúng mình bằng một nụ cười.
colleague|My dad often has lunch with his colleagues.|Bố mình thường ăn trưa cùng các đồng nghiệp.
team|Our school football team won the match yesterday!|Hôm qua đội bóng đá trường mình đã thắng trận!
customer|There are many customers waiting at the bakery.|Có rất nhiều khách hàng đang chờ ở tiệm bánh.
company|My sister works at a small design company.|Chị gái mình làm việc tại một công ty thiết kế nhỏ.
business|My uncle runs a family business selling tea.|Chú mình điều hành việc kinh doanh trà của gia đình.
meeting|Mum is busy in a morning meeting now.|Hiện giờ mẹ đang bận trong một cuộc họp buổi sáng.
interview|He felt a bit nervous before his job interview.|Anh ấy thấy hơi hồi hộp trước cuộc phỏng vấn xin việc.
salary|She saved part of her monthly salary.|Chị ấy đã tiết kiệm một phần tiền lương hằng tháng của mình.
money|Do you save money in a piggy bank?|Bạn có tiết kiệm tiền trong con heo đất không?
uniform|That bus driver wears a neat blue uniform.|Bác tài xế xe buýt kia mặc bộ đồng phục màu xanh gọn gàng.
tool|Grandpa keeps all his gardening tools in a box.|Ông cất hết dụng cụ làm vườn trong một chiếc hộp.
machine|This washing machine makes our clothes very clean.|Chiếc máy giặt này giúp quần áo của chúng mình thật sạch sẽ.
plan|We made a great plan for the weekend.|Chúng mình đã lập một kế hoạch tuyệt vời cho cuối tuần.
idea|That sounds like a brilliant idea to me!|Ý tưởng đó nghe thật tuyệt vời đấy!
problem|They worked together to fix the big problem.|Họ đã cùng nhau giải quyết vấn đề lớn đó.
answer|Who knows the right answer to this question?|Ai biết câu trả lời đúng cho câu hỏi này nào?
goal|My goal is to read ten books this year.|Mục tiêu của mình là đọc mười quyển sách trong năm nay.
skill|Drawing is a wonderful skill to practise.|Vẽ tranh là một kỹ năng tuyệt vời để luyện tập.
success|Hard work always leads to great success.|Làm việc chăm chỉ luôn dẫn đến thành công lớn.
workplace|Everyone helps keep our workplace tidy every day.|Mọi người đều giúp giữ nơi làm việc gọn gàng mỗi ngày.
secretary|The secretary answered every phone call politely.|Cô thư ký trả lời mọi cuộc điện thoại một cách lịch sự.
lawyer|My cousin is studying to become a lawyer.|Anh họ mình đang học để trở thành luật sư.
cleaner|We always say thank you to our school cleaner.|Chúng mình luôn nói cảm ơn cô nhân viên vệ sinh ở trường.
guard|The security guard opens the gate every morning.|Chú bảo vệ mở cổng vào mỗi buổi sáng.
tour guide|Our tour guide told us funny stories about Hue.|Anh hướng dẫn viên du lịch đã kể cho chúng mình nhiều câu chuyện vui về Huế.
hairdresser|The hairdresser cut my hair very neatly yesterday.|Hôm qua cô thợ làm tóc đã cắt tóc cho mình rất gọn đẹp.
break|Let us take a short break after class.|Chúng mình hãy nghỉ giải lao một lát sau tiết học nhé.
#n-city
building|That tall building has fifty glass floors.|Tòa nhà cao kia có năm mươi tầng kính.
skyscraper|We looked up at a giant glass skyscraper.|Chúng mình ngước nhìn một tòa nhà chọc trời bằng kính khổng lồ.
tower|You can see the old clock tower from here.|Bạn có thể nhìn thấy tháp đồng hồ cổ từ đây.
city centre|Many buses stop right in the city centre.|Rất nhiều xe buýt dừng ngay tại trung tâm thành phố.
square|Families gather at the town square on weekends.|Các gia đình thường ra quảng trường thị trấn chơi vào cuối tuần.
statue|There is a bronze statue in the park.|Có một bức tượng bằng đồng ở trong công viên.
corner|Turn left at the next street corner.|Hãy rẽ trái ở góc đường tiếp theo nhé.
pavement|Children should always walk safely on the pavement.|Các bạn nhỏ luôn nên đi bộ an toàn trên vỉa hè.
zebra crossing|We crossed the busy road at the zebra crossing.|Chúng mình đã băng qua con đường nhộn nhịp ở vạch qua đường.
crossroads|The traffic light at the crossroads turned red.|Đèn giao thông ở ngã tư đã chuyển sang màu đỏ.
roundabout|Our taxi went slowly around the big roundabout.|Chiếc xe tắc-xi của chúng mình đi chậm rãi quanh vòng xoay lớn.
traffic jam|The school bus got stuck in a traffic jam.|Xe buýt trường học bị kẹt trong đám tắc đường.
car park|Dad left our car in the underground car park.|Bố đỗ ô tô nhà mình ở bãi đỗ xe dưới tầng hầm.
petrol station|We stopped at a petrol station for fuel.|Chúng mình đã dừng lại ở trạm xăng để đổ xăng.
road sign|Can you read what that road sign says?|Bạn có đọc được biển báo giao thông kia viết gì không?
street light|The street lights glow brightly at night.|Những chiếc đèn đường tỏa sáng rực rỡ vào ban đêm.
shop|My grandma owns a little flower shop nearby.|Bà mình có một cửa hàng hoa nhỏ ở gần đây.
department store|They bought winter coats at the department store.|Họ đã mua áo choàng mùa đông ở cửa hàng bách hóa.
clothes shop|Mum is choosing a skirt in that clothes shop.|Mẹ đang chọn một chiếc chân váy trong cửa hàng quần áo kia.
toy shop|I saw a wooden train in the toy shop.|Mình đã nhìn thấy một đoàn tàu gỗ trong cửa hàng đồ chơi.
barber's|My brother goes to the barber's every month.|Anh trai mình đến tiệm cắt tóc nam mỗi tháng một lần.
theatre|We watched a puppet show at the theatre.|Chúng mình đã xem một buổi biểu diễn múa rối ở nhà hát.
art gallery|Our class visited a famous art gallery last week.|Tuần trước lớp mình đã đi tham quan một phòng trưng bày tranh nổi tiếng.
town hall|Flags are hanging outside the old town hall.|Những lá cờ đang được treo bên ngoài tòa thị chính cổ.
university|My older cousin studies Science at university.|Anh họ của mình học ngành Khoa học ở trường đại học.
passenger|Every passenger on the train had a seat.|Mọi hành khách trên tàu hỏa đều có chỗ ngồi.
ticket|Did you buy two tickets for the cinema?|Bạn đã mua hai vé xem phim chưa?
tourist|Many tourists take photos of the old bridge.|Rất nhiều khách du lịch chụp ảnh cây cầu cổ.
neighbour|Our new neighbour moved in last Tuesday.|Hàng xóm mới của chúng mình vừa chuyển đến thứ Ba tuần trước.
rubbish|Never drop rubbish on the clean street!|Đừng bao giờ vứt rác xuống con phố sạch đẹp nhé!
#n-place
mountain|Snow covers the top of that high mountain.|Tuyết phủ trắng trên đỉnh ngọn núi cao kia.
hill|We climbed up the green hill together.|Chúng mình cùng nhau leo lên ngọn đồi xanh.
river|Small fishing boats float along the wide river.|Những chiếc thuyền đánh cá nhỏ trôi dọc theo dòng sông rộng.
lake|There are white swans swimming on the lake.|Có những chú thiên nga trắng đang bơi trên hồ.
sea|Have you ever swum in the blue sea?|Bạn đã bao giờ bơi ở ngoài biển xanh chưa?
island|We took a ferry to a peaceful island.|Chúng mình đã đi phà ra một hòn đảo yên bình.
forest|Many wild birds live inside the deep forest.|Nhiều loài chim hoang dã sống trong khu rừng sâu.
desert|Camels can walk across a hot desert easily.|Lạc đà có thể đi băng qua sa mạc nóng bức rất dễ dàng.
waterfall|Look at that sparkling waterfall rushing down the rocks!|Nhìn thác nước lấp lánh đang đổ xuống những tảng đá kìa!
cave|We explored a dark cave with our torches.|Chúng mình đã khám phá một hang động tối bằng đèn pin.
valley|A clear stream runs through the green valley.|Một dòng suối trong vắt chảy qua thung lũng xanh.
bay|Ha Long Bay is famous for its limestone islands.|Vịnh Hạ Long nổi tiếng với những hòn đảo đá vôi.
volcano|We learnt about a sleeping volcano in Geography.|Chúng mình đã học về một ngọn núi lửa đang ngủ trong tiết Địa lí.
field|Golden rice is growing across the big field.|Lúa chín vàng đang trải rộng khắp cánh đồng lớn.
countryside|My grandparents live peacefully in the countryside.|Ông bà mình sống yên bình ở vùng quê.
national park|We saw rare deer in the national park.|Chúng mình đã nhìn thấy những chú hươu quý hiếm trong vườn quốc gia.
harbour|Colourful boats are resting in the calm harbour.|Những con thuyền nhiều màu sắc đang neo đậu trong bến cảng yên ả.
campsite|Dad pitched our green tent at the campsite.|Bố đã dựng chiếc lều xanh của nhà mình tại khu cắm trại.
castle|That old stone castle stands on a cliff.|Lâu đài bằng đá cổ kính kia đứng sừng sững trên vách đá.
temple|People visit the ancient temple during spring festivals.|Mọi người đến thăm ngôi đền cổ vào các lễ hội mùa xuân.
palace|The royal palace has huge golden gates.|Cung điện hoàng gia có những cánh cổng màu vàng kim khổng lồ.
coast|A scenic train runs along the sunny coast.|Một chuyến tàu ngắm cảnh chạy dọc theo bờ biển đầy nắng.
amusement park|We rode the giant wheel at the amusement park.|Chúng mình đã đi vòng quay khổng lồ ở công viên giải trí.
water park|Can we visit the water park this weekend?|Cuối tuần này chúng mình đi công viên nước được không?
aquarium|I watched glowing jellyfish at the city aquarium.|Mình đã ngắm những con sứa phát sáng ở thủy cung thành phố.
country|Vietnam is a beautiful country in Southeast Asia.|Việt Nam là một đất nước xinh đẹp ở Đông Nam Á.
town|There is a small market in our town.|Trong thị trấn của chúng mình có một khu chợ nhỏ.
hometown|My mother loves visiting her hometown every Tet.|Mẹ mình rất thích về thăm quê hương vào mỗi dịp Tết.
path|Follow this narrow path to reach the river.|Hãy đi theo con đường mòn hẹp này để ra tới sông nhé.
sky|Millions of stars twinkle in the night sky.|Hàng triệu ngôi sao lấp lánh trên bầu trời đêm.
#n-school
backpack|I packed all my notebooks into my backpack.|Mình đã xếp hết vở vào trong ba lô của mình.
textbook|Every pupil brought a Science textbook to class.|Mọi học sinh đều mang sách giáo khoa Khoa học đến lớp.
page|Turn to the next page to see the map.|Hãy lật sang trang sách tiếp theo để xem bản đồ nhé.
alphabet|Little children sing the English alphabet song.|Các bạn nhỏ hát bài hát bảng chữ cái tiếng Anh.
word|Can you spell this new English word?|Bạn có thể đánh vần từ tiếng Anh mới này không?
sentence|Write one short sentence about your pet.|Hãy viết một câu ngắn về thú cưng của bạn nhé.
question|Raise your hand before asking a question.|Hãy giơ tay trước khi đặt câu hỏi nhé.
mistake|Do not worry about making a small mistake.|Đừng lo lắng khi mắc một lỗi sai nhỏ nhé.
mark|She got a high mark in her Maths test.|Bạn ấy đã đạt điểm số cao trong bài kiểm tra Toán.
exam|We are studying hard for the final exam.|Chúng mình đang học hành chăm chỉ cho kỳ thi cuối kỳ.
project|Our group finished a poster project on recycling.|Nhóm của chúng mình đã hoàn thành dự án làm áp phích về tái chế.
experiment|We did a fun water experiment in class.|Chúng mình đã làm một thí nghiệm vui về nước ở trên lớp.
laboratory|Students wear safety glasses inside the science laboratory.|Học sinh đeo kính bảo hộ bên trong phòng thí nghiệm khoa học.
globe|I found Vietnam on the spinning classroom globe.|Mình đã tìm thấy Việt Nam trên quả địa cầu xoay trong lớp.
paintbrush|Wash your paintbrush in clean water after painting.|Hãy rửa sạch cọ vẽ trong nước sạch sau khi tô màu nhé.
school bus|The yellow school bus arrives at seven o'clock.|Chiếc xe buýt trường học màu vàng đến lúc bảy giờ.
school gate|My dad waits for me outside the school gate.|Bố mình đợi mình ở bên ngoài cổng trường.
school yard|Pupils gather in the school yard every Monday morning.|Học sinh tập trung ở sân trường vào mỗi sáng thứ Hai.
lunch box|Mum put sweet strawberries inside my lunch box.|Mẹ đã bỏ những quả dâu tây ngọt vào hộp cơm trưa của mình.
bell|The school bell rings at half past four.|Chuông trường reo lúc bốn giờ rưỡi.
flag|We salute the red flag every Monday morning.|Chúng mình chào lá cờ đỏ vào mỗi sáng thứ Hai.
club|Do you belong to the school chess club?|Bạn có tham gia câu lạc bộ cờ vua của trường không?
competition|Our class entered the school singing competition.|Lớp mình đã tham gia cuộc thi hát của trường.
prize|He won a shiny silver prize for swimming.|Bạn ấy đã giành một giải thưởng màu bạc lấp lánh ở môn bơi.
certificate|Every winner received a colourful paper certificate.|Mỗi người chiến thắng đều nhận được một tờ giấy khen nhiều màu sắc.
school trip|We visited a pottery village on our school trip.|Chúng mình đã thăm một làng gốm trong chuyến dã ngoại của trường.
holiday|Where are you going for the summer holiday?|Kỳ nghỉ hè này bạn định đi đâu chơi thế?
pupil|Every young pupil listened carefully to the story.|Mọi học sinh nhỏ tuổi đều chăm chú lắng nghe câu chuyện.
story|Our teacher read a magical story about dragons.|Cô giáo của chúng mình đã đọc một câu chuyện kỳ diệu về những chú rồng.
school rule|Good students always follow every school rule.|Học sinh ngoan luôn tuân theo mọi nội quy trường học.
#a-people
tall|My basketball coach is very tall.|Huấn luyện viên bóng rổ của mình rất cao.
short|My baby brother is still quite short.|Em trai út của mình vẫn còn khá thấp.
young|Our young music teacher plays the piano beautifully.|Thầy dạy nhạc trẻ tuổi của chúng mình chơi đàn pi-a-nô rất hay.
old|That old gentleman feeds birds in the park.|Ông cụ đó thường cho chim ăn trong công viên.
beautiful|My aunt looked beautiful in her red ao dai.|Cô mình trông thật xinh đẹp trong tà áo dài đỏ.
handsome|The handsome prince rode a white horse.|Chàng hoàng tử đẹp trai cưỡi một chú ngựa trắng.
pretty|My little cousin looks pretty with two braids.|Em họ nhỏ của mình trông thật xinh xắn với hai bím tóc.
cute|My baby cousin has a very cute smile.|Em họ nhỏ của mình có nụ cười rất đáng yêu.
slim|My sister stays slim by dancing every evening.|Chị gái mình giữ dáng thon thả nhờ nhảy múa mỗi tối.
fat|The jolly king in the story was quite fat.|Ông vua vui tính trong câu chuyện khá là béo.
strong|My dad is strong enough to lift heavy boxes.|Bố mình đủ khỏe để nhấc những chiếc thùng nặng.
weak|He felt weak after having a bad flu.|Bạn ấy cảm thấy yếu sau khi bị trận cúm nặng.
healthy|Eating fresh fruit helps keep children healthy.|Ăn trái cây tươi giúp các bạn nhỏ luôn khỏe mạnh.
sick|The sick boy rested quietly in his bed.|Cậu bé bị ốm nằm nghỉ yên tĩnh trên giường.
clever|That clever girl solved the riddle in seconds.|Cô bé thông minh đó đã giải câu đố chỉ trong vài giây.
smart|How did that smart boy remember every name?|Làm sao cậu bé sáng dạ đó nhớ được hết mọi cái tên nhỉ?
polite|Polite children always say thank you to elders.|Những bạn nhỏ lịch sự luôn nói cảm ơn người lớn tuổi.
rude|It is rude to interrupt someone while speaking.|Ngắt lời người khác khi họ đang nói là bất lịch sự.
honest|An honest student returned the lost wallet immediately.|Một bạn học sinh trung thực đã trả lại chiếc ví bị rơi ngay lập tức.
helpful|Our monitor is always helpful to new classmates.|Lớp trưởng của chúng mình luôn hay giúp đỡ các bạn mới.
generous|The generous baker shared warm bread with everyone.|Bác thợ làm bánh rộng lượng đã chia bánh mì ấm cho mọi người.
selfish|Do not be selfish with your classroom toys.|Đừng ích kỷ với đồ chơi chung của lớp nhé.
lazy|My brother is never lazy about helping Mum.|Anh trai mình chẳng bao giờ lười biếng khi giúp mẹ đâu.
active|My grandmother stays very active by doing yoga.|Bà mình vẫn rất năng động nhờ tập yoga.
talkative|Our talkative classmate always has exciting news to share.|Bạn cùng lớp hay nói của chúng mình lúc nào cũng có tin thú vị để kể.
patient|A good teacher must be patient with young pupils.|Một giáo viên giỏi phải kiên nhẫn với học sinh nhỏ tuổi.
careless|Careless cyclists might forget to wear a helmet.|Những người đạp xe bất cẩn có thể quên đội mũ bảo hiểm.
famous|Did you read about that famous Vietnamese poet?|Bạn có đọc về nhà thơ Việt Nam nổi tiếng đó chưa?
rich|The rich merchant built a school for the village.|Người thương nhân giàu có đã xây một ngôi trường cho cả làng.
poor|Everyone helped the poor family rebuild their home.|Mọi người đã giúp gia đình nghèo đó xây lại ngôi nhà.
#a-city
busy|The city streets look very busy at seven.|Đường phố lúc bảy giờ trông rất nhộn nhịp.
crowded|The night market gets crowded on Saturday evenings.|Chợ đêm trở nên đông đúc vào các tối thứ Bảy.
noisy|It is too noisy near the main road.|Ở gần con đường lớn ồn ào quá.
quiet|Our school library is always quiet during lessons.|Thư viện trường mình luôn yên tĩnh trong giờ học.
peaceful|We enjoyed a peaceful afternoon in the village.|Chúng mình đã tận hưởng một buổi chiều yên bình ở làng quê.
modern|Ho Chi Minh City has many modern skyscrapers.|Thành phố Hồ Chí Minh có rất nhiều tòa nhà chọc trời hiện đại.
ancient|Tourists love walking through Hoi An ancient town.|Khách du lịch rất thích đi dạo quanh phố cổ Hội An.
historic|We visited a historic bridge in central Vietnam.|Chúng mình đã đến thăm một cây cầu có tính lịch sử ở miền Trung Việt Nam.
clean|Volunteers kept the neighbourhood park very clean.|Các tình nguyện viên đã giữ cho công viên khu phố thật sạch sẽ.
dirty|Nobody wants to swim in a dirty river.|Chẳng ai muốn bơi ở một dòng sông bẩn cả.
polluted|Smoke from old trucks makes the air polluted.|Khói từ những chiếc xe tải cũ khiến không khí bị ô nhiễm.
fresh|The morning air in Da Lat feels fresh.|Không khí buổi sáng ở Đà Lạt thật trong lành.
safe|Is this quiet street safe for cycling?|Con phố yên tĩnh này có an toàn để đạp xe không?
dangerous|Crossing a busy road alone is very dangerous.|Đi qua con đường đông xe một mình rất nguy hiểm.
convenient|Living near a bus stop is very convenient.|Sống gần trạm xe buýt thật là thuận tiện.
wide|There are six lanes on that wide road.|Có sáu làn xe trên con đường rộng kia.
narrow|Cars cannot drive down this narrow lane.|Ô tô không thể chạy vào con ngõ hẹp này được.
high|Fansipan is a very high mountain in Vietnam.|Fansipan là một ngọn núi rất cao ở Việt Nam.
low|The wooden bridge stood low over the stream.|Cây cầu gỗ bắc thấp ngay trên mặt suối.
large|Our town built a large stadium last year.|Năm ngoái thị trấn mình đã xây một sân vận động rộng lớn.
huge|There is a huge fountain in the square.|Có một đài phun nước khổng lồ ở quảng trường.
tiny|We found a tiny village hidden in the hills.|Chúng mình bắt gặp một ngôi làng bé tí nép mình giữa những ngọn đồi.
near|My grandmother lives near the central market.|Bà mình sống gần khu chợ trung tâm.
far|Is the airport far from your house?|Sân bay có ở xa nhà bạn không?
popular|That lakeside park is popular with local families.|Công viên ven hồ đó được rất nhiều gia đình địa phương yêu thích.
exciting|We watched an exciting lion dance on the street.|Chúng mình đã xem một màn múa lân sôi động trên phố.
boring|Waiting in a long queue can feel boring.|Đứng chờ trong một hàng dài đôi khi thấy hơi nhàm chán.
green|Our green neighbourhood has trees along every street.|Khu phố nhiều cây xanh của chúng mình có cây trồng dọc mọi con đường.
sandy|We walked barefoot along the sandy beach.|Chúng mình đi chân trần dọc theo bãi biển có nhiều cát.
wonderful|What a wonderful view from the hilltop!|Quang cảnh nhìn từ đỉnh đồi mới tuyệt vời làm sao!
#a-school
easy|The first question on the quiz was easy.|Câu hỏi đầu tiên trong bài đố vui thật dễ.
difficult|Can you help me with this difficult exercise?|Bạn có thể giúp mình làm bài tập khó này không?
hard|That Maths puzzle looked really hard at first.|Lúc đầu câu đố Toán đó trông thật sự rất khó.
simple|Our Science teacher explained the rule in simple words.|Cô giáo Khoa học đã giải thích quy tắc bằng những từ ngữ đơn giản.
interesting|We read an interesting article about space today.|Hôm nay chúng mình đã đọc một bài viết thú vị về vũ trụ.
useful|A picture dictionary is very useful for learners.|Một quyển từ điển tranh rất có ích cho người học.
important|Listening carefully in class is very important.|Chú ý lắng nghe trong lớp rất là quan trọng.
correct|Your answer to number four is completely correct!|Câu trả lời của bạn cho câu số bốn hoàn toàn chính xác!
wrong|I crossed out the wrong word neatly.|Mình đã gạch bỏ từ bị sai một cách gọn gàng.
good|My classmate is very good at drawing animals.|Bạn cùng lớp mình rất giỏi vẽ các con vật.
bad|He felt sad about his bad test score.|Bạn ấy thấy buồn vì điểm kiểm tra kém.
excellent|Our teacher gave her an excellent mark today.|Hôm nay cô giáo đã cho bạn ấy một điểm số xuất sắc.
hard-working|Every hard-working pupil deserves a cheerful smile.|Mọi bạn học sinh chăm chỉ đều xứng đáng nhận được một nụ cười tươi.
careful|Be careful when using sharp scissors in Art.|Hãy cẩn thận khi dùng kéo sắc trong giờ Mĩ thuật nhé.
creative|She drew a very creative birthday card.|Bạn ấy đã vẽ một tấm thiệp sinh nhật rất sáng tạo.
curious|Curious pupils ask lots of great questions.|Những học sinh ham tìm hiểu thường đặt rất nhiều câu hỏi hay.
strict|Our PE coach is strict about safety rules.|Thầy dạy Thể dục rất nghiêm khắc về các quy định an toàn.
early|We arrived early to clean the classroom.|Chúng mình đã đến sớm để dọn dẹp lớp học.
late|Try not to be late for morning assembly.|Cố gắng đừng đến muộn giờ chào cờ buổi sáng nhé.
ready|Are you ready for our spelling test?|Bạn đã sẵn sàng cho bài kiểm tra chính tả của chúng mình chưa?
absent|Two students were absent from class on Tuesday.|Có hai bạn học sinh vắng mặt ở lớp vào thứ Ba.
new|We welcomed a new classmate from Da Nang.|Chúng mình đã chào đón một bạn cùng lớp mới đến từ Đà Nẵng.
favourite|Music is my favourite subject at school.|Âm nhạc là môn học yêu thích nhất của mình ở trường.
long|We wrote a long story about summer camp.|Chúng mình đã viết một câu chuyện dài về trại hè.
colourful|There are colourful posters hanging along our corridor.|Có những tờ áp phích nhiều màu sắc treo dọc hành lang trường mình.
confident|She felt confident while speaking on the stage.|Bạn ấy cảm thấy tự tin khi phát biểu trên sân khấu.
neat|My teacher praised my neat handwriting today.|Hôm nay cô giáo đã khen chữ viết gọn gàng sạch đẹp của mình.
special|We prepared a special song for Teachers' Day.|Chúng mình đã chuẩn bị một bài hát đặc biệt cho Ngày Nhà giáo.
different|Every leaf in our collection has a different shape.|Mỗi chiếc lá trong bộ sưu tập của chúng mình đều có hình dạng khác nhau.
same|We study in the same primary school.|Chúng mình học cùng một trường tiểu học.
#a-work
professional|A professional photographer took our class photo.|Một nhiếp ảnh gia chuyên nghiệp đã chụp ảnh cho lớp mình.
successful|My uncle runs a very successful bakery.|Chú mình điều hành một tiệm bánh rất thành công.
experienced|That experienced pilot has flown for twenty years.|Chú phi công có kinh nghiệm đó đã bay suốt hai mươi năm.
skilful|A skilful carpenter carved this lovely wooden chair.|Một bác thợ mộc khéo léo đã chạm khắc chiếc ghế gỗ xinh xắn này.
responsible|Responsible team members always finish their tasks.|Những thành viên có trách nhiệm luôn hoàn thành nhiệm vụ của mình.
reliable|Our school bus service is very reliable.|Dịch vụ xe buýt trường học của chúng mình rất đáng tin cậy.
organized|An organized desk helps you find things faster.|Một chiếc bàn ngăn nắp giúp bạn tìm đồ nhanh hơn.
punctual|My father is always punctual for every meeting.|Bố mình luôn đúng giờ trong mọi cuộc họp.
serious|The manager looked very serious during the talk.|Người quản lý trông rất nghiêm túc trong suốt buổi nói chuyện.
stressful|Heavy traffic can make the morning drive stressful.|Giao thông đông đúc có thể khiến việc lái xe buổi sáng trở nên căng thẳng.
tiring|Carrying heavy sacks all day is very tiring.|Vác những bao tải nặng cả ngày thật gây mệt mỏi.
challenging|Building a wooden bridge was a challenging task.|Xây một cây cầu gỗ là một nhiệm vụ đầy thử thách.
urgent|Dad received an urgent call from his office.|Bố nhận được một cuộc gọi khẩn cấp từ văn phòng.
free|Are you free to play chess this afternoon?|Chiều nay bạn có rảnh rỗi để chơi cờ vua không?
full-time|My aunt got a full-time job at the bank.|Cô mình đã nhận một công việc toàn thời gian ở ngân hàng.
part-time|My cousin has a part-time job at a bookshop.|Anh họ mình làm công việc bán thời gian ở một hiệu sách.
well-paid|My sister hopes to find a well-paid job.|Chị gái mình hy vọng tìm được một công việc được trả lương cao.
quick|Our new printer is very quick.|Chiếc máy in mới của nhà mình chạy rất nhanh chóng.
slow|That old office computer feels really slow today.|Hôm nay chiếc máy tính văn phòng cũ kia chạy thật chậm chạp.
bright|Sunlight makes our office room look bright.|Ánh nắng mặt trời làm căn phòng làm việc trông thật sáng sủa.
dark|Switch on the ceiling light in this dark corridor.|Hãy bật đèn trần lên trong hành lang tối này nhé.
tidy|My sister always keeps her study desk tidy.|Chị gái mình luôn giữ bàn học của chị ấy gọn gàng.
messy|We cleaned up the messy art room together.|Chúng mình đã cùng nhau dọn dẹp phòng mĩ thuật bừa bộn.
comfortable|This office chair feels super comfortable to sit on.|Chiếc ghế văn phòng này ngồi lên thấy vô cùng thoải mái.
empty|The meeting room was completely empty at noon.|Phòng họp hoàn toàn trống không vào buổi trưa.
full|My pencil case is full of colourful markers.|Hộp bút của mình đầy ắp những chiếc bút dạ nhiều màu.
broken|The repairman came to fix our broken printer.|Chú thợ sửa máy đã đến sửa chiếc máy in bị hỏng của nhà mình.
digital|My brother wears a shiny digital watch.|Anh trai mình đeo một chiếc đồng hồ kỹ thuật số bóng loáng.
international|Many big planes land at the international airport.|Nhiều chiếc máy bay lớn hạ cánh xuống sân bay quốc tế.
possible|Almost anything is possible with good teamwork!|Hầu như điều gì cũng có thể làm được nhờ tinh thần làm việc nhóm tốt!
#a-things
big|There is a big cardboard box by the door.|Có một chiếc thùng bìa cứng to ở cạnh cửa.
small|I keep my shiny marbles in a small jar.|Mình cất những viên bi bóng loáng trong một chiếc lọ nhỏ.
heavy|This metal toolbox is too heavy for me.|Hộp dụng cụ bằng kim loại này quá nặng so với mình.
light|A bird's feather is as light as air.|Một chiếc lông chim nhẹ bẫng như không khí vậy.
thick|Grandpa read a thick history book all afternoon.|Ông đã đọc một quyển sách lịch sử dày suốt cả buổi chiều.
thin|Be gentle with that thin sheet of paper.|Hãy nhẹ tay với tờ giấy mỏng kia nhé.
hot|Do not touch that hot soup pot!|Đừng chạm vào nồi canh nóng kia nhé!
cold|I love drinking cold lemonade after playing outside.|Mình rất thích uống nước chanh lạnh sau khi chơi ngoài trời.
warm|Mum wrapped a warm blanket around the baby.|Mẹ quấn một chiếc chăn ấm quanh em bé.
soft|My teddy bear has very soft brown fur.|Chú gấu bông của mình có bộ lông nâu rất mềm.
sharp|Be careful with that sharp pencil point!|Hãy cẩn thận với đầu bút chì sắc nhọn đó nhé!
smooth|We found a smooth white pebble on the beach.|Chúng mình đã tìm thấy một viên sỏi trắng nhẵn mịn trên bãi biển.
rough|The bark of that old oak tree feels rough.|Vỏ của cây sồi già kia sờ vào thấy thô ráp.
wet|Hang your wet raincoat near the back door.|Hãy treo chiếc áo mưa ướt của bạn ở gần cửa sau nhé.
dry|Mum folded all the dry clothes neatly.|Mẹ đã gấp hết quần áo khô thật gọn gàng.
cheap|These coloured pencils were quite cheap at the shop.|Mấy chiếc bút chì màu này bán ở cửa hàng khá rẻ.
expensive|That golden violin looks very expensive.|Cây đàn vi-ô-lông màu vàng kim kia trông rất đắt tiền.
fast|A bullet train is an amazingly fast vehicle.|Tàu cao tốc là một phương tiện chạy nhanh đáng kinh ngạc.
loud|Did you hear that loud drum from the parade?|Bạn có nghe thấy tiếng trống to từ đoàn diễu hành không?
deep|Little children must not swim in the deep pool.|Các bạn nhỏ không được bơi ở hồ bơi sâu đâu nhé.
shallow|Ducks are paddling happily in the shallow stream.|Những chú vịt đang bì bõm vui vẻ dưới con suối nông.
round|We sat around a round dining table together.|Chúng mình cùng ngồi quanh một chiếc bàn ăn hình tròn.
flat|Put your drawing paper on a flat surface.|Hãy đặt giấy vẽ của bạn lên một bề mặt phẳng nhé.
sweet|This ripe papaya tastes wonderfully sweet.|Quả đu đủ chín này có vị ngọt tuyệt vời.
sour|Fresh yellow lemons always taste very sour.|Những quả chanh vàng tươi lúc nào cũng có vị rất chua.
spicy|My dad enjoys eating spicy beef noodles.|Bố mình thích ăn bún bò cay.
salty|These roasted peanuts taste a little salty.|Mấy hạt đậu phộng rang này có vị hơi mặn.
delicious|Grandma cooked a delicious pot of chicken porridge.|Bà đã nấu một nồi cháo gà thật ngon.
strange|We discovered a strange shell near the rocks.|Chúng mình đã phát hiện ra một vỏ ốc lạ ở gần mấy tảng đá.
wooden|My uncle built a sturdy wooden bookshelf.|Chú mình đã đóng một chiếc giá sách bằng gỗ chắc chắn.`);
// từ|phiên âm|nghĩa|hình|ghi chú|câu tiếng Anh|câu tiếng Việt
const ADV = parse(`#family
relative|/ˈrelətɪv/|họ hàng, người thân|👨‍👩‍👧‍👦||We visit our relatives during the lunar new year.|Chúng mình đi thăm họ hàng vào dịp Tết.
stepmother|/ˈstepmʌðə/|mẹ kế|👩||Her stepmother cooks a warm meal every evening.|Mẹ kế của bạn ấy nấu bữa cơm ấm cúng mỗi tối.
stepfather|/ˈstepfɑːðə/|bố dượng|👨||Tom plays chess with his kind stepfather.|Tom chơi cờ vua cùng người bố dượng tốt bụng.
only child|/ˌəʊnli ˈtʃaɪld/|con một|🧒||My best friend is an only child.|Bạn thân nhất của mình là con một.
get on with|/ɡet ˈɒn wɪð/|hòa thuận với|🤝|cụm động từ|I get on with my older sister.|Mình rất hòa thuận với chị gái.
sibling|/ˈsɪblɪŋ/|anh chị em ruột|👫||Do you have any younger siblings at home?|Bạn có anh chị em ruột nào nhỏ hơn không?
teenager|/ˈtiːneɪdʒə/|thiếu niên|🧑|từ 13 đến 19 tuổi|My cousin became a teenager last month.|Anh họ mình vừa bước sang tuổi thiếu niên tháng trước.
adult|/ˈædʌlt/|người lớn|🧔||There are three adults in the waiting room.|Có ba người lớn trong phòng chờ.
couple|/ˈkʌpəl/|cặp vợ chồng|💑||That happy couple lives next to our house.|Cặp vợ chồng vui vẻ đó sống cạnh nhà mình.
wedding|/ˈwedɪŋ/|đám cưới|💒||We wore our favourite clothes to the wedding.|Chúng mình mặc bộ đồ thích nhất đi dự đám cưới.
generation|/ˌdʒenəˈreɪʃən/|thế hệ|🌳||Three generations live together in this big house.|Ba thế hệ cùng chung sống trong ngôi nhà lớn này.
surname|/ˈsɜːneɪm/|họ (trong tên)|📛||What is your family surname in English?|Họ của gia đình bạn viết bằng tiếng Anh thế nào?
bride|/braɪd/|cô dâu|👰||The bride is wearing a long white dress.|Cô dâu đang mặc một chiếc váy trắng dài.
groom|/ɡruːm/|chú rể|🤵||Did the groom wear a black suit?|Chú rể có mặc bộ com-lê màu đen không?
marriage|/ˈmærɪdʒ/|cuộc hôn nhân|💍||My grandparents have a very happy marriage.|Ông bà mình có một cuộc hôn nhân rất hạnh phúc.
anniversary|/ˌænɪˈvɜːsəri/|ngày kỷ niệm|💐|số nhiều là anniversaries|We baked a cake for their wedding anniversary.|Chúng mình đã nướng bánh cho ngày kỷ niệm cưới của họ.
nickname|/ˈnɪkneɪm/|biệt danh, tên gọi ở nhà|🏷️||Our baby cousin has a very cute nickname.|Em họ nhỏ nhà mình có một biệt danh rất đáng yêu.
childhood|/ˈtʃaɪldhʊd/|tuổi thơ|🧸|danh từ không đếm được|Grandpa told us stories about his childhood.|Ông kể cho chúng mình nghe những chuyện về tuổi thơ của ông.
look after|/lʊk ˈɑːftə/|chăm sóc|🤲|cụm động từ|Can you look after my little kitten today?|Bạn có thể trông chú mèo con nhà mình hôm nay không?
grow up|/ɡrəʊ ˈʌp/|lớn lên, trưởng thành|🌱|cụm động từ; quá khứ là grew up|Where did your mother grow up?|Mẹ bạn đã lớn lên ở đâu thế?
#school
highlighter|/ˈhaɪlaɪtə/|bút nhớ dòng|🖍️||I use a yellow highlighter for new words.|Mình dùng bút nhớ dòng màu vàng để đánh dấu từ mới.
compass|/ˈkʌmpəs/|com-pa, la bàn|🧭|số nhiều là compasses|Can you draw a circle with a compass?|Bạn có thể vẽ hình tròn bằng com-pa không?
atlas|/ˈætləs/|tập bản đồ|🗺️|số nhiều là atlases|There is a big atlas on the library desk.|Có một tập bản đồ lớn trên bàn thư viện.
noticeboard|/ˈnəʊtɪsbɔːd/|bảng thông báo|📌||Our teacher pinned the new timetable on the noticeboard.|Cô giáo đã ghim thời khóa biểu mới lên bảng thông báo.
locker|/ˈlɒkə/|tủ đựng đồ cá nhân|🗄️||Students keep their heavy books in their lockers.|Học sinh cất sách nặng vào trong tủ đồ cá nhân.
assembly|/əˈsembli/|buổi chào cờ, tập trung|🏫|số nhiều là assemblies|We stand neatly in the yard during assembly.|Chúng mình đứng ngay ngắn ngoài sân trong buổi chào cờ.
term|/tɜːm/|học kỳ|📅||Our school has two main terms each year.|Trường mình có hai học kỳ chính mỗi năm.
grade|/ɡreɪd/|khối lớp, điểm số|🎓||My younger brother is in grade four now.|Em trai mình hiện đang học lớp bốn.
paragraph|/ˈpærəɡrɑːf/|đoạn văn|📄||Please read the second paragraph very carefully.|Hãy đọc đoạn văn thứ hai thật cẩn thận nhé.
grammar|/ˈɡræmə/|ngữ pháp|📖|danh từ không đếm được|We are learning past simple grammar today.|Chúng mình đang học ngữ pháp thì quá khứ đơn hôm nay.
#animals
octopus|/ˈɒktəpəs/|con bạch tuộc|🐙|số nhiều là octopuses|An octopus has eight long arms under water.|Một con bạch tuộc có tám xúc tu dài dưới nước.
wolf|/wʊlf/|con sói|🐺|số nhiều là wolves|A grey wolf is running through the snowy forest.|Một con sói xám đang chạy xuyên qua khu rừng tuyết.
feather|/ˈfeðə/|lông vũ|🪶||I found a colourful bird feather in the garden.|Mình nhặt được một chiếc lông chim nhiều màu trong vườn.
whale|/weɪl/|cá voi|🐋||The blue whale is the largest animal on Earth.|Cá voi xanh là loài động vật lớn nhất trên Trái Đất.
shark|/ʃɑːk/|cá mập|🦈||A shark can swim very fast in the sea.|Cá mập có thể bơi rất nhanh dưới biển.
camel|/ˈkæməl/|con lạc đà|🐪||A camel can walk across the hot desert.|Lạc đà có thể đi băng qua sa mạc nóng bức.
squirrel|/ˈskwɪrəl/|con sóc|🐿️||Look at that little squirrel climbing the tall tree!|Nhìn chú sóc nhỏ đang trèo lên cái cây cao kìa!
owl|/aʊl/|con cú mèo|🦉||An owl hunts for small mice at night.|Cú mèo săn những chú chuột nhỏ vào ban đêm.
eagle|/ˈiːɡəl/|chim đại bàng|🦅||An eagle has very sharp eyes for seeing far.|Chim đại bàng có đôi mắt rất tinh để nhìn xa.
tortoise|/ˈtɔːtəs/|rùa cạn|🐢|rùa sống trên cạn, khác turtle|Our pet tortoise walks slowly on the grass.|Chú rùa cạn nhà mình bước đi chậm rãi trên bãi cỏ.
swan|/swɒn/|thiên nga|🦢||There are two white swans swimming on the lake.|Có hai con thiên nga trắng đang bơi trên mặt hồ.
insect|/ˈɪnsekt/|côn trùng|🐞||Every insect has six legs on its body.|Mỗi loài côn trùng đều có sáu chân trên cơ thể.
deer|/dɪə/|con hươu, con nai|🦌|số nhiều vẫn là deer|There is a brown deer near the stream.|Có một chú hươu nâu ở gần con suối.
parrot|/ˈpærət/|con vẹt|🦜||Can that colourful parrot say hello?|Chú vẹt nhiều màu kia có biết nói xin chào không?
panda|/ˈpændə/|con gấu trúc|🐼||The hungry panda is eating green bamboo.|Chú gấu trúc đói bụng đang ăn tre xanh.
bat|/bæt/|con dơi|🦇||A bat sleeps upside down inside a cave.|Con dơi ngủ treo ngược bên trong hang động.
spider|/ˈspaɪdə/|con nhện|🕷️||I saw a tiny spider on the window.|Mình thấy một con nhện bé tí trên cửa sổ.
lizard|/ˈlɪzəd/|con thằn lằn|🦎||A green lizard ran across the garden wall.|Một con thằn lằn xanh chạy ngang qua bức tường vườn.
hippo|/ˈhɪpəʊ/|con hà mã|🦛|viết tắt của hippopotamus|Two big hippos are swimming in the river.|Hai con hà mã lớn đang bơi dưới sông.
dinosaur|/ˈdaɪnəsɔː/|con khủng long|🦕||We saw huge dinosaur bones at the museum.|Chúng mình đã thấy những bộ xương khủng long khổng lồ ở bảo tàng.
#colours
navy|/ˈneɪvi/|màu xanh tím than|🟦||My school uniform has a neat navy skirt.|Đồng phục trường mình có chân váy màu xanh tím than gọn gàng.
turquoise|/ˈtɜːkwɔɪz/|màu xanh ngọc|💎||The shallow sea looks bright turquoise in the sun.|Nước biển cạn trông có màu xanh ngọc tươi dưới nắng.
beige|/beɪʒ/|màu be|📜||Dad bought a soft beige sofa for our flat.|Bố đã mua một chiếc ghế sô-pha màu be êm ái cho căn hộ.
pale|/peɪl/|nhạt màu|☁️||She painted her bedroom walls pale blue.|Chị ấy sơn tường phòng ngủ màu xanh dương nhạt.
striped|/straɪpt/|có kẻ sọc|🦓||He is wearing a bright blue striped shirt.|Cậu ấy đang mặc một chiếc áo sơ mi kẻ sọc màu xanh tươi.
spotted|/ˈspɒtɪd/|có chấm bi, đốm|🍄||I drew a funny spotted puppy in art class.|Mình đã vẽ một chú cún đốm ngộ nghĩnh trong giờ Mĩ thuật.
pattern|/ˈpætən/|hoa văn, họa tiết|🎨||This traditional scarf has a lovely flower pattern.|Chiếc khăn truyền thống này có họa tiết hoa rất đẹp.
cone|/kəʊn/|hình nón|🍦||A traditional Vietnamese hat looks like a cone.|Chiếc nón lá Việt Nam trông giống một hình nón.
cylinder|/ˈsɪlɪndə/|hình trụ|🥫||A drink can has the shape of a cylinder.|Một lon nước uống có hình dạng giống hình trụ.
pyramid|/ˈpɪrəmɪd/|hình chóp|🔺||We made a paper pyramid in our maths lesson.|Chúng mình đã làm một hình chóp bằng giấy trong giờ Toán.
sphere|/sfɪə/|hình cầu|🌐||Our planet Earth is shaped like a huge sphere.|Hành tinh Trái Đất của chúng ta có hình dạng như một khối cầu khổng lồ.
angle|/ˈæŋɡəl/|góc (hình học)|📐||How many angles does a square have?|Một hình vuông có bao nhiêu góc?
violet|/ˈvaɪələt/|màu tím hoa cà|💜|một trong bảy màu cầu vồng|There are lovely violet flowers in our garden.|Có những bông hoa màu tím hoa cà thật đẹp trong vườn nhà mình.
bronze|/brɒnz/|màu đồng|🥉||My brother won a bronze medal last week.|Anh trai mình đã giành huy chương đồng tuần trước.
golden|/ˈɡəʊldən/|màu vàng óng|✨|tính từ của gold|Look at the golden sun above the sea!|Nhìn mặt trời vàng óng trên mặt biển kìa!
plain|/pleɪn/|trơn, không họa tiết|⬜|trái nghĩa với striped, spotted|She is wearing a plain white T-shirt.|Bạn ấy đang mặc một chiếc áo phông trắng trơn.
checked|/tʃekt/|có kẻ ca-rô|🏁||Do you like my new checked shirt?|Bạn có thích chiếc áo sơ mi kẻ ca-rô mới của mình không?
shade|/ʃeɪd/|sắc độ màu|🎨||I chose a light shade of green.|Mình đã chọn một sắc xanh lá cây nhạt.
curved|/kɜːvd/|cong, có đường cong|🌙|trái nghĩa với straight|Can you draw a curved line with chalk?|Bạn có thể vẽ một đường cong bằng phấn không?
semicircle|/ˈsemisɜːkəl/|hình bán nguyệt|🌓|nửa hình tròn|The pupils are sitting in a big semicircle.|Các bạn học sinh đang ngồi thành một hình bán nguyệt lớn.
#numbers
third|/θɜːd/|thứ ba|🥉||Our classroom is on the third floor.|Lớp học của chúng mình ở tầng ba.
fourth|/fɔːθ/|thứ tư|4️⃣|có chữ u, khác forty (40)|April is the fourth month of the year.|Tháng Tư là tháng thứ tư trong năm.
fifth|/fɪfθ/|thứ năm|5️⃣|viết fifth, không viết fiveth|My sister won fifth prize in the race.|Chị gái mình giành giải năm trong cuộc thi chạy.
tenth|/tenθ/|thứ mười|🔟||This is the tenth day of our summer holiday.|Đây là ngày thứ mười trong kỳ nghỉ hè của chúng mình.
zero|/ˈzɪərəʊ/|số không|0️⃣||Water freezes at zero degrees Celsius.|Nước đóng băng ở không độ C.
thousand|/ˈθaʊzənd/|một nghìn|🔢||Our school library has over five thousand books.|Thư viện trường mình có hơn năm nghìn quyển sách.
million|/ˈmɪljən/|một triệu|🌍||Many millions of people live in big cities.|Hàng triệu người sinh sống tại các thành phố lớn.
half|/hɑːf/|một nửa|🌓|chữ l câm; số nhiều là halves|I ate half of the sweet red apple.|Mình đã ăn một nửa quả táo đỏ ngọt lịm.
quarter|/ˈkwɔːtə/|một phần tư|🍕||He cut the round pizza into four quarters.|Anh ấy cắt chiếc bánh pi-za tròn thành bốn phần tư.
double|/ˈdʌbəl/|gấp đôi|✌️||Can I have a double scoop of ice cream?|Mình có thể gọi hai viên kem được không?
dozen|/ˈdʌzən/|một tá (12 cái)|🥚||Mum bought a dozen fresh eggs at the market.|Mẹ đã mua một tá trứng tươi ở chợ.
pair|/peə/|một đôi, một cặp|👟|đồng âm với pear (quả lê)|I need a new pair of warm socks.|Mình cần một đôi tất ấm mới.
eighth|/eɪtθ/|thứ tám|8️⃣|chỉ có một chữ t (eight + h)|August is the eighth month of the year.|Tháng Tám là tháng thứ tám trong năm.
ninth|/naɪnθ/|thứ chín|9️⃣|bỏ chữ e ở nine trước khi thêm th|I finished in ninth place yesterday.|Hôm qua mình về đích ở vị trí thứ chín.
billion|/ˈbɪljən/|một tỷ|🌍|bằng một nghìn triệu|Over eight billion people live on Earth.|Hơn tám tỷ người đang sinh sống trên Trái Đất.
once|/wʌns/|một lần|☝️|đọc âm đầu là /w/|We visit our seaside hometown once a year.|Chúng mình về thăm quê biển mỗi năm một lần.
twice|/twaɪs/|hai lần|✌️||You should brush your teeth twice a day.|Bạn nên đánh răng hai lần mỗi ngày.
total|/ˈtəʊtəl/|tổng số|➕||What is the total cost of these books?|Tổng giá tiền của những quyển sách này là bao nhiêu?
even|/ˈiːvən/|chẵn (số chẵn)|2️⃣|số chia hết cho 2|Is twelve an even number?|Số mười hai có phải là số chẵn không?
odd|/ɒd/|lẻ (số lẻ)|1️⃣|số không chia hết cho 2|There are five odd numbers below ten.|Có năm số lẻ nhỏ hơn mười.
#food
yoghurt|/ˈjɒɡət/|sữa chua|🥣|chính tả Anh-Anh là yoghurt|I eat strawberry yoghurt after my school lunch.|Mình ăn sữa chua dâu sau bữa trưa ở trường.
butter|/ˈbʌtə/|bơ (làm từ sữa)|🧈||She spread some yellow butter on her warm bread.|Chị ấy phết một ít bơ vàng lên bánh mì ấm.
honey|/ˈhʌni/|mật ong|🍯||Bees make sweet golden honey from garden flowers.|Loài ong làm ra mật ong vàng ngọt từ hoa trong vườn.
jam|/dʒæm/|mứt hoa quả|🍓||Do you like peach jam on your toast?|Bạn có thích ăn mứt đào với bánh mì nướng không?
sausage|/ˈsɒsɪdʒ/|xúc xích|🌭||Dad cooked two grilled sausages for our picnic.|Bố đã nướng hai cây xúc xích cho buổi dã ngoại.
steak|/steɪk/|thịt bít-tết|🥩||My uncle ordered a hot beef steak for dinner.|Chú mình gọi một phần thịt bò bít-tết nóng cho bữa tối.
salad|/ˈsæləd/|món sa-lát|🥗||We made a fresh green salad with sweet tomatoes.|Chúng mình làm một đĩa sa-lát xanh tươi cùng cà chua ngọt.
pancake|/ˈpænkeɪk/|bánh kếp|🥞||Mum is making fluffy pancakes in the kitchen.|Mẹ đang rán những chiếc bánh kếp mềm xốp trong bếp.
flour|/flaʊə/|bột mì|🌾|đồng âm với flower (bông hoa)|You need white flour to bake a birthday cake.|Bạn cần bột mì trắng để nướng bánh sinh nhật.
cereal|/ˈsɪəriəl/|ngũ cốc ăn sáng|🥄||He eats a bowl of cereal with cold milk.|Cậu ấy ăn một bát ngũ cốc với sữa lạnh.
snack|/snæk/|đồ ăn vặt|🍿||We bring healthy fruit snacks for break time.|Chúng mình mang đồ ăn vặt từ trái cây tốt cho sức khỏe vào giờ ra chơi.
dessert|/dɪˈzɜːt/|món tráng miệng|🍮|hai chữ s, khác desert (sa mạc)|What is your favourite dessert after dinner?|Món tráng miệng yêu thích nhất của bạn sau bữa tối là gì?
toast|/təʊst/|bánh mì nướng|🍞|danh từ không đếm được|I ate two slices of toast for breakfast.|Mình đã ăn hai lát bánh mì nướng cho bữa sáng.
omelette|/ˈɒmlət/|trứng tráng|🍳|chính tả Anh-Anh là omelette|Dad is making a cheese omelette right now.|Bố đang làm món trứng tráng phô mai ngay lúc này.
pasta|/ˈpæstə/|mì Ý|🍝|danh từ không đếm được|Do you want tomato sauce on your pasta?|Bạn có muốn thêm sốt cà chua lên mì Ý không?
curry|/ˈkʌri/|món cà ri|🍛||This hot chicken curry smells really delicious!|Món cà ri gà nóng hổi này thơm ngon quá đi!
seafood|/ˈsiːfuːd/|hải sản|🦐|danh từ không đếm được|We enjoyed fresh seafood by the beach.|Chúng mình đã thưởng thức hải sản tươi ngon bên bãi biển.
pie|/paɪ/|bánh nướng nhân|🥧||There is a warm apple pie on the table.|Có một chiếc bánh táo nướng ấm nóng trên bàn.
lemonade|/ˌleməˈneɪd/|nước chanh|🍋|danh từ không đếm được|Can I have a glass of cold lemonade?|Mình có thể xin một ly nước chanh mát lạnh được không?
meal|/miːl/|bữa ăn|🍽️||Our family eats three healthy meals every day.|Gia đình mình ăn ba bữa lành mạnh mỗi ngày.
#fruits
blueberry|/ˈbluːbəri/|quả việt quất|🫐|số nhiều là blueberries|I love sweet blueberries in my morning yoghurt.|Mình thích ăn việt quất ngọt cùng sữa chua buổi sáng.
lime|/laɪm/|quả chanh xanh|🍋|chanh xanh, khác lemon (chanh vàng)|Vietnamese people often squeeze fresh lime onto noodles.|Người Việt Nam thường vắt chanh tươi vào tô phở.
plum|/plʌm/|quả mận|🍑||Grandma washed a bowl of juicy purple plums.|Bà đã rửa một bát mận tím mọng nước.
grapefruit|/ˈɡreɪpfruːt/|quả bưởi chùm|🍊||This fresh pink grapefruit tastes slightly sour.|Quả bưởi chùm ruột hồng tươi này có vị hơi chua.
lychee|/ˈliːtʃiː/|quả vải|🔴||Sweet lychees are very popular in summer here.|Quả vải ngọt rất được ưa chuộng vào mùa hè ở đây.
dragon fruit|/ˈdræɡən fruːt/|quả thanh long|🐉||A dragon fruit has bright pink skin outside.|Quả thanh long có lớp vỏ màu hồng tươi bên ngoài.
lettuce|/ˈletɪs/|rau xà lách|🥬||She put crispy green lettuce inside the sandwich.|Chị ấy kẹp rau xà lách xanh giòn vào bánh mì.
spinach|/ˈspɪnɪtʃ/|rau chân vịt|🌿||Eating green spinach helps your body grow strong.|Ăn rau chân vịt giúp cơ thể bạn phát triển khỏe mạnh.
sweet potato|/ˌswiːt pəˈteɪtəʊ/|củ khoai lang|🍠|số nhiều là sweet potatoes|We roasted warm sweet potatoes over the camp fire.|Chúng mình nướng khoai lang ấm nóng trên lửa trại.
aubergine|/ˈəʊbəʒiːn/|quả cà tím|🍆|tiếng Anh-Anh, Mỹ là eggplant|Dad cooked soft aubergines with garlic for lunch.|Bố nấu món cà tím mềm xào tỏi cho bữa trưa.
chilli|/ˈtʃɪli/|quả ớt cay|🌶️|tiếng Anh-Anh viết hai chữ l|This red chilli is much too spicy for children!|Quả ớt đỏ này cay quá mức đối với trẻ em!
peanut|/ˈpiːnʌt/|hạt lạc, đậu phộng|🥜||My grandfather likes eating roasted peanuts with tea.|Ông mình thích ăn lạc rang khi uống trà.
tangerine|/ˌtændʒəˈriːn/|quả quýt|🍊||I peeled a sweet tangerine for my sister.|Mình đã bóc một quả quýt ngọt cho em gái.
guava|/ˈɡwɑːvə/|quả ổi|🍏||There are green guavas growing on that tree.|Có những quả ổi xanh đang mọc trên cái cây kia.
raspberry|/ˈrɑːzbəri/|quả mâm xôi|🍓|chữ p câm; số nhiều là raspberries|She put fresh raspberries on the birthday cake.|Chị ấy đặt những quả mâm xôi tươi lên chiếc bánh sinh nhật.
olive|/ˈɒlɪv/|quả ô-liu|🫒||Do you like black olives on your pizza?|Bạn có thích quả ô-liu đen trên bánh pi-za không?
cauliflower|/ˈkɒliflaʊə/|súp lơ trắng|🥦||Mum is washing a big white cauliflower.|Mẹ đang rửa một bông súp lơ trắng to.
courgette|/kɔːˈʒet/|quả bí ngòi|🥒|tiếng Anh-Anh, Mỹ là zucchini|We bought two fresh courgettes at the market.|Chúng mình đã mua hai quả bí ngòi tươi ở chợ.
spring onion|/ˌsprɪŋ ˈʌnjən/|hành lá|🌱|tiếng Anh-Anh, Mỹ là green onion|Please chop some spring onions for the soup.|Hãy thái nhỏ một ít hành lá cho nồi canh nhé.
almond|/ˈɑːmənd/|hạt hạnh nhân|🌰|chữ l câm|Roasted almonds are a very healthy snack.|Hạt hạnh nhân rang là một món ăn vặt rất tốt cho sức khỏe.
#body
elbow|/ˈelbəʊ/|khuỷu tay|💪||Please keep your elbows off the dinner table.|Đừng chống khuỷu tay lên bàn ăn nhé.
ankle|/ˈæŋkəl/|mắt cá chân|🦶||He hurt his left ankle while playing football.|Cậu ấy bị đau mắt cá chân trái khi đang đá bóng.
wrist|/rɪst/|cổ tay|⌚|chữ w câm|She wears a small watch on her wrist.|Chị ấy đeo một chiếc đồng hồ nhỏ ở cổ tay.
thumb|/θʌm/|ngón tay cái|👍|chữ b câm|Give me a thumbs up if you agree!|Hãy giơ ngón cái lên nếu bạn đồng ý nhé!
chin|/tʃɪn/|cái cằm|🧔||The little boy rested his chin on his hands.|Cậu bé chống cằm lên đôi bàn tay.
cheek|/tʃiːk/|cái má|😊||The baby has soft pink cheeks.|Em bé có đôi má hồng mềm mịn.
forehead|/ˈfɔːhed/|cái trán|🙆||Mum touched my warm forehead to check my fever.|Mẹ sờ vào trán ấm của mình để kiểm tra xem có sốt không.
cough|/kɒf/|cơn ho, bị ho|😷|đuôi gh đọc là /f/|Drink warm honey water when you have a cough.|Hãy uống nước mật ong ấm khi bạn bị ho.
sore throat|/ˌsɔː ˈθrəʊt/|đau họng|🧣||I cannot sing loudly because of my sore throat.|Mình không thể hát to vì bị đau họng.
earache|/ˈɪəreɪk/|đau tai|👂||The doctor checked my ear for my earache.|Bác sĩ đã kiểm tra tai cho chứng đau tai của mình.
medicine|/ˈmedsən/|thuốc uống|💊||Take this medicine after eating your breakfast.|Hãy uống thuốc này sau khi ăn sáng nhé.
bandage|/ˈbændɪdʒ/|băng gạc y tế|🩹||The school nurse put a clean bandage on his knee.|Cô y tá trường đã dán băng gạc sạch lên đầu gối cậu ấy.
brain|/breɪn/|bộ não|🧠||Your brain helps you think every single day.|Bộ não giúp bạn suy nghĩ mỗi ngày.
bone|/bəʊn/|cái xương|🦴||Drinking milk makes our bones very strong.|Uống sữa giúp xương của chúng mình rất chắc khỏe.
muscle|/ˈmʌsəl/|cơ bắp|💪|chữ c câm|We use leg muscles to run fast.|Chúng mình dùng cơ chân để chạy nhanh.
eyebrow|/ˈaɪbraʊ/|lông mày|🤨||Grandpa has thick grey eyebrows above his eyes.|Ông mình có đôi lông mày màu xám rậm phía trên mắt.
beard|/bɪəd/|bộ râu|🧔||Does your uncle have a long brown beard?|Chú bạn có bộ râu dài màu nâu không?
flu|/fluː/|bệnh cúm|🤒||My cousin caught the flu last week.|Anh họ mình đã bị cảm cúm tuần trước.
sneeze|/sniːz/|hắt hơi|🤧|vừa là động từ vừa là danh từ|Please cover your mouth when you sneeze.|Hãy che miệng lại khi bạn hắt hơi nhé.
plaster|/ˈplɑːstə/|băng dán cá nhân|🩹|tiếng Anh-Anh dùng cho băng dán vết thương nhỏ|I put a clean plaster on my finger.|Mình đã dán một miếng băng cá nhân sạch lên ngón tay.
#feelings
disappointed|/ˌdɪsəˈpɔɪntɪd/|thất vọng|😞||We felt disappointed when the heavy rain stopped our match.|Chúng mình thấy thất vọng khi cơn mưa lớn làm dừng trận đấu.
amazed|/əˈmeɪzd/|kinh ngạc, thích thú|🤩||I was amazed by the huge dinosaur skeleton.|Mình thật sự kinh ngạc trước bộ xương khủng long khổng lồ.
frightened|/ˈfraɪtənd/|hoảng sợ|😨||Our little puppy gets frightened during loud thunderstorms.|Chú cún nhỏ nhà mình hay hoảng sợ khi có sấm sét to.
annoyed|/əˈnɔɪd/|bực mình, khó chịu|😒||She felt annoyed because her pen stopped working.|Bạn ấy thấy bực mình vì cây bút bị hết mực.
grateful|/ˈɡreɪtfəl/|biết ơn|🙏||I am very grateful for your kind help.|Mình rất biết ơn sự giúp đỡ tốt bụng của bạn.
delighted|/dɪˈlaɪtɪd/|vui sướng, hài lòng|😄||My parents were delighted with my good school report.|Bố mẹ mình rất vui sướng với bảng điểm tốt của mình.
anxious|/ˈæŋkʃəs/|bồn chồn, lo âu|😰||Are you feeling anxious about the speaking test?|Bạn có đang thấy lo âu về bài thi nói không?
homesick|/ˈhəʊmsɪk/|nhớ nhà|🏠||He felt homesick on his first night at camp.|Cậu ấy thấy nhớ nhà vào đêm đầu tiên đi cắm trại.
hopeful|/ˈhəʊpfəl/|đầy hy vọng|🌟||Our team is hopeful about winning the school cup.|Đội chúng mình rất hy vọng sẽ giành được cúp của trường.
pleased|/pliːzd/|hài lòng, vui lòng|😊||The teacher was pleased with our neat notebooks.|Cô giáo rất hài lòng với những quyển vở sạch đẹp của chúng mình.
shocked|/ʃɒkt/|sửng sốt, bị sốc|😱||We were shocked to see snow in our town!|Chúng mình thật sửng sốt khi thấy tuyết rơi ở thị trấn!
miserable|/ˈmɪzərəbəl/|buồn bã, ủ rũ|😢||He looked miserable because he lost his favourite toy.|Cậu ấy trông buồn bã vì đánh mất món đồ chơi yêu thích.
afraid|/əˈfreɪd/|sợ hãi|😨|thường dùng afraid of|My little sister is afraid of loud thunder.|Em gái mình sợ tiếng sấm to.
glad|/ɡlæd/|vui mừng|😊||I am so glad to see you today!|Mình rất vui mừng khi gặp bạn hôm nay!
thankful|/ˈθæŋkfəl/|biết ơn|🙏||We are thankful for our kind teachers.|Chúng mình rất biết ơn những thầy cô tốt bụng.
relieved|/rɪˈliːvd/|nhẹ nhõm, thở phào|😌||Are you relieved after finishing that hard test?|Bạn có thấy nhẹ nhõm sau khi làm xong bài kiểm tra khó đó không?
thrilled|/θrɪld/|vô cùng phấn khích|🤩||The children were thrilled about the school trip.|Các bạn nhỏ vô cùng phấn khích về chuyến dã ngoại của trường.
exhausted|/ɪɡˈzɔːstɪd/|kiệt sức, mệt lử|😫|chữ h câm|I feel exhausted after playing football all afternoon.|Mình thấy mệt lử sau khi đá bóng suốt buổi chiều.
guilty|/ˈɡɪlti/|cảm thấy có lỗi|😔|chữ u câm|Leo looked guilty about breaking the flower pot.|Leo trông có lỗi vì đã làm vỡ chậu hoa.
mood|/muːd/|tâm trạng|🎭||Why is your friend in a great mood?|Sao bạn của bạn lại có tâm trạng tuyệt vời thế?
#clothes
trainers|/ˈtreɪnəz/|giày thể thao|👟|tiếng Anh-Anh, Mỹ là sneakers|I always wear my white trainers for PE.|Mình luôn mang đôi giày thể thao trắng trong giờ Thể dục.
hoodie|/ˈhʊdi/|áo khoác có mũ|🧥||He put on a grey hoodie before going outside.|Cậu ấy mặc chiếc áo khoác có mũ màu xám trước khi ra ngoài.
blouse|/blaʊz/|áo sơ mi nữ, áo kiểu|👚||My aunt is wearing a pretty floral blouse.|Cô của mình đang mặc một chiếc áo kiểu hoa rất xinh.
suit|/suːt/|bộ com-lê|🤵||My father wears a smart dark suit at work.|Bố mình mặc bộ com-lê tối màu lịch sự khi đi làm.
tie|/taɪ/|cà vạt|👔||My older brother wears a neat red school tie.|Anh trai mình thắt một chiếc cà vạt đỏ gọn gàng của trường.
slippers|/ˈslɪpəz/|dép đi trong nhà|🩴||I wear my warm wool slippers inside the house.|Mình đi đôi dép len ấm ở trong nhà.
sunglasses|/ˈsʌnɡlɑːsɪz/|kính râm|🕶️|luôn dùng ở dạng số nhiều|Do you wear sunglasses on bright sunny days?|Bạn có đeo kính râm vào những ngày nắng gắt không?
necklace|/ˈnekləs/|vòng cổ|📿||Mum got a silver necklace for her birthday.|Mẹ nhận được một chiếc vòng cổ bạc vào ngày sinh nhật.
handbag|/ˈhændbæɡ/|túi xách tay|👜||She keeps her house keys inside her brown handbag.|Cô ấy cất chìa khóa nhà bên trong chiếc túi xách màu nâu.
apron|/ˈeɪprən/|tạp dề|👩‍🍳||Put on an apron before you start baking!|Hãy đeo tạp dề vào trước khi bạn bắt đầu làm bánh nhé!
zip|/zɪp/|khóa kéo|🤐|tiếng Anh-Anh, Mỹ là zipper|The zip on my blue jacket is stuck.|Khóa kéo trên chiếc áo khoác xanh của mình bị kẹt rồi.
sleeve|/sliːv/|tay áo|👕||Roll up your long sleeves before washing your hands.|Hãy xắn tay áo dài lên trước khi rửa tay nhé.
jumper|/ˈdʒʌmpə/|áo len chui đầu|🧶|tiếng Anh-Anh, rất thông dụng|I wore a thick woollen jumper this morning.|Sáng nay mình đã mặc một chiếc áo len dày.
flip-flops|/ˈflɪp flɒps/|dép xỏ ngón|🩴|luôn dùng ở dạng số nhiều|Do you wear flip-flops on the sandy beach?|Bạn có đi dép xỏ ngón trên bãi biển đầy cát không?
shoelace|/ˈʃuːleɪs/|dây giày|👟||Tie your shoelaces before you start running!|Hãy buộc dây giày trước khi bạn bắt đầu chạy nhé!
helmet|/ˈhelmɪt/|mũ bảo hiểm|⛑️||We always wear a helmet when riding bikes.|Chúng mình luôn đội mũ bảo hiểm khi đi xe đạp.
collar|/ˈkɒlə/|cổ áo|👔||My school shirt has a neat white collar.|Áo sơ mi đi học của mình có cổ áo màu trắng gọn gàng.
bracelet|/ˈbreɪslət/|vòng đeo tay|📿||Lan is making a colourful bead bracelet.|Lan đang làm một chiếc vòng tay hạt cườm nhiều màu sắc.
jewellery|/ˈdʒuːəlri/|đồ trang sức|💎|chính tả Anh-Anh; không đếm được|Mum keeps her silver jewellery inside a box.|Mẹ cất đồ trang sức bằng bạc ở trong một chiếc hộp.
purse|/pɜːs/|cái ví nhỏ|👛||There are three shiny coins in my purse.|Có ba đồng xu sáng bóng trong chiếc ví nhỏ của mình.
#house
balcony|/ˈbælkəni/|ban công|🏢|số nhiều là balconies|Grandma waters her colourful flowers on the balcony.|Bà tưới những chậu hoa rực rỡ ngoài ban công.
ceiling|/ˈsiːlɪŋ/|trần nhà|💡||There is a quiet fan on our bedroom ceiling.|Có một chiếc quạt chạy êm trên trần phòng ngủ của chúng mình.
basement|/ˈbeɪsmənt/|tầng hầm|⬇️||We store our old bicycles in the cool basement.|Chúng mình cất mấy chiếc xe đạp cũ dưới tầng hầm mát mẻ.
hallway|/ˈhɔːlweɪ/|hành lang trong nhà|🚪||Please leave your wet umbrella in the hallway.|Hãy để chiếc ô ướt của bạn ở hành lang nhé.
curtain|/ˈkɜːtən/|rèm cửa|🪟||Open the curtains to let the morning sunlight in.|Hãy kéo rèm cửa ra để đón nắng sáng vào phòng.
carpet|/ˈkɑːpɪt/|thảm trải sàn|🧶||Our cat loves sleeping on the soft red carpet.|Con mèo nhà mình thích ngủ trên tấm thảm đỏ êm ái.
cushion|/ˈkʊʃən/|gối tựa ghế|🛋️||There are four bright cushions on the living room sofa.|Có bốn chiếc gối tựa sáng màu trên ghế sô-pha phòng khách.
blanket|/ˈblæŋkɪt/|cái chăn|🛏️||I need an extra blanket on cold winter nights.|Mình cần thêm một chiếc chăn vào những đêm đông lạnh.
pillow|/ˈpɪləʊ/|cái gối ngủ|☁️||My soft white pillow helps me sleep very well.|Chiếc gối trắng êm giúp mình ngủ rất ngon.
shelf|/ʃelf/|cái kệ, giá đỡ|📚|số nhiều là shelves|Put that heavy dictionary back on the wooden shelf.|Hãy đặt cuốn từ điển nặng đó lại lên kệ gỗ nhé.
tap|/tæp/|vòi nước|🚰|tiếng Anh-Anh, Mỹ là faucet|Remember to turn off the tap after brushing teeth.|Hãy nhớ khóa vòi nước sau khi đánh răng nhé.
chimney|/ˈtʃɪmni/|ống khói|🏠||White smoke is rising from the brick chimney.|Khói trắng đang bay lên từ chiếc ống khói bằng gạch.
garage|/ˈɡærɑːʒ/|nhà để xe|🚗||Dad parked our blue car inside the garage.|Bố đã đỗ chiếc ô tô màu xanh trong nhà để xe.
attic|/ˈætɪk/|gác mái|🏠||There are old wooden boxes in the attic.|Có những chiếc hộp gỗ cũ trên gác mái.
fence|/fens/|hàng rào|🪵||Our neighbour is painting the white garden fence.|Bác hàng xóm nhà mình đang sơn lại hàng rào vườn màu trắng.
armchair|/ˈɑːmtʃeə/|ghế bành|🪑||Grandma likes reading in her soft armchair.|Bà thích đọc sách trên chiếc ghế bành êm ái của bà.
washing machine|/ˈwɒʃɪŋ məʃiːn/|máy giặt|🧺||Can you turn on the washing machine?|Bạn có thể bật máy giặt lên không?
soap|/səʊp/|xà phòng|🧼|danh từ không đếm được|We wash our hands with soap before dinner.|Chúng mình rửa tay bằng xà phòng trước bữa tối.
toothbrush|/ˈtuːθbrʌʃ/|bàn chải đánh răng|🪥|số nhiều là toothbrushes|Where did you leave your green toothbrush?|Bạn để bàn chải đánh răng màu xanh ở đâu rồi?
towel|/ˈtaʊəl/|khăn tắm, khăn lau|🛁||I dried my wet hair with a towel.|Mình đã lau khô mái tóc ướt bằng một chiếc khăn.
#jobs
architect|/ˈɑːkɪtekt/|kiến trúc sư|📐||An architect designs modern bridges for the city.|Kiến trúc sư thiết kế những cây cầu hiện đại cho thành phố.
chef|/ʃef/|bếp trưởng|👨‍🍳|ch đọc là /ʃ/, khác cook|The head chef cooked a wonderful seafood soup.|Người bếp trưởng đã nấu một món súp hải sản tuyệt ngon.
journalist|/ˈdʒɜːnəlɪst/|nhà báo|📰||That journalist writes interesting stories for a newspaper.|Nhà báo đó viết những bài báo thú vị cho một tờ báo.
photographer|/fəˈtɒɡrəfə/|nhiếp ảnh gia|📸||A friendly photographer took our class photo yesterday.|Một nhiếp ảnh gia thân thiện đã chụp ảnh lớp mình hôm qua.
pharmacist|/ˈfɑːməsɪst/|dược sĩ|💊||The kind pharmacist explained how to take the medicine.|Cô dược sĩ tốt bụng đã giải thích cách uống thuốc.
librarian|/laɪˈbreəriən/|thủ thư|📚||Ask the school librarian if you need a book.|Hãy hỏi cô thủ thư ở trường nếu bạn cần tìm sách.
electrician|/ɪˌlekˈtrɪʃən/|thợ điện|💡||An electrician fixed the broken light in our kitchen.|Một bác thợ điện đã sửa chiếc đèn hỏng trong bếp nhà mình.
plumber|/ˈplʌmə/|thợ sửa ống nước|🔧|chữ b câm|We called a plumber to repair the leaking tap.|Chúng mình đã gọi thợ sửa ống nước để sửa vòi bị rỉ.
carpenter|/ˈkɑːpəntə/|thợ mộc|🪚||The skilled carpenter built a sturdy wooden dining table.|Người thợ mộc khéo tay đã đóng một chiếc bàn ăn gỗ chắc chắn.
actor|/ˈæktə/|diễn viên|🎭||My older brother wants to become a stage actor.|Anh trai mình muốn trở thành một diễn viên sân khấu.
accountant|/əˈkaʊntənt/|kế toán viên|🧮||An accountant checks the money for a big company.|Kế toán viên kiểm tra tiền bạc cho một công ty lớn.
receptionist|/rɪˈsepʃənɪst/|nhân viên lễ tân|🛎️||The hotel receptionist gave us our room keys.|Nhân viên lễ tân khách sạn đã đưa chìa khóa phòng cho chúng mình.
gardener|/ˈɡɑːdənə/|người làm vườn|🌿||The gardener is watering the bright red roses.|Bác làm vườn đang tưới những bông hồng đỏ thắm.
cashier|/kæˈʃɪə/|nhân viên thu ngân|💳||We paid the friendly cashier at the supermarket.|Chúng mình đã trả tiền cho cô thu ngân thân thiện ở siêu thị.
detective|/dɪˈtektɪv/|thám tử|🕵️||There is a famous detective in this story.|Có một vị thám tử nổi tiếng trong câu chuyện này.
sailor|/ˈseɪlə/|thủy thủ|⛵||My grandfather was a brave sailor long ago.|Ngày xưa ông mình từng là một thủy thủ dũng cảm.
inventor|/ɪnˈventə/|nhà phát minh|💡||Do you want to become a great inventor?|Bạn có muốn trở thành một nhà phát minh tài ba không?
designer|/dɪˈzaɪnə/|nhà thiết kế|🎨||My aunt is a talented clothes designer.|Cô của mình là một nhà thiết kế trang phục tài năng.
flight attendant|/ˈflaɪt ətendənt/|tiếp viên hàng không|✈️||The flight attendant brought us some warm water.|Cô tiếp viên hàng không đã mang cho chúng mình một ít nước ấm.
programmer|/ˈprəʊɡræmə/|lập trình viên|💻||A computer programmer can build fun educational games.|Một lập trình viên máy tính có thể tạo ra các trò chơi giáo dục thú vị.
#weather
drizzle|/ˈdrɪzəl/|mưa phùn|🌦️||Light drizzle is falling over the quiet street.|Cơn mưa phùn nhẹ đang rơi trên con phố yên tĩnh.
forecast|/ˈfɔːkɑːst/|dự báo thời tiết|📺||Did you watch the weather forecast on TV?|Bạn có xem dự báo thời tiết trên ti vi không?
humid|/ˈhjuːmɪd/|ẩm ướt, nồm ẩm|💧||The summer air feels very humid in July.|Không khí mùa hè có cảm giác rất ẩm vào tháng Bảy.
breeze|/briːz/|gió nhẹ, gió mát|🍃||A cool breeze is blowing from the blue sea.|Một làn gió mát nhẹ đang thổi từ biển xanh vào.
shower|/ˈʃaʊə/|cơn mưa rào ngắn|🌧️||Take an umbrella because there might be a shower.|Hãy mang theo ô vì có thể sẽ có cơn mưa rào ngắn.
hail|/heɪl/|mưa đá|🧊||Small pieces of hail hit our classroom windows.|Những hạt mưa đá nhỏ đập vào cửa sổ lớp học của chúng mình.
mist|/mɪst/|sương mù nhẹ|🌫️||White mist covered the green mountains early in spring.|Làn sương nhẹ phủ kín những ngọn núi xanh vào đầu xuân.
frost|/frɒst/|sương giá|❄️||There is white frost on the grass this morning.|Có lớp sương giá trắng trên bãi cỏ sáng nay.
flood|/flʌd/|lũ lụt|🌊||Heavy rain caused a big flood near the river.|Mưa lớn đã gây ra trận lũ lụt lớn gần con sông.
drought|/draʊt/|hạn hán|🏜️||Farmers worry when a long drought dries their fields.|Người nông dân rất lo lắng khi hạn hán kéo dài làm khô ruộng.
degree|/dɪˈɡriː/|độ (nhiệt độ)|🌡️||It is thirty degrees outside this afternoon.|Nhiệt độ ngoài trời chiều nay là ba mươi độ.
sunshine|/ˈsʌnʃaɪn/|ánh nắng mặt trời|☀️||Children love playing outside in the warm sunshine.|Trẻ em thích chơi ngoài trời dưới ánh nắng ấm áp.
fog|/fɒɡ/|sương mù dày|🌫️|danh từ của foggy|Thick fog is covering the mountain road.|Sương mù dày đặc đang bao phủ con đường núi.
ice|/aɪs/|băng, nước đá|🧊|danh từ không đếm được|There is thin ice on the garden pond.|Có một lớp băng mỏng trên mặt ao trong vườn.
freezing|/ˈfriːzɪŋ/|lạnh cóng|🥶||It is freezing outside during the winter snow!|Ngoài trời lạnh cóng trong những ngày tuyết mùa đông!
mild|/maɪld/|ôn hòa, dịu mát|🌤️||Our town enjoys mild weather in early spring.|Thị trấn của chúng mình có thời tiết dịu mát vào đầu xuân.
chilly|/ˈtʃɪli/|se lạnh|🧣|đồng âm với chilli (quả ớt)|Take a warm scarf because it feels chilly.|Hãy mang theo khăn ấm vì trời hơi se lạnh nhé.
thunderstorm|/ˈθʌndəstɔːm/|cơn giông sấm chớp|⛈️||We stayed indoors during the loud thunderstorm.|Chúng mình ở trong nhà suốt cơn giông sấm chớp ầm ĩ.
puddle|/ˈpʌdəl/|vũng nước mưa|💧||My little brother loves jumping in muddy puddles.|Em trai mình thích nhảy vào những vũng nước mưa lầy lội.
snowflake|/ˈsnəʊfleɪk/|bông tuyết|❄️||Can you catch a tiny snowflake on your glove?|Bạn có thể hứng một bông tuyết bé tí trên găng tay không?
#time
midnight|/ˈmɪdnaɪt/|nửa đêm (12 giờ đêm)|🕛||Our family watched the bright fireworks at midnight.|Gia đình mình đã ngắm pháo hoa rực rỡ lúc nửa đêm.
midday|/ˌmɪdˈdeɪ/|giữa trưa (12 giờ trưa)|☀️||The sun shines directly overhead at midday.|Mặt trời chiếu thẳng trên đỉnh đầu vào giữa trưa.
dawn|/dɔːn/|bình minh|🌅||Birds start singing sweetly at dawn.|Những chú chim bắt đầu hót líu lo lúc bình minh.
dusk|/dʌsk/|hoàng hôn, chạng vạng|🌆||Street lights turn on automatically at dusk.|Đèn đường tự động bật sáng vào lúc chạng vạng.
weekend|/ˌwiːkˈend/|cuối tuần|🎉||What do you usually do at the weekend?|Bạn thường làm gì vào dịp cuối tuần?
weekday|/ˈwiːkdeɪ/|ngày trong tuần|📅|từ thứ Hai đến thứ Sáu|I wake up early on every weekday.|Mình thức dậy sớm vào mọi ngày trong tuần.
fortnight|/ˈfɔːtnaɪt/|hai tuần lễ|🗓️|từ phổ biến trong tiếng Anh-Anh|We are going to visit Grandpa for a fortnight.|Chúng mình sẽ đi thăm ông trong hai tuần lễ.
century|/ˈsentʃəri/|thế kỷ (100 năm)|🏛️|số nhiều là centuries|There are one hundred years in a century.|Có một trăm năm trong một thế kỷ.
decade|/ˈdekeɪd/|thập kỷ (10 năm)|⏳||My grandmother lived in that village for a decade.|Bà mình từng sống ở ngôi làng đó suốt một thập kỷ.
schedule|/ˈʃedjuːl/|lịch trình|📋|tiếng Anh-Anh đọc /ˈʃedjuːl/|Our bus arrived right on schedule.|Xe buýt của chúng mình đến đúng theo lịch trình.
deadline|/ˈdedlaɪn/|hạn chót|⏰||We finished our science poster before the deadline.|Chúng mình đã hoàn thành áp-phích Khoa học trước hạn chót.
tonight|/təˈnaɪt/|tối nay|🌙||Are you going to watch the football match tonight?|Tối nay bạn có định xem trận bóng đá không?
hour|/aʊə/|tiếng đồng hồ, giờ|🕐|chữ h câm|The train journey takes two hours from here.|Chuyến đi tàu hỏa từ đây mất hai tiếng đồng hồ.
minute|/ˈmɪnɪt/|phút|⏱️||There are sixty minutes in one hour.|Có sáu mươi phút trong một giờ.
moment|/ˈməʊmənt/|khoảnh khắc, chốc lát|✨||Please wait a moment by the school gate.|Xin vui lòng đợi một lát ở cổng trường nhé.
past|/pɑːst/|quá khứ|⏪||We learn about the past in History lessons.|Chúng mình học về quá khứ trong các tiết Lịch sử.
future|/ˈfjuːtʃə/|tương lai|🔮||What will flying cars look like in the future?|Ô tô bay sẽ trông như thế nào trong tương lai nhỉ?
daily|/ˈdeɪli/|hằng ngày|📆||Reading English books is my favourite daily habit.|Đọc sách tiếng Anh là thói quen hằng ngày yêu thích nhất của mình.
weekly|/ˈwiːkli/|hằng tuần|🗓️||Do you attend a weekly music club?|Bạn có tham gia câu lạc bộ âm nhạc hằng tuần không?
appointment|/əˈpɔɪntmənt/|cuộc hẹn|📋||My sister had a dentist appointment yesterday.|Hôm qua chị gái mình có cuộc hẹn với nha sĩ.
#transport
ferry|/ˈferi/|phà|⛴️|số nhiều là ferries|We took a large ferry to cross the wide river.|Chúng mình đã đi một chuyến phà lớn để sang bên kia sông.
tram|/træm/|xe điện mặt đất|🚊||A red tram is moving slowly along the street.|Một chiếc xe điện màu đỏ đang chạy chậm dọc theo con phố.
coach|/kəʊtʃ/|xe khách đường dài|🚌|số nhiều là coaches|Our class travelled to the museum by coach.|Lớp mình đã đi đến bảo tàng bằng xe khách.
van|/væn/|xe tải nhỏ|🚐||A white delivery van stopped outside our house.|Một chiếc xe tải nhỏ giao hàng màu trắng dừng trước nhà mình.
lorry|/ˈlɒri/|xe tải lớn|🚛|tiếng Anh-Anh, Mỹ là truck|That huge lorry carries fresh fruit to the city.|Chiếc xe tải lớn đó chở trái cây tươi vào thành phố.
cable car|/ˈkeɪbəl kɑː/|cáp treo|🚡||You can see green forests from the cable car.|Bạn có thể ngắm những cánh rừng xanh từ trên cáp treo.
platform|/ˈplætfɔːm/|sân ga (tàu hỏa)|🚉||Our train leaves from platform three in five minutes.|Tàu của chúng mình rời sân ga số ba trong năm phút nữa.
runway|/ˈrʌnweɪ/|đường băng (sân bay)|🛫||The big plane is speeding down the long runway.|Chiếc máy bay lớn đang tăng tốc trên đường băng dài.
motorway|/ˈməʊtəweɪ/|đường cao tốc|🛣️|tiếng Anh-Anh, Mỹ là highway|Cars travel much faster on the new motorway.|Ô tô chạy nhanh hơn nhiều trên tuyến đường cao tốc mới.
tunnel|/ˈtʌnəl/|đường hầm|🚇||The train went into a dark mountain tunnel.|Đoàn tàu chạy vào bên trong một đường hầm xuyên núi tối om.
#hobbies
skateboarding|/ˈskeɪtbɔːdɪŋ/|trượt ván|🛹||My cousin practises skateboarding at the park.|Anh họ mình tập trượt ván ở công viên.
gymnastics|/dʒɪmˈnæstɪks/|thể dục dụng cụ|🤸|có s nhưng dùng động từ số ít|Linh is very good at gymnastics.|Linh rất giỏi môn thể dục dụng cụ.
karate|/kəˈrɑːti/|võ ka-ra-te|🥋||He goes to a karate class twice a week.|Cậu ấy đi học lớp võ ka-ra-te hai lần một tuần.
surfing|/ˈsɜːfɪŋ/|lướt sóng|🏄||People enjoy surfing on big waves at the beach.|Mọi người thích lướt trên những con sóng lớn ở bãi biển.
hiking|/ˈhaɪkɪŋ/|đi bộ leo núi|🥾||Our family went hiking in the national park.|Gia đình mình đã đi bộ leo núi ở vườn quốc gia.
gardening|/ˈɡɑːdənɪŋ/|làm vườn|🌱||Grandpa spends his quiet mornings enjoying gardening.|Ông dành những buổi sáng yên bình để vui thú làm vườn.
photography|/fəˈtɒɡrəfi/|nhiếp ảnh, chụp ảnh|📷||My sister joined the school photography club.|Chị gái mình đã tham gia câu lạc bộ nhiếp ảnh của trường.
baking|/ˈbeɪkɪŋ/|làm bánh|🧁||Do you enjoy baking chocolate biscuits at home?|Bạn có thích làm bánh quy sô-cô-la ở nhà không?
origami|/ˌɒrɪˈɡɑːmi/|nghệ thuật gấp giấy|🦢||We folded cute paper frogs in our origami lesson.|Chúng mình đã gấp những chú ếch giấy dễ thương trong giờ gấp giấy.
violin|/ˌvaɪəˈlɪn/|đàn vi-ô-lông|🎻||She is learning to play the violin beautifully.|Bạn ấy đang học chơi đàn vi-ô-lông rất hay.
drums|/drʌmz/|bộ trống|🥁||My neighbour plays the drums in a school band.|Bạn hàng xóm của mình chơi trống trong ban nhạc trường.
board game|/ˈbɔːd ɡeɪm/|trò chơi bàn cờ|🎲||We played a fun board game on rainy days.|Chúng mình đã chơi một trò chơi bàn cờ vui vẻ vào những ngày mưa.
skiing|/ˈskiːɪŋ/|trượt tuyết|⛷️|có hai chữ i liền nhau|They went skiing in the snowy mountains.|Họ đã đi trượt tuyết trên những ngọn núi phủ tuyết.
skating|/ˈskeɪtɪŋ/|trượt băng, trượt pa-tanh|⛸️||My cousin goes skating at the park every Sunday.|Anh họ mình đi trượt pa-tanh ở công viên mỗi Chủ nhật.
sailing|/ˈseɪlɪŋ/|đi thuyền buồm|⛵||Can we try sailing on the blue lake?|Chúng mình có thể thử đi thuyền buồm trên hồ xanh không?
knitting|/ˈnɪtɪŋ/|đan len|🧶|chữ k đầu câm|Grandma is knitting a warm red scarf for me.|Bà đang đan một chiếc khăn màu đỏ ấm áp cho mình.
bowling|/ˈbəʊlɪŋ/|chơi bâu-linh|🎳||We played bowling together on my tenth birthday.|Chúng mình đã cùng nhau chơi bâu-linh vào sinh nhật mười tuổi của mình.
baseball|/ˈbeɪsbɔːl/|bóng chày|⚾||They are playing baseball in the school yard.|Họ đang chơi bóng chày ở sân trường.
trumpet|/ˈtrʌmpɪt/|kèn trôm-pét|🎺||There is a shiny gold trumpet on the stage.|Có một chiếc kèn trôm-pét màu vàng sáng bóng trên sân khấu.
yoga|/ˈjəʊɡə/|tập yô-ga|🧘||My mum practises yoga every morning to stay fit.|Mẹ mình tập yô-ga mỗi sáng để giữ dáng khỏe khoắn.
#actions
whisper|/ˈwɪspə/|thì thầm|🤫||Please whisper when you are inside the quiet library.|Hãy nói thì thầm khi bạn ở trong thư viện yên tĩnh nhé.
borrow|/ˈbɒrəʊ/|mượn (của ai)|📥|mượn vào, dễ nhầm với lend|May I borrow your green ruler for a minute?|Mình mượn chiếc thước xanh của bạn một lát được không?
lend|/lend/|cho mượn|📤|quá khứ là lent; khác borrow|Can you lend me your blue pencil?|Bạn có thể cho mình mượn cây bút chì xanh không?
fold|/fəʊld/|gấp (quần áo, giấy)|👕||I help my mum fold clean clothes after school.|Mình giúp mẹ gấp quần áo sạch sau giờ học.
sweep|/swiːp/|quét (nhà, sân)|🧹|quá khứ là swept|My sister sweeps the kitchen floor after dinner.|Chị gái mình quét sàn bếp sau bữa tối.
recycle|/ˌriːˈsaɪkəl/|tái chế|♻️||We should recycle plastic bottles to protect nature.|Chúng mình nên tái chế chai nhựa để bảo vệ thiên nhiên.
repair|/rɪˈpeə/|sửa chữa|🔧||Dad can repair my broken bicycle chain.|Bố có thể sửa dây xích xe đạp bị hỏng của mình.
deliver|/dɪˈlɪvə/|giao hàng, chuyển đến|📦||The friendly postman delivers letters every morning.|Bác đưa thư thân thiện giao thư mỗi buổi sáng.
celebrate|/ˈselɪbreɪt/|ăn mừng, tổ chức kỷ niệm|🎉||How does your family celebrate Tet in Vietnam?|Gia đình bạn ăn mừng Tết ở Việt Nam như thế nào?
practise|/ˈpræktɪs/|luyện tập|🎯|tiếng Anh-Anh viết -se cho động từ|I practise speaking English with my classmate.|Mình luyện nói tiếng Anh cùng bạn cùng lớp.
#n-office
stapler|/ˈsteɪplə/|cái dập ghim|📎||Pass me the metal stapler on your desk.|Đưa giúp mình cái dập ghim bằng kim loại trên bàn bạn nhé.
sticky note|/ˈstɪki nəʊt/|giấy nhớ|📝||She wrote a short reminder on a sticky note.|Chị ấy viết một lời nhắc ngắn lên tờ giấy nhớ.
scanner|/ˈskænə/|máy quét tài liệu|🖨️||Use the office scanner to save this paper.|Hãy dùng máy quét văn phòng để lưu tờ giấy này.
projector|/prəˈdʒektə/|máy chiếu|📽️||The teacher showed a short video on the projector.|Cô giáo chiếu một đoạn video ngắn qua máy chiếu.
charger|/ˈtʃɑːdʒə/|cục sạc|🔌||Where did you put my laptop charger?|Bạn để cục sạc máy tính xách tay của mình ở đâu rồi?
cable|/ˈkeɪbəl/|dây cáp|➰||Connect the black cable to the computer screen.|Hãy nối sợi dây cáp màu đen vào màn hình máy tính.
password|/ˈpɑːswɜːd/|mật khẩu|🔐||You must not share your secret password with strangers.|Bạn không được chia sẻ mật khẩu bí mật với người lạ.
website|/ˈwebsaɪt/|trang web|🌐||We use this helpful website to practise English.|Chúng mình dùng trang web hữu ích này để luyện tiếng Anh.
spreadsheet|/ˈspredʃiːt/|bảng tính|📊||Mum organised our family budget in a spreadsheet.|Mẹ sắp xếp ngân sách gia đình vào một bảng tính.
diary|/ˈdaɪəri/|sổ nhật ký, sổ hẹn|📔|số nhiều là diaries; khác dairy|I write three short sentences in my diary.|Mình viết ba câu ngắn vào sổ nhật ký của mình.
parcel|/ˈpɑːsəl/|bưu kiện|📦||Grandma sent a big parcel of dried fruit.|Bà đã gửi một bưu kiện lớn đựng trái cây sấy.
memory stick|/ˈmeməri stɪk/|USB lưu dữ liệu|💾||He saved his school project on a memory stick.|Cậu ấy lưu bài dự án ở trường vào chiếc USB.
letter|/ˈletə/|bức thư|✉️||I posted a birthday letter to my grandma.|Mình đã gửi một bức thư chúc mừng sinh nhật cho bà.
form|/fɔːm/|tờ đơn, biểu mẫu|📄||Please fill in this short club form.|Hãy điền vào tờ đơn đăng ký câu lạc bộ ngắn này nhé.
chart|/tʃɑːt/|biểu đồ|📊||There is a colourful weather chart on the wall.|Có một biểu đồ thời tiết nhiều màu sắc trên tường.
list|/lɪst/|danh sách|📋||Mum wrote a shopping list before going out.|Mẹ đã viết một danh sách mua sắm trước khi ra ngoài.
ink|/ɪŋk/|mực in, mực bút|🖋️|danh từ không đếm được|Our office printer needs some new black ink.|Máy in văn phòng của chúng mình cần thêm mực đen mới.
signature|/ˈsɪɡnətʃə/|chữ ký|✍️||Can I ask for your signature here?|Mình có thể xin chữ ký của bạn ở đây không?
socket|/ˈsɒkɪt/|ổ cắm điện|🔌||Never touch an electric socket with wet hands!|Đừng bao giờ chạm vào ổ cắm điện khi tay ướt nhé!
photocopier|/ˈfəʊtəʊkɒpiə/|máy phô-tô|🖨️||The teacher is using the school photocopier now.|Cô giáo đang dùng máy phô-tô của trường ngay bây giờ.
#n-work
career|/kəˈrɪə/|sự nghiệp|🚀||My aunt has a wonderful career as a vet.|Cô của mình có một sự nghiệp tuyệt vời với nghề bác sĩ thú y.
experience|/ɪkˈspɪəriəns/|kinh nghiệm|🧠|không đếm được khi chỉ kinh nghiệm làm việc|This clever nurse has ten years of experience.|Cô y tá giỏi giang này có mười năm kinh nghiệm.
contract|/ˈkɒntrækt/|hợp đồng|📜||Dad signed a new work contract last week.|Bố đã ký một bản hợp đồng công việc mới tuần trước.
task|/tɑːsk/|nhiệm vụ, đầu việc|✅||Every team member finished their task on time.|Mỗi thành viên trong nhóm đều hoàn thành nhiệm vụ đúng hạn.
training|/ˈtreɪnɪŋ/|sự đào tạo, tập huấn|🎓||New workers join a safety training course first.|Công nhân mới tham gia khóa đào tạo an toàn trước tiên.
promotion|/prəˈməʊʃən/|sự thăng chức|📈||We had dinner to celebrate Mum's big promotion.|Chúng mình ăn tối để chúc mừng mẹ được thăng chức.
volunteer|/ˌvɒlənˈtɪə/|tình nguyện viên|🙋||Young volunteers are planting green trees in the park.|Các tình nguyện viên trẻ đang trồng cây xanh trong công viên.
staff|/stɑːf/|nhân viên (tập thể)|👥|không thêm s ở số nhiều|The friendly hotel staff always help our guests.|Nhân viên khách sạn thân thiện luôn giúp đỡ khách.
client|/ˈklaɪənt/|khách hàng (dịch vụ)|🤝||She is meeting an important client this afternoon.|Chị ấy đang gặp một khách hàng quan trọng chiều nay.
budget|/ˈbʌdʒɪt/|ngân sách|💰||Our class planned a small budget for the party.|Lớp mình đã lập một ngân sách nhỏ cho bữa tiệc.
overtime|/ˈəʊvətaɪm/|giờ làm thêm|⏱️||My father worked overtime to finish his report.|Bố mình đã làm thêm giờ để hoàn thành báo cáo.
shift|/ʃɪft/|ca làm việc|🔄||Hospital nurses often work the night shift.|Các y tá bệnh viện thường phải trực ca đêm.
employee|/ɪmˈplɔɪiː/|nhân viên|🧑‍💼||Every employee in that office wears a uniform.|Mỗi nhân viên trong văn phòng đó đều mặc đồng phục.
leader|/ˈliːdə/|trưởng nhóm, người dẫn đầu|⭐||Who is the team leader for our project?|Ai là trưởng nhóm cho dự án của chúng mình thế?
partner|/ˈpɑːtnə/|đối tác, bạn cùng nhóm|🤝||I practised the English dialogue with my partner.|Mình đã luyện đoạn hội thoại tiếng Anh cùng bạn cặp của mình.
advice|/ədˈvaɪs/|lời khuyên|💬|danh từ không đếm được|Grandpa always gives me very helpful advice.|Ông luôn cho mình những lời khuyên rất hữu ích.
service|/ˈsɜːvɪs/|dịch vụ|🛠️||There is fast bus service to the airport.|Có dịch vụ xe buýt nhanh đi ra sân bay.
receipt|/rɪˈsiːt/|biên lai thanh toán|🧾|chữ p câm|Did the shop assistant give you a receipt?|Nhân viên bán hàng có đưa biên lai cho bạn không?
cash|/kæʃ/|tiền mặt|💵|danh từ không đếm được|We paid in cash for the train tickets.|Chúng mình đã trả tiền mặt cho vé tàu hỏa.
result|/rɪˈzʌlt/|kết quả|🏆||She is smiling at her wonderful exam result!|Bạn ấy đang mỉm cười trước kết quả kỳ thi tuyệt vời của mình!
#n-city
fountain|/ˈfaʊntən/|đài phun nước|⛲||Children are laughing near the bright water fountain.|Các bạn nhỏ đang cười đùa gần đài phun nước rực rỡ.
monument|/ˈmɒnjumənt/|tượng đài, di tích|🗿||Tourists love taking photos at that famous monument.|Khách du lịch thích chụp ảnh ở tượng đài nổi tiếng đó.
cathedral|/kəˈθiːdrəl/|nhà thờ lớn|⛪||There is an old red cathedral in the city centre.|Có một nhà thờ lớn màu đỏ cổ kính ở trung tâm thành phố.
avenue|/ˈævənjuː/|đại lộ|🌳||Tall green trees grow along the wide avenue.|Những hàng cây xanh cao mọc dọc theo đại lộ rộng lớn.
suburb|/ˈsʌbɜːb/|vùng ngoại ô|🏘️||Our grandparents live in a peaceful suburb.|Ông bà mình sống ở một vùng ngoại ô yên bình.
district|/ˈdɪstrɪkt/|quận, khu vực|🗺️||Which district of the city is your school in?|Trường của bạn nằm ở quận nào trong thành phố?
pedestrian|/pəˈdestriən/|người đi bộ|🚶||Cars must stop for pedestrians at the crossing.|Ô tô phải dừng lại nhường người đi bộ ở vạch qua đường.
bench|/bentʃ/|ghế dài công viên|🪑|số nhiều là benches|Grandpa is reading a book on a park bench.|Ông đang đọc sách trên chiếc ghế dài ở công viên.
postbox|/ˈpəʊstbɒks/|hòm thư công cộng|📮|tiếng Anh-Anh, Mỹ là mailbox|I dropped my holiday postcard into the red postbox.|Mình đã thả tấm bưu thiếp kỳ nghỉ vào hòm thư màu đỏ.
florist|/ˈflɒrɪst/|tiệm hoa, người bán hoa|💐||We bought yellow roses from the local florist.|Chúng mình đã mua hoa hồng vàng ở tiệm hoa gần nhà.
citizen|/ˈsɪtɪzən/|công dân|🧑‍🤝‍🧑||Good citizens keep their city streets clean.|Những công dân tốt luôn giữ cho đường phố sạch đẹp.
crowd|/kraʊd/|đám đông|👨‍👩‍👧‍👦||A cheerful crowd watched the colourful lion dance.|Một đám đông vui vẻ đứng xem màn múa lân rực rỡ.
traffic|/ˈtræfɪk/|giao thông, xe cộ|🚦|danh từ không đếm được|There is heavy traffic on this busy street.|Giao thông rất đông đúc trên con phố nhộn nhịp này.
entrance|/ˈentrəns/|lối vào|🚪||We met our friends near the zoo entrance.|Chúng mình gặp các bạn ở gần cổng vào sở thú.
exit|/ˈeksɪt/|lối ra|🏃||Where is the nearest exit from this museum?|Lối ra gần nhất của bảo tàng này ở đâu thế?
queue|/kjuː/|hàng người xếp hàng|👥|tiếng Anh-Anh; đọc giống chữ Q|Many people are waiting in a long queue.|Nhiều người đang đứng đợi trong một hàng dài.
capital|/ˈkæpɪtəl/|thủ đô|🏛️||Hanoi is the historic capital of Vietnam.|Hà Nội là thủ đô giàu lịch sử của Việt Nam.
clinic|/ˈklɪnɪk/|phòng khám|🏥||My mum took our puppy to the clinic.|Mẹ mình đã đưa chú cún con đến phòng khám.
circus|/ˈsɜːkəs/|rạp xiếc|🎪||Can we watch the funny circus clowns tonight?|Tối nay chúng mình có thể đi xem các chú hề vui nhộn ở rạp xiếc không?
alley|/ˈæli/|con hẻm, ngõ nhỏ|🏘️||I live in a quiet alley near school.|Mình sống trong một con hẻm yên tĩnh gần trường học.
#n-place
jungle|/ˈdʒʌŋɡəl/|rừng rậm nhiệt đới|🌴||Many colourful parrots live in the thick jungle.|Nhiều loài vẹt sặc sỡ sống trong khu rừng rậm.
cliff|/klɪf/|vách đá dựng đứng|🪨||Sea birds build their nests on the high cliff.|Chim biển xây tổ trên vách đá cao dựng đứng.
stream|/striːm/|con suối nhỏ|💧||Cool water flows quickly down the mountain stream.|Dòng nước mát chảy nhanh xuống con suối nhỏ trên núi.
pond|/pɒnd/|cái ao|🪷||Green frogs are sitting around the lotus pond.|Những chú ếch xanh đang ngồi quanh ao sen.
meadow|/ˈmedəʊ/|đồng cỏ|🌾||White sheep are eating grass in the sunny meadow.|Những chú cừu trắng đang gặm cỏ trên đồng cỏ ngập nắng.
glacier|/ˈɡlæsiə/|sông băng|🧊||A glacier is a huge river of moving ice.|Sông băng là một dòng sông khổng lồ bằng băng đang dịch chuyển.
coral reef|/ˈkɒrəl riːf/|rạn san hô|🪸||Small bright fish swim around the coral reef.|Những chú cá nhỏ rực rỡ bơi quanh rạn san hô.
lighthouse|/ˈlaɪthaʊs/|ngọn hải đăng|🗼||The tall lighthouse guides ships safely at night.|Ngọn hải đăng cao dẫn đường cho tàu thuyền an toàn vào ban đêm.
ruins|/ˈruːɪnz/|di tích cổ, tàn tích|🏛️|thường dùng ở dạng số nhiều|We explored the ancient stone ruins with our guide.|Chúng mình đã khám phá khu di tích đá cổ cùng hướng dẫn viên.
resort|/rɪˈzɔːt/|khu nghỉ dưỡng|🏖️||Our family stayed at a quiet beach resort.|Gia đình mình đã ở tại một khu nghỉ dưỡng biển yên tĩnh.
border|/ˈbɔːdə/|biên giới|🚧||This long river runs along the country border.|Con sông dài này chảy dọc theo biên giới đất nước.
continent|/ˈkɒntɪnənt/|châu lục|🌍||Asia is the largest continent in the world.|Châu Á là châu lục lớn nhất trên thế giới.
rainforest|/ˈreɪnfɒrɪst/|rừng mưa nhiệt đới|🌳||Many colourful birds live in the tropical rainforest.|Nhiều loài chim rực rỡ sống trong rừng mưa nhiệt đới.
sand|/sænd/|cát|🏖️|danh từ không đếm được|The children are building castles from wet sand.|Các bạn nhỏ đang xây lâu đài từ cát ướt.
wave|/weɪv/|con sóng|🌊||Look at those huge blue waves rolling in!|Nhìn những con sóng xanh khổng lồ đang cuộn vào kìa!
shore|/ʃɔː/|bờ biển, bờ hồ|🐚||We collected pretty shells along the quiet shore.|Chúng mình nhặt những chiếc vỏ sò xinh xắn dọc theo bờ biển yên bình.
peak|/piːk/|đỉnh núi|🏔️||Can you see snow on that mountain peak?|Bạn có thấy tuyết trên đỉnh núi kia không?
canal|/kəˈnæl/|con kênh|🛶||Small wooden boats travel along the narrow canal.|Những chiếc thuyền gỗ nhỏ đi dọc theo con kênh hẹp.
landscape|/ˈlændskeɪp/|phong cảnh|🖼️||I painted a peaceful countryside landscape at school.|Mình đã vẽ một bức tranh phong cảnh đồng quê yên bình ở trường.
region|/ˈriːdʒən/|vùng, miền|🗺️||There are many famous beaches in this region.|Có nhiều bãi biển nổi tiếng ở vùng này.
#n-school
essay|/ˈeseɪ/|bài văn, bài luận|📝||I wrote a short essay about my hometown.|Mình đã viết một bài văn ngắn về quê hương của mình.
quiz|/kwɪz/|bài đố vui, kiểm tra nhanh|❓|số nhiều là quizzes|Our teacher prepared a fun English quiz today.|Cô giáo đã chuẩn bị một bài đố vui tiếng Anh hôm nay.
poem|/ˈpəʊɪm/|bài thơ|📜||Can you remember that lovely poem about spring?|Bạn có nhớ bài thơ hay về mùa xuân đó không?
riddle|/ˈrɪdəl/|câu đố|🧩||My classmate told me a clever animal riddle.|Bạn cùng lớp đố mình một câu đố thông minh về con vật.
report card|/rɪˈpɔːt kɑːd/|bảng điểm, sổ liên lạc|📋||I showed my good report card to my parents.|Mình đã khoe bảng điểm tốt với bố mẹ.
scholarship|/ˈskɒləʃɪp/|học bổng|🏆||My older cousin won a scholarship for hard work.|Anh họ mình đã giành được học bổng nhờ chăm chỉ học tập.
choir|/kwaɪə/|đội hợp xướng|🎶|ch đọc là /kw/|Nam sings in the school choir every Friday.|Nam hát trong đội hợp xướng của trường mỗi thứ Sáu.
orchestra|/ˈɔːkɪstrə/|dàn nhạc|🎻||The school orchestra is practising a joyful song.|Dàn nhạc của trường đang tập một bản nhạc vui tươi.
sports day|/ˈspɔːts deɪ/|ngày hội thể thao|🏅||Our class won three medals on sports day.|Lớp mình giành được ba huy chương vào ngày hội thể thao.
presentation|/ˌprezənˈteɪʃən/|bài thuyết trình|🎤||She gave a clear presentation about sea animals.|Bạn ấy đã có một bài thuyết trình rõ ràng về động vật biển.
spelling|/ˈspelɪŋ/|chính tả, đánh vần|🔤||Please check your English spelling before finishing.|Hãy kiểm tra chính tả tiếng Anh trước khi nộp bài nhé.
handwriting|/ˈhændraɪtɪŋ/|chữ viết tay|✍️||Your neat handwriting is very easy to read.|Chữ viết tay gọn gàng của bạn rất dễ đọc.
chapter|/ˈtʃæptə/|chương (trong sách)|📖||I finished reading the first chapter last night.|Tối qua mình đã đọc xong chương đầu tiên.
title|/ˈtaɪtəl/|tiêu đề, tên bài|🏷️||What is the title of your favourite book?|Tên quyển sách yêu thích nhất của bạn là gì?
topic|/ˈtɒpɪk/|chủ đề bài học|💡||We are discussing an exciting science topic today.|Hôm nay chúng mình đang thảo luận một chủ đề khoa học thú vị.
example|/ɪɡˈzɑːmpəl/|ví dụ|📝||Our teacher wrote a clear example on the board.|Cô giáo đã viết một ví dụ rõ ràng lên bảng.
workbook|/ˈwɜːkbʊk/|sách bài tập|📒||Please open your English workbook to page ten.|Hãy mở sách bài tập tiếng Anh trang mười nhé.
medal|/ˈmedəl/|huy chương|🏅||She won a gold medal on sports day!|Bạn ấy đã giành huy chương vàng trong ngày hội thể thao!
score|/skɔː/|điểm số|💯||Did you get a good score in English?|Bạn có đạt điểm cao môn Tiếng Anh không?
knowledge|/ˈnɒlɪdʒ/|kiến thức|🧠|chữ k đầu câm; không đếm được|Reading good books gives us lots of knowledge.|Đọc sách hay mang lại cho chúng mình thật nhiều kiến thức.
#a-people
curly|/ˈkɜːli/|xoăn (tóc)|🌀||My little sister has lovely short curly hair.|Em gái mình có mái tóc xoăn ngắn rất đáng yêu.
straight|/streɪt/|thẳng (tóc)|📏||Her mother has long straight black hair.|Mẹ của bạn ấy có mái tóc đen dài thẳng.
blonde|/blɒnd/|tóc vàng hoe|👱||The new pupil from England has blonde hair.|Bạn học sinh mới đến từ nước Anh có mái tóc vàng hoe.
elderly|/ˈeldəli/|cao tuổi, lớn tuổi|👴|cách nói lịch sự hơn old|We should give our seats to elderly people.|Chúng mình nên nhường ghế cho người lớn tuổi.
ambitious|/æmˈbɪʃəs/|có hoài bão|🚀||That ambitious student dreams of becoming a pilot.|Bạn học sinh giàu hoài bão đó mơ ước trở thành phi công.
loyal|/ˈlɔɪəl/|trung thành|🐶||A loyal friend always stands by your side.|Một người bạn trung thành luôn ở bên cạnh bạn.
modest|/ˈmɒdɪst/|khiêm tốn|🙏||He won first prize but stayed very modest.|Cậu ấy giành giải nhất nhưng vẫn rất khiêm tốn.
stubborn|/ˈstʌbən/|bướng bỉnh|😤||That stubborn little goat would not cross the bridge.|Chú dê con bướng bỉnh đó nhất định không chịu qua cầu.
outgoing|/ˌaʊtˈɡəʊɪŋ/|cởi mở, hướng ngoại|🗣️||My outgoing cousin makes new friends very quickly.|Anh họ cởi mở của mình kết bạn mới rất nhanh.
gentle|/ˈdʒentəl/|dịu dàng, nhẹ nhàng|🕊️||Be gentle when you hold the tiny kitten!|Hãy nhẹ nhàng khi bạn bế chú mèo con bé xíu nhé!
caring|/ˈkeərɪŋ/|chu đáo, biết quan tâm|❤️||Our form teacher is a very caring person.|Cô giáo chủ nhiệm của chúng mình là người rất chu đáo.
independent|/ˌɪndɪˈpendənt/|tự lập|🧭||That independent girl packs her own school bag.|Cô bạn tự lập đó tự xếp cặp sách của mình.
wavy|/ˈweɪvi/|gợn sóng (tóc)|🌊||My older sister has lovely wavy hair.|Chị gái mình có mái tóc gợn sóng rất đẹp.
bald|/bɔːld/|hói đầu|👨‍🦲||Did you see that smiling bald actor?|Bạn có thấy chú diễn viên hói đầu hay cười kia không?
fit|/fɪt/|khỏe khoắn, cân đối|🏃||We cycle every day to stay fit.|Chúng mình đạp xe mỗi ngày để giữ cơ thể khỏe khoắn.
wise|/waɪz/|thông thái, sáng suốt|🦉||There is a wise old owl in this story.|Có một bác cú già thông thái trong câu chuyện này.
thoughtful|/ˈθɔːtfəl/|chu đáo|💭||Nam gave his mum a very thoughtful gift.|Nam đã tặng mẹ một món quà rất chu đáo.
sociable|/ˈsəʊʃəbəl/|hòa đồng|🤝||Are you a sociable person at school?|Bạn có phải là người hòa đồng ở trường không?
energetic|/ˌenəˈdʒetɪk/|tràn đầy năng lượng|⚡||Those energetic children are playing hide-and-seek outside.|Những bạn nhỏ tràn đầy năng lượng kia đang chơi trốn tìm ngoài sân.
fair|/feə/|công bằng|⚖️||Our class monitor is always fair to everyone.|Lớp trưởng của chúng mình luôn công bằng với mọi người.
#a-city
lively|/ˈlaɪvli/|sôi nổi, đầy sức sống|🎆||The night market looks very lively every evening.|Chợ đêm trông rất sôi nổi vào mỗi buổi tối.
charming|/ˈtʃɑːmɪŋ/|duyên dáng, đẹp thu hút|🏡||Hoi An is a charming old town in Vietnam.|Hội An là một phố cổ duyên dáng ở Việt Nam.
traditional|/trəˈdɪʃənəl/|truyền thống|🏮||Visitors enjoy watching traditional water puppet shows here.|Du khách thích xem biểu diễn múa rối nước truyền thống ở đây.
central|/ˈsentrəl/|ở trung tâm|📍||Our hotel is in a convenient central street.|Khách sạn của chúng mình nằm trên con phố trung tâm thuận tiện.
local|/ˈləʊkəl/|thuộc địa phương|🏘️||We tried delicious local food during our holiday.|Chúng mình đã thử món ăn địa phương ngon tuyệt trong kỳ nghỉ.
rural|/ˈrʊərəl/|thuộc nông thôn|🌾||Green rice fields cover this quiet rural area.|Những cánh đồng lúa xanh bao phủ vùng nông thôn yên tĩnh này.
urban|/ˈɜːbən/|thuộc đô thị|🏙️||Tall apartment blocks are common in urban areas.|Những tòa chung cư cao tầng rất phổ biến ở khu vực đô thị.
scenic|/ˈsiːnɪk/|có cảnh đẹp|🏞️||We drove along a scenic road beside the sea.|Chúng mình lái xe dọc theo con đường ven biển đẹp như tranh.
steep|/stiːp/|dốc đứng|⛰️||Walking up that steep hill made us tired.|Đi bộ lên ngọn đồi dốc đó làm chúng mình thấm mệt.
remote|/rɪˈməʊt/|xa xôi, hẻo lánh|🏝️||A small school serves children on that remote island.|Một ngôi trường nhỏ phục vụ trẻ em trên hòn đảo xa xôi đó.
cosy|/ˈkəʊzi/|ấm cúng|🛋️|Anh-Anh viết cosy, Mỹ viết cozy|This little bookshop has a cosy reading corner.|Hiệu sách nhỏ này có một góc đọc sách thật ấm cúng.
impressive|/ɪmˈpresɪv/|ấn tượng|🤩||The dragon bridge looks very impressive at night.|Cầu Rồng trông vô cùng ấn tượng vào ban đêm.
public|/ˈpʌblɪk/|công cộng|🏛️||We borrow storybooks from the public library.|Chúng mình mượn sách truyện ở thư viện công cộng.
private|/ˈpraɪvət/|riêng tư, tư nhân|🔒||There is a private garden behind that house.|Có một khu vườn riêng ở phía sau ngôi nhà kia.
outdoor|/ˈaʊtdɔː/|ngoài trời|⛺||They are visiting an outdoor flower market today.|Họ đang đi tham quan một khu chợ hoa ngoài trời hôm nay.
indoor|/ˈɪndɔː/|trong nhà|🏠||Can we swim at the indoor pool tomorrow?|Ngày mai chúng mình có thể đi bơi ở bể bơi trong nhà không?
spacious|/ˈspeɪʃəs/|rộng rãi|🏟️||Our new school playground looks really spacious!|Sân chơi mới của trường mình trông thật rộng rãi!
shady|/ˈʃeɪdi/|râm mát|🌳||We rested on a bench in the shady park.|Chúng mình đã ngồi nghỉ trên ghế dài trong công viên râm mát.
coastal|/ˈkəʊstəl/|ven biển|🏖️||Da Nang is a lively coastal city.|Đà Nẵng là một thành phố ven biển sôi động.
tropical|/ˈtrɒpɪkəl/|thuộc miền nhiệt đới|🌴||Do many bright flowers grow in tropical countries?|Có nhiều loài hoa rực rỡ mọc ở các nước nhiệt đới không?
#a-school
present|/ˈprezənt/|có mặt|🙋|tính từ trọng âm 1, ngược với absent|Are all the pupils present in class today?|Hôm nay tất cả học sinh có mặt đủ trong lớp không?
brilliant|/ˈbrɪljənt/|xuất sắc, rất giỏi|🌟||Minh had a brilliant idea for our science project.|Minh đã có một ý tưởng xuất sắc cho dự án Khoa học.
accurate|/ˈækjərət/|chính xác|🎯||Check your maths answer to make sure it is accurate.|Hãy kiểm tra đáp án Toán để chắc chắn nó chính xác nhé.
clear|/klɪə/|rõ ràng, dễ hiểu|💡||Our teacher gave us very clear instructions.|Cô giáo đã đưa cho chúng mình hướng dẫn rất rõ ràng.
tricky|/ˈtrɪki/|hóc búa, dễ làm nhầm|🧩||The last puzzle question was quite tricky.|Câu hỏi giải đố cuối cùng khá hóc búa.
practical|/ˈpræktɪkəl/|thực tế, thực hành|🔧||We love doing practical experiments in the lab.|Chúng mình rất thích làm thí nghiệm thực hành trong phòng thí nghiệm.
educational|/ˌedʒʊˈkeɪʃənəl/|mang tính giáo dục|📚||That science museum is very educational for young children.|Bảo tàng khoa học đó rất bổ ích cho trẻ nhỏ.
attentive|/əˈtentɪv/|chăm chú lắng nghe|👂||The attentive class listened quietly to the story.|Cả lớp chăm chú lắng nghe câu chuyện trong im lặng.
talented|/ˈtæləntɪd/|có tài năng|🎨||That talented girl painted a beautiful landscape.|Cô bạn tài năng đó đã vẽ một bức tranh phong cảnh tuyệt đẹp.
fluent|/ˈfluːənt/|trôi chảy (ngoại ngữ)|🗣️||My older sister speaks fluent English at school.|Chị gái mình nói tiếng Anh trôi chảy ở trường.
basic|/ˈbeɪsɪk/|cơ bản|🧱||Beginners learn basic words before writing long sentences.|Người mới học các từ cơ bản trước khi viết câu dài.
advanced|/ədˈvɑːnst/|nâng cao|🚀||She moved up to an advanced reading group.|Bạn ấy đã lên học nhóm đọc hiểu nâng cao.
primary|/ˈpraɪməri/|bậc tiểu học, chính|🏫||My younger brother goes to primary school.|Em trai mình đang học trường tiểu học.
secondary|/ˈsekəndəri/|bậc trung học|🎒||She will start secondary school next September.|Chị ấy sẽ bắt đầu học trường trung học vào tháng Chín tới.
similar|/ˈsɪmələ/|tương tự, gần giống|⚖️|thường dùng similar to|Our two school bags look very similar.|Hai chiếc cặp sách của chúng mình trông rất giống nhau.
common|/ˈkɒmən/|phổ biến, thường gặp|🌐||What is the most common mistake in spelling?|Lỗi chính tả thường gặp nhất là gì vậy?
extra|/ˈekstrə/|thêm, bổ sung|➕||I did two extra maths exercises last night.|Tối qua mình đã làm thêm hai bài tập Toán nữa.
final|/ˈfaɪnəl/|cuối cùng|🏁||The pupils are preparing for their final exam.|Các bạn học sinh đang chuẩn bị cho kỳ thi cuối kỳ.
written|/ˈrɪtən/|bằng chữ viết, bài viết|✍️||There is a short written test on Friday.|Có một bài kiểm tra viết ngắn vào thứ Sáu.
complete|/kəmˈpliːt/|đầy đủ, hoàn chỉnh|✅||Please write a complete sentence in your notebook.|Hãy viết một câu hoàn chỉnh vào vở của bạn nhé.
#a-work
efficient|/ɪˈfɪʃənt/|hiệu quả, nhanh gọn|⚡||This new office printer is very efficient.|Chiếc máy in văn phòng mới này chạy rất hiệu quả.
flexible|/ˈfleksəbəl/|linh hoạt|🔄||My uncle has flexible working hours at his company.|Chú mình có giờ làm việc linh hoạt tại công ty.
available|/əˈveɪləbəl/|có sẵn, đang rảnh|🟢||Is the meeting room available at ten o'clock?|Phòng họp có trống vào lúc mười giờ không?
temporary|/ˈtempərəri/|tạm thời|⏳||He found a temporary summer job at a café.|Anh ấy tìm được một công việc hè tạm thời ở quán cà phê.
permanent|/ˈpɜːmənənt/|lâu dài, cố định|🔒||She got a permanent job at the city library.|Chị ấy đã có một công việc lâu dài tại thư viện thành phố.
unemployed|/ˌʌnɪmˈplɔɪd/|chưa có việc làm|📋||He was unemployed before starting his new job.|Chú ấy từng chưa có việc làm trước khi bắt đầu công việc mới.
self-employed|/ˌselfɪmˈplɔɪd/|tự kinh doanh, làm tự do|💼||My creative aunt is self-employed as a baker.|Dì khéo tay của mình tự kinh doanh làm thợ bánh.
qualified|/ˈkwɒlɪfaɪd/|đủ trình độ, có bằng cấp|🎓||Every pilot must be fully qualified to fly.|Mỗi phi công đều phải có đủ bằng cấp để lái máy bay.
productive|/prəˈdʌktɪv/|năng suất, hiệu quả|📈||We had a very productive study session this afternoon.|Chúng mình đã có một buổi học rất năng suất chiều nay.
cooperative|/kəʊˈɒpərətɪv/|biết hợp tác|🤝||Our team works well because everyone is cooperative.|Nhóm chúng mình làm việc rất tốt vì mọi người biết hợp tác.
official|/əˈfɪʃəl/|chính thức|🏛️||That letter has an official red school stamp.|Bức thư đó có con dấu đỏ chính thức của trường.
necessary|/ˈnesəsəri/|cần thiết|✅||A helmet is necessary when you ride a bike.|Đội mũ bảo hiểm là điều cần thiết khi bạn đi xe đạp.
retired|/rɪˈtaɪəd/|đã nghỉ hưu|🧓||My retired grandfather grows vegetables in his garden.|Ông mình đã nghỉ hưu và trồng rau trong vườn.
personal|/ˈpɜːsənəl/|thuộc cá nhân|👤||Never share your personal password with strangers!|Đừng bao giờ chia sẻ mật khẩu cá nhân với người lạ nhé!
regular|/ˈreɡjələ/|đều đặn, thường xuyên|🔁||Our team has a regular meeting every Monday.|Nhóm của chúng mình có cuộc họp đều đặn mỗi thứ Hai.
suitable|/ˈsuːtəbəl/|phù hợp, thích hợp|👍||Is this desk chair suitable for young children?|Chiếc ghế bàn học này có phù hợp với trẻ nhỏ không?
electronic|/ɪˌlekˈtrɒnɪk/|thuộc điện tử|💻||I checked the word in an electronic dictionary.|Mình đã tra từ đó trong một cuốn từ điển điện tử.
automatic|/ˌɔːtəˈmætɪk/|tự động|🤖||There are automatic glass doors at the supermarket.|Có những cánh cửa kính tự động ở siêu thị.
wireless|/ˈwaɪələs/|không dây|📶||Dad is using a new wireless computer mouse.|Bố đang dùng một con chuột máy tính không dây mới.
exact|/ɪɡˈzækt/|chính xác tuyệt đối|🎯||Can you tell me the exact meeting time?|Bạn có thể cho mình biết thời gian họp chính xác không?
#a-things
plastic|/ˈplæstɪk/|bằng nhựa|🧴||Please bring a reusable bottle instead of plastic cups.|Hãy mang bình dùng nhiều lần thay vì cốc nhựa nhé.
metal|/ˈmetəl/|bằng kim loại|🔩||This shiny metal spoon feels very cold.|Chiếc thìa kim loại sáng bóng này sờ vào rất lạnh.
cotton|/ˈkɒtən/|bằng vải bông|👕||A light cotton shirt keeps you cool in summer.|Áo sơ mi vải bông mỏng giúp bạn mát mẻ vào mùa hè.
woollen|/ˈwʊlən/|bằng len|🧶|tiếng Anh-Anh viết hai chữ l|Grandma knitted a warm woollen scarf for me.|Bà đã đan cho mình một chiếc khăn len ấm áp.
shiny|/ˈʃaɪni/|sáng bóng|✨||Look at that shiny new red bicycle!|Nhìn chiếc xe đạp đỏ mới sáng bóng kia kìa!
slippery|/ˈslɪpəri/|trơn trượt|🍌||Be careful because the wet bathroom floor is slippery.|Hãy cẩn thận vì sàn phòng tắm ướt rất trơn trượt.
fragile|/ˈfrædʒaɪl/|dễ vỡ|🏺||Hold this fragile glass vase with both hands.|Hãy cầm chiếc bình thủy tinh dễ vỡ này bằng cả hai tay.
hollow|/ˈhɒləʊ/|rỗng bên trong|🥥||A dry bamboo stem is hollow inside.|Một thân tre khô thì rỗng ở bên trong.
bitter|/ˈbɪtə/|có vị đắng|☕||Dark black coffee tastes too bitter for children.|Cà phê đen đậm có vị quá đắng đối với trẻ em.
crispy|/ˈkrɪspi/|giòn rụm|🥐||These freshly baked biscuits taste very crispy.|Những chiếc bánh quy mới nướng này ăn rất giòn rụm.
loose|/luːs/|rộng, lỏng lẻo|🪢|dễ nhầm với động từ lose (làm mất)|This old jacket feels too loose on me.|Chiếc áo khoác cũ này mặc trên người mình rộng quá.
tight|/taɪt/|chật, bó sát|👟||My old running shoes are getting too tight.|Đôi giày chạy cũ của mình đang trở nên quá chật rồi.
juicy|/ˈdʒuːsi/|mọng nước|🍊||We ate some juicy red strawberries after lunch.|Chúng mình đã ăn mấy quả dâu tây đỏ mọng nước sau bữa trưa.
sticky|/ˈstɪki/|dính|🍯||Why is this kitchen table so sticky?|Sao chiếc bàn bếp này lại dính thế nhỉ?
fluffy|/ˈflʌfi/|mềm xốp, bông xù|☁️||Look at that fluffy white kitten sleeping there!|Nhìn chú mèo con lông trắng bông xù đang ngủ kia kìa!
frozen|/ˈfrəʊzən/|đông lạnh|🧊||There are frozen peas inside the kitchen fridge.|Có đậu Hà Lan đông lạnh ở trong tủ lạnh nhà bếp.
solid|/ˈsɒlɪd/|rắn chắc, đặc ruột|🧱|trái nghĩa với hollow|That heavy table is made of solid wood.|Chiếc bàn nặng kia được làm từ gỗ đặc nguyên khối.
leather|/ˈleðə/|bằng da|👜||Dad is polishing his brown leather shoes today.|Hôm nay bố đang đánh bóng đôi giày da màu nâu của bố.
enormous|/ɪˈnɔːməs/|to lớn, khổng lồ|🐘||Did you see that enormous elephant at the zoo?|Bạn có thấy con voi khổng lồ kia ở sở thú không?
valuable|/ˈvæljuəbəl/|quý giá|💎||The museum keeps many valuable ancient coins.|Bảo tàng lưu giữ nhiều đồng xu cổ quý giá.`);
const NEW = parse(`#x-space
space|/speɪs/|vũ trụ, không gian|🌌||Astronauts travel far into space.|Các phi hành gia du hành thật xa vào vũ trụ.
planet|/ˈplænɪt/|hành tinh|🪐||Earth is a beautiful planet.|Trái Đất là một hành tinh xinh đẹp.
Earth|/ɜːθ/|Trái Đất|🌍|Viết hoa khi chỉ hành tinh Trái Đất|We live on planet Earth.|Chúng mình sống trên hành tinh Trái Đất.
rocket|/ˈrɒkɪt/|tên lửa|🚀||The white rocket is flying up.|Chiếc tên lửa màu trắng đang bay lên cao.
spaceship|/ˈspeɪsʃɪp/|tàu vũ trụ|🛸||Can you draw a big spaceship?|Cậu có thể vẽ một chiếc tàu vũ trụ lớn không?
Mars|/mɑːz/|sao Hỏa|🔴|Hành tinh đỏ|Mars looks red in the sky.|Sao Hỏa trông có màu đỏ trên bầu trời.
Venus|/ˈviːnəs/|sao Kim|🟡|Hành tinh nóng nhất|Venus is the hottest planet.|Sao Kim là hành tinh nóng nhất.
Jupiter|/ˈdʒuːpɪtə/|sao Mộc|🟠|Hành tinh lớn nhất|Can you find huge Jupiter in this picture?|Cậu có tìm thấy sao Mộc khổng lồ trong bức tranh này không?
Saturn|/ˈsætən/|sao Thổ|💫|Hành tinh có vành đai|Saturn has bright rings around it.|Sao Thổ có những vành đai sáng bao quanh.
Mercury|/ˈmɜːkjəri/|sao Thủy|⚫|Hành tinh gần Mặt Trời nhất|Mercury is very close to the sun.|Sao Thủy ở rất gần Mặt Trời.
Neptune|/ˈneptjuːn/|sao Hải Vương|🔵|Hành tinh xa Mặt Trời nhất|Do you know how cold Neptune is?|Cậu có biết sao Hải Vương lạnh đến mức nào không?
Uranus|/ˈjʊərənəs/|sao Thiên Vương|🩵||Uranus spins on its side in space.|Sao Thiên Vương tự quay nghiêng một bên trong vũ trụ.
alien|/ˈeɪliən/|người ngoài hành tinh|👽||I read a funny story about an alien.|Mình đã đọc một câu chuyện vui về người ngoài hành tinh.
telescope|/ˈtelɪskəʊp/|kính thiên văn|🔭||My dad bought a new telescope.|Bố mình đã mua một chiếc kính thiên văn mới.
spacesuit|/ˈspeɪssuːt/|bộ đồ phi hành gia|🧑‍🚀||The astronaut wears a heavy spacesuit.|Phi hành gia mặc một bộ đồ phi hành gia rất nặng.
comet|/ˈkɒmɪt/|sao chổi|☄️||A bright comet has a long tail.|Một ngôi sao chổi sáng có cái đuôi rất dài.
shooting star|/ˌʃuːtɪŋ ˈstɑː/|sao băng|🌠||We saw a shiny shooting star!|Chúng mình đã nhìn thấy một ngôi sao băng lấp lánh!
full moon|/ˌfʊl ˈmuːn/|trăng tròn|🌕||There is a bright full moon.|Có một vầng trăng tròn sáng tỏ.
crescent|/ˈkresnt/|trăng lưỡi liềm|🌙||The moon looks like a thin crescent.|Mặt Trăng trông giống một vầng trăng lưỡi liềm mảnh mai.
eclipse|/ɪˈklɪps/|nhật thực, nguyệt thực|🌑||Our class watched a solar eclipse.|Lớp chúng mình đã cùng xem một lần nhật thực.
satellite|/ˈsætəlaɪt/|vệ tinh|🛰️||A small satellite sends signals to Earth.|Một vệ tinh nhỏ gửi tín hiệu về Trái Đất.
galaxy|/ˈɡæləksi/|thiên hà|🌀||Our galaxy has billions of stars.|Thiên hà của chúng mình có hàng tỉ ngôi sao.
universe|/ˈjuːnɪvɜːs/|toàn bộ vũ trụ|✨||Do you like learning about the universe?|Cậu có thích tìm hiểu về vũ trụ không?
solar system|/ˈsəʊlə ˌsɪstəm/|hệ Mặt Trời|☀️||There are eight planets in our solar system.|Có tám hành tinh trong hệ Mặt Trời của chúng mình.
orbit|/ˈɔːbɪt/|quỹ đạo|🔄||Earth follows a path called an orbit.|Trái Đất đi theo một đường gọi là quỹ đạo.
gravity|/ˈɡrævəti/|trọng lực|⬇️||Gravity keeps our feet on the ground.|Trọng lực giữ chân chúng mình đứng vững trên mặt đất.
crater|/ˈkreɪtə/|miệng hố (trên Mặt Trăng)|🕳️||There is a huge crater on the moon.|Có một miệng hố khổng lồ trên Mặt Trăng.
meteor|/ˈmiːtiə/|thiên thạch|🔥||A fast meteor glows in the dark sky.|Một thiên thạch bay nhanh phát sáng trên bầu trời tối.
asteroid|/ˈæstərɔɪd/|tiểu hành tinh|🪨||An asteroid is a big space rock.|Tiểu hành tinh là một tảng đá lớn ngoài không gian.
countdown|/ˈkaʊntdaʊn/|đếm ngược|⏱️||We started the loud rocket countdown!|Chúng mình đã bắt đầu màn đếm ngược phóng tên lửa thật to!
launch|/lɔːntʃ/|phóng (tên lửa)|🚀||The scientists will launch a new rocket.|Các nhà khoa học sẽ phóng một chiếc tên lửa mới.
helmet|/ˈhelmɪt/|mũ bảo hiểm (phi hành gia)|⛑️||Every astronaut wears a strong helmet.|Mỗi phi hành gia đều đội một chiếc mũ bảo hiểm chắc chắn.
oxygen|/ˈɒksɪdʒən/|khí ô-xy|💨||Astronauts carry oxygen tanks on their backs.|Các phi hành gia mang bình khí ô-xy trên lưng.
float|/fləʊt/|trôi nổi, lơ lửng|🎈||Can astronauts float inside a spaceship?|Các phi hành gia có thể lơ lửng bên trong tàu vũ trụ không?
Milky Way|/ˌmɪlki ˈweɪ/|dải Ngân Hà|🌌|Tên thiên hà của chúng ta|Our solar system lies in the Milky Way.|Hệ Mặt Trời của chúng mình nằm trong dải Ngân Hà.
space station|/ˈspeɪs ˌsteɪʃn/|trạm vũ trụ|🛰️||There is a big space station above Earth.|Có một trạm vũ trụ lớn ở phía trên Trái Đất.
constellation|/ˌkɒnstəˈleɪʃn/|chòm sao|✨||We spotted a bright constellation at night.|Chúng mình đã nhìn thấy một chòm sao sáng vào ban đêm.
atmosphere|/ˈætməsfɪə/|bầu khí quyển|🌍||Earth has a thick atmosphere around it.|Trái Đất có một bầu khí quyển dày bao quanh.
lunar|/ˈluːnə/|thuộc Mặt Trăng|🌕||My sister read a book about lunar rocks.|Chị mình đã đọc một cuốn sách về đá Mặt Trăng.
rover|/ˈrəʊvə/|xe tự hành thám hiểm|🚙||The little rover is driving across Mars.|Chiếc xe tự hành nhỏ đang chạy trên sao Hỏa.
moonlight|/ˈmuːnlaɪt/|ánh trăng|🌙||Soft moonlight shines through my bedroom window.|Ánh trăng dịu nhẹ chiếu qua cửa sổ phòng ngủ của mình.
starlight|/ˈstɑːlaɪt/|ánh sao|🌟||I love watching silver starlight at night.|Mình rất thích ngắm ánh sao màu bạc vào ban đêm.
black hole|/ˌblæk ˈhəʊl/|hố đen vũ trụ|🕳️||Does a black hole pull light inside?|Hố đen vũ trụ có hút ánh sáng vào bên trong không?
explore|/ɪkˈsplɔː/|khám phá, thám hiểm|🔭||Humans want to explore distant planets.|Con người muốn khám phá những hành tinh xa xôi.
land|/lænd/|hạ cánh|🛬||The small spaceship landed on the moon.|Con tàu vũ trụ nhỏ đã hạ cánh xuống Mặt Trăng.
spin|/spɪn/|xoay tròn, tự quay|🔄||Every planet spins around its own centre.|Mỗi hành tinh đều tự quay quanh tâm của nó.
glow|/ɡləʊ/|phát sáng, tỏa sáng dịu|💫||The stars are glowing above our garden.|Những ngôi sao đang tỏa sáng phía trên khu vườn của chúng mình.
spacewalk|/ˈspeɪswɔːk/|đi bộ ngoài không gian|🧑‍🚀||They watched an astronaut on a spacewalk.|Họ đã xem một phi hành gia đi bộ ngoài không gian.
mission|/ˈmɪʃn/|sứ mệnh, chuyến bay vũ trụ|🧭||That space mission lasted for six months.|Chuyến bay vũ trụ đó đã kéo dài sáu tháng.
surface|/ˈsɜːfɪs/|bề mặt|🪨||What covers the dusty surface of Mars?|Điều gì bao phủ bề mặt đầy bụi của sao Hỏa nhỉ?
#x-sea
ocean|/ˈəʊʃn/|đại dương|🌊||Many amazing animals live in the ocean.|Rất nhiều loài vật kỳ diệu sống dưới đại dương.
whale|/weɪl/|cá voi|🐳||The huge whale is swimming in deep water.|Con cá voi khổng lồ đang bơi ở vùng nước sâu.
shark|/ʃɑːk/|cá mập|🦈||A shark has rows of sharp teeth.|Cá mập có nhiều hàng răng sắc nhọn.
crab|/kræb/|con cua|🦀||That red crab walks sideways on the sand.|Chú cua đỏ kia bò ngang trên cát.
octopus|/ˈɒktəpəs/|bạch tuộc|🐙||An octopus has eight long arms.|Một con bạch tuộc có tám cánh tay dài.
seal|/siːl/|hải cẩu|🦭||The playful seal clapped its flippers.|Chú hải cẩu tinh nghịch đã vỗ hai chiếc vây của mình.
starfish|/ˈstɑːfɪʃ/|sao biển|⭐||We found an orange starfish on the sand.|Chúng mình đã tìm thấy một con sao biển màu cam trên cát.
jellyfish|/ˈdʒelifɪʃ/|con sứa|🪼||Can a jellyfish glow in dark water?|Con sứa có thể phát sáng trong làn nước tối không?
shell|/ʃel/|vỏ sò, vỏ ốc|🐚||My sister collected a pink shell.|Em gái mình đã nhặt được một chiếc vỏ sò màu hồng.
squid|/skwɪd/|con mực|🦑||A squid can squirt black ink.|Con mực có thể phun ra mực đen.
lobster|/ˈlɒbstə/|tôm hùm|🦞||There is a big lobster near the rock.|Có một con tôm hùm lớn ở gần tảng đá.
oyster|/ˈɔɪstə/|con hàu, con trai|🦪||An oyster hides inside its hard shell.|Con trai ẩn mình bên trong lớp vỏ cứng.
coral|/ˈkɒrəl/|san hô|🪸||Bright fish swim near the colourful coral.|Những chú cá rực rỡ bơi gần rặng san hô nhiều màu sắc.
seaweed|/ˈsiːwiːd/|rong biển|🌿||Green seaweed moves with the water.|Rong biển xanh đung đưa theo làn nước.
clownfish|/ˈklaʊnfɪʃ/|cá hề|🐠||A clownfish has bright stripes.|Chú cá hề có những vệt sọc rực rỡ.
pufferfish|/ˈpʌfəfɪʃ/|cá nóc|🐡||This pufferfish can puff up like a ball.|Chú cá nóc này có thể phồng tròn lên như một quả bóng.
otter|/ˈɒtə/|rái cá biển|🦦||The cute otter is floating on its back.|Chú rái cá đáng yêu đang nằm ngửa nổi trên mặt nước.
pearl|/pɜːl/|ngọc trai|⚪||A white pearl grows inside an oyster.|Một viên ngọc trai trắng lớn lên bên trong con trai.
bubble|/ˈbʌbl/|bong bóng nước|🫧||The fish is blowing a little bubble.|Chú cá đang thổi một bong bóng nước nhỏ xíu.
seagull|/ˈsiːɡʌl/|chim hải âu|🕊️||A white seagull flew over our boat.|Một chú chim hải âu trắng đã bay qua chiếc thuyền của chúng mình.
blue whale|/ˌbluː ˈweɪl/|cá voi xanh|🐋||The blue whale is the largest animal.|Cá voi xanh là loài động vật lớn nhất.
sea snail|/ˈsiː sneɪl/|ốc biển|🐌||A slow sea snail carries its own home.|Một chú ốc biển chậm chạp mang theo ngôi nhà của mình.
seahorse|/ˈsiːhɔːs/|cá ngựa|🐴||I saw a yellow seahorse at the aquarium.|Mình đã thấy một chú cá ngựa màu vàng ở thủy cung.
sponge|/spʌndʒ/|bọt biển|🧽||A sea sponge lives on the ocean floor.|Bọt biển sống ở dưới đáy đại dương.
dive|/daɪv/|lặn xuống nước|🤿||Sea birds can dive into the water.|Chim biển có thể lao xuống lặn trong nước.
sea urchin|/ˈsiː ˌɜːtʃɪn/|nhím biển|🦔||A purple sea urchin has many spines.|Một con nhím biển màu tím có rất nhiều gai.
pelican|/ˈpelɪkən/|chim bồ nông|🐦||The pelican holds fish in its huge beak.|Chim bồ nông đựng cá trong chiếc mỏ khổng lồ của nó.
fin|/fɪn/|vây cá|🐟||A strong fin helps the fish steer.|Chiếc vây khỏe giúp cá đổi hướng khi bơi.
anemone|/əˈneməni/|hải quỳ|🌸||Does a clownfish live in an anemone?|Cá hề có sống trong hải quỳ không?
seabed|/ˈsiːbed/|đáy biển|🪨||Many crabs walk across the sandy seabed.|Nhiều chú cua bò ngang qua đáy biển đầy cát.
sea turtle|/ˈsiː ˌtɜːtl/|rùa biển|🐢||A green sea turtle is swimming past.|Một chú rùa biển màu xanh đang bơi ngang qua.
walrus|/ˈwɔːlrəs/|con moóc (hải mã)|🦭||The heavy walrus rests on the ice.|Con hải mã nặng nề đang nghỉ ngơi trên băng.
sea lion|/ˈsiː ˌlaɪən/|sư tử biển|🦁||Can a sea lion balance a ball?|Sư tử biển có thể giữ thăng bằng quả bóng không?
hermit crab|/ˈhɜːmɪt kræb/|cua ẩn sĩ, ốc mượn hồn|🦀||A hermit crab lives inside an empty shell.|Cua ẩn sĩ sống bên trong một chiếc vỏ ốc rỗng.
clam|/klæm/|con ngao, con nghêu|🐚||We found a small clam under the sand.|Chúng mình đã tìm thấy một con ngao nhỏ dưới cát.
prawn|/prɔːn/|con tôm lớn|🦐||My dad cooked pink prawns for dinner.|Bố mình đã nấu món tôm lớn màu hồng cho bữa tối.
mussel|/ˈmʌsl/|con vẹm|🦪|Đọc giống muscle (cơ bắp)|There are dark mussels on those rocks.|Có những con vẹm màu sẫm trên các tảng đá kia.
eel|/iːl/|cá chình biển, con lươn|🐍||A long eel hid behind the coral.|Một con cá chình dài đã trốn sau rặng san hô.
stingray|/ˈstɪŋreɪ/|cá đuối|🌊||The flat stingray glides across the seabed.|Chú cá đuối thân dẹt lướt qua đáy biển.
swordfish|/ˈsɔːdfɪʃ/|cá kiếm|🗡️|Chữ w câm; số nhiều vẫn là swordfish|A swordfish can swim at high speed.|Cá kiếm có thể bơi với tốc độ rất cao.
tuna|/ˈtjuːnə/|cá ngừ|🐟|Số nhiều vẫn là tuna|I ate a fresh tuna sandwich at lunch.|Mình đã ăn một chiếc bánh mì kẹp cá ngừ tươi vào bữa trưa.
salmon|/ˈsæmən/|cá hồi|🍣|Chữ l câm; số nhiều vẫn là salmon|Wild salmon swim up this river.|Cá hồi hoang dã bơi ngược dòng con sông này.
flying fish|/ˌflaɪɪŋ ˈfɪʃ/|cá chuồn|🐠|Số nhiều vẫn là flying fish|A flying fish can leap above the waves.|Cá chuồn có thể phóng vọt lên trên mặt sóng.
puffin|/ˈpʌfɪn/|chim hải âu cổ rụt|🐧||A puffin has a very colourful beak.|Chim hải âu cổ rụt có chiếc mỏ rất nhiều màu sắc.
narwhal|/ˈnɑːwəl/|kỳ lân biển|🐳|Chữ h câm|A narwhal lives in the icy sea.|Kỳ lân biển sống ở vùng biển băng giá.
plankton|/ˈplæŋktən/|sinh vật phù du|🦠|Danh từ không đếm được|Huge whales eat tiny plankton every day.|Những chú cá voi khổng lồ ăn sinh vật phù du bé xíu mỗi ngày.
flipper|/ˈflɪpə/|chân chèo, vây bơi|🐬||Sea turtles use their flippers to swim.|Rùa biển dùng chân chèo của chúng để bơi.
tentacle|/ˈtentəkl/|xúc tu|🐙||How many tentacles does a squid have?|Con mực có bao nhiêu xúc tu nhỉ?
gill|/ɡɪl/|mang cá|🫧||Fish breathe underwater through their gills.|Loài cá thở dưới nước bằng mang của chúng.
scale|/skeɪl/|vảy cá|✨||The silver scales shine in the sun.|Những chiếc vảy màu bạc lấp lánh dưới ánh nắng.
#x-tale
king|/kɪŋ/|nhà vua|🫅||The kind king ruled a happy land.|Vị vua tốt bụng cai trị một vùng đất hạnh phúc.
queen|/kwiːn/|hoàng hậu|👸||Does the queen wear a blue dress?|Hoàng hậu có mặc một chiếc váy màu xanh dương không?
prince|/prɪns/|hoàng tử|🤴||A young prince rode a white horse.|Một chàng hoàng tử trẻ cưỡi chú ngựa trắng.
princess|/ˌprɪnˈses/|công chúa|👸||My favourite princess is singing in the garden.|Nàng công chúa yêu thích nhất của mình đang hát trong khu vườn.
crown|/kraʊn/|vương miện|👑||There is a gold crown on the pillow.|Có một chiếc vương miện bằng vàng trên chiếc gối.
fairy|/ˈfeəri/|nàng tiên|🧚||The little fairy has silver wings.|Nàng tiên nhỏ có đôi cánh màu bạc.
magic|/ˈmædʒɪk/|phép thuật|✨||I love reading books about magic.|Mình rất thích đọc những cuốn sách về phép thuật.
wand|/wɒnd/|đũa thần|🪄||She waved a bright wand over the flowers.|Cô ấy vẫy cây đũa thần phát sáng phía trên những bông hoa.
dragon|/ˈdræɡən/|con rồng|🐉||That friendly dragon sleeps in a cave.|Chú rồng thân thiện kia ngủ trong một hang động.
unicorn|/ˈjuːnɪkɔːn/|kỳ lân|🦄||Can you see the white unicorn?|Cậu có nhìn thấy chú kỳ lân trắng không?
mermaid|/ˈmɜːmeɪd/|nàng tiên cá|🧜‍♀️||A mermaid swims with a fish tail.|Nàng tiên cá bơi bằng chiếc đuôi cá.
giant|/ˈdʒaɪənt/|người khổng lồ|👣||We read about a gentle giant.|Chúng mình đã đọc về một người khổng lồ hiền lành.
witch|/wɪtʃ/|phù thủy (nữ)|🧙‍♀️||This funny witch wears a black hat.|Bà phù thủy vui tính này đội một chiếc mũ đen.
wizard|/ˈwɪzəd/|pháp sư (nam)|🧙‍♂️||An old wizard knows many secret tricks.|Một ông pháp sư già biết rất nhiều phép màu bí mật.
elf|/elf/|yêu tinh nhỏ|🧝||The clever elf made a pair of shoes.|Chú yêu tinh nhỏ khéo léo đã làm một đôi giày.
genie|/ˈdʒiːni/|thần đèn|🧞||A blue genie came out of the lamp.|Một ông thần đèn màu xanh bước ra từ chiếc đèn.
wolf|/wʊlf/|con sói|🐺||The grey wolf is running through the forest.|Con sói xám đang chạy xuyên qua khu rừng.
fox|/fɒks/|con cáo|🦊||An orange fox hid behind a tree.|Một chú cáo cam đã trốn sau gốc cây.
swan|/swɒn/|thiên nga|🦢||There is a white swan on the lake.|Có một chú thiên nga trắng trên mặt hồ.
owl|/aʊl/|con cú|🦉||The wise owl sat on a high branch.|Chú cú thông thái đậu trên một cành cây cao.
ring|/rɪŋ/|chiếc nhẫn|💍||My sister drew a magic ring.|Em gái mình đã vẽ một chiếc nhẫn thần.
treasure|/ˈtreʒə/|kho báu|💰||They found a wooden box of treasure!|Họ đã tìm thấy một chiếc rương gỗ đầy kho báu!
cottage|/ˈkɒtɪdʒ/|ngôi nhà tranh nhỏ|🏡||We saw a cosy cottage near the woods.|Chúng mình đã thấy một ngôi nhà tranh ấm cúng gần khu rừng.
knight|/naɪt/|hiệp sĩ|🛡️||A brave knight helps people in trouble.|Một chàng hiệp sĩ dũng cảm giúp đỡ những người gặp khó khăn.
hero|/ˈhɪərəʊ/|người anh hùng|🦸||Every fairy tale needs a kind hero.|Mỗi câu chuyện cổ tích đều cần một người anh hùng tốt bụng.
wish|/wɪʃ/|điều ước|🌟||The little boy made a sweet wish.|Cậu bé đã ước một điều ước thật dễ thương.
spell|/spel/|câu thần chú|🔮||Can a fairy cast a happy spell?|Nàng tiên có thể đọc một câu thần chú vui vẻ không?
potion|/ˈpəʊʃn/|lọ thuốc thần|🧪||This purple potion makes flowers grow tall.|Lọ thuốc thần màu tím này làm hoa mọc thật cao.
broomstick|/ˈbruːmstɪk/|chổi bay|🧹||A young witch is flying on a broomstick.|Một cô phù thủy nhỏ đang bay trên cây chổi bay.
kingdom|/ˈkɪŋdəm/|vương quốc|🏰||Everyone felt safe in the peaceful kingdom.|Mọi người đều cảm thấy an toàn trong vương quốc yên bình.
fairy tale|/ˈfeəri teɪl/|truyện cổ tích|📖||My grandma told us a lovely fairy tale.|Bà mình đã kể cho chúng mình nghe một câu chuyện cổ tích thật hay.
throne|/θrəʊn/|ngai vàng|🪑||The king sits on a golden throne.|Nhà vua ngồi trên một chiếc ngai vàng rực rỡ.
cloak|/kləʊk/|áo choàng dài|🧥||The wizard is wearing a purple cloak.|Ông pháp sư đang mặc một chiếc áo choàng màu tím.
sword|/sɔːd/|thanh kiếm|⚔️|Chữ w câm|The young knight pulled a sword from the stone.|Chàng hiệp sĩ trẻ đã rút một thanh kiếm ra khỏi tảng đá.
shield|/ʃiːld/|cái khiên|🛡️||The brave knight holds a silver shield.|Chàng hiệp sĩ dũng cảm cầm một chiếc khiên bạc.
armour|/ˈɑːmə/|bộ áo giáp|🦺|Anh-Anh: armour; Anh-Mỹ: armor|Shiny armour looked very heavy to wear.|Bộ áo giáp sáng bóng trông rất nặng khi mặc vào.
dwarf|/dwɔːf/|chú lùn|🧔|Số nhiều: dwarfs hoặc dwarves|Seven friendly dwarfs lived in the forest.|Bảy chú lùn thân thiện sống trong khu rừng.
troll|/trɒl/|quái vật sống dưới cầu|🧌||A grumpy troll lived under the wooden bridge.|Một con quái vật cáu kỉnh sống dưới cây cầu gỗ.
phoenix|/ˈfiːnɪks/|chim phượng hoàng|🦅|Đọc là /ˈfiːnɪks/|Can a phoenix fly high into the clouds?|Chim phượng hoàng có thể bay cao lên tận những đám mây không?
carriage|/ˈkærɪdʒ/|cỗ xe ngựa|🐴||The pumpkin turned into a golden carriage.|Quả bí ngô đã biến thành một cỗ xe ngựa dát vàng.
royal|/ˈrɔɪəl/|thuộc hoàng gia|👑||We visited a beautiful royal palace.|Chúng mình đã đến thăm một cung điện hoàng gia tuyệt đẹp.
enchanted|/ɪnˈtʃɑːntɪd/|có phép màu, bị phù phép|✨||Do you know this story about an enchanted forest?|Cậu có biết câu chuyện này về khu rừng có phép màu không?
crystal|/ˈkrɪstl/|pha lê|🔮||The princess wore a shiny crystal shoe.|Nàng công chúa đã đi một chiếc giày pha lê lấp lánh.
jewel|/ˈdʒuːəl/|viên đá quý|💎||There are colourful jewels inside the cave.|Có những viên đá quý đủ màu sắc bên trong hang động.
chest|/tʃest/|chiếc rương (kho báu)|🧰||They opened an old chest full of gold.|Họ đã mở một chiếc rương cũ chứa đầy vàng.
beanstalk|/ˈbiːnstɔːk/|cây đậu thần|🌱||Jack climbed up the tall green beanstalk.|Jack đã trèo lên cây đậu thần cao xanh mướt.
cauldron|/ˈkɔːldrən/|chiếc vạc nấu thuốc thần|🫕||Green bubbles are rising from the cauldron.|Những bong bóng màu xanh lá đang nổi lên từ chiếc vạc.
maze|/meɪz/|mê cung|🌀||Can you find the way out of this maze?|Cậu có thể tìm thấy lối ra khỏi mê cung này không?
invisible|/ɪnˈvɪzəbl/|tàng hình, vô hình|👻||That magic hat can make you invisible!|Chiếc mũ thần đó có thể làm cậu tàng hình đấy!
adventure|/ədˈventʃə/|cuộc phiêu lưu|🗺️||I love reading books about great adventures.|Mình rất thích đọc những cuốn sách về các cuộc phiêu lưu kỳ thú.
#x-fest
party|/ˈpɑːti/|bữa tiệc|🎉||We are having a fun class party!|Chúng mình đang tổ chức một bữa tiệc lớp thật vui!
gift|/ɡɪft/|món quà|🎁||I wrapped a lovely gift for my mum.|Mình đã gói một món quà thật xinh tặng mẹ.
balloon|/bəˈluːn/|quả bóng bay|🎈||There is a yellow balloon in the room.|Có một quả bóng bay màu vàng trong phòng.
candle|/ˈkændl/|cây nến|🕯️||My brother blew out every birthday candle.|Em trai mình đã thổi tắt hết những cây nến sinh nhật.
card|/kɑːd/|tấm thiệp|💌||She wrote a kind message on the card.|Bạn ấy viết một lời chúc dễ thương lên tấm thiệp.
flower|/ˈflaʊə/|bông hoa|🌸||My garden has a pink peach flower.|Khu vườn của mình có một bông hoa đào hồng.
lantern|/ˈlæntən/|đèn lồng|🏮||Children carry bright lanterns around the street.|Các bạn nhỏ rước những chiếc đèn lồng rực rỡ quanh phố.
fireworks|/ˈfaɪəwɜːks/|pháo hoa|🎆||We watched colourful fireworks in the night sky.|Chúng mình đã ngắm pháo hoa rực rỡ trên bầu trời đêm.
parade|/pəˈreɪd/|cuộc diễu hành|🎺||The street parade started with loud music.|Cuộc diễu hành đường phố bắt đầu với tiếng nhạc sôi động.
mask|/mɑːsk/|mặt nạ|🎭||He painted a funny mask for the show.|Cậu ấy đã tô màu một chiếc mặt nạ vui nhộn cho buổi diễn.
costume|/ˈkɒstjuːm/|trang phục hóa trang|👗||Do you have a favourite festival costume?|Cậu có bộ trang phục lễ hội nào yêu thích nhất không?
ribbon|/ˈrɪbən/|dải ruy-băng|🎀||Mum tied a red ribbon around the box.|Mẹ thắt một dải ruy-băng đỏ quanh chiếc hộp.
confetti|/kənˈfeti/|hoa giấy|🎊||Colourful confetti fell down over the stage.|Hoa giấy đủ màu sắc rơi xuống khắp sân khấu.
drum|/drʌm/|cái trống|🥁||Can you hear the big festival drum?|Cậu có nghe thấy tiếng trống lễ hội lớn không?
festival|/ˈfestɪvl/|lễ hội|🎪||Mid-Autumn Festival is my favourite holiday.|Tết Trung thu là dịp lễ yêu thích nhất của mình.
celebrate|/ˈselɪbreɪt/|ăn mừng, kỷ niệm|🥳||Families gather together to celebrate New Year.|Các gia đình quây quần bên nhau để đón năm mới.
invite|/ɪnˈvaɪt/|mời (dự tiệc)|✉️||I want to invite all my classmates.|Mình muốn mời tất cả các bạn cùng lớp.
guest|/ɡest/|vị khách|🧑‍🤝‍🧑||Every guest smiled at the front door.|Mỗi vị khách đều mỉm cười trước cửa nhà.
decorate|/ˈdekəreɪt/|trang trí|🪅||They are decorating the classroom with paper stars.|Các bạn ấy đang trang trí lớp học bằng những ngôi sao giấy.
mooncake|/ˈmuːnkeɪk/|bánh trung thu|🥮||Grandma shared a sweet mooncake with us.|Bà đã chia cho chúng mình một chiếc bánh trung thu ngọt ngon.
lucky money|/ˌlʌki ˈmʌni/|tiền lì xì|🧧||Children receive lucky money in red envelopes.|Trẻ em nhận được tiền lì xì trong những phong bao đỏ.
lion dance|/ˈlaɪən dɑːns/|múa lân|🦁||We loved watching the exciting lion dance!|Chúng mình rất thích xem màn múa lân sôi động!
Christmas|/ˈkrɪsməs/|lễ Giáng sinh|🎄||People put shiny lights on Christmas trees.|Mọi người treo những dây đèn lấp lánh lên cây thông Giáng sinh.
snowman|/ˈsnəʊmæn/|người tuyết|⛄||The kids built a cute snowman outside.|Các bạn nhỏ đã đắp một chú người tuyết đáng yêu ngoài sân.
sparkler|/ˈspɑːklə/|pháo bông cầm tay|🎇||Her dad held a bright sparkler.|Bố bạn ấy cầm một que pháo bông sáng rực.
feast|/fiːst/|bữa tiệc lớn|🍽️||My family cooked a big holiday feast.|Gia đình mình đã nấu một bữa tiệc ngày lễ thịnh soạn.
bouquet|/buˈkeɪ/|bó hoa|💐||The students gave their teacher a fresh bouquet.|Các bạn học sinh tặng cô giáo một bó hoa tươi thắm.
cupcake|/ˈkʌpkeɪk/|bánh nướng nhỏ|🧁||There is a pink cupcake on my plate.|Có một chiếc bánh nướng nhỏ màu hồng trên đĩa của mình.
banner|/ˈbænə/|biểu ngữ, dây cờ|🎏||We hung a welcome banner above the gate.|Chúng mình đã treo một tấm biểu ngữ chào mừng phía trên cổng.
tradition|/trəˈdɪʃn/|truyền thống|🎎||Giving red envelopes is a lovely tradition.|Tặng phong bao đỏ là một truyền thống thật đẹp.
New Year|/ˌnjuː ˈjɪə/|năm mới|🎆||People count down to welcome the New Year.|Mọi người đếm ngược để chào đón năm mới.
Lunar New Year|/ˌluːnə ˌnjuː ˈjɪə/|Tết Nguyên đán|🧧||We clean our house before Lunar New Year.|Chúng mình dọn dẹp nhà cửa trước dịp Tết Nguyên đán.
Halloween|/ˌhæləʊˈiːn/|lễ hội Halloween|🎃||Children wear funny costumes on Halloween.|Các bạn nhỏ mặc trang phục hóa trang vui nhộn vào dịp Halloween.
Easter|/ˈiːstə/|lễ Phục sinh|🥚||My cousins painted colourful eggs for Easter.|Các anh chị em họ của mình đã tô màu những quả trứng cho lễ Phục sinh.
Santa Claus|/ˌsæntə ˈklɔːz/|ông già Nô-en|🎅||Does Santa Claus bring toys for good children?|Ông già Nô-en có mang đồ chơi cho các bạn nhỏ ngoan không?
reindeer|/ˈreɪndɪə/|con tuần lộc|🦌|Số nhiều vẫn là reindeer|Strong reindeer can run across deep snow.|Những chú tuần lộc khỏe mạnh có thể chạy băng qua lớp tuyết dày.
sleigh|/sleɪ/|xe trượt tuyết|🛷|Đọc giống slay|There is a red sleigh in the snow.|Có một chiếc xe trượt tuyết màu đỏ giữa nền tuyết.
wreath|/riːθ/|vòng hoa trang trí|🌿|Chữ w câm|Mum hung a round wreath on the door.|Mẹ đã treo một vòng hoa tròn lên cửa.
carnival|/ˈkɑːnɪvl/|lễ hội hóa trang|🎭||Bright dancers marched through the street carnival.|Các vũ công rực rỡ diễu hành qua lễ hội hóa trang đường phố.
invitation|/ˌɪnvɪˈteɪʃn/|thiệp mời|💌||I sent a birthday invitation to my classmate.|Mình đã gửi một tấm thiệp mời sinh nhật cho bạn cùng lớp.
decoration|/ˌdekəˈreɪʃn/|đồ trang trí|🎀||Our class made paper decorations for the hall.|Lớp chúng mình đã làm đồ trang trí bằng giấy cho hội trường.
celebration|/ˌselɪˈbreɪʃn/|lễ kỷ niệm, buổi ăn mừng|🎉||Everyone enjoyed the big school celebration.|Mọi người đều rất vui trong buổi lễ kỷ niệm lớn của trường.
greeting|/ˈɡriːtɪŋ/|lời chào, lời chúc|🤝||She wrote a warm greeting inside the card.|Bạn ấy đã viết một lời chúc ấm áp vào trong tấm thiệp.
surprise|/səˈpraɪz/|điều bất ngờ|🎁||We planned a lovely surprise for Grandma!|Chúng mình đã chuẩn bị một điều bất ngờ dễ thương cho bà!
wrap|/ræp/|gói (quà)|📦|Chữ w câm|Can you help me wrap this box?|Cậu có thể giúp mình gói chiếc hộp này không?
cheer|/tʃɪə/|reo hò, cổ vũ|📣||The whole crowd is cheering for the dancers.|Cả đám đông đang reo hò cổ vũ các vũ công.
clap|/klæp/|vỗ tay|👏||All the guests clapped after the song.|Tất cả các vị khách đều vỗ tay sau bài hát.
perform|/pəˈfɔːm/|biểu diễn|🎤||Our school choir will perform on stage.|Đội hợp xướng trường chúng mình sẽ biểu diễn trên sân khấu.
party hat|/ˈpɑːti hæt/|mũ sinh nhật|🥳||My little brother is wearing a party hat.|Em trai nhỏ của mình đang đội một chiếc mũ sinh nhật.
gingerbread|/ˈdʒɪndʒəbred/|bánh quy gừng|🍪||Grandpa baked sweet gingerbread for the children.|Ông đã nướng bánh quy gừng ngọt ngon cho các cháu nhỏ.
#x-tech
tablet|/ˈtæblət/|máy tính bảng|📱||I read English stories on my tablet.|Mình đọc truyện tiếng Anh trên chiếc máy tính bảng của mình.
internet|/ˈɪntənet/|mạng internet|🌐||The internet helps students find useful information.|Mạng internet giúp học sinh tìm thấy nhiều thông tin hữu ích.
website|/ˈwebsaɪt/|trang web|🕸️||This fun website teaches new English words.|Trang web thú vị này dạy những từ tiếng Anh mới.
app|/æp/|ứng dụng|📲||My dad downloaded a fun drawing app.|Bố mình đã tải xuống một ứng dụng vẽ tranh rất vui.
click|/klɪk/|nhấp chuột|🖱️||You can click the green button to start.|Cậu có thể nhấp vào nút màu xanh lá để bắt đầu.
type|/taɪp/|gõ phím|⌨️||She is typing her name on the keyboard.|Bạn ấy đang gõ tên mình trên bàn phím.
search|/sɜːtʃ/|tìm kiếm|🔍||We searched for pictures of cute dolphins.|Chúng mình đã tìm kiếm những bức ảnh cá heo đáng yêu.
video|/ˈvɪdiəʊ/|đoạn phim, vi-đê-ô|🎬||The teacher played a short science video.|Cô giáo đã mở một đoạn phim khoa học ngắn.
photo|/ˈfəʊtəʊ/|bức ảnh|📸||My mum took a lovely family photo.|Mẹ mình đã chụp một bức ảnh gia đình thật đẹp.
message|/ˈmesɪdʒ/|tin nhắn|💬||Grandpa sent a cheerful message to us.|Ông đã gửi cho chúng mình một tin nhắn vui vẻ.
speaker|/ˈspiːkə/|cái loa|🔊||Music comes out of the small speaker.|Âm nhạc phát ra từ chiếc loa nhỏ.
microphone|/ˈmaɪkrəfəʊn/|mi-crô|🎤||Can you speak into the microphone?|Cậu có thể nói vào chiếc mi-crô không?
battery|/ˈbætəri/|cục pin|🔋||My toy robot needs a new battery.|Chú rô-bốt đồ chơi của mình cần một cục pin mới.
charger|/ˈtʃɑːdʒə/|cục sạc|🔌||Where is the white phone charger?|Cục sạc điện thoại màu trắng ở đâu nhỉ?
cable|/ˈkeɪbl/|dây cáp|➰||This short cable connects the printer to the laptop.|Sợi dây cáp ngắn này nối máy in với máy tính xách tay.
Wi-Fi|/ˈwaɪfaɪ/|mạng không dây Wi-Fi|📶||The library has free Wi-Fi for everyone.|Thư viện có mạng Wi-Fi miễn phí cho mọi người.
online|/ˌɒnˈlaɪn/|trực tuyến|💻||We joined a fun online quiz.|Chúng mình đã tham gia một trò chơi đố trực tuyến rất vui.
offline|/ˌɒfˈlaɪn/|ngoại tuyến|📴||You can play this word game offline.|Cậu có thể chơi trò ghép từ này khi ngoại tuyến.
save|/seɪv/|lưu (tài liệu)|💾||Students should save their work before closing.|Học sinh nên lưu bài làm trước khi tắt máy.
delete|/dɪˈliːt/|xóa bỏ|🗑️||I deleted the blurry photo from the folder.|Mình đã xóa bức ảnh bị mờ khỏi thư mục.
link|/lɪŋk/|đường dẫn, liên kết|🔗||The teacher shared a helpful study link.|Thầy giáo đã chia sẻ một đường dẫn học tập hữu ích.
icon|/ˈaɪkɒn/|biểu tượng|🖼️||There is a yellow star icon on the screen.|Có một biểu tượng ngôi sao màu vàng trên màn hình.
password|/ˈpɑːswɜːd/|mật khẩu|🔐||Never share your secret password with strangers.|Đừng bao giờ chia sẻ mật khẩu bí mật với người lạ nhé.
download|/ˌdaʊnˈləʊd/|tải xuống|⬇️||My sister is downloading a funny cartoon.|Em gái mình đang tải xuống một bộ phim hoạt hình vui nhộn.
upload|/ˌʌpˈləʊd/|tải lên|⬆️||He uploaded his colourful drawing for class.|Cậu ấy đã tải bức tranh đầy màu sắc của mình lên cho lớp.
scroll|/skrəʊl/|cuộn trang|📜||You can scroll down to read more.|Cậu có thể cuộn xuống để đọc thêm.
browser|/ˈbraʊzə/|trình duyệt web|🧭||Open the web browser on your computer.|Hãy mở trình duyệt web trên máy tính của cậu.
software|/ˈsɒftweə/|phần mềm|⚙️||Our school uses helpful learning software.|Trường chúng mình sử dụng phần mềm học tập rất hữu ích.
code|/kəʊd/|mã lập trình|🧑‍💻||Older pupils can write simple computer code.|Các anh chị lớp lớn hơn có thể viết mã máy tính đơn giản.
smartwatch|/ˈsmɑːtwɒtʃ/|đồng hồ thông minh|⌚||My uncle wears a black smartwatch.|Chú mình đeo một chiếc đồng hồ thông minh màu đen.
smartphone|/ˈsmɑːtfəʊn/|điện thoại thông minh|📱||My dad uses his smartphone to read news.|Bố mình dùng điện thoại thông minh để đọc tin tức.
touchscreen|/ˈtʌtʃskriːn/|màn hình cảm ứng|👆||This tablet has a smooth touchscreen.|Chiếc máy tính bảng này có màn hình cảm ứng mượt mà.
webcam|/ˈwebkæm/|máy quay gắn máy tính|📷||Can you turn on your webcam for class?|Cậu có thể bật máy quay cho buổi học không?
earphones|/ˈɪəfəʊnz/|tai nghe nhét tai|🎧|Thường dùng ở số nhiều|She is listening to music with earphones.|Chị ấy đang nghe nhạc bằng tai nghe nhét tai.
device|/dɪˈvaɪs/|thiết bị điện tử|💻||Turn off every device before bedtime.|Hãy tắt hết các thiết bị điện tử trước giờ đi ngủ nhé.
wireless|/ˈwaɪələs/|không dây|📡||There is a wireless mouse on my desk.|Có một con chuột không dây trên bàn học của mình.
signal|/ˈsɪɡnəl/|tín hiệu (mạng, sóng)|📶||Our classroom has a strong internet signal.|Lớp học của chúng mình có tín hiệu mạng internet rất mạnh.
data|/ˈdeɪtə/|dữ liệu|📊||The computer saves all our project data.|Máy tính lưu lại toàn bộ dữ liệu dự án của chúng mình.
username|/ˈjuːzəneɪm/|tên đăng nhập|🪪||I typed my username into the white box.|Mình đã gõ tên đăng nhập vào ô màu trắng.
log in|/ˌlɒɡ ˈɪn/|đăng nhập|🔓|Cụm động từ|Students log in with a secret password.|Học sinh đăng nhập bằng một mật khẩu bí mật.
log out|/ˌlɒɡ ˈaʊt/|đăng xuất|🔒|Cụm động từ|Please log out after using the school computer.|Hãy nhớ đăng xuất sau khi dùng máy tính của trường nhé.
connect|/kəˈnekt/|kết nối|🔌||Does this cable connect to the printer?|Sợi dây cáp này có kết nối với máy in không?
charge|/tʃɑːdʒ/|sạc pin|🔋||He is charging his phone in the bedroom.|Anh ấy đang sạc điện thoại trong phòng ngủ.
print|/prɪnt/|in (tài liệu)|🖨️||We printed ten colourful pages for the project.|Chúng mình đã in mười trang màu cho dự án.
copy|/ˈkɒpi/|sao chép|📋||You can copy this sentence into your file.|Cậu có thể sao chép câu này vào tệp của mình.
paste|/peɪst/|dán (văn bản, hình ảnh)|📌||My brother pasted a funny picture on the slide.|Anh trai mình đã dán một bức ảnh vui lên trang trình chiếu.
zoom in|/ˌzuːm ˈɪn/|phóng to (màn hình, ảnh)|🔍|Cụm động từ|They zoomed in to see the tiny map.|Họ đã phóng to để nhìn rõ tấm bản đồ nhỏ xíu.
update|/ˌʌpˈdeɪt/|cập nhật|🔄||My mum updated the weather app.|Mẹ mình đã cập nhật ứng dụng thời tiết.
volume|/ˈvɒljuːm/|âm lượng|🔊||Where is the volume button on this speaker?|Nút chỉnh âm lượng trên chiếc loa này ở đâu nhỉ?
program|/ˈprəʊɡræm/|chương trình máy tính|⚙️|Phần mềm máy tính viết là program (Anh-Anh)|Our IT teacher showed us a drawing program.|Thầy dạy Tin học đã chỉ cho chúng mình một chương trình vẽ tranh.
#x-earth
tree|/triː/|cái cây|🌳||A tall tree gives us cool shade.|Một cái cây cao mang lại bóng mát cho chúng mình.
leaf|/liːf/|chiếc lá|🍃||I picked up a yellow leaf.|Mình đã nhặt một chiếc lá vàng lên.
grass|/ɡrɑːs/|bãi cỏ, ngọn cỏ|🌿||The little rabbit is eating fresh grass.|Chú thỏ nhỏ đang ăn cỏ tươi.
plant|/plɑːnt/|cây trồng; trồng cây|🪴||We planted a young tree at school.|Chúng mình đã trồng một cái cây non ở trường.
seed|/siːd/|hạt giống|🌱||A tiny seed can grow into a big plant.|Một hạt giống bé xíu có thể lớn thành một cái cây to.
soil|/sɔɪl/|đất trồng|🟫||Healthy roots grow deep inside dark soil.|Rễ cây khỏe mạnh mọc sâu trong lớp đất màu nâu sẫm.
air|/eə/|không khí|🌬️||Trees help keep our air fresh.|Cây xanh giúp giữ cho không khí của chúng mình trong lành.
nature|/ˈneɪtʃə/|thiên nhiên|🏞️||I enjoy taking long walks in nature.|Mình thích đi dạo những quãng đường dài giữa thiên nhiên.
plastic|/ˈplæstɪk/|nhựa|🥤||We should use less single-use plastic.|Chúng mình nên dùng ít đồ nhựa dùng một lần hơn.
bottle|/ˈbɒtl/|cái chai|🧴||Bring your own bottle to school.|Hãy mang theo bình nước riêng đến trường nhé.
glass|/ɡlɑːs/|thủy tinh|🥛||This glass jar is easy to wash.|Chiếc lọ thủy tinh này rất dễ rửa.
metal|/ˈmetl/|kim loại|🥫||You can put metal cans in that bin.|Cậu có thể bỏ lon kim loại vào chiếc thùng kia.
litter|/ˈlɪtə/|rác vứt bừa bãi|🚯||Good pupils never drop litter on the street.|Học sinh ngoan không bao giờ vứt rác bừa bãi ra đường.
waste|/weɪst/|rác thải; lãng phí|🗑️||Do not waste fresh water!|Đừng lãng phí nước sạch nhé!
recycle|/ˌriːˈsaɪkl/|tái chế|♻️||Our class recycles old paper at school.|Lớp chúng mình tái chế giấy cũ ở trường.
reuse|/ˌriːˈjuːz/|tái sử dụng|🔄||My mum reuses cloth bags for shopping.|Mẹ mình tái sử dụng túi vải khi đi mua sắm.
reduce|/rɪˈdjuːs/|giảm thiểu|📉||Walking to school helps reduce city smoke.|Đi bộ đến trường giúp giảm khói bụi trong thành phố.
protect|/prəˈtekt/|bảo vệ|🛡️||Everyone can help protect our beautiful planet.|Ai cũng có thể góp phần bảo vệ hành tinh xinh đẹp của chúng mình.
energy|/ˈenədʒi/|năng lượng|⚡||Turn off the fan to save energy.|Hãy tắt quạt để tiết kiệm năng lượng.
solar|/ˈsəʊlə/|thuộc năng lượng mặt trời|☀️||Solar panels turn sunlight into power.|Các tấm pin mặt trời biến ánh nắng thành điện năng.
electricity|/ɪˌlekˈtrɪsəti/|điện năng|💡||Wind turbines can make clean electricity.|Tua-bin gió có thể tạo ra nguồn điện sạch.
smoke|/sməʊk/|khói|💨||Grey smoke makes the city air dirty.|Khói xám làm bẩn bầu không khí thành phố.
pollution|/pəˈluːʃn/|sự ô nhiễm|🏭||Too much plastic causes ocean pollution.|Quá nhiều nhựa gây ra ô nhiễm đại dương.
climate|/ˈklaɪmət/|khí hậu|🌡️||The climate is warm in southern Viet Nam.|Khí hậu ở miền Nam Việt Nam rất ấm áp.
wildlife|/ˈwaɪldlaɪf/|động vật hoang dã|🦌||National parks keep forest wildlife safe.|Các vườn quốc gia giữ cho động vật hoang dã trong rừng được an toàn.
habitat|/ˈhæbɪtæt/|môi trường sống|🪹||A green forest is a bird habitat.|Khu rừng xanh là môi trường sống của loài chim.
compost|/ˈkɒmpɒst/|phân hữu cơ|🪱||Fruit peels can turn into rich compost.|Vỏ trái cây có thể biến thành phân hữu cơ màu mỡ.
flood|/flʌd/|lũ lụt|🌊||Very heavy rain can cause a flood.|Mưa rất lớn có thể gây ra lũ lụt.
drought|/draʊt/|hạn hán|🏜️||A long drought makes the land dry.|Một đợt hạn hán kéo dài làm cho đất đai khô cằn.
environment|/ɪnˈvaɪrənmənt/|môi trường|🌍||Can we keep our school environment clean?|Chúng mình có thể giữ cho môi trường trường học sạch đẹp không?
rainforest|/ˈreɪnfɒrɪst/|rừng mưa nhiệt đới|🌴||Many colourful birds live in the rainforest.|Nhiều loài chim rực rỡ sống trong rừng mưa nhiệt đới.
ecosystem|/ˈiːkəʊsɪstəm/|hệ sinh thái|🌐||A coral reef is an ocean ecosystem.|Rạn san hô là một hệ sinh thái đại dương.
species|/ˈspiːʃiːz/|loài (sinh vật)|🦋|Số ít và số nhiều đều là species|Scientists discover new species in the jungle.|Các nhà khoa học khám phá ra nhiều loài mới trong rừng rậm.
endangered|/ɪnˈdeɪndʒəd/|có nguy cơ tuyệt chủng|🐼||We must protect endangered animals in the wild.|Chúng mình phải bảo vệ các loài động vật có nguy cơ tuyệt chủng ngoài tự nhiên.
extinct|/ɪkˈstɪŋkt/|tuyệt chủng|🦕||Dinosaurs became extinct millions of years ago.|Khủng long đã tuyệt chủng từ hàng triệu năm trước.
eco-friendly|/ˌiːkəʊ ˈfrendli/|thân thiện với môi trường|🌿||Riding a bike is an eco-friendly habit.|Đạp xe là một thói quen thân thiện với môi trường.
renewable|/rɪˈnjuːəbl/|có thể tái tạo|♻️||Sunlight is a clean renewable energy source.|Ánh nắng mặt trời là một nguồn năng lượng tái tạo sạch.
solar panel|/ˌsəʊlə ˈpænl/|tấm pin mặt trời|☀️||There are shiny solar panels on our roof.|Có những tấm pin mặt trời sáng bóng trên mái nhà của chúng mình.
wind turbine|/ˈwɪnd ˌtɜːbaɪn/|tua-bin gió|🌬️||The tall wind turbine is turning in the breeze.|Chiếc tua-bin gió cao lớn đang quay trong làn gió mát.
global warming|/ˌɡləʊbl ˈwɔːmɪŋ/|sự nóng lên toàn cầu|🌡️||Planting more trees helps slow down global warming.|Trồng thêm nhiều cây xanh giúp làm chậm sự nóng lên toàn cầu.
melt|/melt/|tan chảy|🧊||Does warm weather make Arctic ice melt?|Thời tiết ấm lên có làm băng Bắc Cực tan chảy không?
pollute|/pəˈluːt/|làm ô nhiễm|🏭||Plastic rubbish can pollute our clean rivers.|Rác thải nhựa có thể làm ô nhiễm những dòng sông sạch của chúng mình.
conserve|/kənˈsɜːv/|bảo tồn, tiết kiệm|💧||Turn off the tap to conserve water.|Hãy khóa vòi nước lại để tiết kiệm nước nhé.
reusable|/ˌriːˈjuːzəbl/|dùng lại được nhiều lần|🥤||I bring a reusable bottle to school.|Mình mang một chiếc bình nước dùng lại nhiều lần đến trường.
cloth bag|/ˌklɒθ ˈbæɡ/|túi vải|🛍️||My mum carries a cloth bag to the market.|Mẹ mình mang một chiếc túi vải đi chợ.
cardboard|/ˈkɑːdbɔːd/|bìa các-tông|📦||They put old cardboard into the recycling bin.|Họ bỏ bìa các-tông cũ vào thùng rác tái chế.
sort|/sɔːt/|phân loại (rác)|🗑️||Our class sorts rubbish into three bins.|Lớp chúng mình phân loại rác vào ba thùng khác nhau.
clean up|/ˌkliːn ˈʌp/|dọn dẹp sạch sẽ|🧹|Cụm động từ|Volunteers cleaned up the sandy beach.|Các tình nguyện viên đã dọn dẹp sạch sẽ bãi biển đầy cát.
root|/ruːt/|rễ cây|🌱||Tree roots drink water from the soil.|Rễ cây hút nước từ trong lòng đất.
branch|/brɑːntʃ/|cành cây|🌳||A little bird built a nest on that branch.|Một chú chim nhỏ đã làm tổ trên cành cây kia.
#x-world
Japan|/dʒəˈpæn/|Nhật Bản|🇯🇵|Quốc tịch: Japanese|Fast trains travel across Japan.|Những đoàn tàu cao tốc chạy khắp nước Nhật Bản.
China|/ˈtʃaɪnə/|Trung Quốc|🇨🇳|Quốc tịch: Chinese|Giant pandas live in China.|Gấu trúc khổng lồ sống ở Trung Quốc.
Thailand|/ˈtaɪlænd/|Thái Lan|🇹🇭|Quốc tịch: Thai|My family visited sunny Thailand.|Gia đình mình đã đến thăm đất nước Thái Lan đầy nắng.
Singapore|/ˌsɪŋəˈpɔː/|Xin-ga-po|🇸🇬|Quốc tịch: Singaporean|Singapore is a clean island country.|Xin-ga-po là một quốc đảo sạch đẹp.
Malaysia|/məˈleɪʒə/|Ma-lai-xi-a|🇲🇾|Quốc tịch: Malaysian|There are famous towers in Malaysia.|Có những tòa tháp nổi tiếng ở Ma-lai-xi-a.
South Korea|/ˌsaʊθ kəˈriːə/|Hàn Quốc|🇰🇷|Quốc tịch: Korean|My cousin wants to visit South Korea.|Anh họ mình muốn đến thăm Hàn Quốc.
Australia|/ɒˈstreɪliə/|Úc|🇦🇺|Quốc tịch: Australian|Cute kangaroos live in Australia.|Những chú chuột túi đáng yêu sống ở nước Úc.
Britain|/ˈbrɪtn/|nước Anh|🇬🇧|Quốc tịch: British|Red buses drive through cities in Britain.|Những chiếc xe buýt đỏ chạy qua các thành phố ở nước Anh.
America|/əˈmerɪkə/|nước Mỹ|🇺🇸|Quốc tịch: American|My penfriend lives in America.|Người bạn qua thư của mình sống ở nước Mỹ.
France|/frɑːns/|nước Pháp|🇫🇷|Quốc tịch: French|Many tourists visit Paris in France.|Rất nhiều khách du lịch đến thăm Pa-ri ở nước Pháp.
Italy|/ˈɪtəli/|nước Ý|🇮🇹|Quốc tịch: Italian|Delicious pizza came from Italy.|Món bánh pi-za thơm ngon xuất phát từ nước Ý.
Germany|/ˈdʒɜːməni/|nước Đức|🇩🇪|Quốc tịch: German|There are old castles in Germany.|Có nhiều lâu đài cổ ở nước Đức.
Spain|/speɪn/|Tây Ban Nha|🇪🇸|Quốc tịch: Spanish|People play great football in Spain.|Mọi người chơi bóng đá rất giỏi ở Tây Ban Nha.
Canada|/ˈkænədə/|Ca-na-đa|🇨🇦|Quốc tịch: Canadian|Canada has a maple leaf on its flag.|Ca-na-đa có hình chiếc lá phong trên lá cờ.
India|/ˈɪndiə/|Ấn Độ|🇮🇳|Quốc tịch: Indian|We read about colourful festivals in India.|Chúng mình đã đọc về những lễ hội rực rỡ ở Ấn Độ.
Brazil|/brəˈzɪl/|Bra-xin|🇧🇷|Quốc tịch: Brazilian|A huge rainforest grows in Brazil.|Một khu rừng mưa khổng lồ mọc lên ở Bra-xin.
Russia|/ˈrʌʃə/|nước Nga|🇷🇺|Quốc tịch: Russian|Russia is the largest country on Earth.|Nước Nga là quốc gia rộng lớn nhất trên Trái Đất.
Egypt|/ˈiːdʒɪpt/|Ai Cập|🇪🇬|Quốc tịch: Egyptian|Ancient pyramids stand in sunny Egypt.|Những kim tự tháp cổ kính đứng sừng sững ở đất nước Ai Cập đầy nắng.
Mexico|/ˈmeksɪkəʊ/|Mê-hi-cô|🇲🇽|Quốc tịch: Mexican|Chocolate has a long history in Mexico.|Sô-cô-la có lịch sử lâu đời ở Mê-hi-cô.
Indonesia|/ˌɪndəˈniːʒə/|In-đô-nê-xi-a|🇮🇩|Quốc tịch: Indonesian|Indonesia has thousands of green islands.|In-đô-nê-xi-a có hàng nghìn hòn đảo xanh tươi.
Japanese|/ˌdʒæpəˈniːz/|thuộc Nhật Bản, người Nhật|🗾|Nước: Japan|I like eating Japanese rice balls.|Mình thích ăn cơm nắm Nhật Bản.
Chinese|/ˌtʃaɪˈniːz/|thuộc Trung Quốc, người Trung Quốc|🐼|Nước: China|She is learning to write Chinese words.|Bạn ấy đang tập viết chữ tiếng Trung.
Thai|/taɪ/|thuộc Thái Lan, người Thái|🐘|Nước: Thailand|Our new classmate is Thai.|Bạn học mới cùng lớp chúng mình là người Thái Lan.
Korean|/kəˈriːən/|thuộc Hàn Quốc, người Hàn Quốc|🌺|Nước: South Korea|My sister enjoys listening to Korean songs.|Chị mình thích nghe những bài hát Hàn Quốc.
Australian|/ɒˈstreɪliən/|thuộc Úc, người Úc|🦘|Nước: Australia|We met a friendly Australian teacher.|Chúng mình đã gặp một thầy giáo người Úc thân thiện.
British|/ˈbrɪtɪʃ/|thuộc Anh, người Anh|💂|Nước: Britain|This book uses British spelling.|Cuốn sách này dùng cách viết chính tả kiểu Anh.
American|/əˈmerɪkən/|thuộc Mỹ, người Mỹ|🗽|Nước: America|Can you name an American city?|Cậu có thể kể tên một thành phố của Mỹ không?
French|/frentʃ/|thuộc Pháp, người Pháp|🥐|Nước: France|My dad bought fresh French bread.|Bố mình đã mua bánh mì Pháp tươi mới nướng.
Italian|/ɪˈtæliən/|thuộc Ý, người Ý|🍝|Nước: Italy|The little chef makes delicious Italian pasta.|Đầu bếp nhỏ làm món mì Ý thật ngon.
Canadian|/kəˈneɪdiən/|thuộc Canada, người Canada|🍁|Nước: Canada|They have a kind Canadian neighbour.|Họ có một người hàng xóm người Ca-na-đa tốt bụng.
Vietnam|/ˌvjetˈnæm/|Việt Nam|🇻🇳|Quốc tịch: Vietnamese|I live in a beautiful country called Vietnam.|Mình sống ở một đất nước xinh đẹp tên là Việt Nam.
Laos|/laʊs/|nước Lào|🇱🇦|Quốc tịch: Lao|My family visited a peaceful town in Laos.|Gia đình mình đã đến thăm một thị trấn yên bình ở nước Lào.
Cambodia|/kæmˈbəʊdiə/|Cam-pu-chia|🇰🇭|Quốc tịch: Cambodian|There are famous ancient temples in Cambodia.|Có những ngôi đền cổ nổi tiếng ở Cam-pu-chia.
Philippines|/ˈfɪlɪpiːnz/|Phi-líp-pin|🇵🇭|Thường dùng "the Philippines"; quốc tịch: Filipino|The Philippines has thousands of sunny islands.|Phi-líp-pin có hàng nghìn hòn đảo đầy nắng.
New Zealand|/ˌnjuː ˈziːlənd/|Niu Di-lân|🇳🇿|Quốc tịch: New Zealander|Green hills cover much of New Zealand.|Những ngọn đồi xanh mướt trải khắp nước Niu Di-lân.
Switzerland|/ˈswɪtsələnd/|Thụy Sĩ|🇨🇭|Quốc tịch: Swiss|My uncle travelled to snowy mountains in Switzerland.|Chú mình đã đi du lịch tới những ngọn núi phủ tuyết ở Thụy Sĩ.
Greece|/ɡriːs/|Hy Lạp|🇬🇷|Quốc tịch: Greek|Many ancient stories came from Greece.|Nhiều câu chuyện cổ xưa bắt nguồn từ Hy Lạp.
Portugal|/ˈpɔːtʃʊɡl/|Bồ Đào Nha|🇵🇹|Quốc tịch: Portuguese|People love playing football in Portugal.|Mọi người rất thích chơi bóng đá ở Bồ Đào Nha.
Argentina|/ˌɑːdʒənˈtiːnə/|Ác-hen-ti-na|🇦🇷|Quốc tịch: Argentinian|Tall mountains stretch along the west of Argentina.|Những dãy núi cao trải dài dọc theo phía tây nước Ác-hen-ti-na.
Kenya|/ˈkenjə/|Kê-ni-a|🇰🇪|Quốc tịch: Kenyan|Can you see wild giraffes in Kenya?|Cậu có thể nhìn thấy hươu cao cổ hoang dã ở Kê-ni-a không?
German|/ˈdʒɜːmən/|thuộc Đức, người Đức|🇩🇪|Nước: Germany|Our school welcomed a friendly German visitor.|Trường chúng mình đã chào đón một vị khách người Đức thân thiện.
Spanish|/ˈspænɪʃ/|thuộc Tây Ban Nha, người Tây Ban Nha|🇪🇸|Nước: Spain|My older sister is learning the Spanish language.|Chị gái mình đang học tiếng Tây Ban Nha.
Indian|/ˈɪndiən/|thuộc Ấn Độ, người Ấn Độ|🇮🇳|Nước: India|We tried spicy Indian curry at the restaurant.|Chúng mình đã thử món cà ri Ấn Độ cay ngon ở nhà hàng.
Brazilian|/brəˈzɪliən/|thuộc Bra-xin, người Bra-xin|🇧🇷|Nước: Brazil|He loves watching Brazilian football matches.|Cậu ấy rất thích xem những trận bóng đá của Bra-xin.
Russian|/ˈrʌʃn/|thuộc Nga, người Nga|🇷🇺|Nước: Russia|Grandma gave me a colourful Russian doll.|Bà đã tặng mình một con búp bê Nga nhiều màu sắc.
Egyptian|/ɪˈdʒɪpʃn/|thuộc Ai Cập, người Ai Cập|🇪🇬|Nước: Egypt|The museum displays ancient Egyptian statues.|Bảo tàng trưng bày những bức tượng Ai Cập cổ đại.
Mexican|/ˈmeksɪkən/|thuộc Mê-hi-cô, người Mê-hi-cô|🇲🇽|Nước: Mexico|Do you like eating crunchy Mexican snacks?|Cậu có thích ăn đồ ăn vặt giòn rụm của Mê-hi-cô không?
Singaporean|/ˌsɪŋəˈpɔːriən/|thuộc Xin-ga-po, người Xin-ga-po|🇸🇬|Nước: Singapore|We met a kind Singaporean chef.|Chúng mình đã gặp một bếp trưởng người Xin-ga-po tốt bụng.
Malaysian|/məˈleɪʒn/|thuộc Ma-lai-xi-a, người Ma-lai-xi-a|🇲🇾|Nước: Malaysia|They enjoyed sweet Malaysian fruit on holiday.|Họ đã thưởng thức trái cây ngọt ngon của Ma-lai-xi-a trong kỳ nghỉ.
Indonesian|/ˌɪndəˈniːʒn/|thuộc In-đô-nê-xi-a, người In-đô-nê-xi-a|🇮🇩|Nước: Indonesia|This bright scarf has an Indonesian pattern.|Chiếc khăn quàng rực rỡ này có hoa văn của In-đô-nê-xi-a.
#x-kitchen
bowl|/bəʊl/|cái bát, cái tô|🥣||I ate a warm bowl of noodles.|Mình đã ăn một tô mì nóng hổi.
plate|/pleɪt/|cái đĩa|🍽️||Put the white plate on the table.|Hãy đặt chiếc đĩa trắng lên bàn nhé.
cup|/kʌp/|cái cốc, tách|☕||Grandma is holding a cup of tea.|Bà đang cầm một tách trà.
spoon|/spuːn/|cái thìa, muỗng|🥄||You need a metal spoon for soup.|Cậu cần một chiếc thìa kim loại để ăn canh.
fork|/fɔːk/|cái nĩa|🍴||Can you pass me that small fork?|Cậu có thể đưa cho mình chiếc nĩa nhỏ kia không?
knife|/naɪf/|con dao|🔪|Số nhiều: knives|An adult uses a sharp kitchen knife.|Người lớn dùng con dao nhà bếp sắc bén.
chopsticks|/ˈtʃɒpstɪks/|đôi đũa|🥢||We use wooden chopsticks for rice.|Chúng mình dùng đũa gỗ để ăn cơm.
pot|/pɒt/|cái nồi|🍲||Hot vegetable soup is cooking in the pot.|Canh rau củ nóng hổi đang được nấu trong nồi.
pan|/pæn/|cái chảo|🍳||My dad cooked an egg in the pan.|Bố mình đã rán một quả trứng trong chiếc chảo.
kettle|/ˈketl/|ấm đun nước|🫖||Mum filled the silver kettle with water.|Mẹ đổ đầy nước vào chiếc ấm đun nước màu bạc.
oven|/ˈʌvn/|lò nướng|🔥||A sweet cake is baking in the oven.|Một chiếc bánh ngọt đang được nướng trong lò.
butter|/ˈbʌtə/|bơ|🧈||I spread yellow butter on warm bread.|Mình phết bơ vàng lên bánh mì ấm.
oil|/ɔɪl/|dầu ăn|🫒||Dad poured a little oil into the pan.|Bố đổ một chút dầu ăn vào chảo.
flour|/ˈflaʊə/|bột mì|🌾||Bakers need white flour to make bread.|Thợ làm bánh cần bột mì trắng để làm bánh mì.
honey|/ˈhʌni/|mật ong|🍯||Bees make sweet honey in their hives.|Những chú ong làm ra mật ong ngọt trong tổ của chúng.
sauce|/sɔːs/|nước sốt|🫙||This tomato sauce tastes wonderful.|Loại nước sốt cà chua này có vị thật tuyệt vời.
salad|/ˈsæləd/|món xa-lát|🥗||They are making a fresh salad.|Họ đang trộn một đĩa xa-lát tươi ngon.
apron|/ˈeɪprən/|tạp dề|👩‍🍳||My mum wears a blue apron.|Mẹ mình đeo một chiếc tạp dề màu xanh dương.
pancake|/ˈpænkeɪk/|bánh kếp|🥞||We ate a warm pancake with honey.|Chúng mình đã ăn một chiếc bánh kếp ấm với mật ong.
taste|/teɪst/|nếm thử|😋||Can I taste the sweet fruit salad?|Mình nếm thử món xa-lát trái cây ngọt được không?
boil|/bɔɪl/|đun sôi, luộc|🫧||You should boil water before drinking it.|Cậu nên đun sôi nước trước khi uống.
fry|/fraɪ/|chiên, rán|🍤||She fried crunchy potatoes for lunch.|Chị ấy đã chiên khoai tây giòn cho bữa trưa.
bake|/beɪk/|nướng bánh|🥧||My grandma loves to bake apple pies.|Bà mình rất thích nướng bánh táo.
pour|/pɔː/|rót, đổ|🫗||He poured cold milk into the glass.|Cậu ấy rót sữa lạnh vào chiếc ly.
mix|/mɪks/|trộn đều|🧁||The children are mixing eggs with flour.|Các bạn nhỏ đang trộn trứng với bột mì.
stir|/stɜː/|khuấy, đảo|♨️||Stir the hot soup with a wooden spoon.|Hãy khuấy nồi canh nóng bằng thìa gỗ nhé.
chop|/tʃɒp/|thái nhỏ|🥕||Dad chopped fresh carrots on the board.|Bố đã thái nhỏ cà rốt tươi trên thớt.
peel|/piːl/|gọt vỏ, bóc vỏ|🍌||I can peel a sweet banana.|Mình có thể tự bóc một quả chuối ngọt.
steam|/stiːm/|hấp|🥟||Grandma steamed soft buns for breakfast.|Bà đã hấp những chiếc bánh bao mềm cho bữa sáng.
recipe|/ˈresəpi/|công thức nấu ăn|📖||This easy recipe makes ten tasty biscuits.|Công thức dễ làm này cho ra mười chiếc bánh quy ngon lành.
mug|/mʌɡ/|cốc có quai lớn|☕||Dad is drinking hot cocoa from his mug.|Bố đang uống ca-cao nóng từ chiếc cốc có quai của bố.
jug|/dʒʌɡ/|bình đựng nước có quai|🫗||Mum poured cold water from the jug.|Mẹ đã rót nước lạnh từ chiếc bình.
jar|/dʒɑː/|cái lọ thủy tinh|🫙||Can you open this jar of strawberry jam?|Cậu có thể mở lọ mứt dâu tây này không?
tray|/treɪ/|cái khay|🍽️||My sister carried four cups on a tray.|Chị mình đã bê bốn chiếc cốc trên một cái khay.
lid|/lɪd/|cái vung, nắp nồi|🫕||Please put the lid back on the pot.|Hãy đậy cái vung lại lên nồi nhé.
microwave|/ˈmaɪkrəweɪv/|lò vi sóng|⏱️||Mum warmed my soup in the microwave.|Mẹ đã hâm nóng bát canh của mình trong lò vi sóng.
toaster|/ˈtəʊstə/|máy nướng bánh mì|🍞||Golden bread popped out of the toaster!|Bánh mì vàng giòn bật ra khỏi máy nướng bánh mì!
blender|/ˈblendə/|máy xay sinh tố|🥤||We made mango smoothies in the blender.|Chúng mình đã làm sinh tố xoài bằng máy xay sinh tố.
rice cooker|/ˈraɪs ˌkʊkə/|nồi cơm điện|🍚||The rice cooker is steaming in the kitchen.|Nồi cơm điện đang bốc hơi nghi ngút trong nhà bếp.
chopping board|/ˈtʃɒpɪŋ bɔːd/|cái thớt|🪵|Anh-Anh: chopping board; Anh-Mỹ: cutting board|He placed fresh carrots on the chopping board.|Anh ấy đặt những củ cà rốt tươi lên cái thớt.
saucepan|/ˈsɔːspən/|nồi có tay cầm|🍲||Hot milk is warming inside the saucepan.|Sữa nóng đang được đun ấm trong chiếc nồi có tay cầm.
freezer|/ˈfriːzə/|ngăn đá, tủ đông|🧊||Keep the ice cream inside the freezer.|Hãy cất kem vào bên trong ngăn đá nhé.
whisk|/wɪsk/|dụng cụ đánh trứng; đánh trứng|🥚||I used a wire whisk to beat eggs.|Mình đã dùng cây đánh trứng bằng kim loại để đánh trứng.
napkin|/ˈnæpkɪn/|khăn ăn|🧻||Every guest has a clean paper napkin.|Mỗi vị khách đều có một tờ khăn ăn sạch sẽ.
slice|/slaɪs/|cắt lát; lát mỏng|🍰||Would you like a slice of lemon cake?|Cậu có muốn một lát bánh chanh không?
roast|/rəʊst/|nướng quay|🍗||Grandpa roasted sweet potatoes in the oven.|Ông đã nướng khoai lang trong lò nướng.
grill|/ɡrɪl/|nướng vỉ|🍢||They are grilling fresh corn outside.|Họ đang nướng bắp ngô tươi ở ngoài sân.
spread|/spred/|phết (bơ, mứt)|🧈|Quá khứ vẫn là spread|She spread honey over a piece of toast.|Chị ấy phết mật ong lên một lát bánh mì nướng.
spice|/spaɪs/|gia vị|🧂||A little spice makes the soup delicious.|Một chút gia vị làm món canh trở nên thơm ngon.
ingredient|/ɪnˈɡriːdiənt/|nguyên liệu nấu ăn|🥗||What is the main ingredient in this dish?|Nguyên liệu chính trong món ăn này là gì nhỉ?`);
const word = adv => ([en, ipa, vi, pic, note, a, b]) => ({ en, ipa, vi, pic, note, s: [a, b], ...(adv ? { adv: true } : {}) });
TOPICS.forEach(t => {
  (SENT[t.id] || []).forEach(([w, a, b]) => { const x = t.words.find(x => x.en === w); if (x) x.s = [a, b]; });
  t.words.push(...(ADV[t.id] || []).map(word(true)));
});
[{"id":"x-space","name":"Space","vi":"Vũ trụ & Hành tinh","icon":"🪐","color":"#9b8cff","group":"new"},{"id":"x-sea","name":"Sea Life","vi":"Sinh vật biển","icon":"🐙","color":"#4cc9f0","group":"new"},{"id":"x-tale","name":"Fairy Tales","vi":"Truyện cổ tích","icon":"🏰","color":"#ff8fc7","group":"new"},{"id":"x-fest","name":"Festivals & Parties","vi":"Lễ hội & Tiệc tùng","icon":"🎉","color":"#ffb703","group":"new"},{"id":"x-tech","name":"Technology","vi":"Máy tính & Internet","icon":"💻","color":"#8ecae6","group":"new"},{"id":"x-earth","name":"Our Planet","vi":"Bảo vệ môi trường","icon":"🌱","color":"#80d86b","group":"new"},{"id":"x-world","name":"Countries & Nationalities","vi":"Quốc gia & Con người","icon":"🌍","color":"#5fb4ff","group":"new"},{"id":"x-kitchen","name":"Cooking & Kitchen","vi":"Nấu ăn & Nhà bếp","icon":"🍳","color":"#ff9f6b","group":"new"}].forEach(t => TOPICS.push({ ...t, words: NEW[t.id].map(word(false)) }));
})();
