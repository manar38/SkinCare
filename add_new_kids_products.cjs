const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\MSI\\Downloads\\refrance';
const destDir = path.join(__dirname, 'public', 'images');
const file = './public/products.json';

const newKidsProducts = [
  {
    file: 'Screenshot 2026-10-04 140702.png',
    img: 'dabur_amla_kids_nourishing_shampoo.png',
    name: 'Dabur Amla Kids Nourishing Shampoo',
    category: 'Kids',
    price: 135,
    description: 'شامبو دابر أملا كيدز المغذي للأطفال بزيوت طبيعية وخالي من السلفات والبارابين لتنظيف لطيف وشعر أطول وأقوى.'
  },
  {
    file: 'Screenshot 2026-10-04 140708.png',
    img: 'tola_baby_shampoo_body_wash.png',
    name: 'Tola Baby 2-in-1 Shampoo & Body Wash',
    category: 'Kids',
    price: 160,
    description: 'تولا بيبي شامبو وغسول للجسم 2 في 1 للأطفال بتركيبة طبيعية لطيفة خالية من الدموع وغنية بالبانثينول.'
  },
  {
    file: 'Screenshot 2026-10-04 140716.png',
    img: 'super_kids_sulfate_free_shampoo.png',
    name: 'Super Kids Sulfate-Free Shampoo Strawberry Milkshake 300ml',
    category: 'Kids',
    price: 145,
    description: 'سوبر كيدز شامبو أطفال خالي من السلفات والبارابين برائحة ميلك شيك الفراولة اللذيذة ولطيف على عيون الأطفال.'
  },
  {
    file: 'Screenshot 2026-10-04 140728.png',
    img: 'eva_clinic_bebe_shampoo_chamomile.png',
    name: 'Eva Clinic Bebe Shampoo with Chamomile Extract',
    category: 'Kids',
    price: 110,
    description: 'إيفا كلينيك بيبي شامبو للأطفال بخلاصة البابونج والعسل لترطيب فروة الرأس ومنع الهيشان برائحة ناعمة.'
  },
  {
    file: 'Screenshot 2026-10-04 140735.png',
    img: 'all_in_bubbles_baby_shampoo_showergel.png',
    name: 'All in Bubbles Baby Shampoo & Shower Gel 450ml',
    category: 'Kids',
    price: 175,
    description: 'أول إن بابلز شامبو وشاور جل للأطفال بحجم كبير 450 مل بالبابونج والألوفيرا وزبدة الشيا لنعومة فائقة.'
  },
  {
    file: 'Screenshot 2026-10-04 140903.png',
    img: 'eva_clinic_bebe_shampoo_powdery.png',
    name: 'Eva Clinic Bebe Shampoo Powdery Scent 200ml',
    category: 'Kids',
    price: 110,
    description: 'إيفا كلينيك بيبي شامبو للأطفال برائحة البودرة الهادئة المنعشة لتنظيف لطيف وترطيب يدوم طويلاً.'
  },
  {
    file: 'Screenshot 2026-10-04 140915.png',
    img: 'passion_baby_shampoo_showergel.png',
    name: 'Passion Baby 2-in-1 Shampoo & Shower Gel 275ml',
    category: 'Kids',
    price: 130,
    description: 'باشون بيبي شامبو وشاور جل 2 في 1 للشعر والجسم بحليب الشوفان والأفوكادو لحماية بشرة الرضع والأطفال.'
  },
  {
    file: 'Screenshot 2026-10-04 141037.png',
    img: 'baby_grooming_healthcare_kit.png',
    name: 'Complete Baby Grooming & Health Care Kit (Pink)',
    category: 'Kids',
    price: 320,
    description: 'مجموعة العناية ونظافة الرضع والأطفال المتكاملة تشمل مقص، مبرد، فرشاة، مشط، مقياس حرارة وشفاط في حقيبة منظمة.'
  }
];

// Copy images to public/images
for (const p of newKidsProducts) {
  const src = path.join(srcDir, p.file);
  const dest = path.join(destDir, p.img);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log('Copied: ' + p.file + ' -> ' + p.img);
  } else {
    console.warn('File not found: ' + src);
  }
}

// Update products.json
let currentData = JSON.parse(fs.readFileSync(file, 'utf8'));

// Filter out to avoid any duplication if run multiple times
const newImgNames = new Set(newKidsProducts.map(p => '/images/' + p.img));
currentData.products = currentData.products.filter(p => !newImgNames.has(p.image));

// Add new kids items
newKidsProducts.forEach(p => {
  currentData.products.push({
    name: p.name,
    category: p.category,
    price: p.price,
    image: '/images/' + p.img,
    description: p.description
  });
});

// Re-index all IDs sequentially 1..N
currentData.products = currentData.products.map((p, idx) => ({
  ...p,
  id: (idx + 1).toString()
}));

fs.writeFileSync(file, JSON.stringify(currentData, null, 2), 'utf8');
console.log(`\nSUCCESS: Added ${newKidsProducts.length} new Kids products! Total store products: ${currentData.products.length}`);
