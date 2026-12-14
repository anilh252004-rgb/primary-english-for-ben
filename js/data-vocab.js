// TỪ VỰNG THEO CHỦ ĐỀ — mỗi dòng: từ | phiên âm | nghĩa | hình (emoji) | ghi chú (không bắt buộc)
// Muốn thêm từ: thêm 1 dòng đúng định dạng vào chủ đề tương ứng.
const VOCAB_RAW = [
{ id: "family", name: "Family", vi: "Gia đình", icon: "👨‍👩‍👧", color: "#ff8fab", words: `
father|/ˈfɑːðə/|bố|👨
mother|/ˈmʌðə/|mẹ|👩
parents|/ˈpeərənts/|bố mẹ|👪
brother|/ˈbrʌðə/|anh trai, em trai|👦
sister|/ˈsɪstə/|chị gái, em gái|👧
grandfather|/ˈɡrænfɑːðə/|ông|👴
grandmother|/ˈɡrænmʌðə/|bà|👵
grandparents|/ˈɡrænpeərənts/|ông bà|🧓
uncle|/ˈʌŋkl/|chú, bác, cậu|🧔
aunt|/ɑːnt/|cô, dì, bác gái|👩‍🦰
cousin|/ˈkʌzn/|anh chị em họ|🧒
son|/sʌn/|con trai|👦
daughter|/ˈdɔːtə/|con gái|👧
baby|/ˈbeɪbi/|em bé|👶
husband|/ˈhʌzbənd/|chồng|🤵
wife|/waɪf/|vợ|👰
family|/ˈfæməli/|gia đình|👨‍👩‍👧‍👦
dad|/dæd/|bố (gọi thân mật)|👨
mum|/mʌm/|mẹ (gọi thân mật)|👩
grandson|/ˈɡrænsʌn/|cháu trai (của ông bà)|👦
granddaughter|/ˈɡrændɔːtə/|cháu gái (của ông bà)|👧
twins|/twɪnz/|anh chị em sinh đôi|👯
nephew|/ˈnefjuː/|cháu trai (con của anh chị em)|👦
niece|/niːs/|cháu gái (con của anh chị em)|👧
friend|/frend/|bạn bè|🤝
neighbour|/ˈneɪbə/|hàng xóm|🏘️
child|/tʃaɪld/|đứa trẻ|🧒|Số nhiều: children
children|/ˈtʃɪldrən/|những đứa trẻ|🧒
man|/mæn/|người đàn ông|👨|Số nhiều: men
woman|/ˈwʊmən/|người phụ nữ|👩|Số nhiều: women
`},
{ id: "school", name: "School", vi: "Trường học", icon: "🏫", color: "#7bdff2", words: `
school|/skuːl/|trường học|🏫
classroom|/ˈklɑːsruːm/|lớp học|🚪
teacher|/ˈtiːtʃə/|giáo viên|👩‍🏫
student|/ˈstjuːdnt/|học sinh|🧑‍🎓
book|/bʊk/|quyển sách|📕
notebook|/ˈnəʊtbʊk/|quyển vở|📓
pen|/pen/|bút mực|🖊️
pencil|/ˈpensl/|bút chì|✏️
ruler|/ˈruːlə/|thước kẻ|📏
eraser|/ɪˈreɪzə/|cục tẩy|🧽
crayon|/ˈkreɪən/|bút sáp màu|🖍️
school bag|/ˈskuːl bæɡ/|cặp sách|🎒
pencil case|/ˈpensl keɪs/|hộp bút|👝
desk|/desk/|bàn học|🪑
chair|/tʃeə/|cái ghế|🪑
board|/bɔːd/|cái bảng|🟩
scissors|/ˈsɪzəz/|cái kéo|✂️
glue|/ɡluː/|keo dán|🧴
paper|/ˈpeɪpə/|giấy|📄
map|/mæp/|bản đồ|🗺️
computer|/kəmˈpjuːtə/|máy tính|💻
library|/ˈlaɪbrəri/|thư viện|📚
playground|/ˈpleɪɡraʊnd/|sân chơi|🛝
lesson|/ˈlesn/|bài học|📖
homework|/ˈhəʊmwɜːk/|bài tập về nhà|📝
Maths|/mæθs/|môn Toán|➗
English|/ˈɪŋɡlɪʃ/|môn Tiếng Anh|🔤
Science|/ˈsaɪəns/|môn Khoa học|🔬
Music|/ˈmjuːzɪk/|môn Âm nhạc|🎵
Art|/ɑːt/|môn Mĩ thuật|🎨
sharpener|/ˈʃɑːpnə/|cái gọt bút chì|✏️
marker|/ˈmɑːkə/|bút dạ, bút lông|🖊️
chalk|/tʃɔːk/|phấn viết bảng|⬜
dictionary|/ˈdɪkʃənri/|từ điển|📘
calculator|/ˈkælkjuleɪtə/|máy tính bỏ túi|🧮
timetable|/ˈtaɪmteɪbl/|thời khóa biểu|🗓️
subject|/ˈsʌbdʒɪkt/|môn học|📚
Vietnamese|/ˌvjetnəˈmiːz/|môn Tiếng Việt|🇻🇳
History|/ˈhɪstri/|môn Lịch sử|🏺
Geography|/dʒiˈɒɡrəfi/|môn Địa lí|🌏
PE|/ˌpiː ˈiː/|môn Thể dục|🤸|Viết đầy đủ: Physical Education
IT|/ˌaɪ ˈtiː/|môn Tin học|🖥️|Viết đầy đủ: Information Technology
classmate|/ˈklɑːsmeɪt/|bạn cùng lớp|🧑‍🤝‍🧑
headteacher|/ˌhedˈtiːtʃə/|thầy/cô hiệu trưởng|👨‍💼
test|/test/|bài kiểm tra|💯
exercise|/ˈeksəsaɪz/|bài tập|📄
break time|/ˈbreɪk taɪm/|giờ ra chơi|🔔
gym|/dʒɪm/|phòng thể dục|🏀
canteen|/kænˈtiːn/|căng tin|🥪
computer room|/kəmˈpjuːtə ruːm/|phòng máy tính|💻
`},
{ id: "animals", name: "Animals", vi: "Con vật", icon: "🐼", color: "#b8e986", words: `
dog|/dɒɡ/|con chó|🐶
cat|/kæt/|con mèo|🐱
bird|/bɜːd/|con chim|🐦
fish|/fɪʃ/|con cá|🐟
rabbit|/ˈræbɪt/|con thỏ|🐰
mouse|/maʊs/|con chuột|🐭|Số nhiều: mice
chicken|/ˈtʃɪkɪn/|con gà|🐔
duck|/dʌk/|con vịt|🦆
cow|/kaʊ/|con bò|🐄
pig|/pɪɡ/|con lợn|🐷
horse|/hɔːs/|con ngựa|🐴
sheep|/ʃiːp/|con cừu|🐑|Số nhiều vẫn là sheep
goat|/ɡəʊt/|con dê|🐐
buffalo|/ˈbʌfələʊ/|con trâu|🐃
elephant|/ˈelɪfənt/|con voi|🐘
tiger|/ˈtaɪɡə/|con hổ|🐯
lion|/ˈlaɪən/|con sư tử|🦁
monkey|/ˈmʌŋki/|con khỉ|🐒
bear|/beə/|con gấu|🐻
zebra|/ˈzebrə/|con ngựa vằn|🦓
giraffe|/dʒəˈrɑːf/|con hươu cao cổ|🦒
crocodile|/ˈkrɒkədaɪl/|con cá sấu|🐊
snake|/sneɪk/|con rắn|🐍
frog|/frɒɡ/|con ếch|🐸
turtle|/ˈtɜːtl/|con rùa|🐢
butterfly|/ˈbʌtəflaɪ/|con bướm|🦋
bee|/biː/|con ong|🐝
penguin|/ˈpeŋɡwɪn/|chim cánh cụt|🐧
kangaroo|/ˌkæŋɡəˈruː/|con chuột túi|🦘
dolphin|/ˈdɒlfɪn/|cá heo|🐬
`},
{ id: "colours", name: "Colours & Shapes", vi: "Màu sắc & Hình dạng", icon: "🎨", color: "#ffd166", words: `
red|/red/|màu đỏ|🔴
blue|/bluː/|màu xanh dương|🔵
green|/ɡriːn/|màu xanh lá|🟢
yellow|/ˈjeləʊ/|màu vàng|🟡
orange|/ˈɒrɪndʒ/|màu cam|🟠
purple|/ˈpɜːpl/|màu tím|🟣
pink|/pɪŋk/|màu hồng|🩷
brown|/braʊn/|màu nâu|🟤
black|/blæk/|màu đen|⚫
white|/waɪt/|màu trắng|⚪
grey|/ɡreɪ/|màu xám|🩶
gold|/ɡəʊld/|màu vàng kim|🥇
silver|/ˈsɪlvə/|màu bạc|🥈
colour|/ˈkʌlə/|màu sắc|🖍️
rainbow|/ˈreɪnbəʊ/|cầu vồng|🌈
dark|/dɑːk/|đậm, tối|🌑
light|/laɪt/|nhạt, sáng|🌕
circle|/ˈsɜːkl/|hình tròn|⭕
square|/skweə/|hình vuông|🟥
triangle|/ˈtraɪæŋɡl/|hình tam giác|🔺
rectangle|/ˈrektæŋɡl/|hình chữ nhật|▭
star|/stɑː/|hình ngôi sao|⭐
heart|/hɑːt/|hình trái tim|❤️
oval|/ˈəʊvl/|hình bầu dục|🥚
diamond|/ˈdaɪəmənd/|hình thoi|🔷
cube|/kjuːb/|hình lập phương|🧊
line|/laɪn/|đường thẳng|➖
shape|/ʃeɪp/|hình dạng|🔶
big|/bɪɡ/|to, lớn|🐘
small|/smɔːl/|nhỏ, bé|🐜
`},
{ id: "numbers", name: "Numbers", vi: "Số đếm", icon: "🔢", color: "#a0c4ff", words: `
one|/wʌn/|số 1|1
two|/tuː/|số 2|2
three|/θriː/|số 3|3
four|/fɔː/|số 4|4
five|/faɪv/|số 5|5
six|/sɪks/|số 6|6
seven|/ˈsevn/|số 7|7
eight|/eɪt/|số 8|8
nine|/naɪn/|số 9|9
ten|/ten/|số 10|10
eleven|/ɪˈlevn/|số 11|11
twelve|/twelv/|số 12|12
thirteen|/ˌθɜːˈtiːn/|số 13|13
fourteen|/ˌfɔːˈtiːn/|số 14|14
fifteen|/ˌfɪfˈtiːn/|số 15|15
sixteen|/ˌsɪksˈtiːn/|số 16|16
seventeen|/ˌsevnˈtiːn/|số 17|17
eighteen|/ˌeɪˈtiːn/|số 18|18
nineteen|/ˌnaɪnˈtiːn/|số 19|19
twenty|/ˈtwenti/|số 20|20
thirty|/ˈθɜːti/|số 30|30
forty|/ˈfɔːti/|số 40|40|Chú ý: không có chữ u (không viết fourty)
fifty|/ˈfɪfti/|số 50|50
sixty|/ˈsɪksti/|số 60|60
seventy|/ˈsevnti/|số 70|70
eighty|/ˈeɪti/|số 80|80
ninety|/ˈnaɪnti/|số 90|90
one hundred|/wʌn ˈhʌndrəd/|số 100|100
first|/fɜːst/|thứ nhất|🥇
second|/ˈsekənd/|thứ hai|🥈
`},
{ id: "food", name: "Food & Drinks", vi: "Đồ ăn & Đồ uống", icon: "🍔", color: "#ffb4a2", words: `
rice|/raɪs/|cơm, gạo|🍚
bread|/bred/|bánh mì|🍞
noodles|/ˈnuːdlz/|mì, bún, phở|🍜
egg|/eɡ/|quả trứng|🥚
beef|/biːf/|thịt bò|🥩
pork|/pɔːk/|thịt lợn|🥓
shrimp|/ʃrɪmp/|con tôm|🦐
soup|/suːp/|món canh, súp|🍲
cake|/keɪk/|bánh ngọt|🍰
biscuit|/ˈbɪskɪt/|bánh quy|🍪
sweets|/swiːts/|kẹo|🍬
chocolate|/ˈtʃɒklət/|sô-cô-la|🍫
ice cream|/ˌaɪs ˈkriːm/|kem|🍦
pizza|/ˈpiːtsə/|bánh pi-za|🍕
hamburger|/ˈhæmbɜːɡə/|bánh hăm-bơ-gơ|🍔
chips|/tʃɪps/|khoai tây chiên|🍟
sandwich|/ˈsænwɪtʃ/|bánh mì kẹp|🥪
cheese|/tʃiːz/|phô mai|🧀
salt|/sɔːlt/|muối|🧂
sugar|/ˈʃʊɡə/|đường|🍯
water|/ˈwɔːtə/|nước|💧
milk|/mɪlk/|sữa|🥛
juice|/dʒuːs/|nước ép|🧃
tea|/tiː/|trà|🍵
coffee|/ˈkɒfi/|cà phê|☕
breakfast|/ˈbrekfəst/|bữa sáng|🍳
lunch|/lʌntʃ/|bữa trưa|🍱
dinner|/ˈdɪnə/|bữa tối|🍽️
hungry|/ˈhʌŋɡri/|đói bụng|😋
thirsty|/ˈθɜːsti/|khát nước|🥵
`},
{ id: "fruits", name: "Fruits & Vegetables", vi: "Trái cây & Rau củ", icon: "🍎", color: "#95d5b2", words: `
apple|/ˈæpl/|quả táo|🍎
banana|/bəˈnɑːnə/|quả chuối|🍌
grapes|/ɡreɪps/|quả nho|🍇
mango|/ˈmæŋɡəʊ/|quả xoài|🥭
pineapple|/ˈpaɪnæpl/|quả dứa|🍍
watermelon|/ˈwɔːtəmelən/|quả dưa hấu|🍉
strawberry|/ˈstrɔːbəri/|quả dâu tây|🍓
lemon|/ˈlemən/|quả chanh vàng|🍋
pear|/peə/|quả lê|🍐
peach|/piːtʃ/|quả đào|🍑
cherry|/ˈtʃeri/|quả anh đào|🍒
coconut|/ˈkəʊkənʌt/|quả dừa|🥥
papaya|/pəˈpaɪə/|quả đu đủ|🧡
kiwi|/ˈkiːwiː/|quả kiwi|🥝
avocado|/ˌævəˈkɑːdəʊ/|quả bơ|🥑
melon|/ˈmelən/|quả dưa lưới|🍈
carrot|/ˈkærət/|củ cà rốt|🥕
tomato|/təˈmɑːtəʊ/|quả cà chua|🍅
potato|/pəˈteɪtəʊ/|củ khoai tây|🥔
corn|/kɔːn/|bắp ngô|🌽
cabbage|/ˈkæbɪdʒ/|bắp cải|🥬
cucumber|/ˈkjuːkʌmbə/|quả dưa chuột|🥒
onion|/ˈʌnjən/|củ hành tây|🧅
garlic|/ˈɡɑːlɪk/|củ tỏi|🧄
broccoli|/ˈbrɒkəli/|súp lơ xanh|🥦
pumpkin|/ˈpʌmpkɪn/|quả bí ngô|🎃
pepper|/ˈpepə/|ớt chuông|🫑
mushroom|/ˈmʌʃrʊm/|cây nấm|🍄
beans|/biːnz/|hạt đậu|🫘
peas|/piːz/|đậu Hà Lan|🫛
`},
{ id: "body", name: "Body & Health", vi: "Cơ thể & Sức khỏe", icon: "🧍", color: "#cdb4db", words: `
head|/hed/|cái đầu|🙂
hair|/heə/|tóc|💇
face|/feɪs/|khuôn mặt|😀
eye|/aɪ/|mắt|👁️
ear|/ɪə/|tai|👂
nose|/nəʊz/|mũi|👃
mouth|/maʊθ/|miệng|👄
tooth|/tuːθ/|cái răng|🦷|Số nhiều: teeth
teeth|/tiːθ/|những cái răng|🦷
tongue|/tʌŋ/|cái lưỡi|👅
neck|/nek/|cái cổ|🧣
shoulder|/ˈʃəʊldə/|vai|🤷
arm|/ɑːm/|cánh tay|💪
hand|/hænd/|bàn tay|✋
finger|/ˈfɪŋɡə/|ngón tay|☝️
leg|/leɡ/|cái chân|🦵
foot|/fʊt/|bàn chân|🦶|Số nhiều: feet
feet|/fiːt/|đôi bàn chân|🦶
toe|/təʊ/|ngón chân|🦶
knee|/niː/|đầu gối|🦵
stomach|/ˈstʌmək/|cái bụng|🫃
body|/ˈbɒdi/|cơ thể|🧍
headache|/ˈhedeɪk/|đau đầu|🤕
toothache|/ˈtuːθeɪk/|đau răng|😖
stomachache|/ˈstʌməkeɪk/|đau bụng|🤢
fever|/ˈfiːvə/|bị sốt|🤒
cold|/kəʊld/|bị cảm lạnh|🤧
tired|/ˈtaɪəd/|mệt mỏi|😫
happy|/ˈhæpi/|vui vẻ|😊
sad|/sæd/|buồn|😢
`},
{ id: "feelings", name: "Feelings", vi: "Cảm xúc", icon: "😊", color: "#ffcad4", words: `
happy|/ˈhæpi/|vui vẻ|😊
sad|/sæd/|buồn|😢
angry|/ˈæŋɡri/|tức giận|😠
scared|/skeəd/|sợ hãi|😨|Hay dùng: I'm scared of dogs.
excited|/ɪkˈsaɪtɪd/|hào hứng, phấn khích|🤩
bored|/bɔːd/|chán|😑
tired|/ˈtaɪəd/|mệt mỏi|😫
sleepy|/ˈsliːpi/|buồn ngủ|😪
surprised|/səˈpraɪzd/|ngạc nhiên|😲
worried|/ˈwʌrid/|lo lắng|😟
nervous|/ˈnɜːvəs/|hồi hộp, căng thẳng|😬
shy|/ʃaɪ/|nhút nhát, ngại ngùng|🙈
proud|/praʊd/|tự hào|🥇
calm|/kɑːm/|bình tĩnh|😌|Chữ l không đọc
relaxed|/rɪˈlækst/|thư giãn, thoải mái|🧘
lonely|/ˈləʊnli/|cô đơn|🥺
upset|/ʌpˈset/|buồn bực, khó chịu|😞
confused|/kənˈfjuːzd/|bối rối|😕
embarrassed|/ɪmˈbærəst/|xấu hổ|😳
jealous|/ˈdʒeləs/|ghen tị|😒
friendly|/ˈfrendli/|thân thiện|🤗
kind|/kaɪnd/|tốt bụng|💗
brave|/breɪv/|dũng cảm|🦸
funny|/ˈfʌni/|hài hước, buồn cười|😂
cheerful|/ˈtʃɪəfl/|vui tươi|😄
grumpy|/ˈɡrʌmpi/|cáu kỉnh|😤
fine|/faɪn/|ổn, khỏe|👌|Hỏi: How are you? – I'm fine, thank you.
great|/ɡreɪt/|tuyệt vời|🌟
love|/lʌv/|yêu thương|❤️
feeling|/ˈfiːlɪŋ/|cảm xúc|🎭
`},
{ id: "clothes", name: "Clothes", vi: "Quần áo", icon: "👕", color: "#f4acb7", words: `
shirt|/ʃɜːt/|áo sơ mi|👔
T-shirt|/ˈtiː ʃɜːt/|áo phông|👕
dress|/dres/|váy liền|👗
skirt|/skɜːt/|chân váy|🩰
trousers|/ˈtraʊzəz/|quần dài|👖
jeans|/dʒiːnz/|quần bò|👖
shorts|/ʃɔːts/|quần đùi|🩳
jacket|/ˈdʒækɪt/|áo khoác|🧥
coat|/kəʊt/|áo choàng|🧥
sweater|/ˈswetə/|áo len|🧶
hat|/hæt/|mũ có vành|👒
cap|/kæp/|mũ lưỡi trai|🧢
shoes|/ʃuːz/|đôi giày|👟
boots|/buːts/|đôi ủng, bốt|🥾
sandals|/ˈsændlz/|dép quai hậu|🩴
socks|/sɒks/|đôi tất|🧦
gloves|/ɡlʌvz/|găng tay|🧤
scarf|/skɑːf/|khăn quàng cổ|🧣
uniform|/ˈjuːnɪfɔːm/|đồng phục|🎽
pyjamas|/pəˈdʒɑːməz/|đồ ngủ|🛌
swimsuit|/ˈswɪmsuːt/|đồ bơi|🩱
raincoat|/ˈreɪnkəʊt/|áo mưa|☔
umbrella|/ʌmˈbrelə/|cái ô|☂️
glasses|/ˈɡlɑːsɪz/|kính mắt|👓
bag|/bæɡ/|túi xách|👜
watch|/wɒtʃ/|đồng hồ đeo tay|⌚
belt|/belt/|thắt lưng|➰
button|/ˈbʌtn/|cúc áo|🔘
pocket|/ˈpɒkɪt/|túi áo, túi quần|👖
wear|/weə/|mặc, đội, đeo|👚
`},
{ id: "house", name: "My House", vi: "Ngôi nhà", icon: "🏠", color: "#ffc8a2", words: `
house|/haʊs/|ngôi nhà|🏠
room|/ruːm/|căn phòng|🚪
living room|/ˈlɪvɪŋ ruːm/|phòng khách|🛋️
bedroom|/ˈbedruːm/|phòng ngủ|🛏️
kitchen|/ˈkɪtʃɪn/|nhà bếp|🍳
bathroom|/ˈbɑːθruːm/|phòng tắm|🛁
garden|/ˈɡɑːdn/|khu vườn|🌷
door|/dɔː/|cửa ra vào|🚪
window|/ˈwɪndəʊ/|cửa sổ|🪟
wall|/wɔːl/|bức tường|🧱
floor|/flɔː/|sàn nhà|🟫
roof|/ruːf/|mái nhà|🏡
stairs|/steəz/|cầu thang|🪜
bed|/bed/|cái giường|🛏️
sofa|/ˈsəʊfə/|ghế sô-pha|🛋️
table|/ˈteɪbl/|cái bàn|🍽️
lamp|/læmp/|đèn bàn|💡
television|/ˈtelɪvɪʒn/|ti vi|📺
fridge|/frɪdʒ/|tủ lạnh|🧊
cooker|/ˈkʊkə/|bếp nấu|🔥
sink|/sɪŋk/|bồn rửa|🚰
bath|/bɑːθ/|bồn tắm|🛁
mirror|/ˈmɪrə/|cái gương|🪞
wardrobe|/ˈwɔːdrəʊb/|tủ quần áo|🚪
clock|/klɒk/|đồng hồ treo tường|🕰️
picture|/ˈpɪktʃə/|bức tranh|🖼️
fan|/fæn/|cái quạt|🌀
bookshelf|/ˈbʊkʃelf/|giá sách|📚
cupboard|/ˈkʌbəd/|tủ đựng đồ|🗄️
flat|/flæt/|căn hộ|🏢
`},
{ id: "jobs", name: "Jobs", vi: "Nghề nghiệp", icon: "👩‍⚕️", color: "#9bf6ff", words: `
doctor|/ˈdɒktə/|bác sĩ|🧑‍⚕️
nurse|/nɜːs/|y tá|👩‍⚕️
farmer|/ˈfɑːmə/|nông dân|🧑‍🌾
driver|/ˈdraɪvə/|tài xế|🚗
cook|/kʊk/|đầu bếp|🧑‍🍳
worker|/ˈwɜːkə/|công nhân|👷
police officer|/pəˈliːs ˌɒfɪsə/|cảnh sát|👮
firefighter|/ˈfaɪəfaɪtə/|lính cứu hỏa|🧑‍🚒
pilot|/ˈpaɪlət/|phi công|🧑‍✈️
singer|/ˈsɪŋə/|ca sĩ|🎤
dancer|/ˈdɑːnsə/|vũ công|💃
artist|/ˈɑːtɪst/|họa sĩ|🧑‍🎨
writer|/ˈraɪtə/|nhà văn|✍️
engineer|/ˌendʒɪˈnɪə/|kỹ sư|🧑‍🔧
dentist|/ˈdentɪst/|nha sĩ|🦷
vet|/vet/|bác sĩ thú y|🐕
astronaut|/ˈæstrənɔːt/|phi hành gia|🧑‍🚀
scientist|/ˈsaɪəntɪst/|nhà khoa học|🧑‍🔬
footballer|/ˈfʊtbɔːlə/|cầu thủ bóng đá|⚽
shop assistant|/ˈʃɒp əˌsɪstənt/|nhân viên bán hàng|🛍️
postman|/ˈpəʊstmən/|người đưa thư|📮
builder|/ˈbɪldə/|thợ xây|🧱
fisherman|/ˈfɪʃəmən/|ngư dân|🎣
mechanic|/məˈkænɪk/|thợ sửa máy|🔧
office worker|/ˈɒfɪs ˌwɜːkə/|nhân viên văn phòng|🧑‍💼
musician|/mjuˈzɪʃn/|nhạc sĩ|🎻
reporter|/rɪˈpɔːtə/|phóng viên|📰
waiter|/ˈweɪtə/|người phục vụ|🍽️
baker|/ˈbeɪkə/|thợ làm bánh|🥖
job|/dʒɒb/|nghề nghiệp, công việc|💼
`},
{ id: "weather", name: "Weather & Seasons", vi: "Thời tiết & Mùa", icon: "🌦️", color: "#bde0fe", words: `
weather|/ˈweðə/|thời tiết|🌦️
sunny|/ˈsʌni/|có nắng|☀️
rainy|/ˈreɪni/|có mưa|🌧️
cloudy|/ˈklaʊdi/|nhiều mây|☁️
windy|/ˈwɪndi/|có gió|🌬️
snowy|/ˈsnəʊi/|có tuyết|🌨️
stormy|/ˈstɔːmi/|có bão|⛈️
foggy|/ˈfɒɡi/|có sương mù|🌫️
hot|/hɒt/|nóng|🥵
cold|/kəʊld/|lạnh|🥶
warm|/wɔːm/|ấm áp|🌤️
cool|/kuːl/|mát mẻ|🍃
sun|/sʌn/|mặt trời|🌞
rain|/reɪn/|mưa|☔
cloud|/klaʊd/|đám mây|☁️
wind|/wɪnd/|gió|💨
snow|/snəʊ/|tuyết|❄️
sky|/skaɪ/|bầu trời|🌌
thunder|/ˈθʌndə/|sấm|🌩️
lightning|/ˈlaɪtnɪŋ/|tia chớp|⚡
storm|/stɔːm/|cơn bão|🌀
temperature|/ˈtemprətʃə/|nhiệt độ|🌡️
season|/ˈsiːzn/|mùa|📆
spring|/sprɪŋ/|mùa xuân|🌸
summer|/ˈsʌmə/|mùa hè|🏖️
autumn|/ˈɔːtəm/|mùa thu|🍂
winter|/ˈwɪntə/|mùa đông|⛄
dry season|/ˈdraɪ ˌsiːzn/|mùa khô|🏜️
rainy season|/ˈreɪni ˌsiːzn/|mùa mưa|🌧️
moon|/muːn/|mặt trăng|🌙
`},
{ id: "time", name: "Days & Months", vi: "Ngày, tháng & Thời gian", icon: "📅", color: "#caffbf", words: `
Monday|/ˈmʌndeɪ/|thứ Hai|📅
Tuesday|/ˈtjuːzdeɪ/|thứ Ba|📅
Wednesday|/ˈwenzdeɪ/|thứ Tư|📅|Chữ d đầu tiên không đọc
Thursday|/ˈθɜːzdeɪ/|thứ Năm|📅
Friday|/ˈfraɪdeɪ/|thứ Sáu|📅
Saturday|/ˈsætədeɪ/|thứ Bảy|📅
Sunday|/ˈsʌndeɪ/|Chủ nhật|📅
January|/ˈdʒænjuəri/|tháng Một|🗓️
February|/ˈfebruəri/|tháng Hai|🗓️
March|/mɑːtʃ/|tháng Ba|🗓️
April|/ˈeɪprəl/|tháng Tư|🗓️
May|/meɪ/|tháng Năm|🗓️
June|/dʒuːn/|tháng Sáu|🗓️
July|/dʒuˈlaɪ/|tháng Bảy|🗓️
August|/ˈɔːɡəst/|tháng Tám|🗓️
September|/sepˈtembə/|tháng Chín|🗓️
October|/ɒkˈtəʊbə/|tháng Mười|🗓️
November|/nəʊˈvembə/|tháng Mười Một|🗓️
December|/dɪˈsembə/|tháng Mười Hai|🗓️
day|/deɪ/|ngày|🌞
week|/wiːk/|tuần|7️⃣
month|/mʌnθ/|tháng|🌙
year|/jɪə/|năm|🎆
today|/təˈdeɪ/|hôm nay|👉
yesterday|/ˈjestədeɪ/|hôm qua|⏪
tomorrow|/təˈmɒrəʊ/|ngày mai|⏩
morning|/ˈmɔːnɪŋ/|buổi sáng|🌅
afternoon|/ˌɑːftəˈnuːn/|buổi chiều|🌇
evening|/ˈiːvnɪŋ/|buổi tối|🌃
birthday|/ˈbɜːθdeɪ/|sinh nhật|🎂
`},
{ id: "transport", name: "Transport & Places", vi: "Giao thông & Địa điểm", icon: "🚌", color: "#ffd6a5", words: `
car|/kɑː/|ô tô|🚗
bus|/bʌs/|xe buýt|🚌
bike|/baɪk/|xe đạp|🚲
motorbike|/ˈməʊtəbaɪk/|xe máy|🏍️
train|/treɪn/|tàu hỏa|🚆
plane|/pleɪn/|máy bay|✈️
boat|/bəʊt/|con thuyền|🚤
ship|/ʃɪp/|tàu thủy|🚢
taxi|/ˈtæksi/|xe tắc-xi|🚕
truck|/trʌk/|xe tải|🚚
helicopter|/ˈhelɪkɒptə/|máy bay trực thăng|🚁
underground|/ˈʌndəɡraʊnd/|tàu điện ngầm|🚇
scooter|/ˈskuːtə/|xe tay ga|🛵
ambulance|/ˈæmbjələns/|xe cứu thương|🚑
fire engine|/ˈfaɪər ˌendʒɪn/|xe cứu hỏa|🚒
police car|/pəˈliːs kɑː/|xe cảnh sát|🚓
road|/rəʊd/|con đường|🛣️
street|/striːt/|đường phố|🏙️
bridge|/brɪdʒ/|cây cầu|🌉
traffic light|/ˈtræfɪk laɪt/|đèn giao thông|🚦
bus stop|/ˈbʌs stɒp/|trạm xe buýt|🚏
airport|/ˈeəpɔːt/|sân bay|🛫
station|/ˈsteɪʃn/|nhà ga|🚉
hospital|/ˈhɒspɪtl/|bệnh viện|🏥
supermarket|/ˈsuːpəmɑːkɪt/|siêu thị|🛒
zoo|/zuː/|sở thú|🦁
park|/pɑːk/|công viên|🌳
cinema|/ˈsɪnəmə/|rạp chiếu phim|🎬
museum|/mjuˈziːəm/|bảo tàng|🏛️
post office|/ˈpəʊst ˌɒfɪs/|bưu điện|🏤
bank|/bæŋk/|ngân hàng|🏦
market|/ˈmɑːkɪt/|chợ|🧺
bookshop|/ˈbʊkʃɒp/|hiệu sách|📚
pharmacy|/ˈfɑːməsi/|hiệu thuốc|💊
restaurant|/ˈrestrɒnt/|nhà hàng|🍽️
café|/ˈkæfeɪ/|quán cà phê|☕
hotel|/həʊˈtel/|khách sạn|🏨
police station|/pəˈliːs ˌsteɪʃn/|đồn cảnh sát, đồn công an|👮
fire station|/ˈfaɪə ˌsteɪʃn/|trạm cứu hỏa|🧑‍🚒
swimming pool|/ˈswɪmɪŋ puːl/|bể bơi|🏊
stadium|/ˈsteɪdiəm/|sân vận động|🏟️
beach|/biːtʃ/|bãi biển|🏖️
village|/ˈvɪlɪdʒ/|làng quê|🏘️
city|/ˈsɪti/|thành phố|🌆
shopping mall|/ˈʃɒpɪŋ mɔːl/|trung tâm mua sắm|🛍️
pagoda|/pəˈɡəʊdə/|ngôi chùa|🛕
church|/tʃɜːtʃ/|nhà thờ|⛪
farm|/fɑːm/|trang trại|🚜
factory|/ˈfæktri/|nhà máy|🏭
bakery|/ˈbeɪkəri/|tiệm bánh|🥐
`},
{ id: "hobbies", name: "Sports & Hobbies", vi: "Thể thao & Sở thích", icon: "⚽", color: "#ffadad", words: `
football|/ˈfʊtbɔːl/|bóng đá|⚽
basketball|/ˈbɑːskɪtbɔːl/|bóng rổ|🏀
volleyball|/ˈvɒlibɔːl/|bóng chuyền|🏐
badminton|/ˈbædmɪntən/|cầu lông|🏸
tennis|/ˈtenɪs/|quần vợt|🎾
table tennis|/ˈteɪbl ˌtenɪs/|bóng bàn|🏓
swimming|/ˈswɪmɪŋ/|bơi lội|🏊
running|/ˈrʌnɪŋ/|chạy bộ|🏃
cycling|/ˈsaɪklɪŋ/|đạp xe|🚴
skipping|/ˈskɪpɪŋ/|nhảy dây|🪢
chess|/tʃes/|cờ vua|♟️
hide-and-seek|/ˌhaɪd ən ˈsiːk/|trốn tìm|🙈
kite|/kaɪt/|con diều|🪁
ball|/bɔːl/|quả bóng|🔴
doll|/dɒl/|búp bê|🪆
robot|/ˈrəʊbɒt/|người máy|🤖
puzzle|/ˈpʌzl/|trò xếp hình|🧩
teddy bear|/ˈtedi beə/|gấu bông|🧸
yo-yo|/ˈjəʊjəʊ/|con quay yo-yo|🪀
drawing|/ˈdrɔːɪŋ/|vẽ tranh|🖍️
painting|/ˈpeɪntɪŋ/|vẽ màu|🎨
singing|/ˈsɪŋɪŋ/|ca hát|🎤
dancing|/ˈdɑːnsɪŋ/|nhảy múa|💃
reading|/ˈriːdɪŋ/|đọc sách|📖
cooking|/ˈkʊkɪŋ/|nấu ăn|🍳
camping|/ˈkæmpɪŋ/|cắm trại|⛺
fishing|/ˈfɪʃɪŋ/|câu cá|🎣
guitar|/ɡɪˈtɑː/|đàn ghi-ta|🎸
piano|/piˈænəʊ/|đàn pi-a-nô|🎹
hobby|/ˈhɒbi/|sở thích|💖
`},
{ id: "actions", name: "Daily Activities", vi: "Hoạt động hằng ngày (động từ)", icon: "🏃", color: "#d0f4de", words: `
get up|/ɡet ˈʌp/|thức dậy|⏰|Quá khứ: got up
brush teeth|/brʌʃ ˈtiːθ/|đánh răng|🪥|Quá khứ: brushed teeth
wash|/wɒʃ/|rửa, giặt|🧼|Quá khứ: washed
have breakfast|/hæv ˈbrekfəst/|ăn sáng|🍳|Quá khứ: had breakfast
go|/ɡəʊ/|đi|🚶|Quá khứ: went (bất quy tắc)
come|/kʌm/|đến|🏃|Quá khứ: came (bất quy tắc)
eat|/iːt/|ăn|🍽️|Quá khứ: ate (bất quy tắc)
drink|/drɪŋk/|uống|🥤|Quá khứ: drank (bất quy tắc)
sleep|/sliːp/|ngủ|😴|Quá khứ: slept (bất quy tắc)
play|/pleɪ/|chơi|🎮|Quá khứ: played
read|/riːd/|đọc|📖|Quá khứ: read (đọc là /red/)
write|/raɪt/|viết|✍️|Quá khứ: wrote (bất quy tắc)
draw|/drɔː/|vẽ|🖍️|Quá khứ: drew (bất quy tắc)
sing|/sɪŋ/|hát|🎤|Quá khứ: sang (bất quy tắc)
dance|/dɑːns/|nhảy múa|💃|Quá khứ: danced
swim|/swɪm/|bơi|🏊|Quá khứ: swam (bất quy tắc)
run|/rʌn/|chạy|🏃|Quá khứ: ran (bất quy tắc)
jump|/dʒʌmp/|nhảy, bật nhảy|🤸|Quá khứ: jumped
walk|/wɔːk/|đi bộ|🚶|Quá khứ: walked
watch TV|/wɒtʃ ˌtiːˈviː/|xem ti vi|📺|Quá khứ: watched TV
listen|/ˈlɪsn/|lắng nghe|🎧|Quá khứ: listened
speak|/spiːk/|nói|🗣️|Quá khứ: spoke (bất quy tắc)
study|/ˈstʌdi/|học|📚|Quá khứ: studied
do homework|/duː ˈhəʊmwɜːk/|làm bài tập về nhà|📝|Quá khứ: did homework
clean|/kliːn/|dọn dẹp, lau chùi|🧹|Quá khứ: cleaned
help|/help/|giúp đỡ|🤝|Quá khứ: helped
open|/ˈəʊpən/|mở|📂|Quá khứ: opened
close|/kləʊz/|đóng|🚪|Quá khứ: closed
buy|/baɪ/|mua|🛒|Quá khứ: bought (bất quy tắc)
go to bed|/ɡəʊ tə ˈbed/|đi ngủ|🛏️|Quá khứ: went to bed
wake up|/weɪk ˈʌp/|thức giấc|⏰|Quá khứ: woke up (bất quy tắc)
take a shower|/teɪk ə ˈʃaʊə/|tắm (vòi sen)|🚿|Quá khứ: took a shower (bất quy tắc)
get dressed|/ɡet ˈdrest/|mặc quần áo|👕|Quá khứ: got dressed
comb hair|/kəʊm ˈheə/|chải tóc|💇|Quá khứ: combed hair (chữ b trong comb không đọc)
make the bed|/meɪk ðə ˈbed/|dọn giường|🛏️|Quá khứ: made the bed (bất quy tắc)
have lunch|/hæv ˈlʌntʃ/|ăn trưa|🍱|Quá khứ: had lunch
have dinner|/hæv ˈdɪnə/|ăn tối|🍽️|Quá khứ: had dinner
cook|/kʊk/|nấu ăn|🍳|Quá khứ: cooked
feed the cat|/fiːd ðə ˈkæt/|cho mèo ăn|🐱|Quá khứ: fed the cat (bất quy tắc)
water the plants|/ˈwɔːtə ðə ˈplɑːnts/|tưới cây|🪴|Quá khứ: watered the plants
ride a bike|/raɪd ə ˈbaɪk/|đạp xe đạp|🚲|Quá khứ: rode a bike (bất quy tắc)
climb|/klaɪm/|leo, trèo|🧗|Quá khứ: climbed (chữ b không đọc)
fly a kite|/flaɪ ə ˈkaɪt/|thả diều|🪁|Quá khứ: flew a kite (bất quy tắc)
take photos|/teɪk ˈfəʊtəʊz/|chụp ảnh|📷|Quá khứ: took photos (bất quy tắc)
talk|/tɔːk/|nói chuyện|💬|Quá khứ: talked
laugh|/lɑːf/|cười (thành tiếng)|😂|Quá khứ: laughed
cry|/kraɪ/|khóc|😭|Quá khứ: cried
think|/θɪŋk/|suy nghĩ|🤔|Quá khứ: thought (bất quy tắc)
sit down|/sɪt ˈdaʊn/|ngồi xuống|🪑|Quá khứ: sat down (bất quy tắc)
stand up|/stænd ˈʌp/|đứng lên|🧍|Quá khứ: stood up (bất quy tắc)
`}
];

const TOPICS = VOCAB_RAW.map(t => ({
  ...t,
  words: t.words.trim().split("\n").map(line => {
    const [en, ipa, vi, pic, note] = line.split("|");
    return { en, ipa, vi, pic, note: note || "" };
  })
}));
