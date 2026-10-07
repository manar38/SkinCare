const jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\MSI\\Downloads\\refrance';
const destDir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

async function processImages() {
  try {
    // 1. Process 1920x1080 Eva screenshots
    const evaImages = ['Screenshot (200).png', 'Screenshot (201).png', 'Screenshot (202).png'];
    for (let i = 0; i < evaImages.length; i++) {
      const file = path.join(srcDir, evaImages[i]);
      if (fs.existsSync(file)) {
        const image = await jimp.Jimp.read(file);
        // Crop: x, y, w, h
        image.crop({x:1000, y:250, w:700, h:750});
        await image.write(path.join(destDir, `eva${i+1}.png`));
        console.log(`Cropped ${evaImages[i]} to eva${i+1}.png`);
      }
    }

    // 2. Process Clary Grid (134115.png - 5 products)
    const claryFile = path.join(srcDir, 'Screenshot 2026-09-30 134115.png');
    if (fs.existsSync(claryFile)) {
      const claryImage = await jimp.Jimp.read(claryFile);
      const w = Math.floor(claryImage.bitmap.width / 5);
      const h = claryImage.bitmap.height;
      for (let i = 0; i < 5; i++) {
        const clone = claryImage.clone();
        clone.crop({x: i * w, y: 0, w, h});
        await clone.write(path.join(destDir, `clary${i+1}.png`));
        console.log(`Cropped Clary product ${i+1}`);
      }
    }

    // 3. Process Dermedic Grid (134145.png - 3 products)
    const dermFile = path.join(srcDir, 'Screenshot 2026-09-30 134145.png');
    if (fs.existsSync(dermFile)) {
      const dermImage = await jimp.Jimp.read(dermFile);
      const w = Math.floor(dermImage.bitmap.width / 3);
      const h = dermImage.bitmap.height;
      for (let i = 0; i < 3; i++) {
        const clone = dermImage.clone();
        clone.crop({x: i * w, y: 0, w, h});
        await clone.write(path.join(destDir, `dermedic${i+1}.png`));
        console.log(`Cropped Dermedic product ${i+1}`);
      }
    }

    // 4. Process single snips (134028, 134311, 134406)
    const snips = [
      { name: 'Screenshot 2026-09-30 134028.png', out: 'seropipe.png' },
      { name: 'Screenshot 2026-09-30 134311.png', out: 'snip2.png' },
      { name: 'Screenshot 2026-09-30 134406.png', out: 'snip3.png' }
    ];
    for (const snip of snips) {
      const file = path.join(srcDir, snip.name);
      if (fs.existsSync(file)) {
        const image = await jimp.Jimp.read(file);
        await image.write(path.join(destDir, snip.out));
        console.log(`Copied ${snip.name} to ${snip.out}`);
      }
    }

    console.log("Image processing complete!");
  } catch (err) {
    console.error("Error processing images:", err);
  }
}

processImages();
