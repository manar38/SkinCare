import React, { useState, useEffect } from "react";
import { collection, getDocs, doc, updateDoc, orderBy, query } from "firebase/firestore";
import { db } from "../../config/firebase";
import { ShoppingBag, Phone, MapPin, Clock, Package } from "lucide-react";

const STATUS_OPTIONS = ["جديد", "قيد التجهيز", "تم الشحن", "مكتمل"];

const STATUS_COLORS = {
  "جديد": { bg: "rgba(128, 0, 32, 0.1)", color: "var(--burgundy-700)" },
  "قيد التجهيز": { bg: "rgba(217, 119, 6, 0.12)", color: "#b45309" },
  "تم الشحن": { bg: "rgba(37, 99, 235, 0.12)", color: "#1d4ed8" },
  "مكتمل": { bg: "rgba(22, 163, 74, 0.12)", color: "#15803d" },
};

const OrderManager = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    let localOrders = [];
    try {
      const raw = localStorage.getItem("milecosmo_orders");
      localOrders = raw ? JSON.parse(raw) : [];
    } catch {
      localOrders = [];
    }

    let firestoreOrders = [];
    try {
      const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      firestoreOrders = snap.docs.map((d) => ({ firestoreId: d.id, ...d.data() }));
    } catch {
      // Fallback to localOrders if Firestore orders aren't accessible
    }

    const mergedMap = new Map();
    [...firestoreOrders, ...localOrders].forEach((ord) => {
      if (ord && ord.id && !mergedMap.has(ord.id)) {
        mergedMap.set(ord.id, ord);
      }
    });

    const sorted = [...mergedMap.values()].sort(
      (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );
    setOrders(sorted);
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (order, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: newStatus } : o))
    );

    try {
      const raw = localStorage.getItem("milecosmo_orders");
      const localOrders = raw ? JSON.parse(raw) : [];
      const updatedLocal = localOrders.map((o) =>
        o.id === order.id ? { ...o, status: newStatus } : o
      );
      localStorage.setItem("milecosmo_orders", JSON.stringify(updatedLocal));
    } catch {}

    if (order.firestoreId) {
      try {
        await updateDoc(doc(db, "orders", order.firestoreId), { status: newStatus });
      } catch {}
    }
  };

  const newOrdersCount = orders.filter((o) => o.status === "جديد").length;

  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      <div
        className="flex justify-between items-center"
        style={{
          marginBottom: "1.5rem",
          paddingBottom: "0.75rem",
          borderBottom: "1px solid var(--border)",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}
      >
        <div className="flex items-center gap-2">
          <ShoppingBag size={22} color="var(--primary-dark)" />
          <h1 style={{ fontSize: "1.4rem", margin: 0 }}>
            الطلبات الواردة ({orders.length})
          </h1>
          {newOrdersCount > 0 && (
            <span
              style={{
                backgroundColor: "var(--burgundy-700)",
                color: "#fff",
                fontSize: "0.78rem",
                fontWeight: 700,
                padding: "0.2rem 0.6rem",
                borderRadius: "999px",
              }}
            >
              {newOrdersCount} طلب جديد
            </span>
          )}
        </div>
        <button type="button" onClick={loadOrders} className="btn btn-outline">
          تحديث القائمة
        </button>
      </div>

      {loading ? (
        <p style={{ color: "var(--text-body)", padding: "2rem 0", textAlign: "center" }}>
          جاري تحميل الطلبات...
        </p>
      ) : orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--text-body)" }}>
          <Package size={40} style={{ margin: "0 auto 0.75rem", opacity: 0.4 }} />
          <p>لا توجد طلبات مسجلة حتى الآن.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => {
            const st = STATUS_COLORS[order.status] || STATUS_COLORS["جديد"];
            return (
              <div
                key={order.id}
                style={{
                  border: "1px solid var(--border-light)",
                  borderRadius: "var(--radius-md)",
                  padding: "1.25rem",
                  backgroundColor: "var(--beige-50)",
                }}
              >
                <div
                  className="flex justify-between items-start"
                  style={{ flexWrap: "wrap", gap: "0.75rem", marginBottom: "1rem" }}
                >
                  <div>
                    <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
                      <strong style={{ fontSize: "1.05rem" }}>#{order.id}</strong>
                      <span
                        style={{
                          backgroundColor: st.bg,
                          color: st.color,
                          padding: "0.15rem 0.6rem",
                          borderRadius: "999px",
                          fontSize: "0.78rem",
                          fontWeight: 700,
                        }}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p
                      className="flex items-center gap-1.5"
                      style={{ fontSize: "0.82rem", color: "var(--text-body)", marginTop: "0.25rem" }}
                    >
                      <Clock size={13} />
                      {order.createdAt ? new Date(order.createdAt).toLocaleString("ar-EG") : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={order.status || "جديد"}
                      onChange={(e) => handleStatusChange(order, e.target.value)}
                      className="input-field"
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.85rem", width: "auto" }}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <strong style={{ fontSize: "1.1rem", color: "var(--primary-dark)" }}>
                      {order.total} ج.م
                    </strong>
                  </div>
                </div>

                {/* Customer Info */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "0.5rem",
                    padding: "0.75rem",
                    backgroundColor: "#fff",
                    borderRadius: "var(--radius-md)",
                    marginBottom: "0.85rem",
                    fontSize: "0.88rem",
                  }}
                >
                  <div>
                    <strong>العميل:</strong> {order.customerName}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone size={14} /> <span>{order.phone}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />{" "}
                    <span>
                      {order.address} - {order.city} ({order.governorate})
                    </span>
                  </div>
                  {order.notes && (
                    <div>
                      <strong>ملاحظات:</strong> {order.notes}
                    </div>
                  )}
                </div>

                {/* Items with selected Fragrance/Variant */}
                <div className="flex flex-col gap-2">
                  {(order.items || []).map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="flex justify-between items-center"
                      style={{
                        padding: "0.5rem 0.75rem",
                        backgroundColor: "#fff",
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid var(--border-light)",
                        fontSize: "0.9rem",
                      }}
                    >
                      <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 600 }}>{item.name}</span>
                        {item.variant && (
                          <span
                            style={{
                              backgroundColor: "rgba(128, 0, 32, 0.1)",
                              color: "var(--burgundy-700)",
                              padding: "0.15rem 0.55rem",
                              borderRadius: "var(--radius-md)",
                              fontSize: "0.78rem",
                              fontWeight: 700,
                            }}
                          >
                            الرائحة / النوع: {item.variant}
                          </span>
                        )}
                      </div>
                      <span style={{ whiteSpace: "nowrap", fontWeight: 600 }}>
                        {item.quantity} × {item.price} ج.م
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrderManager;
