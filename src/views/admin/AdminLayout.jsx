import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Package, PlusCircle, LayoutDashboard } from "lucide-react";

const AdminLayout = () => {
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = React.useState(
    sessionStorage.getItem("adminLoggedIn") === "true"
  );
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@milecosmetics.com" && password === "admin123") {
      sessionStorage.setItem("adminLoggedIn", "true");
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Invalid email or password");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminLoggedIn");
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="container animate-fade-in" style={{ padding: "6rem 1.5rem", minHeight: "60vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div className="card" style={{ width: "100%", maxWidth: "400px" }}>
          <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>Admin Login</h2>
          {error && <p style={{ color: "red", textAlign: "center", marginBottom: "1rem" }}>{error}</p>}
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Email</label>
              <input type="email" className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@milecosmetics.com" required />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Password</label>
              <input type="password" className="input-field" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="admin123" required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "1rem" }}>Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div
      className="container animate-fade-in"
      style={{ padding: "3rem 1.5rem" }}
    >
      <div className="grid md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="card" style={{ height: "fit-content" }}>
          <div
            className="flex items-center gap-2 justify-between"
            style={{
              marginBottom: "2rem",
              paddingBottom: "1rem",
              borderBottom: "1px solid var(--primary-base)",
            }}
          >
            <div className="flex items-center gap-2">
              <LayoutDashboard color="var(--primary-dark)" />
              <h2 style={{ fontSize: "1.25rem", margin: 0 }}>Admin Panel</h2>
            </div>
          </div>
          <nav className="flex flex-col gap-2">
            <Link
              to="/admin"
              className="flex items-center gap-3"
              style={{
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-md)",
                backgroundColor:
                  location.pathname === "/admin"
                    ? "var(--primary-light)"
                    : "transparent",
                color:
                  location.pathname === "/admin"
                    ? "var(--primary-dark)"
                    : "var(--text-dark)",
                fontWeight: location.pathname === "/admin" ? "600" : "400",
                transition: "var(--transition)",
              }}
            >
              <Package size={18} /> Products List
            </Link>
            <Link
              to="/admin/add"
              className="flex items-center gap-3"
              style={{
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-md)",
                backgroundColor:
                  location.pathname === "/admin/add"
                    ? "var(--primary-light)"
                    : "transparent",
                color:
                  location.pathname === "/admin/add"
                    ? "var(--primary-dark)"
                    : "var(--text-dark)",
                fontWeight: location.pathname === "/admin/add" ? "600" : "400",
                transition: "var(--transition)",
              }}
            >
              <PlusCircle size={18} /> Add Product
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3"
              style={{
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-md)",
                backgroundColor: "transparent",
                color: "var(--danger)",
                fontWeight: "400",
                transition: "var(--transition)",
                border: "none",
                cursor: "pointer",
                textAlign: "left"
              }}
            >
              Logout
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <main className="md:col-span-3">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
