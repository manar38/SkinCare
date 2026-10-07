const fs = require('fs');
const jimp = require('jimp');

const file = './public/products.json';
let data = JSON.parse(fs.readFileSync(file, 'utf8'));

async function dedupe() {
  let products = data.products.filter(p => p.image && p.image.startsWith('/images/final_prod_v2_'));
  let keepIds = new Set();
  let dropIds = new Set();
  let phashes = [];
  
  for (let p of products) {
    const imgPath = './public' + p.image;
    if (fs.existsSync(imgPath)) {
      try {
        const img = await jimp.Jimp.read(imgPath);
        const hash = img.hash(); // Base64 perceptual hash
        
        let isDup = false;
        for (let h of phashes) {
          const dist = jimp.distance(hash, h);
          // distance is 0 to 1. If < 0.15, they are very similar!
          if (dist < 0.15) {
            isDup = true;
            break;
          }
        }
        
        if (isDup) {
          dropIds.add(p.id);
          console.log(`Duplicate found: ${p.name} (${p.id})`);
        } else {
          keepIds.add(p.id);
          phashes.push(hash);
        }
      } catch (err) {
        console.error("Error reading image:", p.id);
      }
    }
  }
  
  data.products = data.products.filter(p => !dropIds.has(p.id));
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
  console.log('Removed ' + dropIds.size + ' visual duplicates.');
}
dedupe();
