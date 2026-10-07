const fs = require('fs');

let listCode = fs.readFileSync('src/views/ProductList.jsx', 'utf8');
listCode = listCode.replace(/<div key=\{product\.id\} className=\"product-card\">/g, '<Link to={`/product/${product.id}`} key={product.id} className=\"product-card\" style={{display: \"flex\", flexDirection: \"column\", height: \"100%\"}}>');
listCode = listCode.replace(/<\/div>\s*\)\)\}\s*<\/div>/g, '</Link>\n          ))}\n        </div>');
listCode = listCode.replace(/<Link\s+to=\{`\/product\/\$\{product\.id\}`\}\s+className=\"btn btn-outline\"[\s\S]*?>\s*Details\s*<\/Link>/g, '<span className=\"btn btn-outline\" style={{ padding: \"0.4rem 0.8rem\", fontSize: \"0.875rem\" }}>Details</span>');
fs.writeFileSync('src/views/ProductList.jsx', listCode);

let homeCode = fs.readFileSync('src/views/Home.jsx', 'utf8');
homeCode = homeCode.replace(/<div key=\{product\.id\} className=\"product-card\">/g, '<Link to={`/product/${product.id}`} key={product.id} className=\"product-card\" style={{display: \"flex\", flexDirection: \"column\", height: \"100%\"}}>');
homeCode = homeCode.replace(/<\/div>\s*\)\)\}\s*<\/div>/g, '</Link>\n            ))}\n          </div>');
homeCode = homeCode.replace(/<button className=\"product-add-btn\"/g, '<button className=\"product-add-btn\" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}');
fs.writeFileSync('src/views/Home.jsx', homeCode);

console.log("Card clickability updated!");
