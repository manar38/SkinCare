import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  Package,
  PlusCircle,
  LayoutDashboard,
  Database,
  CheckCircle2,
  Loader2,
  Eye,
  EyeOff,
  LogOut,
  Image as ImageIcon,
  Shield,
  ShoppingBag,
} from "lucide-react";
import { ProductModel } from "../../models/ProductModel";
import SEO from "../components/SEO";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../../config/firebase";

const AdminLayout = () => {
  const location = useLocation();

  const [role, setRole] = React.useState(null); // 'admin' | 'sub_admin' | null
  const [authChecking, setAuthChecking] = React.useState(true);
  const [loginLoading, setLoginLoading] = React.useState(false);

  React.useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setRole(null);
        setAuthChecking(false);
        return;
      }
      try {
        const tokenResult = await user.getIdTokenResult();
        const r = tokenResult.claims.role;
        setRole(r === "admin" || r === "sub_admin" ? r : null);
      } catch {
        setRole(null);
      }
      setAuthChecking(false);
    });
    return () => unsub();
  }, []);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showAdminPassword, setShowAdminPassword] = React.useState(false);
  const [error, setError] = React.useState("");
  const [seedStatus, setSeedStatus] = React.useState(null); // null | 'loading' | 'done' | 'error'
  const [seedProgress, setSeedProgress] = React.useState(0);
  const [migrateStatus, setMigrateStatus] = React.useState(null);
  const [migrateProgress, setMigrateProgress] = React.useState({
    current: 0,
    total: 0,
    name: "",
  });

  const handleSeedDatabase = async () => {
    const confirmed = window.confirm(
      "سيتم نقل جميع المنتجات (121) من products.json إلى Firestore.\n\nهل تريد المتابعة؟"
    );
    if (!confirmed) return;

    setSeedStatus("loading");
    setSeedProgress(0);
    try {
      const count = await ProductModel.seedDatabaseFromJSON({
        uploadImages: false,
        onProgress: (pct) => setSeedProgress(pct),
      });
      setSeedStatus("done");
      setTimeout(() => setSeedStatus(null), 4000);
      console.log(`✅ Seeded ${count} products to Firestore`);
    } catch (err) {
      console.error("Seed error:", err);
      setSeedStatus("error");
      setTimeout(() => setSeedStatus(null), 4000);
    }
  };

  const handleMigrateImages = async () => {
    const confirmed = window.confirm(
      "سيتم رفع كل صور المنتجات المحلية على Cloudinary وتحديث Firestore تلقائياً.\n\nالعملية قد تستغرق بضع دقائق.\n\nهل تريد المتابعة؟"
    );
    if (!confirmed) return;

    setMigrateStatus("loading");
    setMigrateProgress({ current: 0, total: 0, name: "" });
    try {
      const result = await ProductModel.migrateImagesToCloudinary(
        (current, total, name) =>
          setMigrateProgress({ current, total, name })
      );
      setMigrateStatus("done");
      setTimeout(() => setMigrateStatus(null), 6000);
      console.log(
        `✅ Migrated ${result.migrated}/${result.total} images to Cloudinary`
      );
    } catch (err) {
      console.error("Migrate error:", err);
      setMigrateStatus("error");
      setTimeout(() => setMigrateStatus(null), 4000);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoginLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
      const tokenResult = await cred.user.getIdTokenResult(true);
      const userRole = tokenResult.claims.role;
      if (userRole !== "admin" && userRole !== "sub_admin") {
        await signOut(auth);
        setError("هذا الحساب ليس لديه صلاحية دخول لوحة التحكم");
        return;
      }
      setRole(userRole);
      setPassword("");
    } catch (err) {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setRole(null);
  };

  if (authChecking) {
    return (
      <div className="container" style={{ padding: "6rem 1.5rem", textAlign: "center" }}>
        <SEO title="لوحة التحكم" noindex={true} />
        <Loader2 size={28} style={{ animation: "spin 1s linear infinite" }} />
      </div>
    );
  }

  const isLoggedIn = role === "admin" || role === "sub_admin";
  const isFullAdmin = role === "admin";

  // ========== Login Screen ==========
  if (!isLoggedIn) {
    return (
      <div
        className="container animate-fade-in"
        style={{
          padding: "5rem 1.5rem",
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <SEO title="تسجيل دخول الأدمن" noindex={true} />

        <div
          className="card"
          style={{
            width: "100%",
            maxWidth: "420px",
            padding: "2.5rem 2rem",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                backgroundColor: "var(--primary-light)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1rem",
              }}
            >
              <Shield size={26} color="var(--primary-dark)" />
            </div>
            <h2 style={{ margin: 0, fontSize: "1.5rem" }}>لوحة التحكم</h2>
            <p
              style={{
                color: "var(--text-body)",
                fontSize: "0.9rem",
                marginTop: "0.4rem",
              }}
            >
              سجّل الدخول لإدارة المنتجات
            </p>
          </div>

          {error && (
            <div
              style={{
                backgroundColor: "rgba(220, 38, 38, 0.08)",
                color: "#dc2626",
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-md)",
                marginBottom: "1.25rem",
                fontSize: "0.9rem",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          <form
            onSubmit={handleLogin}
            style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.4rem",
                  fontWeight: 500,
                  fontSize: "0.9rem",
                }}
              >
                البريد الإلكتروني
              </label>
              <input
                type="email"
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@milecosmo.com"
                required
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.4rem",
                  fontWeight: 500,
                  fontSize: "0.9rem",
                }}
              >
                كلمة المرور
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showAdminPassword ? "text" : "password"}
                  className="input-field"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{ paddingRight: "2.75rem" }}
                />
                <button
                  type="button"
                  onClick={() => setShowAdminPassword(!showAdminPassword)}
                  style={{
                    position: "absolute",
                    right: "0.75rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: showAdminPassword
                      ? "var(--primary-dark)"
                      : "var(--text-muted)",
                    padding: "0.25rem",
                    display: "flex",
                    alignItems: "center",
                  }}
                  aria-label={
                    showAdminPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                  }
                >
                  {showAdminPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loginLoading}
              style={{ width: "100%", padding: "0.95rem", marginTop: "0.5rem" }}
            >
              {loginLoading ? "جاري التحقق..." : "تسجيل الدخول"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ========== Admin Dashboard Layout ==========
  return (
    <div
      className="container animate-fade-in"
      style={{ padding: "2.5rem 1.5rem 4rem" }}
    >
      <SEO title="لوحة التحكم" noindex={true} />

      <div className="grid md:grid-cols-4 gap-8">
        {/* ========== Sidebar ========== */}
        <aside className="card" style={{ height: "fit-content" }}>
          {/* Header */}
          <div
            style={{
              marginBottom: "1.75rem",
              paddingBottom: "1.1rem",
              borderBottom: "1px solid var(--border-light)",
            }}
          >
            <div className="flex items-center gap-2">
              <LayoutDashboard size={20} color="var(--primary-dark)" />
              <h2 style={{ fontSize: "1.15rem", margin: 0 }}>لوحة التحكم</h2>
            </div>
            <span
              style={{
                display: "inline-block",
                marginTop: "0.5rem",
                fontSize: "0.72rem",
                fontWeight: 700,
                padding: "0.15rem 0.6rem",
                borderRadius: "999px",
                backgroundColor: isFullAdmin ? "var(--burgundy-700)" : "var(--beige-200)",
                color: isFullAdmin ? "#fff" : "var(--burgundy-900)",
              }}
            >
              {isFullAdmin ? "Admin — صلاحيات كاملة" : "Sub Admin — تعديل المنتجات"}
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-1.5">
            <Link
              to="/admin"
              className="flex items-center gap-3"
              style={{
                padding: "0.7rem 1rem",
                borderRadius: "var(--radius-md)",
                backgroundColor:
                  location.pathname === "/admin"
                    ? "var(--primary-light)"
                    : "transparent",
                color:
                  location.pathname === "/admin"
                    ? "var(--primary-dark)"
                    : "var(--text-dark)",
                fontWeight: location.pathname === "/admin" ? 600 : 400,
                transition: "var(--transition)",
                fontSize: "0.95rem",
              }}
            >
              <Package size={18} />
              قائمة المنتجات
            </Link>

            <Link
              to="/admin/add"
              className="flex items-center gap-3"
              style={{
                padding: "0.7rem 1rem",
                borderRadius: "var(--radius-md)",
                backgroundColor:
                  location.pathname === "/admin/add"
                    ? "var(--primary-light)"
                    : "transparent",
                color:
                  location.pathname === "/admin/add"
                    ? "var(--primary-dark)"
                    : "var(--text-dark)",
                fontWeight: location.pathname === "/admin/add" ? 600 : 400,
                transition: "var(--transition)",
                fontSize: "0.95rem",
              }}
            >
              <PlusCircle size={18} />
              إضافة منتج
            </Link>

            {isFullAdmin && (
            <Link
              to="/admin/orders"
              className="flex items-center justify-between"
              style={{
                padding: "0.7rem 1rem",
                borderRadius: "var(--radius-md)",
                backgroundColor:
                  location.pathname === "/admin/orders"
                    ? "var(--primary-light)"
                    : "transparent",
                color:
                  location.pathname === "/admin/orders"
                    ? "var(--primary-dark)"
                    : "var(--text-dark)",
                fontWeight: location.pathname === "/admin/orders" ? 600 : 400,
                transition: "var(--transition)",
                fontSize: "0.95rem",
              }}
            >
              <span className="flex items-center gap-3">
                <ShoppingBag size={18} />
                الطلبات الواردة
              </span>
              {(() => {
                try {
                  const raw = localStorage.getItem("milecosmo_orders");
                  const list = raw ? JSON.parse(raw) : [];
                  const count = list.filter((o) => o.status === "جديد").length;
                  return count > 0 ? (
                    <span
                      style={{
                        backgroundColor: "var(--burgundy-700)",
                        color: "#fff",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        padding: "0.1rem 0.5rem",
                        borderRadius: "999px",
                      }}
                    >
                      {count}
                    </span>
                  ) : null;
                } catch {
                  return null;
                }
              })()}
            </Link>
            )}

            {/* Database Tools (Admin only) */}
            {isFullAdmin && (
            <div
              style={{
                marginTop: "1.5rem",
                paddingTop: "1.25rem",
                borderTop: "1px solid var(--border-light)",
              }}
            >
              <p
                style={{
                  fontSize: "0.7rem",
                  color: "var(--text-muted)",
                  marginBottom: "0.65rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  fontWeight: 600,
                }}
              >
                أدوات قاعدة البيانات
              </p>

              {/* Seed Button */}
              <button
                onClick={handleSeedDatabase}
                disabled={seedStatus === "loading" || migrateStatus === "loading"}
                className="flex items-center gap-2.5"
                style={{
                  width: "100%",
                  padding: "0.7rem 1rem",
                  borderRadius: "var(--radius-md)",
                  backgroundColor:
                    seedStatus === "done"
                      ? "var(--beige-200)"
                      : seedStatus === "error"
                      ? "rgba(220, 38, 38, 0.08)"
                      : "var(--primary-light)",
                  color:
                    seedStatus === "done"
                      ? "var(--burgundy-900)"
                      : seedStatus === "error"
                      ? "#dc2626"
                      : "var(--primary-dark)",
                  fontWeight: 500,
                  border: "none",
                  cursor:
                    seedStatus === "loading" || migrateStatus === "loading"
                      ? "not-allowed"
                      : "pointer",
                  textAlign: "left",
                  fontSize: "0.875rem",
                  marginBottom: "0.4rem",
                }}
              >
                {seedStatus === "loading" ? (
                  <>
                    <Loader2
                      size={16}
                      style={{ animation: "spin 1s linear infinite" }}
                    />
                    جاري النقل... {seedProgress}%
                  </>
                ) : seedStatus === "done" ? (
                  <>
                    <CheckCircle2 size={16} /> تم بنجاح
                  </>
                ) : seedStatus === "error" ? (
                  <>
                    <Database size={16} /> حدث خطأ
                  </>
                ) : (
                  <>
                    <Database size={16} /> نقل المنتجات لـ Firestore
                  </>
                )}
              </button>

              {/* Migrate Images Button */}
              <button
                onClick={handleMigrateImages}
                disabled={
                  migrateStatus === "loading" || seedStatus === "loading"
                }
                className="flex items-center gap-2.5"
                style={{
                  width: "100%",
                  padding: "0.7rem 1rem",
                  borderRadius: "var(--radius-md)",
                  backgroundColor:
                    migrateStatus === "done"
                      ? "var(--beige-200)"
                      : migrateStatus === "error"
                      ? "rgba(220, 38, 38, 0.08)"
                      : "var(--beige-100)",
                  color:
                    migrateStatus === "done"
                      ? "var(--burgundy-900)"
                      : migrateStatus === "error"
                      ? "#dc2626"
                      : "var(--burgundy-800)",
                  fontWeight: 500,
                  border: "none",
                  cursor:
                    migrateStatus === "loading" || seedStatus === "loading"
                      ? "not-allowed"
                      : "pointer",
                  textAlign: "left",
                  fontSize: "0.875rem",
                }}
              >
                {migrateStatus === "loading" ? (
                  <>
                    <Loader2
                      size={16}
                      style={{ animation: "spin 1s linear infinite" }}
                    />
                    {migrateProgress.current}/{migrateProgress.total}
                  </>
                ) : migrateStatus === "done" ? (
                  <>
                    <CheckCircle2 size={16} /> تمت المهاجرة
                  </>
                ) : migrateStatus === "error" ? (
                  <>
                    <ImageIcon size={16} /> حدث خطأ
                  </>
                ) : (
                  <>
                    <ImageIcon size={16} /> رفع الصور على Cloudinary
                  </>
                )}
              </button>

              {migrateStatus === "loading" && migrateProgress.name && (
                <p
                  style={{
                    fontSize: "0.7rem",
                    color: "var(--burgundy-700)",
                    marginTop: "0.35rem",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {migrateProgress.name}
                </p>
              )}
            </div>
            )}

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2.5"
              style={{
                marginTop: "1.75rem",
                padding: "0.7rem 1rem",
                borderRadius: "var(--radius-md)",
                backgroundColor: "transparent",
                color: "#dc2626",
                fontWeight: 500,
                border: "1px solid rgba(220, 38, 38, 0.2)",
                cursor: "pointer",
                textAlign: "left",
                fontSize: "0.9rem",
                width: "100%",
              }}
            >
              <LogOut size={17} />
              تسجيل الخروج
            </button>
          </nav>
        </aside>

        {/* ========== Main Content ========== */}
        <main className="md:col-span-3">
          {!isFullAdmin && location.pathname.startsWith("/admin/orders") ? (
            <div className="card" style={{ padding: "2rem", textAlign: "center" }}>
              <Shield size={28} color="var(--primary-dark)" />
              <h3 style={{ marginTop: "0.75rem" }}>غير مصرح</h3>
              <p style={{ color: "var(--text-body)" }}>
                هذه الصفحة متاحة للأدمن الرئيسي فقط.
              </p>
            </div>
          ) : (
            <Outlet context={{ role, isFullAdmin }} />
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;