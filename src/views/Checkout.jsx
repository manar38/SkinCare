import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { CartContext } from "../viewmodels/CartContext";
import { getResponsiveImageProps } from "../services/storageService";
import SEO from "./components/SEO";
import {
  CheckCircle,
  Banknote,
  Tag,
  Percent,
  Sparkles,
  X,
  AlertCircle,
  Check,
  Truck,
  MapPin,
  Phone,
  User,
} from "lucide-react";

const Checkout = () => {
  const {
    cartTotal,
    clearCart,
    cart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
    finalTotal,
    availableCoupons,
  } = useContext(CartContext);

  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState(null);
  const [orderSummarySnapshot, setOrderSummarySnapshot] = useState(null);

  const handleApplyCoupon = (overrideCode = null) => {
    const code = (overrideCode || couponInput).trim();
    if (!code) {
      setCouponFeedback({
        isError: true,
        text: "يرجى كتابة كود الخصم أولاً",
      });
      return;
    }

    const res = applyCoupon(code);
    if (res.success) {
      setCouponFeedback({
        isError: false,
        text: res.message,
      });
      setCouponInput("");
    } else {
      setCouponFeedback({
        isError: true,
        text: res.message,
      });
    }
  };

  const handleQuickApply = (code) => {
    setCouponInput(code);
    handleApplyCoupon(code);
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponFeedback(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.target;
    const fd = new FormData(formEl);

    // Honeypot anti-spam check
    if ((fd.get("website") || "").toString().trim() !== "") {
      return;
    }

    // Rate-limit: 30s cooldown between orders
    try {
      const lastOrderTs = Number(localStorage.getItem("milecosmo_last_order_ts") || 0);
      if (Date.now() - lastOrderTs < 30000) {
        alert("يرجى الانتظار 30 ثانية قبل إرسال طلب جديد.");
        return;
      }
    } catch {}

    const phoneVal = (fd.get("phone") || "").toString().trim();
    if (!/^01[0125][0-9]{8}$/.test(phoneVal)) {
      alert("يرجى إدخال رقم هاتف مصري صحيح مكون من 11 رقم (يبدأ بـ 010 أو 011 أو 012 أو 015).");
      return;
    }

    setIsSubmitting(true);

    const firstName = (fd.get("firstName") || "").toString().trim().slice(0, 60);
    const lastName = (fd.get("lastName") || "").toString().trim().slice(0, 60);
    const newOrder = {
      id: "ORD-" + Date.now().toString().slice(-6),
      customerName: `${firstName} ${lastName}`.trim(),
      phone: phoneVal,
      address: (fd.get("address") || "").toString().trim().slice(0, 250),
      city: (fd.get("city") || "").toString().trim().slice(0, 80),
      governorate: (fd.get("governorate") || "").toString().trim().slice(0, 80),
      notes: (fd.get("notes") || "").toString().trim().slice(0, 300),
      items: cart.map((i) => ({
        id: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        variant: i.variant || null,
        image: i.product.image || "",
      })),
      subtotal: cartTotal,
      discount: discountAmount,
      total: finalTotal,
      coupon: appliedCoupon ? appliedCoupon.code : null,
      status: "جديد",
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem("milecosmo_last_order_ts", String(Date.now()));
      const existingRaw = localStorage.getItem("milecosmo_orders");
      const existingOrders = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem("milecosmo_orders", JSON.stringify([newOrder, ...existingOrders]));
    } catch {}

    try {
      await addDoc(collection(db, "orders"), newOrder);
    } catch {}

    // Snapshot order details before clearing cart
    setOrderSummarySnapshot({
      orderId: newOrder.id,
      customerName: newOrder.customerName,
      phone: newOrder.phone,
      items: newOrder.items,
      itemCount: cart.reduce((c, i) => c + i.quantity, 0),
      subtotal: cartTotal,
      discount: discountAmount,
      total: finalTotal,
      coupon: appliedCoupon ? appliedCoupon.code : null,
    });

    setTimeout(() => {
      clearCart();
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  if (cart.length === 0 && !isSuccess) {
    navigate("/cart");
    return null;
  }

  // ========== Success Screen ==========
  if (isSuccess) {
    return (
      <div
        className="container animate-fade-in"
        style={{ padding: "5rem 1.5rem", textAlign: "center" }}
      >
        <SEO title="تم تأكيد الطلب" noindex={true} />

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "110px",
            height: "110px",
            backgroundColor: "var(--primary-light)",
            borderRadius: "50%",
            marginBottom: "1.75rem",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <CheckCircle size={56} color="var(--primary-dark)" />
        </div>

        <h1 style={{ marginBottom: "0.75rem", fontSize: "2.1rem" }}>
          تم تأكيد طلبك بنجاح!
        </h1>
        {orderSummarySnapshot?.orderId && (
          <div
            style={{
              display: "inline-block",
              backgroundColor: "var(--beige-100)",
              border: "1px solid var(--border-light)",
              padding: "0.5rem 1.25rem",
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "1.05rem",
              color: "var(--burgundy-800)",
              marginBottom: "1rem",
              direction: "ltr",
            }}
          >
            رقم الطلب: {orderSummarySnapshot.orderId}
          </div>
        )}
        <p
          style={{
            color: "var(--text-body)",
            marginBottom: "2rem",
            fontSize: "1.1rem",
            maxWidth: "520px",
            marginInline: "auto",
            lineHeight: 1.7,
          }}
        >
          شكراً لتسوقك من Mile Cosmo.
          <br />
          استلمنا طلبك وهنتواصل معاكي قريب لتأكيد موعد التوصيل.
        </p>

        {orderSummarySnapshot && (
          <div style={{ marginBottom: "1.5rem" }}>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `مرحباً، أود تأكيد طلبي رقم ${orderSummarySnapshot.orderId}\nالاسم: ${orderSummarySnapshot.customerName}\nالهاتف: ${orderSummarySnapshot.phone}\nالإجمالي: ${orderSummarySnapshot.total} ج.م`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{
                backgroundColor: "#25D366",
                borderColor: "#25D366",
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.85rem 1.75rem",
                borderRadius: "var(--radius-md)",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              إرسال تأكيد الطلب عبر واتساب
            </a>
          </div>
        )}

        {orderSummarySnapshot && (
          <div
            className="card"
            style={{
              maxWidth: "440px",
              margin: "0 auto 2.5rem auto",
              backgroundColor: "var(--primary-light)",
              border: "1px solid var(--primary-base)",
              textAlign: "left",
              padding: "1.5rem 1.75rem",
            }}
          >
            <h3
              style={{
                fontSize: "1.1rem",
                marginBottom: "1.15rem",
                color: "var(--text-dark)",
                textAlign: "center",
              }}
            >
              ملخص الطلب
            </h3>

            <div
              className="flex justify-between"
              style={{ marginBottom: "0.55rem", color: "var(--text-body)" }}
            >
              <span>عدد المنتجات</span>
              <strong>{orderSummarySnapshot.itemCount}</strong>
            </div>

            {orderSummarySnapshot.coupon && (
              <div
                className="flex justify-between"
                style={{
                  marginBottom: "0.55rem",
                  color: "var(--burgundy-700)",
                  fontWeight: 600,
                }}
              >
                <span>كود الخصم ({orderSummarySnapshot.coupon})</span>
                <span>-{orderSummarySnapshot.discount} ج.م</span>
              </div>
            )}

            <div
              className="flex justify-between"
              style={{ marginBottom: "0.55rem", color: "var(--text-body)" }}
            >
              <span>الشحن</span>
              <span style={{ color: "var(--primary-dark)", fontWeight: 600 }}>
                مجاناً
              </span>
            </div>

            <div
              className="flex justify-between items-center"
              style={{
                borderTop: "1px solid rgba(0,0,0,0.1)",
                paddingTop: "0.85rem",
                marginTop: "0.6rem",
                fontSize: "1.25rem",
                fontWeight: 700,
              }}
            >
              <span>الإجمالي</span>
              <span style={{ color: "var(--text-dark)" }}>
                {orderSummarySnapshot.total} ج.م
              </span>
            </div>
          </div>
        )}

        <button
          onClick={() => navigate("/")}
          className="btn btn-primary"
          style={{ padding: "0.9rem 2.75rem", fontSize: "1.05rem" }}
        >
          العودة للرئيسية
        </button>
      </div>
    );
  }

  // ========== Checkout Form ==========
  return (
    <div
      className="container animate-fade-in"
      style={{ padding: "3rem 1.5rem 6rem" }}
    >
      <SEO title="إتمام الشراء" noindex={true} />

      <h1 style={{ marginBottom: "2rem", fontSize: "2rem" }}>
        إتمام الشراء
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* ========== Left: Shipping Form ========== */}
        <div className="card">
          <h2
            style={{
              marginBottom: "1.5rem",
              fontSize: "1.4rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <MapPin size={22} color="var(--primary-dark)" />
            بيانات التوصيل
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, width: 0 }}
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label>الاسم الأول</label>
                <input
                  type="text"
                  name="firstName"
                  className="input-field"
                  placeholder="مثال: سارة"
                  required
                />
              </div>
              <div className="input-group">
                <label>اسم العائلة</label>
                <input
                  type="text"
                  name="lastName"
                  className="input-field"
                  placeholder="مثال: أحمد"
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>
                <span className="flex items-center gap-1.5">
                  <Phone size={15} /> رقم الهاتف
                </span>
              </label>
              <input
                type="tel"
                name="phone"
                className="input-field"
                placeholder="01xxxxxxxxx"
                required
              />
            </div>

            <div className="input-group">
              <label>عنوان التوصيل بالتفصيل</label>
              <input
                type="text"
                name="address"
                className="input-field"
                placeholder="الشارع، رقم العمارة، الدور، رقم الشقة"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label>المدينة / الحي</label>
                <input
                  type="text"
                  name="city"
                  className="input-field"
                  placeholder="مثال: المعادي، الشيخ زايد"
                  required
                />
              </div>
              <div className="input-group">
                <label>المحافظة</label>
                <select name="governorate" className="input-field" required defaultValue="">
                  <option value="" disabled>
                    اختاري المحافظة
                  </option>
                  <option value="cairo">القاهرة</option>
                  <option value="giza">الجيزة</option>
                  <option value="alex">الإسكندرية</option>
                  <option value="mansoura">الدقهلية (المنصورة)</option>
                  <option value="gharbia">الغربية (طنطا)</option>
                  <option value="sharkia">الشرقية</option>
                  <option value="qalyubia">القليوبية</option>
                  <option value="aswan">أسوان</option>
                  <option value="luxor">الأقصر</option>
                  <option value="other">محافظة أخرى</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label>ملاحظات إضافية (اختياري)</label>
              <textarea
                name="notes"
                className="input-field"
                rows={2}
                placeholder="مثال: الاتصال قبل الوصول، أو أي تفاصيل إضافية للتوصيل"
                style={{ resize: "vertical" }}
              />
            </div>

            {/* Payment Method - COD Only */}
            <div
              style={{
                borderTop: "1px solid var(--border-light)",
                margin: "1.75rem 0 1.25rem",
                paddingTop: "1.5rem",
              }}
            >
              <h3
                style={{
                  marginBottom: "1rem",
                  fontSize: "1.2rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <Banknote size={20} color="var(--primary-dark)" />
                طريقة الدفع
              </h3>

              <div
                style={{
                  padding: "1.1rem 1.25rem",
                  border: "2px solid var(--primary-dark)",
                  borderRadius: "var(--radius-md)",
                  backgroundColor: "var(--primary-light)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.85rem",
                }}
              >
                <Banknote size={24} color="var(--primary-dark)" />
                <div>
                  <div style={{ fontWeight: 600, fontSize: "1rem" }}>
                    الدفع عند الاستلام
                  </div>
                  <div
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-body)",
                      marginTop: "0.15rem",
                    }}
                  >
                    ادفعِ نقداً لما يوصلكِ الطلب
                  </div>
                </div>
              </div>

              <p
                style={{
                  fontSize: "0.8rem",
                  color: "var(--text-body)",
                  marginTop: "0.75rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.35rem",
                }}
              >
                <Truck size={14} />
                الشحن مجاني لجميع المحافظات
              </p>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
              style={{
                width: "100%",
                padding: "1.05rem",
                marginTop: "0.5rem",
                fontSize: "1.1rem",
                fontWeight: 600,
              }}
            >
              {isSubmitting
                ? "جاري تأكيد الطلب..."
                : `تأكيد الطلب • ${finalTotal} ج.م`}
            </button>
          </form>
        </div>

        {/* ========== Right: Order Summary ========== */}
        <div>
          <div
            className="card"
            style={{
              backgroundColor: "var(--primary-light)",
              border: "none",
              position: "sticky",
              top: "1.5rem",
            }}
          >
            <h3 style={{ marginBottom: "1.35rem", fontSize: "1.3rem" }}>
              ملخص الطلب
            </h3>

            {/* Items */}
            <div
              className="flex flex-col gap-3"
              style={{
                marginBottom: "1.35rem",
                maxHeight: "280px",
                overflowY: "auto",
                paddingRight: "0.25rem",
              }}
            >
              {cart.map((item) => (
                <div
                  key={`${item.product.id}::${item.variant || "default"}`}
                  className="flex justify-between items-center"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.75)",
                    padding: "0.65rem 0.8rem",
                    borderRadius: "var(--radius-md)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <img
                      {...getResponsiveImageProps(item.product.image, "thumb")}
                      alt={item.product.name}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: "48px",
                        height: "48px",
                        objectFit: "contain",
                        backgroundColor: "#FFFFFF",
                        padding: "3px",
                        borderRadius: "var(--radius-md)",
                        border: "1px solid var(--border-light)",
                      }}
                    />
                    <div>
                      <p
                        style={{
                          fontWeight: 600,
                          fontSize: "0.9rem",
                          color: "var(--text-dark)",
                          lineHeight: 1.3,
                        }}
                      >
                        {item.product.name}
                      </p>
                      {item.variant && (
                        <p
                          style={{
                            color: "var(--burgundy-700)",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            marginTop: "2px",
                          }}
                        >
                          {item.variant}
                        </p>
                      )}
                      <p
                        style={{
                          color: "var(--text-body)",
                          fontSize: "0.8rem",
                          marginTop: "2px",
                        }}
                      >
                        {item.quantity} × {item.product.price} ج.م
                      </p>
                    </div>
                  </div>
                  <p style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                    {item.product.price * item.quantity} ج.م
                  </p>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div
              style={{
                backgroundColor: "var(--white)",
                borderRadius: "var(--radius-md)",
                padding: "1.2rem",
                marginBottom: "1.35rem",
                border: "1px solid var(--border-light)",
              }}
            >
              <div
                className="flex items-center justify-between"
                style={{ marginBottom: "0.75rem" }}
              >
                <div
                  className="flex items-center gap-2"
                  style={{
                    fontWeight: 600,
                    color: "var(--text-dark)",
                    fontSize: "0.95rem",
                  }}
                >
                  <Tag size={17} color="var(--primary-dark)" />
                  <span>كود الخصم</span>
                </div>
                {appliedCoupon && (
                  <span
                    style={{
                      backgroundColor: "var(--beige-200)",
                      color: "var(--burgundy-800)",
                      padding: "0.2rem 0.55rem",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                    }}
                  >
                    مفعّل ✓
                  </span>
                )}
              </div>

              {!appliedCoupon ? (
                <>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value);
                        setCouponFeedback(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleApplyCoupon();
                        }
                      }}
                      placeholder="أدخلي كود الخصم"
                      className="input-field"
                      style={{
                        flex: 1,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        padding: "0.55rem 0.8rem",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleApplyCoupon()}
                      className="btn btn-primary"
                      style={{
                        padding: "0 1.15rem",
                        fontSize: "0.9rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      تطبيق
                    </button>
                  </div>

                  {couponFeedback && (
                    <div
                      style={{
                        marginTop: "0.55rem",
                        fontSize: "0.85rem",
                        color: couponFeedback.isError
                          ? "var(--danger)"
                          : "var(--burgundy-800)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        fontWeight: 500,
                      }}
                    >
                      {couponFeedback.isError ? (
                        <AlertCircle size={14} />
                      ) : (
                        <Check size={14} />
                      )}
                      <span>{couponFeedback.text}</span>
                    </div>
                  )}

                  {availableCoupons?.length > 0 && (
                    <div style={{ marginTop: "0.85rem" }}>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--text-body)",
                          display: "block",
                          marginBottom: "0.4rem",
                        }}
                      >
                        أكواد متاحة:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {availableCoupons.slice(0, 3).map((coupon) => (
                          <button
                            key={coupon.code}
                            type="button"
                            onClick={() => handleQuickApply(coupon.code)}
                            style={{
                              background: "var(--primary-light)",
                              border: "1px dashed var(--primary-dark)",
                              color: "var(--text-dark)",
                              padding: "0.25rem 0.55rem",
                              borderRadius: "var(--radius-sm)",
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              cursor: "pointer",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.25rem",
                            }}
                          >
                            <Sparkles size={11} />
                            {coupon.code}
                            <span style={{ fontSize: "0.7rem", opacity: 0.85 }}>
                              (
                              {coupon.type === "percent"
                                ? `-${coupon.value}%`
                                : `-${coupon.value}ج`}
                              )
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0.7rem 0.9rem",
                    backgroundColor: "var(--beige-100)",
                    border: "1px solid var(--primary-dark)",
                    borderRadius: "var(--radius-md)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        backgroundColor: "var(--primary-dark)",
                        color: "var(--beige-50)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Percent size={15} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          letterSpacing: "0.03em",
                        }}
                      >
                        {appliedCoupon.code}
                      </div>
                      <div
                        style={{
                          fontSize: "0.78rem",
                          color: "var(--text-body)",
                        }}
                      >
                        {appliedCoupon.label}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    style={{
                      width: "30px",
                      height: "30px",
                      backgroundColor: "transparent",
                      color: "var(--danger)",
                      border: "1px solid var(--burgundy-200)",
                      borderRadius: "50%",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    title="إزالة كود الخصم"
                  >
                    <X size={15} />
                  </button>
                </div>
              )}
            </div>

            {/* Totals */}
            <div
              style={{
                borderTop: "1px solid rgba(0,0,0,0.08)",
                paddingTop: "1rem",
              }}
            >
              <div
                className="flex justify-between"
                style={{
                  marginBottom: "0.55rem",
                  color: "var(--text-body)",
                  fontSize: "0.95rem",
                }}
              >
                <span>المجموع الفرعي</span>
                <span>{cartTotal} ج.م</span>
              </div>

              {appliedCoupon && discountAmount > 0 && (
                <div
                  className="flex justify-between"
                  style={{
                    marginBottom: "0.55rem",
                    color: "var(--burgundy-700)",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                  }}
                >
                  <span className="flex items-center gap-1">
                    <Tag size={14} /> خصم ({appliedCoupon.code})
                  </span>
                  <span>-{discountAmount} ج.م</span>
                </div>
              )}

              <div
                className="flex justify-between"
                style={{
                  marginBottom: "0.85rem",
                  color: "var(--text-body)",
                  fontSize: "0.95rem",
                }}
              >
                <span>الشحن</span>
                <span
                  style={{ color: "var(--primary-dark)", fontWeight: 600 }}
                >
                  مجاناً
                </span>
              </div>

              <div
                style={{
                  borderTop: "1px dashed rgba(0,0,0,0.12)",
                  margin: "0.75rem 0",
                }}
              />

              <div
                className="flex justify-between items-baseline"
                style={{ fontSize: "1.3rem", fontWeight: 700 }}
              >
                <span>الإجمالي</span>
                <div style={{ textAlign: "right" }}>
                  {discountAmount > 0 && (
                    <span
                      style={{
                        textDecoration: "line-through",
                        color: "var(--beige-600)",
                        fontSize: "0.95rem",
                        marginLeft: "0.45rem",
                        fontWeight: 400,
                      }}
                    >
                      {cartTotal} ج.م
                    </span>
                  )}
                  <span style={{ color: "var(--primary-dark)" }}>
                    {finalTotal} ج.م
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;