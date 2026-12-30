// Bọc trong hàm để tên ngắn (E, NOSE) không đụng với phần khác của web.
const { MY_STARS, ZODIAC_TOPIC, mascotSVG, myStarPoints } = (() => {
// 15 CHÒM SAO LINH VẬT tự tạo (không có trên bầu trời thật). Khung 100 x 100, y hướng xuống.
// Số sao = số bài của chủ đề (30 từ: 6 bài, 50 từ: 10 bài). topic = id chủ đề trong web.
// half: các sao nửa trái từ trên xuống, nửa phải tự đối xứng; top/bot: y của sao nằm giữa (nếu có).
// c: màu lông, d: màu phụ, back/front: SVG nửa trái (tự đối xứng), mid: SVG phần giữa.
const E = '<circle cx="36" cy="56" r="6" fill="#2E294E"/><circle cx="38" cy="54" r="2" fill="#fff"/><circle cx="26" cy="67" r="5" fill="#EF476F" opacity=".45"/>';
const NOSE = '<path d="M45 64h10l-5 6Z" fill="#2E294E"/><path d="M42 73q4 4 8 0q4 4 8 0" fill="none" stroke="#2E294E" stroke-width="2.500" stroke-linecap="round"/>';
const MASCOTS = [
{id:"dragon",topic:"weather",en:"The Dragon",vi:"Rồng",c:"#4fcf9a",d:"#FFD166",half:[[22,6],[12,52],[34,90]],
 back:'<path d="M32 34L22 4L44 26Z" fill="#FFD166"/><path d="M16 46L0 38L10 60Z" fill="#2fa577"/>',front:E+'<circle cx="43" cy="74" r="2.500" fill="#1c7a57"/>',mid:'<ellipse cx="50" cy="77" rx="22" ry="13" fill="#bff3dc"/><path d="M42 80q8 7 16 0" fill="none" stroke="#1c7a57" stroke-width="2.500" stroke-linecap="round"/><path d="M44 28L50 12L56 28Z" fill="#EF476F"/>'},
{id:"rooster",topic:"time",en:"The Rooster",vi:"Gà Trống",c:"#fff3d6",d:"#EF476F",half:[[12,56],[32,88]],top:4,bot:98,
 back:'<circle cx="41" cy="20" r="10" fill="#EF476F"/>',front:E,mid:'<circle cx="50" cy="13" r="11" fill="#EF476F"/><path d="M39 62H61L50 77Z" fill="#FFB02E"/><path d="M50 77q-9 12 0 18q9-6 0-18Z" fill="#EF476F"/>'},
{id:"unicorn",topic:"transport",en:"The Unicorn",vi:"Kỳ Lân",c:"#fff",d:"#c9a2ff",half:[[24,16],[12,42],[20,70],[36,90]],top:1,bot:96,
 back:'<path d="M34 36L22 12L46 26Z" fill="#e6dcff"/><path d="M22 34q-20 14-10 44q10-4 12-20Z" fill="#c9a2ff"/>',front:E+'<circle cx="44" cy="78" r="2.500" fill="#a9729b"/>',mid:'<path d="M42 28L50 0L58 28Z" fill="#FFD166"/><path d="M45 18l9-4M43 25l12-5" stroke="#d99a1e" stroke-width="2"/><ellipse cx="50" cy="80" rx="20" ry="13" fill="#ffd9e6"/><path d="M45 85q5 4 10 0" fill="none" stroke="#a9729b" stroke-width="2.500" stroke-linecap="round"/>'},
{id:"monkey",topic:"hobbies",en:"The Monkey",vi:"Khỉ",c:"#a9714b",d:"#f3cfa5",half:[[32,16],[3,52],[34,91]],
 back:'<circle cx="12" cy="54" r="13" fill="#a9714b"/><circle cx="12" cy="54" r="7" fill="#f3cfa5"/>',front:'<circle cx="38" cy="52" r="16" fill="#f3cfa5"/>',mid:'<ellipse cx="50" cy="71" rx="25" ry="17" fill="#f3cfa5"/><circle cx="37" cy="54" r="6" fill="#2E294E"/><circle cx="63" cy="54" r="6" fill="#2E294E"/><circle cx="39" cy="52" r="2" fill="#fff"/><circle cx="65" cy="52" r="2" fill="#fff"/><path d="M40 73q10 10 20 0" fill="none" stroke="#7a4726" stroke-width="3" stroke-linecap="round"/>'},
{id:"rabbit",topic:"actions",en:"The Rabbit",vi:"Thỏ",c:"#fff",d:"#ffc2d1",half:[[40,30],[28,-2],[20,34],[11,62],[34,91]],
 back:'<ellipse cx="32" cy="22" rx="11" ry="27" fill="#fff" transform="rotate(-8 32 22)"/><ellipse cx="32" cy="22" rx="5" ry="19" fill="#ffc2d1" transform="rotate(-8 32 22)"/>',front:E,mid:NOSE+'<rect x="46" y="77" width="8" height="8" rx="2" fill="#fff" stroke="#b9b0e6"/>'},
{id:"cat",topic:"n-office",en:"The Cat",vi:"Mèo",c:"#ffb86b",d:"#ffe0bd",half:[[17,8],[11,58],[34,91]],
 back:'<path d="M12 50L16 6L46 28Z" fill="#ffb86b"/><path d="M18 36L20 16L34 27Z" fill="#ffd9e0"/>',front:E+'<path d="M22 62L4 58M22 68L4 70" stroke="#fff" stroke-width="2"/>',mid:NOSE+'<path d="M50 27v11M42 28v8M58 28v8" stroke="#e08a35" stroke-width="4" stroke-linecap="round"/>'},
{id:"bee",topic:"n-work",en:"The Bee",vi:"Ong",c:"#FFD166",d:"#5a4030",half:[[24,4],[11,56],[34,91]],
 back:'<path d="M40 28Q34 8 24 6" fill="none" stroke="#fff" stroke-width="4"/><circle cx="24" cy="6" r="6" fill="#EF476F"/><ellipse cx="8" cy="40" rx="17" ry="11" fill="#d9f6ff" opacity=".85" transform="rotate(28 8 40)"/>',front:E,mid:'<path d="M27 32Q50 20 73 32L69 40Q50 30 31 40Z" fill="#5a4030"/><path d="M40 70q10 10 20 0" fill="none" stroke="#5a4030" stroke-width="3" stroke-linecap="round"/>'},
{id:"mouse",topic:"n-city",en:"The Mouse",vi:"Chuột",c:"#b9bfd6",d:"#ffc2d1",half:[[12,8],[13,62],[38,92]],
 back:'<circle cx="17" cy="26" r="19" fill="#b9bfd6"/><circle cx="17" cy="26" r="11" fill="#ffc2d1"/>',front:E+'<path d="M30 72L10 76" stroke="#fff" stroke-width="2"/>',mid:'<circle cx="50" cy="68" r="5" fill="#EF476F"/><path d="M42 76q8 7 16 0" fill="none" stroke="#2E294E" stroke-width="2.500" stroke-linecap="round"/>'},
{id:"bear",topic:"n-place",en:"The Bear",vi:"Gấu",c:"#b07a4f",d:"#e8c9a3",half:[[18,16],[11,60],[34,91]],
 back:'<circle cx="21" cy="28" r="13" fill="#b07a4f"/><circle cx="21" cy="28" r="7" fill="#e8c9a3"/>',front:E,mid:'<ellipse cx="50" cy="73" rx="17" ry="13" fill="#e8c9a3"/>'+NOSE},
{id:"owl",topic:"n-school",en:"The Owl",vi:"Cú Mèo",c:"#8d6bc9",d:"#e6dcff",half:[[18,10],[11,58],[34,91]],
 back:'<path d="M14 48L16 8L44 28Z" fill="#8d6bc9"/>',front:'<circle cx="34" cy="54" r="17" fill="#fff"/><circle cx="36" cy="55" r="9" fill="#2E294E"/><circle cx="39" cy="51" r="3" fill="#fff"/>',mid:'<path d="M42 64H58L50 78Z" fill="#FFB02E"/>'},
{id:"panda",topic:"a-people",en:"The Panda",vi:"Gấu Trúc",c:"#fff",d:"#2b2740",half:[[17,16],[11,60],[38,93]],
 back:'<circle cx="21" cy="28" r="14" fill="#2b2740" stroke="#8d84c9" stroke-width="1.500"/>',front:'<ellipse cx="33" cy="56" rx="11" ry="13" fill="#2b2740" transform="rotate(24 33 56)"/><circle cx="36" cy="55" r="5" fill="#fff"/><circle cx="37" cy="55" r="3" fill="#2b2740"/>',mid:NOSE},
{id:"elephant",topic:"a-city",en:"The Elephant",vi:"Voi",c:"#8fb8ff",d:"#ffc2d1",half:[[30,22],[-3,44],[14,82]],
 back:'<ellipse cx="13" cy="56" rx="19" ry="27" fill="#8fb8ff"/><ellipse cx="13" cy="56" rx="11" ry="18" fill="#ffc2d1"/>',front:E,mid:'<path d="M41 58Q42 88 50 97Q64 98 62 86Q57 88 57 80L59 58Z" fill="#7aa6f2"/><path d="M44 72h13M45 80h11" stroke="#5b86d6" stroke-width="2"/>'},
{id:"fox",topic:"a-school",en:"The Fox",vi:"Cáo",c:"#ff8c42",d:"#fff",half:[[14,2],[9,54]],top:26,bot:95,
 back:'<path d="M10 50L13 2L46 28Z" fill="#ff8c42"/><path d="M17 32L18 14L32 26Z" fill="#5a3222"/>',front:'<path d="M13 62Q32 60 50 82Q40 94 30 86Q16 76 13 62Z" fill="#fff"/>'+E,mid:'<circle cx="50" cy="76" r="5" fill="#2E294E"/><path d="M44 84q6 4 12 0" fill="none" stroke="#2E294E" stroke-width="2.500" stroke-linecap="round"/>'},
{id:"tiger",topic:"a-work",en:"The Tiger",vi:"Hổ",c:"#ffa533",d:"#2E294E",half:[[20,17],[10,56],[34,91]],
 back:'<circle cx="22" cy="28" r="12" fill="#ffa533"/><circle cx="22" cy="28" r="6" fill="#fff"/>',front:E+'<path d="M11 50L24 53M12 76L23 73" stroke="#2E294E" stroke-width="4" stroke-linecap="round"/>',mid:'<ellipse cx="50" cy="73" rx="17" ry="12" fill="#fff"/>'+NOSE+'<path d="M50 25v15M41 27l2 9M59 27l-2 9" stroke="#2E294E" stroke-width="4" stroke-linecap="round"/>'},
{id:"frog",topic:"a-things",en:"The Frog",vi:"Ếch",c:"#7bd65a",d:"#fff",half:[[27,8],[10,60],[34,91]],
 back:'<circle cx="28" cy="28" r="16" fill="#7bd65a"/>',front:'<circle cx="28" cy="27" r="11" fill="#fff"/><circle cx="30" cy="28" r="6" fill="#2E294E"/><circle cx="32" cy="26" r="2" fill="#fff"/><circle cx="25" cy="66" r="6" fill="#EF476F" opacity=".45"/><circle cx="46" cy="56" r="1.800" fill="#3c8a24"/>',mid:'<path d="M30 68Q50 86 70 68" fill="none" stroke="#3c8a24" stroke-width="4" stroke-linecap="round"/>'}
];
// sao đi vòng theo viền con vật: giữa trên → bên trái xuống → giữa dưới → bên phải lên
const MY_STARS = MASCOTS.map(m => {
  const L = m.half, R = [...L].reverse().map(([x, y]) => [100 - x, y]);
  const stars = [...(m.top != null ? [[50, m.top]] : []), ...L, ...(m.bot != null ? [[50, m.bot]] : []), ...R];
  return { ...m, stars, lines: stars.map((_, i) => [i, (i + 1) % stars.length]) };
});
// linh vật dạng SVG; lit = 0..1 là phần đã học: chưa xong thì mờ, học xong thì hiện rõ
const mascotSVG = (m, lit = 1) => { const two = h => h + `<g transform="translate(100 0) scale(-1 1)">${h}</g>`;
  return `<g opacity="${(.18 + .82 * lit).toFixed(2)}">${two(m.back)}${m.plain ? "" : `<ellipse cx="50" cy="58" rx="39" ry="34" fill="${m.c}"/>`}${two(m.front)}${m.mid}</g>`; };
// 12 cung hoàng đạo gắn với 12 chủ đề còn lại
const ZODIAC_TOPIC = { aries:"fruits", taurus:"animals", gemini:"family", cancer:"colours", leo:"school", virgo:"feelings", libra:"food", scorpio:"body", sagittarius:"numbers", capricorn:"jobs", aquarius:"clothes", pisces:"house" };
function myStarPoints(z, x, y, w, h) { // giữ tỉ lệ vuông, nằm giữa khung
  const k = Math.min(w, h) / 100; return z.stars.map(([a, b]) => [x + (w - 100 * k) / 2 + a * k, y + (h - 100 * k) / 2 + b * k]);
}

return { MY_STARS, ZODIAC_TOPIC, mascotSVG, myStarPoints };
})();
