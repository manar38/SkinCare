const fs = require('fs');
const jimp = require('jimp');

async function test() {
  const img = await jimp.Jimp.read('C:\\Users\\MSI\\Downloads\\refrance\\Screenshot 2026-09-30 142515.png');
  const w = img.bitmap.width;
  const h = img.bitmap.height;
  console.log('Original:', w, h);
  const cols = Math.max(1, Math.round(w / 300));
  const colW = Math.floor(w / cols);
  console.log('Cols:', cols, 'Col Width:', colW);
  for(let i=0; i<cols; i++) {
    const clone = img.clone();
    
    // We want to discard the text at the bottom.
    // Usually the text takes the bottom 150-200 pixels.
    // Let's crop a square from the top.
    const cropH = Math.min(colW * 1.1, h * 0.7); // Take top 70% or 1.1 ratio, whichever is smaller
    
    clone.crop({x: i * colW, y: 0, w: colW, h: cropH}); 
    await clone.write(`test_crop_${i}.png`);
  }
}
test();
