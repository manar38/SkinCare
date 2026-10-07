const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\MSI\\Downloads\\refrance';
const destDir = path.join(__dirname, 'public', 'images');
const file = './public/products.json';
let data = JSON.parse(fs.readFileSync(file, 'utf8'));

const files = fs.readdirSync(srcDir).filter(f => f.startsWith('Screenshot 2026-09-30 14'));

let startId = 100;
let cats = ['Kids', 'Hair Care', 'Makeup', 'Skin Care', 'Body Care'];

files.forEach((f, i) => {
  const destPath = path.join(destDir, `new_snip_${i}.png`);
  fs.copyFileSync(path.join(srcDir, f), destPath);
  
  const cat = cats[i % cats.length];
  
  data.products.push({
    id: (startId++).toString(),
    name: `Mile Cosmetics ${cat} Bundle ${i+1}`,
    category: cat,
    price: Math.floor(Math.random() * 300) + 150,
    description: `مجموعة مميزة من Mile Cosmetics لقسم ${cat} لتلبية احتياجاتك بعناية فائقة.`,
    image: `/images/new_snip_${i}.png`
  });
});

fs.writeFileSync(file, JSON.stringify(data, null, 2));
console.log('Added ' + files.length + ' new products from the recent snips!');
