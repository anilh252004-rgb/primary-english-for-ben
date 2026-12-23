// TỪ VỰNG BỔ SUNG: danh từ theo chủ đề (noun) và tính từ theo chủ đề (adj).
// Mỗi dòng: từ | phiên âm | nghĩa | hình (emoji) | ghi chú. Ghi chú của tính từ là dạng so sánh hơn – so sánh nhất.
const VOCAB_RAW_2 = [
/* ===================== DANH TỪ ===================== */
{ id: "n-office", group: "noun", name: "Nouns: Office", vi: "Danh từ: Văn phòng", icon: "🏢", color: "#a0c4ff", words: `
office|/ˈɒfɪs/|văn phòng|🏢
laptop|/ˈlæptɒp/|máy tính xách tay|💻
keyboard|/ˈkiːbɔːd/|bàn phím|⌨️
mouse|/maʊs/|chuột máy tính|🖱️|Số nhiều (chuột máy tính): mice hoặc mouses
screen|/skriːn/|màn hình|🖥️
printer|/ˈprɪntə/|máy in|🖨️
telephone|/ˈtelɪfəʊn/|điện thoại bàn|☎️
mobile phone|/ˌməʊbaɪl ˈfəʊn/|điện thoại di động|📱
email|/ˈiːmeɪl/|thư điện tử|📧
envelope|/ˈenvələʊp/|phong bì|✉️
file|/faɪl/|tập hồ sơ|🗂️
folder|/ˈfəʊldə/|bìa đựng tài liệu|📁
document|/ˈdɒkjumənt/|tài liệu|📄
report|/rɪˈpɔːt/|báo cáo|📊
notepad|/ˈnəʊtpæd/|sổ ghi chép|🗒️
calendar|/ˈkælɪndə/|lịch|📅
paper clip|/ˈpeɪpə klɪp/|kẹp giấy|📎
pin|/pɪn/|đinh ghim|📌
stamp|/stæmp/|con tem, con dấu|📮
drawer|/drɔː/|ngăn kéo|🗄️
bin|/bɪn/|thùng rác|🗑️
meeting room|/ˈmiːtɪŋ ruːm/|phòng họp|👥
lift|/lɪft/|thang máy|🛗|Tiếng Anh Mỹ: elevator
key|/kiː/|chìa khóa|🔑
briefcase|/ˈbriːfkeɪs/|cặp tài liệu|💼
coffee machine|/ˈkɒfi məˌʃiːn/|máy pha cà phê|☕
headphones|/ˈhedfəʊnz/|tai nghe|🎧
camera|/ˈkæmərə/|máy ảnh|📷
lock|/lɒk/|ổ khóa|🔒
reception|/rɪˈsepʃn/|quầy lễ tân|🛎️
` },
{ id: "n-work", group: "noun", name: "Nouns: Work", vi: "Danh từ: Công việc", icon: "💼", color: "#9bf6ff", words: `
work|/wɜːk/|công việc|💼|Không đếm được. Đếm được thì dùng job
boss|/bɒs/|sếp|🤵
manager|/ˈmænɪdʒə/|người quản lý|👩‍💼
colleague|/ˈkɒliːɡ/|đồng nghiệp|🧑‍🤝‍🧑
team|/tiːm/|đội, nhóm|🤝
customer|/ˈkʌstəmə/|khách hàng|🛍️
company|/ˈkʌmpəni/|công ty|🏢
business|/ˈbɪznəs/|việc kinh doanh|📈
meeting|/ˈmiːtɪŋ/|cuộc họp|👥
interview|/ˈɪntəvjuː/|cuộc phỏng vấn|🎤
salary|/ˈsæləri/|tiền lương|💰
money|/ˈmʌni/|tiền|💵|Không đếm được
uniform|/ˈjuːnɪfɔːm/|đồng phục|🦺
tool|/tuːl/|dụng cụ|🛠️
machine|/məˈʃiːn/|máy móc|⚙️
plan|/plæn/|kế hoạch|📝
idea|/aɪˈdɪə/|ý tưởng|💡
problem|/ˈprɒbləm/|vấn đề|❗
answer|/ˈɑːnsə/|câu trả lời|✅
goal|/ɡəʊl/|mục tiêu|🎯
skill|/skɪl/|kỹ năng|🧩
success|/səkˈses/|sự thành công|🏆
workplace|/ˈwɜːkpleɪs/|nơi làm việc|🏭
secretary|/ˈsekrətri/|thư ký|👩‍💻
lawyer|/ˈlɔːjə/|luật sư|⚖️
cleaner|/ˈkliːnə/|nhân viên vệ sinh|🧹
guard|/ɡɑːd/|bảo vệ|💂
tour guide|/ˈtʊə ɡaɪd/|hướng dẫn viên du lịch|🚩
hairdresser|/ˈheədresə/|thợ làm tóc|💇
break|/breɪk/|giờ nghỉ|☕
` },
{ id: "n-city", group: "noun", name: "Nouns: City", vi: "Danh từ: Thành phố", icon: "🌆", color: "#ffd6a5", words: `
building|/ˈbɪldɪŋ/|tòa nhà|🏢
skyscraper|/ˈskaɪskreɪpə/|tòa nhà chọc trời|🏙️
tower|/ˈtaʊə/|tháp|🗼
city centre|/ˌsɪti ˈsentə/|trung tâm thành phố|🌆
square|/skweə/|quảng trường|⛲
statue|/ˈstætʃuː/|bức tượng|🗽
corner|/ˈkɔːnə/|góc đường|↩️
pavement|/ˈpeɪvmənt/|vỉa hè|🚶|Tiếng Anh Mỹ: sidewalk
zebra crossing|/ˌzebrə ˈkrɒsɪŋ/|vạch qua đường|🚸
crossroads|/ˈkrɒsrəʊdz/|ngã tư|➕|Số ít và số nhiều viết giống nhau
roundabout|/ˈraʊndəbaʊt/|vòng xoay|🔄
traffic jam|/ˈtræfɪk dʒæm/|kẹt xe|🚗
car park|/ˈkɑː pɑːk/|bãi đỗ xe|🅿️
petrol station|/ˈpetrəl ˌsteɪʃn/|trạm xăng|⛽
road sign|/ˈrəʊd saɪn/|biển báo giao thông|🛑
street light|/ˈstriːt laɪt/|đèn đường|💡
shop|/ʃɒp/|cửa hàng|🏪
department store|/dɪˈpɑːtmənt stɔː/|cửa hàng bách hóa|🏬
clothes shop|/ˈkləʊðz ʃɒp/|cửa hàng quần áo|👗
toy shop|/ˈtɔɪ ʃɒp/|cửa hàng đồ chơi|🧸
barber's|/ˈbɑːbəz/|tiệm cắt tóc nam|💈
theatre|/ˈθɪətə/|nhà hát|🎭
art gallery|/ˈɑːt ˌɡæləri/|phòng trưng bày tranh|🖼️
town hall|/ˌtaʊn ˈhɔːl/|tòa thị chính|🏛️
university|/ˌjuːnɪˈvɜːsəti/|trường đại học|🎓
passenger|/ˈpæsɪndʒə/|hành khách|💺
ticket|/ˈtɪkɪt/|vé|🎫
tourist|/ˈtʊərɪst/|khách du lịch|📸
neighbour|/ˈneɪbə/|hàng xóm|👋
rubbish|/ˈrʌbɪʃ/|rác|🗑️|Không đếm được
` },
{ id: "n-place", group: "noun", name: "Nouns: Nature & Travel Places", vi: "Danh từ: Địa điểm thiên nhiên & du lịch", icon: "🏞️", color: "#95d5b2", words: `
mountain|/ˈmaʊntən/|núi|⛰️
hill|/hɪl/|đồi|🌄
river|/ˈrɪvə/|sông|🏞️
lake|/leɪk/|hồ|🛶
sea|/siː/|biển|🌊
island|/ˈaɪlənd/|đảo|🏝️|Chữ s không đọc
forest|/ˈfɒrɪst/|rừng|🌲
desert|/ˈdezət/|sa mạc|🏜️
waterfall|/ˈwɔːtəfɔːl/|thác nước|💦
cave|/keɪv/|hang động|🦇
valley|/ˈvæli/|thung lũng|🌾
bay|/beɪ/|vịnh|⛵
volcano|/vɒlˈkeɪnəʊ/|núi lửa|🌋
field|/fiːld/|cánh đồng|🚜
countryside|/ˈkʌntrisaɪd/|vùng quê|🐄
national park|/ˌnæʃnəl ˈpɑːk/|vườn quốc gia|🦌
harbour|/ˈhɑːbə/|bến cảng|⚓
campsite|/ˈkæmpsaɪt/|khu cắm trại|🏕️
castle|/ˈkɑːsl/|lâu đài|🏰|Chữ t không đọc
temple|/ˈtempl/|đền|⛩️
palace|/ˈpæləs/|cung điện|👑
coast|/kəʊst/|bờ biển|🐚
amusement park|/əˈmjuːzmənt pɑːk/|công viên giải trí|🎡
water park|/ˈwɔːtə pɑːk/|công viên nước|🏊
aquarium|/əˈkweəriəm/|thủy cung|🐠
country|/ˈkʌntri/|đất nước|🌏
town|/taʊn/|thị trấn|🏘️
hometown|/ˈhəʊmtaʊn/|quê hương|🏡
path|/pɑːθ/|đường mòn|👣
sky|/skaɪ/|bầu trời|☁️
` },
{ id: "n-school", group: "noun", name: "Nouns: School Life", vi: "Danh từ: Đời sống ở trường", icon: "🎒", color: "#7bdff2", words: `
backpack|/ˈbækpæk/|ba lô|🎒
textbook|/ˈtekstbʊk/|sách giáo khoa|📘
page|/peɪdʒ/|trang sách|📃
alphabet|/ˈælfəbet/|bảng chữ cái|🔤
word|/wɜːd/|từ|💬
sentence|/ˈsentəns/|câu|✍️
question|/ˈkwestʃən/|câu hỏi|❓
mistake|/mɪˈsteɪk/|lỗi sai|❌
mark|/mɑːk/|điểm số|💯
exam|/ɪɡˈzæm/|kỳ thi|📝
project|/ˈprɒdʒekt/|dự án học tập|📋
experiment|/ɪkˈsperɪmənt/|thí nghiệm|🧪
laboratory|/ləˈbɒrətri/|phòng thí nghiệm|🔬|Hay nói gọn: lab
globe|/ɡləʊb/|quả địa cầu|🌐
paintbrush|/ˈpeɪntbrʌʃ/|cọ vẽ|🖌️
school bus|/ˈskuːl bʌs/|xe buýt trường học|🚌
school gate|/ˌskuːl ˈɡeɪt/|cổng trường|🚪
school yard|/ˈskuːl jɑːd/|sân trường|🌳
lunch box|/ˈlʌntʃ bɒks/|hộp cơm trưa|🍱
bell|/bel/|chuông|🔔
flag|/flæɡ/|lá cờ|🚩
club|/klʌb/|câu lạc bộ|♟️
competition|/ˌkɒmpəˈtɪʃn/|cuộc thi|🏁
prize|/praɪz/|giải thưởng|🏆
certificate|/səˈtɪfɪkət/|giấy khen, chứng chỉ|📜
school trip|/ˌskuːl ˈtrɪp/|chuyến dã ngoại|🏕️
holiday|/ˈhɒlədeɪ/|kỳ nghỉ|🏖️
pupil|/ˈpjuːpl/|học sinh (tiểu học)|🧒
story|/ˈstɔːri/|câu chuyện|📖
school rule|/ˌskuːl ˈruːl/|nội quy trường học|🚫
` },
/* ===================== TÍNH TỪ ===================== */
{ id: "a-people", group: "adj", name: "Adjectives: People", vi: "Tính từ: Con người", icon: "🧑", color: "#ff8fab", words: `
tall|/tɔːl/|cao|🦒|taller – the tallest
short|/ʃɔːt/|thấp|🐧|shorter – the shortest
young|/jʌŋ/|trẻ|👶|younger – the youngest
old|/əʊld/|già|👴|older – the oldest
beautiful|/ˈbjuːtɪfl/|xinh đẹp|👸|more beautiful – the most beautiful
handsome|/ˈhænsəm/|đẹp trai|🤵|more handsome – the most handsome
pretty|/ˈprɪti/|xinh xắn|💃|prettier – the prettiest
cute|/kjuːt/|đáng yêu|🐰|cuter – the cutest
slim|/slɪm/|thon thả|🧍|slimmer – the slimmest
fat|/fæt/|béo|🐷|fatter – the fattest. Nói về người có thể bất lịch sự
strong|/strɒŋ/|khỏe|💪|stronger – the strongest
weak|/wiːk/|yếu|🥀|weaker – the weakest
healthy|/ˈhelθi/|khỏe mạnh|🥗|healthier – the healthiest
sick|/sɪk/|bị ốm|🤒|sicker – the sickest
clever|/ˈklevə/|thông minh, lanh lợi|🦊|cleverer – the cleverest
smart|/smɑːt/|sáng dạ|🧠|smarter – the smartest
polite|/pəˈlaɪt/|lịch sự|🙇|politer – the politest (hoặc more / most polite)
rude|/ruːd/|bất lịch sự|😤|ruder – the rudest
honest|/ˈɒnɪst/|trung thực|😇|more honest – the most honest. Chữ h không đọc
helpful|/ˈhelpfl/|hay giúp đỡ|🤝|more helpful – the most helpful
generous|/ˈdʒenərəs/|rộng lượng|🎁|more generous – the most generous
selfish|/ˈselfɪʃ/|ích kỷ|🙅|more selfish – the most selfish
lazy|/ˈleɪzi/|lười biếng|🦥|lazier – the laziest
active|/ˈæktɪv/|năng động|🤸|more active – the most active
talkative|/ˈtɔːkətɪv/|nói nhiều|🗣️|more talkative – the most talkative
patient|/ˈpeɪʃnt/|kiên nhẫn|⏳|more patient – the most patient
careless|/ˈkeələs/|bất cẩn|🤦|more careless – the most careless
famous|/ˈfeɪməs/|nổi tiếng|🌟|more famous – the most famous
rich|/rɪtʃ/|giàu|🤑|richer – the richest
poor|/pɔː/|nghèo|🪙|poorer – the poorest
` },
{ id: "a-city", group: "adj", name: "Adjectives: City & Places", vi: "Tính từ: Thành phố & Địa điểm", icon: "🌇", color: "#ffc8a2", words: `
busy|/ˈbɪzi/|nhộn nhịp|🚦|busier – the busiest
crowded|/ˈkraʊdɪd/|đông đúc|👥|more crowded – the most crowded
noisy|/ˈnɔɪzi/|ồn ào|📢|noisier – the noisiest
quiet|/ˈkwaɪət/|yên tĩnh|🤫|quieter – the quietest
peaceful|/ˈpiːsfl/|yên bình|🕊️|more peaceful – the most peaceful
modern|/ˈmɒdn/|hiện đại|🏙️|more modern – the most modern
ancient|/ˈeɪnʃənt/|cổ kính|🏛️|more ancient – the most ancient
historic|/hɪˈstɒrɪk/|có tính lịch sử|📜|more historic – the most historic
clean|/kliːn/|sạch sẽ|✨|cleaner – the cleanest
dirty|/ˈdɜːti/|bẩn|💩|dirtier – the dirtiest
polluted|/pəˈluːtɪd/|bị ô nhiễm|🏭|more polluted – the most polluted
fresh|/freʃ/|trong lành|🍃|fresher – the freshest
safe|/seɪf/|an toàn|🛡️|safer – the safest
dangerous|/ˈdeɪndʒərəs/|nguy hiểm|☠️|more dangerous – the most dangerous
convenient|/kənˈviːniənt/|thuận tiện|🏪|more convenient – the most convenient
wide|/waɪd/|rộng (bề ngang)|🛣️|wider – the widest
narrow|/ˈnærəʊ/|hẹp|🚪|narrower – the narrowest
high|/haɪ/|cao (núi, tòa nhà)|🏔️|higher – the highest
low|/ləʊ/|thấp (độ cao)|⬇️|lower – the lowest
large|/lɑːdʒ/|rộng lớn|🏟️|larger – the largest
huge|/hjuːdʒ/|khổng lồ|🐘|huger – the hugest (ít dùng)
tiny|/ˈtaɪni/|bé tí|🐜|tinier – the tiniest
near|/nɪə/|gần|📍|nearer – the nearest
far|/fɑː/|xa|🔭|farther / further – the farthest / furthest
popular|/ˈpɒpjələ/|được nhiều người thích|❤️|more popular – the most popular
exciting|/ɪkˈsaɪtɪŋ/|sôi động, thú vị|🎢|more exciting – the most exciting
boring|/ˈbɔːrɪŋ/|nhàm chán|🥱|more boring – the most boring
green|/ɡriːn/|nhiều cây xanh|🌳|greener – the greenest
sandy|/ˈsændi/|có nhiều cát|🏖️|sandier – the sandiest
wonderful|/ˈwʌndəfl/|tuyệt vời|🌈|more wonderful – the most wonderful
` },
{ id: "a-school", group: "adj", name: "Adjectives: School", vi: "Tính từ: Trường học", icon: "🎓", color: "#cdb4db", words: `
easy|/ˈiːzi/|dễ|👌|easier – the easiest
difficult|/ˈdɪfɪkəlt/|khó|🧗|more difficult – the most difficult
hard|/hɑːd/|vất vả, khó|🪨|harder – the hardest
simple|/ˈsɪmpl/|đơn giản|1️⃣|simpler – the simplest
interesting|/ˈɪntrəstɪŋ/|thú vị|🤩|more interesting – the most interesting
useful|/ˈjuːsfl/|có ích|🛠️|more useful – the most useful
important|/ɪmˈpɔːtnt/|quan trọng|⭐|more important – the most important
correct|/kəˈrekt/|chính xác|✅|Thường không dùng dạng so sánh
wrong|/rɒŋ/|sai|❌|Thường không dùng dạng so sánh
good|/ɡʊd/|tốt, giỏi|👍|better – the best (bất quy tắc)
bad|/bæd/|tệ, kém|👎|worse – the worst (bất quy tắc)
excellent|/ˈeksələnt/|xuất sắc|🏅|Thường không dùng dạng so sánh
hard-working|/ˌhɑːd ˈwɜːkɪŋ/|chăm chỉ|🐝|more hard-working – the most hard-working
careful|/ˈkeəfl/|cẩn thận|🔍|more careful – the most careful
creative|/kriˈeɪtɪv/|sáng tạo|🎨|more creative – the most creative
curious|/ˈkjʊəriəs/|tò mò, ham tìm hiểu|🐱|more curious – the most curious
strict|/strɪkt/|nghiêm khắc|👮|stricter – the strictest
early|/ˈɜːli/|sớm|🌅|earlier – the earliest
late|/leɪt/|muộn|⏰|later – the latest
ready|/ˈredi/|sẵn sàng|🚀|readier – the readiest (ít dùng)
absent|/ˈæbsənt/|vắng mặt|👻|Không dùng dạng so sánh
new|/njuː/|mới|🆕|newer – the newest
favourite|/ˈfeɪvərɪt/|yêu thích nhất|💖|Không dùng dạng so sánh vì đã có nghĩa là thích nhất
long|/lɒŋ/|dài|📏|longer – the longest
colourful|/ˈkʌləfl/|nhiều màu sắc|🌈|more colourful – the most colourful
confident|/ˈkɒnfɪdənt/|tự tin|😎|more confident – the most confident
neat|/niːt/|gọn gàng, sạch đẹp|📐|neater – the neatest
special|/ˈspeʃl/|đặc biệt|🎉|more special – the most special
different|/ˈdɪfrənt/|khác nhau|🔀|more different – the most different
same|/seɪm/|giống nhau|👯|Luôn có the: the same. Không dùng dạng so sánh
` },
{ id: "a-work", group: "adj", name: "Adjectives: Work & Office", vi: "Tính từ: Công việc & Văn phòng", icon: "📈", color: "#bde0fe", words: `
professional|/prəˈfeʃənl/|chuyên nghiệp|👔|more professional – the most professional
successful|/səkˈsesfl/|thành công|🏆|more successful – the most successful
experienced|/ɪkˈspɪəriənst/|có kinh nghiệm|🧓|more experienced – the most experienced
skilful|/ˈskɪlfl/|khéo léo, lành nghề|🤹|more skilful – the most skilful
responsible|/rɪˈspɒnsəbl/|có trách nhiệm|🙋|more responsible – the most responsible
reliable|/rɪˈlaɪəbl/|đáng tin cậy|🤝|more reliable – the most reliable
organized|/ˈɔːɡənaɪzd/|ngăn nắp, có tổ chức|🗂️|more organized – the most organized
punctual|/ˈpʌŋktʃuəl/|đúng giờ|⏰|more punctual – the most punctual
serious|/ˈsɪəriəs/|nghiêm túc|🧐|more serious – the most serious
stressful|/ˈstresfl/|căng thẳng|🤯|more stressful – the most stressful
tiring|/ˈtaɪərɪŋ/|gây mệt mỏi|🥵|more tiring – the most tiring
challenging|/ˈtʃælɪndʒɪŋ/|đầy thử thách|🧗|more challenging – the most challenging
urgent|/ˈɜːdʒənt/|khẩn cấp|🚨|more urgent – the most urgent
free|/friː/|rảnh rỗi|🏖️|freer – the freest
full-time|/ˌfʊl ˈtaɪm/|toàn thời gian|🌞|Không dùng dạng so sánh
part-time|/ˌpɑːt ˈtaɪm/|bán thời gian|🌗|Không dùng dạng so sánh
well-paid|/ˌwel ˈpeɪd/|được trả lương cao|💰|better-paid – the best-paid
quick|/kwɪk/|nhanh chóng|⚡|quicker – the quickest
slow|/sləʊ/|chậm chạp|🐌|slower – the slowest
bright|/braɪt/|sáng sủa|💡|brighter – the brightest
dark|/dɑːk/|tối|🌑|darker – the darkest
tidy|/ˈtaɪdi/|gọn gàng|🧹|tidier – the tidiest
messy|/ˈmesi/|bừa bộn|🌪️|messier – the messiest
comfortable|/ˈkʌmftəbl/|thoải mái|🛋️|more comfortable – the most comfortable
empty|/ˈempti/|trống|📭|emptier – the emptiest
full|/fʊl/|đầy|📬|fuller – the fullest
broken|/ˈbrəʊkən/|bị hỏng|🔧|Không dùng dạng so sánh
digital|/ˈdɪdʒɪtl/|kỹ thuật số|💻|Không dùng dạng so sánh
international|/ˌɪntəˈnæʃnəl/|quốc tế|🌍|more international – the most international
possible|/ˈpɒsəbl/|có thể làm được|👌|Thường không dùng dạng so sánh
` },
{ id: "a-things", group: "adj", name: "Adjectives: Things", vi: "Tính từ: Đồ vật", icon: "📦", color: "#b8e986", words: `
big|/bɪɡ/|to|🐘|bigger – the biggest
small|/smɔːl/|nhỏ|🐭|smaller – the smallest
heavy|/ˈhevi/|nặng|🏋️|heavier – the heaviest
light|/laɪt/|nhẹ|🪶|lighter – the lightest
thick|/θɪk/|dày|📚|thicker – the thickest
thin|/θɪn/|mỏng|📄|thinner – the thinnest
hot|/hɒt/|nóng|🔥|hotter – the hottest
cold|/kəʊld/|lạnh|🧊|colder – the coldest
warm|/wɔːm/|ấm|🧣|warmer – the warmest
soft|/sɒft/|mềm|🧸|softer – the softest
sharp|/ʃɑːp/|sắc, nhọn|🔪|sharper – the sharpest
smooth|/smuːð/|nhẵn, mịn|🥚|smoother – the smoothest
rough|/rʌf/|thô ráp|🪵|rougher – the roughest
wet|/wet/|ướt|💦|wetter – the wettest
dry|/draɪ/|khô|🌵|drier – the driest
cheap|/tʃiːp/|rẻ|🏷️|cheaper – the cheapest
expensive|/ɪkˈspensɪv/|đắt|💎|more expensive – the most expensive
fast|/fɑːst/|nhanh|🚀|faster – the fastest
loud|/laʊd/|to (âm thanh)|🔊|louder – the loudest
deep|/diːp/|sâu|🌊|deeper – the deepest
shallow|/ˈʃæləʊ/|nông, cạn|🩴|shallower – the shallowest
round|/raʊnd/|tròn|⚽|rounder – the roundest
flat|/flæt/|phẳng, dẹt|🫓|flatter – the flattest
sweet|/swiːt/|ngọt|🍭|sweeter – the sweetest
sour|/ˈsaʊə/|chua|🍋|sourer – the sourest (hoặc more / most sour)
spicy|/ˈspaɪsi/|cay|🌶️|spicier – the spiciest
salty|/ˈsɔːlti/|mặn|🧂|saltier – the saltiest
delicious|/dɪˈlɪʃəs/|ngon|😋|more delicious – the most delicious
strange|/streɪndʒ/|lạ|👽|stranger – the strangest
wooden|/ˈwʊdn/|bằng gỗ|🪑|Không dùng dạng so sánh
` }
];

TOPICS.push(...VOCAB_RAW_2.map(t => ({
  ...t,
  words: t.words.trim().split("\n").map(line => {
    const [en, ipa, vi, pic, note] = line.split("|");
    return { en, ipa, vi, pic, note: note ? (t.group === "adj" && / – the /.test(note) ? "So sánh: " + note : note) : "" };
  })
})));
