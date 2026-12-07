import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./viewmodels/AuthContext";
import { ProductProvider } from "./viewmodels/ProductContext";
import { CartProvider } from "./viewmodels/CartContext";
import { WishlistProvider } from "./viewmodels/WishlistContext";
import { QuickViewProvider } from "./viewmodels/QuickViewContext";

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);
  return null;
}

// Views
import Navbar from "./views/Navbar";
import Footer from "./views/Footer";
import Home from "./views/Home";
import ProductList from "./views/ProductList";
import ProductDetail from "./views/ProductDetail";
import Cart from "./views/Cart";
import Checkout from "./views/Checkout";
import Wishlist from "./views/Wishlist";
import Bundles from "./views/Bundles";
import About from "./views/About";
import Contact from "./views/Contact";

// Admin Views
import AdminLayout from "./views/admin/AdminLayout";
import ProductManager from "./views/admin/ProductManager";
import AddProduct from "./views/admin/AddProduct";
import EditProduct from "./views/admin/EditProduct";
import OrderManager from "./views/admin/OrderManager";

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <WishlistProvider>
            <Router>
              <QuickViewProvider>
                <ScrollToTop />
                <div className="flex flex-col" style={{ minHeight: "100vh" }}>
                  <Navbar />
                  <main style={{ flex: 1 }}>
                    <Routes>
                      {/* Storefront Routes */}
                      <Route path="/" element={<Home />} />
                      <Route path="/products" element={<ProductList />} />
                      <Route path="/product/:id" element={<ProductDetail />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/checkout" element={<Checkout />} />
                      <Route path="/wishlist" element={<Wishlist />} />
                      <Route path="/bundles" element={<Bundles />} />
                      <Route path="/routines" element={<Bundles />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />

                      {/* Admin Routes */}
                      <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<ProductManager />} />
                        <Route path="add" element={<AddProduct />} />
                        <Route path="edit/:id" element={<EditProduct />} />
                        <Route path="orders" element={<OrderManager />} />
                      </Route>
                    </Routes>
                  </main>
                  <Footer />
                </div>
              </QuickViewProvider>
            </Router>
          </WishlistProvider>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
