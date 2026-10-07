const fs = require('fs');
const path = require('path');
const jimp = require('jimp');

const srcDir = 'C:\\Users\\MSI\\Downloads\\refrance';
const destDir = path.join(__dirname, 'public', 'images');
const file = './public/products.json';

const makeupGrids = [
  {
    file: 'Screenshot 2026-10-04 155659.png',
    count: 4,
    items: [
      { name: 'Maybelline Sunkisser Liquid Blush', price: 320, img: 'maybelline_sunkisser_liquid_blush.png', desc: 'بلاشر سائل صن كيسر من ميبيلين لإشراقة طبيعية مفعمة بالحيوية تدوم حتى 12 ساعة.' },
      { name: 'Maybelline Super Stay Matte Ink Liquid Lipstick', price: 360, img: 'maybelline_superstay_matte_ink.png', desc: 'أحمر شفاه سائل سوبر ستاي مات إنك من ميبيلين بثبات يدوم حتى 16 ساعة دون تلطخ.' },
      { name: 'Maybelline Super Stay Vinyl Ink Liquid Lipstick', price: 380, img: 'maybelline_superstay_vinyl_ink.png', desc: 'أحمر شفاه فينيل إنك من ميبيلين بلمعة ثابتة ولون غني مقاوم للتلطخ حتى 16 ساعة.' },
      { name: 'Maybelline Contour & Highlight Eye Pencil', price: 220, img: 'maybelline_contour_pencil.png', desc: 'قلم محدد ومصحح العيون والملامح من ميبيلين لتحديد وإضاءة دقيقة وسلسة.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 155719.png',
    count: 3,
    items: [
      { name: 'Maybelline Tattoo Liner Play Liquid Eyeliner', price: 290, img: 'maybelline_tattoo_liner_blue.png', desc: 'آيلاينر سائل تاتو لاينر بلاي من ميبيلين بلون أزرق جريء ومقاوم للماء والتلطخ.' },
      { name: 'SheGlam Complexion Pro Long-Lasting Matte Foundation', price: 390, img: 'sheglam_complexion_pro_foundation.png', desc: 'كريم أساس شي جلام كومبلكشن برو مات بتغطية كاملة وخفيفة تسمح للبشرة بالتنفس.' },
      { name: 'SheGlam Full Coverage Liquid Concealer', price: 240, img: 'sheglam_liquid_concealer.png', desc: 'كونسيلر سائل عالي التغطية من شي جلام لإخفاء الهالات والعيوب بلمسة نهائية طبيعية.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 155754.png',
    count: 4,
    items: [
      { name: 'Revolution Conceal & Define 2in1 Super Matte Foundation', price: 370, img: 'revolution_conceal_define_foundation.png', desc: 'كريم أساس وكونسيلر 2 في 1 سوبر مات من ريفلوشن بتغطية عالية وثبات طويل.' },
      { name: 'Revolution Pout Bomb Plumping Lip Gloss', price: 260, img: 'revolution_pout_bomb_gloss.png', desc: 'ملمع شفاه باوت بومب من ريفلوشن غني بفيتامين E لترطيب وامتلاء فوري للشفاه.' },
      { name: 'Revolution Skin Silk Radiant Satin Serum Foundation', price: 420, img: 'revolution_skin_silk_serum_foundation.png', desc: 'سيروم كريم أساس سكين سيلك من ريفلوشن بلمسة ساتانية مرطبة غنية بالهيالورونيك.' },
      { name: 'Catrice Melt & Plump Juicy Lip Plumper', price: 230, img: 'catrice_melt_plump_lip_plumper.png', desc: 'مرطب وملئ الشفاه ميلت آند بلمب من كاتريس لإطلالة لامعة وممتلئة.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 155825.png',
    count: 2,
    items: [
      { name: 'Catrice True Skin Hydrating Foundation with Hyaluronic Acid', price: 350, img: 'catrice_true_skin_foundation.png', desc: 'كريم أساس ترو سكين المرطب من كاتريس بحمض الهيالورونيك لتغطية متوسطة إلى عالية.' },
      { name: 'Catrice Matte Pro Shine Velvet Lipstick', price: 210, img: 'catrice_matte_lipstick.png', desc: 'أحمر شفاه مات برو شاين من كاتريس بقوام مخملي ولون مركز يدوم طويلاً.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 155844.png',
    count: 2,
    items: [
      { name: 'Eighteen Plus Light Neutral Matte Foundation', price: 280, img: 'eighteen_plus_matte_foundation.png', desc: 'كريم أساس إيتين بلس مات خفيف ومقاوم للمعان ومناسب للاستخدام اليومي.' },
      { name: 'Eighteen Plus Baked Mineral Blush (Pink Glow)', price: 220, img: 'eighteen_plus_baked_blush.png', desc: 'بلاشر معدني مخبوز من إيتين بلس بلون وردي مشرق يمنح الخدود توهجاً جذاباً.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 155929.png',
    count: 4,
    items: [
      { name: 'Cybele Lip & Cheek Tint', price: 140, img: 'cybele_lip_cheek_tint.png', desc: 'تينت الشفاه والخدود من سيبيل لتوريد طبيعي وثبات فائق طوال اليوم.' },
      { name: 'Cybele Matte Liquid Lipstick', price: 165, img: 'cybele_matte_liquid_lipstick.png', desc: 'أحمر شفاه سائل مات من سيبيل بتركيبة غنية ومريحة على الشفاه دون جفاف.' },
      { name: 'Cybele Nude Nail Lacquer', price: 85, img: 'cybele_nude_nail_lacquer.png', desc: 'طلاء أظافر سيبيل نود عالي اللمعان وسريع الجفاف بفرشاة احترافية سهلة الاستخدام.' },
      { name: 'Cybele Outwear Long Lasting Foundation', price: 240, img: 'cybele_outwear_foundation.png', desc: 'كريم أساس آوت وير من سيبيل بتغطية ناعمة تدوم طوال اليوم للبشرة الموحدة.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 155944.png',
    count: 3,
    items: [
      { name: 'Classic Compact Powder Blush with Mirror', price: 190, img: 'classic_powder_blush_mirror.png', desc: 'أحمر خدود بودرة مدمج كلاسيكي مع مرآة داخلية لمظهر متألق في أي وقت.' },
      { name: "GLOW'D Got Me Blushed Liquid Blush Serum", price: 280, img: 'glowd_liquid_blush_serum.png', desc: 'سيروم بلاشر سائل جلو د بتركيبة سهلة الدمج تمنح الخدود توهجاً نضراً ومشرقاً.' },
      { name: 'Feather A-Dew Tinted Moisturizer Blush', price: 260, img: 'feather_adew_tinted_blush.png', desc: 'بلاشر ومرطب خفيف فريزر إيه-ديو لترطيب الخدود وإعطاء لون ناعم مفعم بالنضارة.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 155957.png',
    count: 3,
    items: [
      { name: 'Golden Rose Color Corrector Crayon', price: 175, img: 'golden_rose_color_corrector_crayon.png', desc: 'قلم مصحح عيوب البشرة والهالات السوداء من جولدن روز لتغطية دقيقة وسلسة.' },
      { name: 'Golden Rose Creamy Blush Stick', price: 210, img: 'golden_rose_creamy_blush_stick.png', desc: 'ستيك بلاشر كريمي من جولدن روز بقوام مخملي سهل الدمج بلون جذاب.' },
      { name: 'Golden Rose Dream Eyebrow Pencil with Brush', price: 130, img: 'golden_rose_eyebrow_pencil.png', desc: 'قلم حواجب دريم من جولدن روز مع فرشاة مدمجة لرسم وتحديد طبيعي للحواجب.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 160108.png',
    count: 4,
    items: [
      { name: 'Golden Rose Soft & Silky Powder Blush', price: 220, img: 'golden_rose_soft_silky_blush.png', desc: 'بلاشر بودرة ناعم وحريري من جولدن روز لإشراقة مخملية ثابتة طوال اليوم.' },
      { name: 'Golden Rose Mineral Compact Pressed Powder', price: 250, img: 'golden_rose_mineral_compact_powder.png', desc: 'بودرة مضغوطة معدنية من جولدن روز لتثبيت المكياج والتحكم باللمعان.' },
      { name: 'Golden Rose Total Cover 2in1 Foundation & Concealer SPF15', price: 310, img: 'golden_rose_total_cover_foundation.png', desc: 'كريم أساس وكونسيلر توتال كفر 2 في 1 مع واقي شمس SPF15 من جولدن روز.' },
      { name: 'Golden Rose Velvet Matte Lipstick', price: 195, img: 'golden_rose_velvet_matte_lipstick.png', desc: 'أحمر شفاه فيلفيت مات الشهير من جولدن روز بتركيبة غنية بفيتامين E.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 160203.png',
    count: 3,
    items: [
      { name: 'LUNA Pro-Touch Mattifying Primer Makeup Base', price: 185, img: 'luna_protouch_mattifying_primer.png', desc: 'برايمر لونا برو-تاتش المات لتنعيم المسام والتحكم بالدهون قبل المكياج.' },
      { name: 'LUNA Solar Gel Long Lasting Nail Polish', price: 95, img: 'luna_solar_gel_nail_polish.png', desc: 'طلاء أظافر سولار جل من لونا بلون عنابي غني وثبات فائق بدون أشعة UV.' },
      { name: 'LUNA Compact Pressed Face Powder with Mirror', price: 210, img: 'luna_compact_face_powder.png', desc: 'بودرة وجه مضغوطة من لونا بتصميم فرعوني مميز مع مرآة وإسفنجة لتغطية ناعمة.' }
    ]
  },
  {
    file: 'Screenshot 2026-10-04 160219.png',
    count: 4,
    items: [
      { name: 'Pastel Long-Wear Lime Light Nail Polish', price: 90, img: 'pastel_lime_light_nail_polish.png', desc: 'طلاء أظافر باستيل بألوان عصرية مشرقة ولمعان قوي يدوم طويلاً.' },
      { name: 'MO Barcelona Blush Perfect Look', price: 180, img: 'mo_barcelona_blush_perfect_look.png', desc: 'أحمر خدود إم أو برشلونة بيرفكت لوك بقوام بودري ناعم ولون وردي طبيعي.' },
      { name: 'MO Barcelona Classic Velvet Red Lipstick', price: 195, img: 'mo_barcelona_classic_red_lipstick.png', desc: 'أحمر شفاه كلاسيكي أحمر من إم أو برشلونة بلون كثيف وثبات راقي.' },
      { name: 'MO Barcelona Liquid Illuminator Face Glow', price: 260, img: 'mo_barcelona_liquid_illuminator.png', desc: 'هايلايتر سائل إلومينيتور من إم أو برشلونة لإضاءة ساحرة وتوهج مشرق للوجه.' }
    ]
  }
];

async function processAllMakeup() {
  console.log('Starting makeup grids processing...');

  const allNewMakeup = [];

  for (const grid of makeupGrids) {
    const srcPath = path.join(srcDir, grid.file);
    if (!fs.existsSync(srcPath)) {
      console.warn('Grid file not found:', srcPath);
      continue;
    }

    try {
      const img = await jimp.Jimp.read(srcPath);
      const w = img.bitmap.width;
      const h = img.bitmap.height;
      const colW = Math.floor(w / grid.count);

      for (let i = 0; i < grid.count; i++) {
        const item = grid.items[i];
        if (!item) continue;

        const clone = img.clone();
        const cropX = i * colW;
        const cropW = (i === grid.count - 1) ? (w - cropX) : colW;

        clone.crop({ x: cropX, y: 0, w: cropW, h: h });
        const destPath = path.join(destDir, item.img);
        await clone.write(destPath);
        console.log(`Cropped: ${item.img} from ${grid.file} (col ${i+1}/${grid.count})`);

        allNewMakeup.push({
          name: item.name,
          category: 'Makeup',
          price: item.price,
          image: '/images/' + item.img,
          description: item.desc
        });
      }
    } catch (e) {
      console.error(`Error processing ${grid.file}:`, e);
    }
  }

  // Update products.json
  let currentData = JSON.parse(fs.readFileSync(file, 'utf8'));

  // Filter out any duplicate image names if re-run
  const newImgNames = new Set(allNewMakeup.map(p => p.image));
  currentData.products = currentData.products.filter(p => !newImgNames.has(p.image));

  // Add the newly cropped makeup items
  allNewMakeup.forEach(p => {
    currentData.products.push(p);
  });

  // Re-index all IDs sequentially 1..N
  currentData.products = currentData.products.map((p, idx) => ({
    ...p,
    id: (idx + 1).toString()
  }));

  fs.writeFileSync(file, JSON.stringify(currentData, null, 2), 'utf8');
  console.log(`\nSUCCESS: Added ${allNewMakeup.length} new makeup products! Total store products: ${currentData.products.length}`);
}

processAllMakeup();
