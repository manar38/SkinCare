const fs = require('fs');
const path = require('path');
const jimp = require('jimp');

const srcDir = 'C:\\Users\\MSI\\Downloads\\refrance';
const destDir = path.join(__dirname, 'public', 'images');
const file = './public/products.json';

async function processKoreanProducts() {
  console.log('Processing new Korean products...');

  // 1. Screenshot 2026-10-04 134056.png (Medicube 2 products)
  try {
    const img = await jimp.Jimp.read(path.join(srcDir, 'Screenshot 2026-10-04 134056.png'));
    const w = img.bitmap.width;
    const h = img.bitmap.height;
    const colW = Math.floor(w / 2);

    const clone1 = img.clone();
    clone1.crop({ x: 0, y: 0, w: colW, h: h });
    await clone1.write(path.join(destDir, 'medicube_collagen_jelly_cream.png'));
    console.log('Cropped: medicube_collagen_jelly_cream.png');

    const clone2 = img.clone();
    clone2.crop({ x: colW, y: 0, w: w - colW, h: h });
    await clone2.write(path.join(destDir, 'medicube_collagen_night_mask.png'));
    console.log('Cropped: medicube_collagen_night_mask.png');
  } catch (e) {
    console.error('Error Medicube:', e);
  }

  // 2. Screenshot 2026-10-04 134128.png (SKIN1004 Tea-Trica Ampoule - single)
  try {
    const img = await jimp.Jimp.read(path.join(srcDir, 'Screenshot 2026-10-04 134128.png'));
    await img.write(path.join(destDir, 'skin1004_centella_tea_trica_ampoule.png'));
    console.log('Copied: skin1004_centella_tea_trica_ampoule.png');
  } catch (e) {
    console.error('Error SKIN1004 Ampoule:', e);
  }

  // 3. Screenshot 2026-10-04 134143.png (SKIN1004 Hyalu-Cica Toner - single)
  try {
    const img = await jimp.Jimp.read(path.join(srcDir, 'Screenshot 2026-10-04 134143.png'));
    await img.write(path.join(destDir, 'skin1004_centella_hyalu_cica_toner.png'));
    console.log('Copied: skin1004_centella_hyalu_cica_toner.png');
  } catch (e) {
    console.error('Error SKIN1004 Toner:', e);
  }

  // 4. Screenshot 2026-10-04 134217.png (Farmstay 3 products)
  try {
    const img = await jimp.Jimp.read(path.join(srcDir, 'Screenshot 2026-10-04 134217.png'));
    const w = img.bitmap.width;
    const h = img.bitmap.height;
    const colW = Math.floor(w / 3);

    const clone1 = img.clone();
    clone1.crop({ x: 0, y: 0, w: colW, h: h });
    await clone1.write(path.join(destDir, 'farmstay_collagen_hyaluronic_ampoule.png'));
    console.log('Cropped: farmstay_collagen_hyaluronic_ampoule.png');

    const clone2 = img.clone();
    clone2.crop({ x: colW, y: 0, w: colW, h: h });
    await clone2.write(path.join(destDir, 'farmstay_grape_stem_cell_toner.png'));
    console.log('Cropped: farmstay_grape_stem_cell_toner.png');

    const clone3 = img.clone();
    clone3.crop({ x: colW * 2, y: 0, w: w - colW * 2, h: h });
    await clone3.write(path.join(destDir, 'farmstay_green_tea_sun_cream.png'));
    console.log('Cropped: farmstay_green_tea_sun_cream.png');
  } catch (e) {
    console.error('Error Farmstay:', e);
  }

  // 5. Screenshot 2026-10-04 134232.png (Celimax 3 products)
  try {
    const img = await jimp.Jimp.read(path.join(srcDir, 'Screenshot 2026-10-04 134232.png'));
    const w = img.bitmap.width;
    const h = img.bitmap.height;
    const colW = Math.floor(w / 3);

    const clone1 = img.clone();
    clone1.crop({ x: 0, y: 0, w: colW, h: h });
    await clone1.write(path.join(destDir, 'celimax_oil_control_capsule_essence.png'));
    console.log('Cropped: celimax_oil_control_capsule_essence.png');

    const clone2 = img.clone();
    clone2.crop({ x: colW, y: 0, w: colW, h: h });
    await clone2.write(path.join(destDir, 'celimax_pore_dark_spot_sunscreen.png'));
    console.log('Cropped: celimax_pore_dark_spot_sunscreen.png');

    const clone3 = img.clone();
    clone3.crop({ x: colW * 2, y: 0, w: w - colW * 2, h: h });
    await clone3.write(path.join(destDir, 'celimax_retinal_shot_booster.png'));
    console.log('Cropped: celimax_retinal_shot_booster.png');
  } catch (e) {
    console.error('Error Celimax:', e);
  }

  // Add Korean products to products.json
  const koreanProducts = [
    {
      name: 'Medicube Collagen Jelly Cream 50ml',
      category: 'Korean',
      price: 850,
      image: '/images/medicube_collagen_jelly_cream.png',
      description: 'كريم جيلي الكولاجين الوردي الكوري من ميديكيوب لترطيب مكثف وإعطاء نضارة زجاجية ونعومة فائقة للبشرة.'
    },
    {
      name: 'Medicube Collagen Night Wrapping Mask 75ml',
      category: 'Korean',
      price: 890,
      image: '/images/medicube_collagen_night_mask.png',
      description: 'ماسك الكولاجين الليلي المبتكر من ميديكيوب الذي يشكل طبقة واقية لشد البشرة وحبس الرطوبة أثناء النوم.'
    },
    {
      name: 'SKIN1004 Madagascar Centella Tea-Trica Relief Ampoule 100ml',
      category: 'Korean',
      price: 750,
      image: '/images/skin1004_centella_tea_trica_ampoule.png',
      description: 'أمبولة سنتيلا مدغشقر مع شجرة الشاي الكورية لتهدئة البشرة المتهيجة والحساسة والمعالجة لحب الشباب.'
    },
    {
      name: 'SKIN1004 Madagascar Centella Hyalu-Cica Brightening Toner 210ml',
      category: 'Korean',
      price: 690,
      image: '/images/skin1004_centella_hyalu_cica_toner.png',
      description: 'تونر هيالو-سيكا المرطب والمفتح من سكين 1004 غني بأحماض الهيالورونيك وخلاصة سنتيلا لنضارة وتفتيح البشرة.'
    },
    {
      name: 'Farmstay Collagen & Hyaluronic Acid All-In-One Ampoule 250ml',
      category: 'Korean',
      price: 620,
      image: '/images/farmstay_collagen_hyaluronic_ampoule.png',
      description: 'أمبول الكولاجين والهيالورونيك الكوري الشامل 3 في 1 بحجم اقتصادي كبير لشد البشرة ومقاومة التجاعيد.'
    },
    {
      name: 'Farmstay Grape Stem Cell Toner 130ml',
      category: 'Korean',
      price: 580,
      image: '/images/farmstay_grape_stem_cell_toner.png',
      description: 'تونر خلايا العنب الجذعية الكوري من فارم ستاي لتجديد خلايا البشرة ومرونتها ومقاومة علامات التقدم بالسن.'
    },
    {
      name: 'Farmstay Green Tea Seed Moisture Sun Cream SPF50+ PA+++ 70g',
      category: 'Korean',
      price: 450,
      image: '/images/farmstay_green_tea_sun_cream.png',
      description: 'واقي شمس كوري بخلاصة بذور الشاي الأخضر المرطب مع حماية قوية SPF50+ وملمس خفيف غير دهني.'
    },
    {
      name: 'Celimax Oil Control Capsule Essence 30ml',
      category: 'Korean',
      price: 720,
      image: '/images/celimax_oil_control_capsule_essence.png',
      description: 'إيسنس كبسولات كوري من سيليماكس لتنظيم إفراز الدهون وتضييق المسام وترطيب البشرة بعمق بدون لمعان.'
    },
    {
      name: 'Celimax Pore + Dark Spot Brightening Care Sunscreen SPF50+ 50ml',
      category: 'Korean',
      price: 680,
      image: '/images/celimax_pore_dark_spot_sunscreen.png',
      description: 'صن سكرين كوري مفتح للبقع الداكنة والعناية بالمسام مع نياسيناميد وحمض الترانيكساميك وحماية SPF50+.'
    },
    {
      name: 'Celimax Retinal Shot Tightening Booster 20ml',
      category: 'Korean',
      price: 790,
      image: '/images/celimax_retinal_shot_booster.png',
      description: 'بوستر الريتينال شوت الكوري المركز لشد المسام وتجديد سطح البشرة وتحفيز إنتاج الكولاجين الطبيعي.'
    }
  ];

  let currentData = JSON.parse(fs.readFileSync(file, 'utf8'));

  // Remove any previously added Korean items to avoid duplicates
  currentData.products = currentData.products.filter(p => p.category !== 'Korean');

  // Insert Korean items right after the core products or at the top
  let nextId = currentData.products.length + 1;
  koreanProducts.forEach(kp => {
    currentData.products.push({
      id: (nextId++).toString(),
      ...kp
    });
  });

  // Re-index all IDs sequentially 1..N
  currentData.products = currentData.products.map((p, idx) => ({
    ...p,
    id: (idx + 1).toString()
  }));

  fs.writeFileSync(file, JSON.stringify(currentData, null, 2), 'utf8');
  console.log(`\nSUCCESS: Added ${koreanProducts.length} Korean products! Total store products: ${currentData.products.length}`);
}

processKoreanProducts();
