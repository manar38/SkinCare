const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\MSI\\Downloads\\refrance';
const destDir = path.join(__dirname, 'public', 'images');
const file = './public/products.json';

const bundlesData = [
  {
    file: 'Screenshot 2026-10-05 150933.png',
    img: 'bobana_coconut_hydration_bundle.png',
    name: 'Bobana Coconut Oil Ultimate Hydration 4-Piece Hair Routine',
    category: 'Bundles',
    price: 480,
    oldPrice: 620,
    badge: 'Save 22%',
    description: 'مجموعة بوبانا المتكاملة لترطيب الشعر الجاف بزيت جوز الهند: شامبو 400 مل + بلسم 400 مل + حمام كريم 500 جم + ليف إن كريم 200 مل لنعومة ولمعان فائقين.'
  },
  {
    file: 'Screenshot 2026-10-05 150953.png',
    img: 'somebymi_retinol_intense_trial_kit.png',
    name: 'SOME BY MI Retinol Intense Anti-Aging Trial Kit (Serum + Cream)',
    category: 'Bundles',
    price: 650,
    oldPrice: 850,
    badge: 'Best Seller',
    description: 'مجموعة سوم باي مي الكورية بالريتينول المركز: سيروم الريتينول المكثف + كريم العين ومحاربة التجاعيد وشد البشرة وإعادة المرونة والنضارة.'
  },
  {
    file: 'Screenshot 2026-10-05 151006.png',
    img: 'kolagra_bikini_whitening_3piece_bundle.png',
    name: 'Kolagra Vitamin C Bikini & Sensitive Areas Whitening 3-Piece Set',
    category: 'Bundles',
    price: 420,
    oldPrice: 560,
    badge: 'Save 25%',
    description: 'مجموعة كولاجرا المتكاملة بفيتامين C لتفتيح وتوحيد لون المناطق الحساسة: غسول مبيض 200 مل + كريم تفتيح 50 مل + رول أون ديودورانت مبيض 60 مل.'
  },
  {
    file: 'Screenshot 2026-10-05 151030.png',
    img: 'whipped_body_butter_4piece_gift_set.png',
    name: 'Whipped Body Butter Miniature 4-Piece Luxury Gift Box Set',
    category: 'Bundles',
    price: 350,
    oldPrice: 480,
    badge: 'Gift Box',
    description: 'بوكس هدايا فاخر يحتوي على 4 عبوات ميني من زبدة الجسم المخفوقة بروائح طبيعية ساحرة لترطيب عميق ونعومة تدوم طوال اليوم.'
  },
  {
    file: 'Screenshot 2026-10-05 151046.png',
    img: 'adams_for_men_grooming_gift_box.png',
    name: 'Adams For Men Confidently Groomed 3-Piece Luxury Gift Box',
    category: 'Bundles',
    price: 490,
    oldPrice: 650,
    badge: 'Men Care',
    description: 'صندوق هدايا رجالي فاخر وأنيق من أدامز: شاور جل للجسم والشعر + صابونة فاخرة معطرة + منشفة قطنية مطرزة عالية الجودة.'
  },
  {
    file: 'Screenshot 2026-10-05 151107.png',
    img: 'source_beauty_body_mist_discovery_set.png',
    name: 'Source Beauty 3-Piece Fragrance Body Mist Discovery Set',
    category: 'Bundles',
    price: 380,
    oldPrice: 500,
    badge: 'Top Pick',
    description: 'مجموعة معطرات الجسم ديسكفري من سورس بيوتي 3 قطع: عطر Cloud 9 المنعش + Moon Vanilla الدافئ + White Musk الجذاب في بوكس مميز.'
  },
  {
    file: 'Screenshot 2026-10-05 151119.png',
    img: 'bubbizz_hair_essentials_bundle.png',
    name: 'Bubbizz Hair Essentials 3-Piece Complete Care Bundle',
    category: 'Bundles',
    price: 390,
    oldPrice: 520,
    badge: 'Save 25%',
    description: 'مجموعة بوبيز الأساسية للعناية بالشعر الكيرلي والمموج: شامبو مغذي + بلسم مرطب + كريم ليف إن في بوكس هدايا جذاب وملون.'
  },
  {
    file: 'Screenshot 2026-10-05 151129.png',
    img: 'braes_men_complete_hair_grooming_set.png',
    name: 'Braes Men Complete 5-Piece Hair & Grooming Routine Set with Bag',
    category: 'Bundles',
    price: 680,
    oldPrice: 920,
    badge: 'Complete Set',
    description: 'مجموعة بريس الرجالية المتكاملة للعناية بالشعر واللحية: شامبو مقوي + بلسم مرطب + كريم تصفيف + فرشاة خشبية طبيعية + حقيبة جلدية للسفر.'
  },
  {
    file: 'Screenshot 2026-10-05 151145.png',
    img: 'infinity_biovita_omega_beauty_duo.png',
    name: 'Infinity Biovita Vegan Gummies + Omega RX Hair, Skin & Nails Duo',
    category: 'Bundles',
    price: 520,
    oldPrice: 680,
    badge: 'Health & Glow',
    description: 'ثنائي الجمال والصحة من إنفينيتي: فيتامينات بيوفيتا جاميز نباتية لتطويل الشعر والأظافر 60 قطعة + كبسولات أوميجا RX بزيت السمك النقي لنضارة البشرة.'
  },
  {
    file: 'Screenshot 2026-10-05 151205.png',
    img: 'bobana_argan_oil_treatment_bundle.png',
    name: 'Bobana Argan Oil Damage Treatment 4-Piece Complete Hair Routine',
    category: 'Bundles',
    price: 490,
    oldPrice: 650,
    badge: 'Save 24%',
    description: 'روتين بوبانا العلاجي المتكامل لترميم الشعر التالف بزيت الأرجان: شامبو معالج + بلسم مغذي + ماسك ترميم مركز + سيروم ليف إن لحماية أطراف الشعر.'
  }
];

// Copy bundle images
for (const b of bundlesData) {
  const src = path.join(srcDir, b.file);
  const dest = path.join(destDir, b.img);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied: ${b.file} -> ${b.img}`);
  } else {
    console.warn(`File not found: ${src}`);
  }
}

// Update products.json
let currentData = JSON.parse(fs.readFileSync(file, 'utf8'));

// Remove previous Bundles to avoid duplication
const bundleImages = new Set(bundlesData.map(b => '/images/' + b.img));
currentData.products = currentData.products.filter(p => !bundleImages.has(p.image) && p.category !== 'Bundles');

// Append new Bundles
bundlesData.forEach(b => {
  currentData.products.push({
    name: b.name,
    category: b.category,
    price: b.price,
    oldPrice: b.oldPrice,
    badge: b.badge,
    image: '/images/' + b.img,
    description: b.description
  });
});

// Re-index all IDs sequentially 1..N
currentData.products = currentData.products.map((p, idx) => ({
  ...p,
  id: (idx + 1).toString()
}));

fs.writeFileSync(file, JSON.stringify(currentData, null, 2), 'utf8');
console.log(`\nSUCCESS: Added ${bundlesData.length} Bundles! Total store products: ${currentData.products.length}`);
