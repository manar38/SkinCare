const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\MSI\\Downloads\\refrance';
const destDir = path.join(__dirname, 'public', 'images');
const file = './public/products.json';

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

// I manually read every single image. Here is the REAL product data:
const realProducts = [
  // === From Screenshots (200-202) - Eva Cosmetics (already processed as eva1-3) ===
  { file: null, img: '/images/eva1.png', name: 'Eva Senses Body Lotion In The Clouds', cat: 'Body Care', price: 108 },
  { file: null, img: '/images/eva2.png', name: 'Aloe Eva Strengthening Hair Mask', cat: 'Hair Care', price: 76.50 },
  { file: null, img: '/images/eva3.png', name: 'Eva Natural Glow Lightening Cream', cat: 'Skin Care', price: 72 },

  // === From 134115 - Clary (already processed as clary1-5) ===
  { file: null, img: '/images/clary1.png', name: 'Clary Hair Mask 300ml', cat: 'Hair Care', price: 380 },
  { file: null, img: '/images/clary2.png', name: 'Clary Hair Shampoo 300ml', cat: 'Hair Care', price: 330 },
  { file: null, img: '/images/clary3.png', name: 'Clary Hair Serum 100ml', cat: 'Hair Care', price: 375 },
  { file: null, img: '/images/clary4.png', name: 'Clary Hair Conditioner 300ml', cat: 'Hair Care', price: 345 },
  { file: null, img: '/images/clary5.png', name: 'Clary Leave In Cream 300g', cat: 'Hair Care', price: 340 },

  // === From 134145 - Dermedic (already processed as dermedic1-3) ===
  { file: null, img: '/images/dermedic1.png', name: 'Dermedic Capilarte Serum', cat: 'Hair Care', price: 1850 },
  { file: null, img: '/images/dermedic2.png', name: 'Dermedic Capilarte Strengthening Shampoo', cat: 'Hair Care', price: 850 },
  { file: null, img: '/images/dermedic3.png', name: 'Dermedic Capilarte Anti-Dandruff Shampoo', cat: 'Hair Care', price: 850 },

  // === From 134311 - Seropipe (already processed as seropipe.png) ===
  { file: null, img: '/images/seropipe.png', name: 'Seropipe Hair Mask', cat: 'Hair Care', price: 350 },

  // === NEW IMAGES - each one I read carefully ===
  { file: 'Screenshot 2026-09-30 142515.png', img: '/images/eva_kids_curls_shampoo.png', name: 'Eva Kids Curls Shampoo', cat: 'Kids', price: 108 },
  { file: 'Screenshot 2026-09-30 142651.png', img: '/images/seropipe_hair_mask_2.png', name: 'Seropipe Hair Mask 225g', cat: 'Hair Care', price: 350 },
  { file: 'Screenshot 2026-09-30 142855.png', img: '/images/sheglam_glam101_blush.png', name: 'SheGlam Glam 101 Blush Duo', cat: 'Makeup', price: 255 },
  { file: 'Screenshot 2026-09-30 142916.png', img: '/images/sheglam_highlighter_stick.png', name: 'SheGlam Highlighter Stick', cat: 'Makeup', price: 195 },
  { file: 'Screenshot 2026-09-30 142931.png', img: '/images/monaya_matte_lipstick.png', name: 'Monaya Matte Lipstick', cat: 'Makeup', price: 180 },
  { file: 'Screenshot 2026-09-30 143010.png', img: '/images/makeup_brush_set.png', name: 'Portable Makeup Brush Set with Mirror', cat: 'Makeup', price: 299 },
  { file: 'Screenshot 2026-09-30 143025.png', img: '/images/lip_care_peach.png', name: 'Lip Care Peach with Shea Butter', cat: 'Makeup', price: 120 },
  { file: 'Screenshot 2026-09-30 143114.png', img: '/images/sheglam_strawberry_lip_tint.png', name: 'SheGlam Strawberry Lip & Cheek Tint', cat: 'Makeup', price: 150 },
  { file: 'Screenshot 2026-09-30 143131.png', img: '/images/sheglam_glitter_set.png', name: 'SheGlam Glitter Eye Set', cat: 'Makeup', price: 280 },
  { file: 'Screenshot 2026-09-30 143340.png', img: '/images/starville_facial_cleanser.png', name: 'Starville Facial Cleanser with Tea Tree Oil', cat: 'Skin Care', price: 210 },
  { file: 'Screenshot 2026-09-30 143358.png', img: '/images/dermatique_lip_balm.png', name: 'Dermatique Repair Lip Balm', cat: 'Skin Care', price: 165 },
  { file: 'Screenshot 2026-09-30 143441.png', img: '/images/loreal_lumi_glotion.png', name: "L'Oreal Lumi Glotion Moisturizer", cat: 'Skin Care', price: 450 },
  { file: 'Screenshot 2026-09-30 143450.png', img: '/images/maybelline_sky_high_mascara.png', name: 'Maybelline Lash Sensational Sky High Mascara', cat: 'Makeup', price: 390 },
  { file: 'Screenshot 2026-09-30 143525.png', img: '/images/neutrogena_blackhead_scrub.png', name: 'Neutrogena Blackhead Eliminating Face Scrub', cat: 'Skin Care', price: 320 },
  { file: 'Screenshot 2026-09-30 143546.png', img: '/images/facial_hair_remover.png', name: 'Flawless Facial Hair Remover', cat: 'Body Care', price: 250 },
  { file: 'Screenshot 2026-09-30 143557.png', img: '/images/dual_face_brush.png', name: 'Dual-Sided Facial Cleansing Brush', cat: 'Skin Care', price: 180 },
  { file: 'Screenshot 2026-09-30 143616.png', img: '/images/shaan_cica_cream.png', name: 'Shaan Cica Cream Double Repair Moisturizer', cat: 'Skin Care', price: 220 },
  { file: 'Screenshot 2026-09-30 143652.png', img: '/images/appe_glyco_cream.png', name: 'Appe Glyco Cream 5% for Acne Prone Skin', cat: 'Skin Care', price: 190 },
  { file: 'Screenshot 2026-09-30 143727.png', img: '/images/twist_and_curl_spray.png', name: 'Twist & Curl Hair Spray', cat: 'Hair Care', price: 175 },
  { file: 'Screenshot 2026-09-30 143739.png', img: '/images/emami_7oils_hair_oil.png', name: 'Emami 7 Oils in One Hair Oil', cat: 'Hair Care', price: 160 },
  { file: 'Screenshot 2026-09-30 143753.png', img: '/images/leaves_hair_serum.png', name: 'Leaves Hair Serum Anti Hair Fall', cat: 'Hair Care', price: 230 },
  { file: 'Screenshot 2026-09-30 143918.png', img: '/images/sanosan_bath_shampoo.png', name: 'Sanosan Baby Bath & Shampoo', cat: 'Kids', price: 280 },
  { file: 'Screenshot 2026-09-30 143924.png', img: '/images/penduline_kids_hair_cream.png', name: 'Penduline Kids Hair Cream for Curly Hair', cat: 'Kids', price: 165 },
  { file: 'Screenshot 2026-09-30 143941.png', img: '/images/happiness_kids_bundle.png', name: 'Happiness Kids Hair & Body Care Bundle', cat: 'Kids', price: 450 },
  { file: 'Screenshot 2026-09-30 144041.png', img: '/images/blankie_baby_oil.png', name: 'Blankie Baby Oil for Body & Hair', cat: 'Kids', price: 195 },
  { file: 'Screenshot 2026-09-30 144134.png', img: '/images/leaves_repairing_hair_mask.png', name: 'Leaves Repairing Hair Mask Anti Hair Loss', cat: 'Hair Care', price: 210 },
  { file: 'Screenshot 2026-09-30 144149.png', img: '/images/leaves_nail_cuticle_serum.png', name: 'Leaves Nail & Cuticle Serum', cat: 'Body Care', price: 140 },
  { file: 'Screenshot 2026-09-30 144226.png', img: '/images/bobana_apricot_scrub.png', name: 'Bobana Apricot Skin Whitening Scrub', cat: 'Body Care', price: 170 },
  { file: 'Screenshot 2026-09-30 144307.png', img: '/images/starville_whitening_face_mask.png', name: 'Starville Whitening Face Mask', cat: 'Skin Care', price: 85 },
  { file: 'Screenshot 2026-09-30 144317.png', img: '/images/bobana_collagen_sheet_mask.png', name: 'Bobana Collagen & Vitamin C Sheet Mask', cat: 'Skin Care', price: 60 },
];

// Copy new images to public/images
realProducts.forEach(p => {
  if (p.file) {
    const src = path.join(srcDir, p.file);
    const dest = path.join(__dirname, 'public', p.img);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
      console.log('Copied:', p.file, '->', p.img);
    } else {
      console.warn('Missing:', src);
    }
  }
});

// Build clean products.json — remove ALL old products, start fresh
const products = realProducts.map((p, i) => ({
  id: (i + 1).toString(),
  name: p.name,
  category: p.cat,
  price: p.price,
  description: `${p.name} - منتج أصلي عالي الجودة من Mile Cosmetics.`,
  image: p.img
}));

fs.writeFileSync(file, JSON.stringify({ products }, null, 2), 'utf8');
console.log(`\nDone! Created ${products.length} products with correct names.`);
