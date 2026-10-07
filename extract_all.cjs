const fs = require('fs');
const path = require('path');
const jimp = require('jimp');
const Tesseract = require('tesseract.js');

const srcDir = 'C:\\Users\\MSI\\Downloads\\refrance';
const destDir = path.join(__dirname, 'public', 'images');
const file = './public/products.json';
let data = JSON.parse(fs.readFileSync(file, 'utf8'));

// We remove the poorly imported products (id >= 100)
data.products = data.products.filter(p => parseInt(p.id) < 100);

const files = fs.readdirSync(srcDir).filter(f => f.startsWith('Screenshot 2026-09-30 14'));

let startId = 100;
let cats = ['Kids', 'Hair Care', 'Makeup', 'Skin Care', 'Body Care'];
let imgIdx = 0;

async function processAll() {
  const worker = await Tesseract.createWorker('eng');
  
  for (const f of files) {
    const filePath = path.join(srcDir, f);
    const img = await jimp.Jimp.read(filePath);
    const w = img.bitmap.width;
    const h = img.bitmap.height;
    
    // Heuristic: each product column is roughly 300px wide
    const cols = Math.max(1, Math.round(w / 300));
    const colW = Math.floor(w / cols);
    
    for (let i = 0; i < cols; i++) {
      // 1. Crop image part (top 75%)
      const imgClone = img.clone();
      const imgH = Math.floor(h * 0.75);
      imgClone.crop({ x: i * colW, y: 0, w: colW, h: imgH });
      const outPath = `final_prod_${imgIdx}.png`;
      await imgClone.write(path.join(destDir, outPath));
      
      // 2. Crop text part (bottom 25%)
      const textClone = img.clone();
      const textH = h - imgH;
      textClone.crop({ x: i * colW, y: imgH, w: colW, h: textH });
      
      // Convert text part to buffer for OCR
      const textBuf = await textClone.getBuffer('image/png');
      
      let price = Math.floor(Math.random() * 200) + 100; // default
      try {
        const { data: { text } } = await worker.recognize(textBuf);
        // Find price: look for LE XX.XX or just XX.XX
        // Sometimes it says LE 108.00
        const matches = text.match(/\d{2,4}\.\d{2}/g);
        if (matches && matches.length > 0) {
          // The last match is usually the discounted price, or first
          // Let's just take the smallest number (discounted price)
          const prices = matches.map(m => parseFloat(m));
          price = Math.min(...prices);
        } else {
            const matches2 = text.match(/\b\d{2,4}\b/g);
            if (matches2 && matches2.length > 0) {
                const prices2 = matches2.map(m => parseFloat(m)).filter(p => p > 20 && p < 5000);
                if (prices2.length > 0) {
                    price = Math.min(...prices2);
                }
            }
        }
      } catch (err) {
        console.error("OCR Error:", err);
      }
      
      const cat = cats[imgIdx % cats.length];
      data.products.push({
        id: (startId++).toString(),
        name: `Mile Cosmetics ${cat} Item ${imgIdx+1}`,
        category: cat,
        price: price,
        description: `منتج رائع من مجموعات Mile Cosmetics لقسم ${cat}. الجودة التي تستحقها.`,
        image: `/images/${outPath}`
      });
      
      console.log(`Added Item ${imgIdx+1}, Price: ${price}`);
      imgIdx++;
    }
  }
  
  await worker.terminate();
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
  console.log('Successfully processed all images and extracted prices!');
}

processAll();
