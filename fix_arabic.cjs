const fs = require('fs');

const file = './public/products.json';
let data = JSON.parse(fs.readFileSync(file, 'utf8'));

// Fix Arabic descriptions for the last 12 items
const fixes = {
  "41": "لوشن الجسم سنسيز للترطيب الفعال بعناية خاصة.",
  "42": "آلو إيفا ساشيت حمام كريم لتقوية الشعر بالصبار.",
  "43": "إيفا سكين كير كريم تفتيح للمناطق الحساسة لإشراقة طبيعية.",
  "44": "ماسك كلاري للشعر التالف والجاف.",
  "45": "شامبو كلاري المغذي لتقوية بصيلات الشعر.",
  "46": "سيروم كلاري لحماية الشعر من الحرارة والهيشان.",
  "47": "بلسم كلاري لتنعيم الشعر وفك التشابك.",
  "48": "ليف ان كريم كلاري لترطيب الشعر طوال اليوم.",
  "49": "سيروم ديرميديك كابيلارتي الطبي لتحفيز نمو الشعر.",
  "50": "شامبو ديرميديك لتقوية الشعر ومنع التساقط.",
  "51": "شامبو ديرميديك الطبي المضاد للقشرة والفطريات.",
  "52": "حمام كريم سيروبايب لترطيب وتغذية الشعر بعمق."
};

data.products.forEach(p => {
  if (fixes[p.id]) {
    p.description = fixes[p.id];
  }
});

// The user also wants to ensure we have Kids and Makeup products.
// Let's verify we have Kids and Makeup categories.
let hasKids = false;
let hasMakeup = false;

data.products.forEach(p => {
  if (p.category === 'Kids') hasKids = true;
  if (p.category === 'Makeup') hasMakeup = true;
});

if (!hasKids) {
  data.products.push({
    "id": "53",
    "name": "Sanosan Baby Bath & Shampoo",
    "category": "Kids",
    "price": 180,
    "description": "شامبو وسائل استحمام سانوسان، آمن تماماً على بشرة طفلك.",
    "image": "https://cdn.dummyjson.com/product-images/beauty/3.jpg"
  });
}

if (!hasMakeup) {
  data.products.push({
    "id": "54",
    "name": "Maybelline Fit Me Foundation",
    "category": "Makeup",
    "price": 350,
    "description": "فاونديشن فيت مي لتغطية مثالية بدون لمعان.",
    "image": "https://cdn.dummyjson.com/product-images/beauty/1.jpg"
  });
}

fs.writeFileSync(file, JSON.stringify(data, null, 2));
console.log('Fixed Arabic texts and verified categories!');
