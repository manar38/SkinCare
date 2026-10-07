const fs = require('fs');
let content = fs.readFileSync('src/views/Navbar.jsx', 'utf8');

const target = `              <li>
                <Link to="/products?cat=Makeup">Make Up</Link>
              </li>`;

const replacement = `              <li>
                <Link to="/products?cat=Makeup">Make Up</Link>
              </li>
              <li>
                <Link to="/products?cat=Hair Care">Hair Care</Link>
              </li>
              <li>
                <Link to="/products?cat=Kids">Kids</Link>
              </li>
              <li>
                <Link to="/products?cat=Skin Care">Skin Care</Link>
              </li>`;

if (content.includes('Hair Care')) {
  console.log("Already updated!");
} else {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/views/Navbar.jsx', content);
  console.log("Updated Navbar!");
}
