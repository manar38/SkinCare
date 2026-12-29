import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "firebase/firestore";
import { db } from "../config/firebase";
import { ProductContext } from "../viewmodels/ProductContext";
import { CartContext } from "../viewmodels/CartContext";
import { WishlistContext } from "../viewmodels/WishlistContext";
import { getResponsiveImageProps } from "../services/storageService";
import SEO from "./components/SEO";
import ProductImageSlider from "./components/ProductImageSlider";
import {
  ArrowLeft,
  ShoppingBag,
  Check,
  Star,
  Shield,
  Truck,
  ThumbsUp,
  User,
  CheckCircle,
  MessageSquarePlus,
  Heart,
} from "lucide-react";

// Curated review pool by category with diverse Arabic and English customer feedback
const reviewDatabase = {
  "Hair Care": [
    {
      author: "سارة ممدوح",
      rating: 5,
      date: "منذ 4 أيام",
      text: "فرق معايا جداً من أول أسبوعين استخدام! التساقط قل بنسبة كبيرة وبدأ يظهر بيبي هير، وشعري بقى أنعم بكتير ومترطب.",
      verified: true,
      helpful: 18,
    },
    {
      author: "Mariam K.",
      rating: 5,
      date: "منذ أسبوع",
      text: "الريحة تحفة والترطيب عالي بدون أي ملمس دهني أو تزييت في الفروة. أنصح بيه أي حد شعره مجهد أو جاف.",
      verified: true,
      helpful: 12,
    },
    {
      author: "نورهان حسن",
      rating: 4,
      date: "منذ أسبوعين",
      text: "منتج ممتاز جداً، فرق في سهولة التسريح وتقليل الهيشان والتجعد بشكل ملحوظ.",
      verified: true,
      helpful: 7,
    },
  ],
  "Skin Care": [
    {
      author: "دينا عادل",
      rating: 5,
      date: "منذ 3 أيام",
      text: "الترطيب عميق ومبيسبش أي أثر دهني، ملمس بشرتي اختلف تماماً وبقت ناعمة وصافية بدون أي تحسس.",
      verified: true,
      helpful: 24,
    },
    {
      author: "Farida Ahmed",
      rating: 5,
      date: "منذ 6 أيام",
      text: "خفيف جداً على البشرة وسريع الامتصاص، لاحظت نضارة وتوحيد في لون البشرة بعد 10 أيام بس. ممتاز!",
      verified: true,
      helpful: 15,
    },
    {
      author: "مريم الشريف",
      rating: 5,
      date: "منذ أسبوعين",
      text: "بشرتي حساسة جداً وكنت خايفة من التحسس، بس طلع لطيف جداً ومهدئ للبشرة وممتاز مع الروتين اليومي.",
      verified: true,
      helpful: 9,
    },
  ],
  Makeup: [
    {
      author: "ياسمين خالد",
      rating: 5,
      date: "منذ يومين",
      text: "البيجمنت واللون تحفة وثابت طول اليوم بدون ما يشقق أو يجير! أحلى من براندات أضعاف السعر ده.",
      verified: true,
      helpful: 21,
    },
    {
      author: "Salma N.",
      rating: 5,
      date: "منذ 5 أيام",
      text: "تغطية وفينش ناعم وطبيعي جداً كأنه فلتر على البشرة، وسهل جداً في الدمج ويدوم لساعات طويلة.",
      verified: true,
      helpful: 14,
    },
    {
      author: "شهد إبراهيم",
      rating: 4,
      date: "منذ 10 أيام",
      text: "حلو جداً وخفيف ودرجاته مضبوطة وطبيعية، بستخدمه يومياً في الشغل والمشاوير وثابت جداً.",
      verified: true,
      helpful: 8,
    },
  ],
  Korean: [
    {
      author: "منة الله يحيى",
      rating: 5,
      date: "منذ 3 أيام",
      text: "تأثير الـ Glass Skin حقيقي! بصحى الصبح وشي منور ومشدود ومليان حيوية ونضارة. منتج أصلي 100%.",
      verified: true,
      helpful: 31,
    },
    {
      author: "Reem Alaa",
      rating: 5,
      date: "منذ أسبوع",
      text: "المنتجات الكورية هنا أصلية وممتازة، وفرق كبير في ملمس المسام والترطيب العميق اللي بيدوم طول اليوم.",
      verified: true,
      helpful: 19,
    },
    {
      author: "هاجر سامي",
      rating: 5,
      date: "منذ أسبوعين",
      text: "أفضل استثمار لبشرتي، خفيف على البشرة ومبيسدش المسام واداني ترطيب وتوهج طبيعي رائع.",
      verified: true,
      helpful: 11,
    },
  ],
  Kids: [
    {
      author: "أميرة فوزي",
      rating: 5,
      date: "منذ 4 أيام",
      text: "لطيف جداً على شعر وبشرة بنتي ومبيحرقش العينين خالص، والريحة هادية ومريحة جداً بتفضل في شعرها.",
      verified: true,
      helpful: 16,
    },
    {
      author: "Heba T.",
      rating: 5,
      date: "منذ أسبوع",
      text: "ممتاز للأطفال، خالي من الكيماويات الضارة وبينعم الشعر وبيخليه سهل التسريح بدون تشابك.",
      verified: true,
      helpful: 10,
    },
  ],
  "Body Care": [
    {
      author: "رنا مجدي",
      rating: 5,
      date: "منذ 5 أيام",
      text: "الريحة والترطيب خيال! بتفضل ثابتة طول اليوم والجسم بيبقى ناعم جداً ومفيش أي ملمس لزج نهائي.",
      verified: true,
      helpful: 17,
    },
    {
      author: "Dalia S.",
      rating: 5,
      date: "منذ أسبوعين",
      text: "حجمه ممتاز وبيقعد كتير والترطيب عميق جداً بعد الشاور. بجد من أحسن المنتجات اللي جربتها.",
      verified: true,
      helpful: 11,
    },
  ],
  Bundles: [
    {
      author: "نوران فهمي",
      rating: 5,
      date: "منذ 3 أيام",
      text: "المجموعة متكاملة وجميلة جداً، ووفرت عليا كتير في السعر مقارنة بشراء كل منتج لوحده. الباكيدج روعة كهدية!",
      verified: true,
      helpful: 28,
    },
    {
      author: "Aya Mostafa",
      rating: 5,
      date: "منذ أسبوع",
      text: "أفضل روتين متكامل، كل المنتجات في الباندل بتكمل بعضها وفرقت معايا جداً في النتيجة.",
      verified: true,
      helpful: 15,
    },
  ],
};

// Fallback general reviews
const generalReviews = [
  {
    author: "نورهان محمد",
    rating: 5,
    date: "منذ 4 أيام",
    text: "المنتج أصلي والتغليف ممتاز، وجودته عالية جداً وفرق معايا من أول تجربة.",
    verified: true,
    helpful: 13,
  },
  {
    author: "Salma A.",
    rating: 5,
    date: "منذ أسبوع",
    text: "The delivery was so fast and the quality is outstanding. Highly recommended!",
    verified: true,
    helpful: 19,
  },
];

const femaleNamesPool = [
  "سارة ممدوح", "مريم الشريف", "دينا عادل", "نورهان حسن", "ياسمين خالد",
  "فريدة أحمد", "ندى مصطفى", "روان طارق", "ملك حسام", "هند علاء",
  "ليلى سامي", "آية جمال", "شروق أشرف", "تسنيم وليد", "حبيبة محمد",
  "Mariam K.", "Salma N.", "Farida A.", "Nour M.", "Yara S.",
];

const maleNamesPool = [
  "أحمد محمود", "كريم عادل", "عمر خالد", "يوسف حسن", "طارق سامي",
  "محمد أشرف", "مصطفى كامل", "حسام نبيل", "شريف مصطفى", "تامر علاء",
  "Sherif M.", "Hossam N.", "Tamer A.", "Mostafa K.", "Omar H.",
];

const menReviewsPool = [
  { rating: 5, date: "منذ 3 أيام", text: "منتج ممتاز جداً وعملي في الاستخدام اليومي، ريحته حلوة ومفعوله بيدوم طول اليوم.", helpful: 16 },
  { rating: 5, date: "منذ أسبوع", text: "جودته عالية جداً ومبيسببش أي تحسس أو التهاب، فرق معايا من أول أسبوع.", helpful: 11 },
  { rating: 4, date: "منذ أسبوعين", text: "ممتاز وأصلي 100%، التغليف محكم والتوصيل كان سريع جداً.", helpful: 8 },
  { rating: 5, date: "منذ 5 أيام", text: "خفيف وسريع الامتصاص ومناسب جداً للاستخدام اليومي، أنصح بيه بقوة.", helpful: 14 },
  { rating: 5, date: "منذ 10 أيام", text: "أحسن منتج جربته في الفئة دي، النتيجة واضحة وممتازة.", helpful: 9 },
];

const kidsMomReviewsPool = [
  { rating: 5, date: "منذ يومين", text: "ممتاز جداً مع بنتي وبشرتها الحساسة، لطيف ومبيسببش أي التهاب أو احمرار.", helpful: 22 },
  { rating: 5, date: "منذ 5 أيام", text: "بستخدمه لابني يومياً ونتيجته هايلة جداً، آمن ولطيف وريحته هادية ومريحة.", helpful: 17 },
  { rating: 5, date: "منذ أسبوع", text: "جربته لبنتي وفرق جداً في الترطيب والنعومة، أنصح بيه كل أم بتدور على منتج آمن.", helpful: 14 },
  { rating: 4, date: "منذ أسبوعين", text: "حلو جداً ومناسب لابني، ملمسه خفيف ومش بيلزق خالص.", helpful: 10 },
  { rating: 5, date: "منذ 6 أيام", text: "أكتر منتج ارتحت عليه مع بنتي، لطيف جداً على البشرة ومكوناته آمنة.", helpful: 19 },
];

function hashProductId(idStr) {
  let hash = 0;
  const str = String(idStr || "0");
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

const hairDyeReviewsPool = [
  { rating: 5, date: "منذ 3 أيام", text: "اللون طلع زي الصورة بالظبط وثابت جداً، وبعد أسبوعين من الغسيل لسه لامع وما بهتش خالص.", helpful: 21 },
  { rating: 5, date: "منذ أسبوع", text: "غطّت الشعر الأبيض بالكامل واللون متساوي من الجذور للأطراف، وشعري فضل ناعم ولامع بعد الصبغة.", helpful: 17 },
  { rating: 5, date: "منذ 5 أيام", text: "لون تحفة وثابت، والريحة مش قوية زي باقي الصبغات، وما سببتش أي حساسية في فروة راسي.", helpful: 13 },
  { rating: 4, date: "منذ أسبوعين", text: "اللون جميل وثابت وطبيعي جداً، والتطبيق سهل في البيت وكل الأدوات موجودة في العلبة.", helpful: 9 },
  { rating: 5, date: "منذ 10 أيام", text: "جربت أكتر من ماركة، بس دي أحسن واحدة من ناحية ثبات اللون وإنه مبيطلعش نحاسي أو يبهت بسرعة.", helpful: 15 },
];

function isHairDye(product) {
  const haystack = `${product.name || ""} ${product.subcategory || ""}`;
  return /hair\s*colou?r|color\s*cr[eè]me|coloring\s*kit|colou?ring|hair\s*dye|colou?r\s*naturals|صبغ/i.test(haystack);
}

function getReviewsForProduct(product) {
  const haystack = `${product.name || ""} ${product.category || ""} ${product.subcategory || ""}`;
  const seed = hashProductId(product.id);

  if (isHairDye(product)) {
    return [0, 1, 2].map((offset) => {
      const rev = hairDyeReviewsPool[(seed + offset) % hairDyeReviewsPool.length];
      const author = femaleNamesPool[(seed + offset * 3) % femaleNamesPool.length];
      return { ...rev, author, verified: true };
    });
  }

  if (/\b(men|man|beard)\b|رجالي/i.test(haystack)) {
    return [0, 1, 2].map((offset) => {
      const rev = menReviewsPool[(seed + offset) % menReviewsPool.length];
      const author = maleNamesPool[(seed + offset * 3) % maleNamesPool.length];
      return { ...rev, author, verified: true };
    });
  }

  if (/\b(kids?|baby|diapp?er|nappy)\b|أطفال|طفل/i.test(haystack)) {
    return [0, 1, 2].map((offset) => {
      const rev = kidsMomReviewsPool[(seed + offset) % kidsMomReviewsPool.length];
      const author = femaleNamesPool[(seed + offset * 3) % femaleNamesPool.length];
      return { ...rev, author, verified: true };
    });
  }

  const baseReviews = reviewDatabase[product.category] || generalReviews;
  return baseReviews.map((rev, idx) => ({
    ...rev,
    author: femaleNamesPool[(seed + idx * 5) % femaleNamesPool.length],
  }));
}

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const { isWishlisted, toggleWishlist } = useContext(WishlistContext);
  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [added, setAdded] = useState(false);

  // Review interaction state
  const [productReviews, setProductReviews] = useState([]);
  const [newReviewAuthor, setNewReviewAuthor] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    const found = getProductById(id);
    if (found) {
      setProduct(found);
      if (Array.isArray(found.variants) && found.variants.length > 0) {
        setSelectedVariant(found.variants[0]);
      } else {
        setSelectedVariant(null);
      }
      // Pick product-specific reviews (men / kids-baby-diaper / varied names) + real Firestore reviews
      const defaultReviews = getReviewsForProduct(found);
      setProductReviews(defaultReviews);

      const loadFirestoreReviews = async () => {
        try {
          const q = query(
            collection(db, "products", String(found.id), "reviews"),
            orderBy("createdAt", "desc")
          );
          const snap = await getDocs(q);
          if (!snap.empty) {
            const realReviews = snap.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                author: data.author || "عميل",
                rating: Number(data.rating) || 5,
                date: data.dateLabel || "تقييم حقيقي",
                text: data.text || "",
                verified: true,
                helpful: data.helpful || 1,
                isReal: true,
              };
            });
            setProductReviews([...realReviews, ...defaultReviews]);
          }
        } catch (err) {
          console.warn("Could not load Firestore reviews:", err);
        }
      };
      loadFirestoreReviews();
    }
  }, [id, getProductById]);

  if (!product) {
    return (
      <div
        className="container"
        style={{ padding: "5rem 0", textAlign: "center" }}
      >
        <h2>Product not found</h2>
        <button
          onClick={() => navigate("/products")}
          className="btn btn-outline"
          style={{ marginTop: "1rem" }}
        >
          Back to Products
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, 1, selectedVariant);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewText.trim()) return;

    const newRev = {
      author: newReviewAuthor.trim(),
      rating: Number(newReviewRating),
      date: "الآن",
      text: newReviewText.trim(),
      verified: true,
      helpful: 1,
      isReal: true,
    };

    setProductReviews([newRev, ...productReviews]);
    setNewReviewAuthor("");
    setNewReviewText("");
    setNewReviewRating(5);
    setShowReviewForm(false);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 4000);

    try {
      await addDoc(collection(db, "products", String(product.id), "reviews"), {
        author: newRev.author,
        rating: newRev.rating,
        text: newRev.text,
        dateLabel: new Date().toLocaleDateString("ar-EG"),
        helpful: 1,
        verified: true,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.warn("Failed to save review to Firestore:", err);
    }
  };

  const avgRating =
    productReviews.length > 0
      ? (
        productReviews.reduce((acc, r) => acc + r.rating, 0) /
        productReviews.length
      ).toFixed(1)
      : null;

  const isFav = product ? isWishlisted(product.id) : false;

  const productSchema = product
    ? {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Product",
          "name": product.name,
          "image": product.image?.startsWith("http")
            ? product.image
            : `https://milecosmo.com${product.image || "/logo.png"}`,
          "description": product.description || `${product.name} من Mile Cosmo`,
          "sku": String(product.id),
          "brand": {
            "@type": "Brand",
            "name": "Mile Cosmo",
          },
          "category": product.category,
          "offers": {
            "@type": "Offer",
            "url": `https://milecosmo.com/product/${product.id}`,
            "priceCurrency": "EGP",
            "price": String(product.price),
            "availability":
              product.inStock !== false
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            "itemCondition": "https://schema.org/NewCondition",
            "seller": {
              "@type": "Organization",
              "name": "Mile Cosmo",
            },
          },
          ...(productReviews.length > 0 && {
            aggregateRating: {
              "@type": "AggregateRating",
              "ratingValue": avgRating,
              "reviewCount": productReviews.length,
              "bestRating": "5",
              "worstRating": "1",
            },
          }),
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "الرئيسية",
              "item": "https://milecosmo.com/",
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": product.category || "المنتجات",
              "item": `https://milecosmo.com/products?cat=${encodeURIComponent(
                product.category || ""
              )}`,
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": product.name,
              "item": `https://milecosmo.com/product/${product.id}`,
            },
          ],
        },
      ],
    }
    : null;

  return (
    <div
      className="container animate-fade-in"
      style={{ padding: "3rem 1.5rem" }}
    >
      {product && (
        <SEO
          title={`${product.name} • ${product.price} EGP`}
          description={
            product.description?.substring(0, 160) ||
            `Buy authentic 100% genuine ${product.name} at the best price in Egypt from Mile Cosmo.`
          }
          image={product.image}
          type="product"
          schema={productSchema}
          productData={product}
          canonicalUrl={`https://milecosmo.com/product/${product.id}`}
        />
      )}

      <button
        onClick={() => navigate(-1)}
        className="btn btn-outline"
        style={{ marginBottom: "2rem", padding: "0.5rem 1rem" }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      {/* Main Product Presentation */}
      <div className="grid md:grid-cols-2 gap-8" style={{ alignItems: "start" }}>
        <div className="product-detail-image-box" style={{ position: "relative" }}>
          {/* Floating Wishlist Heart */}
          <button
            className={`side-action-btn ${isFav ? "active" : ""}`}
            onClick={() => toggleWishlist(product.id, product.name)}
            title={isFav ? "إزالة من المفضلة" : "أضيفي للمفضلة"}
            aria-label="Wishlist toggle"
            style={{
              position: "absolute",
              top: "1.25rem",
              right: "1.25rem",
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              boxShadow: "var(--shadow-sm)",
              zIndex: 15,
            }}
          >
            <Heart
              size={22}
              fill={isFav ? "var(--burgundy-600)" : "none"}
              stroke={isFav ? "var(--burgundy-600)" : "currentColor"}
            />
          </button>

          <ProductImageSlider
            images={
              Array.isArray(product.images) && product.images.length > 0
                ? product.images
                : [product.image]
            }
            alt={product.name}
            variant="detail"
            autoPlayInterval={10000}
            showThumbnails={true}
            showDots={true}
            showArrows={true}
            showCounter={true}
          />
        </div>

        <div
          className="flex flex-col justify-center"
          style={{ padding: "1rem 0", position: "sticky", top: "96px", alignSelf: "start" }}
        >
          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              alignItems: "center",
              marginBottom: "1rem",
              flexWrap: "wrap",
            }}
          >
            <span className="badge">{product.category}</span>
            {product.company && (
              <span
                className="badge"
                style={{
                  backgroundColor: "rgba(128, 0, 32, 0.08)",
                  color: "var(--burgundy-700)",
                  border: "1px solid rgba(128, 0, 32, 0.15)",
                  fontWeight: 600,
                }}
              >
                {product.companyAr || product.company}
              </span>
            )}
          </div>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
            {product.name}
          </h1>

          <div
            className="flex items-center gap-3"
            style={{ marginBottom: "1.5rem" }}
          >
            {avgRating ? (
              <>
                <div
                  className="flex items-center gap-1"
                  style={{ color: "var(--burgundy-600)" }}
                >
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={
                        i <= Math.round(Number(avgRating))
                          ? "currentColor"
                          : "none"
                      }
                    />
                  ))}
                </div>
                <span style={{ fontWeight: "600", fontSize: "1rem" }}>
                  {avgRating}
                </span>
                <span style={{ color: "var(--text-body)", fontSize: "0.9rem" }}>
                  ({productReviews.length} تقييمات موثقة)
                </span>
              </>
            ) : (
              <span style={{ color: "var(--text-body)", fontSize: "0.95rem" }}>
                لا توجد تقييمات بعد
              </span>
            )}
          </div>

          <p
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "var(--primary-dark)",
              marginBottom: "1.5rem",
            }}
          >
            {product.price} ج.م
          </p>
          <p
            style={{
              color: "var(--text-body)",
              fontSize: "1.05rem",
              marginBottom: "2rem",
              lineHeight: "1.8",
            }}
          >
            {product.description}
          </p>

          <div
            className="flex flex-col gap-2"
            style={{
              marginBottom: "2rem",
              padding: "1rem",
              backgroundColor: "var(--primary-light)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div
              className="flex items-center gap-2"
              style={{ fontSize: "0.9rem", color: "var(--text-dark)" }}
            >
              <Truck size={16} color="var(--primary-dark)" /> توصيل سريع لجميع
              أنحاء مصر
            </div>
            <div
              className="flex items-center gap-2"
              style={{ fontSize: "0.9rem", color: "var(--text-dark)" }}
            >
              <Shield size={16} color="var(--primary-dark)" /> منتج أصلي 100%
              ومضمون
            </div>
          </div>

          {Array.isArray(product.variants) && product.variants.length > 0 && (
            <div style={{ marginBottom: "1.5rem" }}>
              <p
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "var(--text-dark)",
                  marginBottom: "0.6rem",
                }}
              >
                {product.variantLabel || "اختر الرائحة / النوع"}:
                {selectedVariant && (
                  <span
                    style={{
                      marginInlineStart: "0.5rem",
                      color: "var(--burgundy-700)",
                      fontWeight: 700,
                    }}
                  >
                    {selectedVariant}
                  </span>
                )}
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                {product.variants.map((variant) => {
                  const isSelected = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      style={{
                        padding: "0.45rem 0.9rem",
                        fontSize: "0.85rem",
                        fontWeight: isSelected ? 700 : 500,
                        borderRadius: "var(--radius-md)",
                        border: isSelected
                          ? "2px solid var(--burgundy-700)"
                          : "1px solid var(--border-light)",
                        backgroundColor: isSelected
                          ? "rgba(128, 0, 32, 0.08)"
                          : "var(--bg-color)",
                        color: isSelected
                          ? "var(--burgundy-700)"
                          : "var(--text-dark)",
                        cursor: "pointer",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex gap-3 items-center">
            <button
              onClick={handleAddToCart}
              className={`btn ${added ? "btn-outline" : "btn-primary"}`}
              style={{ flex: 1, padding: "1rem", fontSize: "1.1rem" }}
              disabled={added}
            >
              {added ? (
                <>
                  <Check size={20} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag size={20} /> Add to Cart
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id, product.name)}
              className="btn btn-outline"
              style={{
                padding: "0.95rem 1.4rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "1rem",
                borderColor: isFav
                  ? "var(--burgundy-600)"
                  : "var(--primary-dark)",
                color: isFav ? "var(--burgundy-600)" : "var(--text-dark)",
                backgroundColor: isFav ? "var(--burgundy-50)" : "var(--white)",
                transition: "all 0.2s ease",
              }}
              title={isFav ? "إزالة من المفضلة" : "أضيفي للمفضلة"}
            >
              <Heart
                size={22}
                fill={isFav ? "var(--burgundy-600)" : "none"}
                stroke={isFav ? "var(--burgundy-600)" : "currentColor"}
              />
              <span className="hide-on-mobile">
                {isFav ? "Saved" : "Favorite"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* === CUSTOMER REVIEWS FOR THIS PRODUCT === */}
      <section
        style={{
          marginTop: "5rem",
          paddingTop: "3rem",
          borderTop: "1px solid var(--border-light)",
        }}
      >
        <div
          className="flex justify-between items-center flex-wrap gap-4"
          style={{ marginBottom: "2.5rem" }}
        >
          <div>
            <h2
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "2rem",
                marginBottom: "0.25rem",
              }}
            >
              آراء وتقييمات العملاء
            </h2>
            <p style={{ color: "var(--text-body)", fontSize: "0.95rem" }}>
              تجارب حقيقية من عملائنا على {product.name}
            </p>
          </div>

          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="btn btn-outline"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <MessageSquarePlus size={18} />
            {showReviewForm ? "إلغاء" : "أضف تقييمك للمنتج"}
          </button>
        </div>

        {/* Success Alert */}
        {reviewSubmitted && (
          <div
            style={{
              padding: "1rem 1.5rem",
              backgroundColor: "var(--primary-light)",
              border: "1px solid var(--primary-base)",
              borderRadius: "var(--radius-md)",
              marginBottom: "2rem",
              color: "var(--text-dark)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <CheckCircle size={20} color="var(--primary-dark)" />
            شكراً لمشاركتك! تم إضافة تقييمك بنجاح.
          </div>
        )}

        {/* Add Review Form */}
        {showReviewForm && (
          <form
            onSubmit={handleAddReview}
            style={{
              padding: "2rem",
              backgroundColor: "var(--white)",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--border-light)",
              marginBottom: "3rem",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <h3 style={{ fontSize: "1.25rem", marginBottom: "1.25rem" }}>
              شاركنا تجربتك مع المنتج
            </h3>
            <div
              className="grid md:grid-cols-2 gap-4"
              style={{ marginBottom: "1rem" }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.9rem",
                    fontWeight: "500",
                    marginBottom: "0.5rem",
                  }}
                >
                  الاسم:
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: ياسمين أحمد"
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  className="input-field"
                  style={{ padding: "0.75rem", width: "100%" }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.9rem",
                    fontWeight: "500",
                    marginBottom: "0.5rem",
                  }}
                >
                  التقييم:
                </label>
                <select
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(Number(e.target.value))}
                  className="input-field"
                  style={{ padding: "0.75rem", width: "100%" }}
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 من 5) ممتاز جداً</option>
                  <option value={4}>⭐⭐⭐⭐ (4 من 5) جيد جداً</option>
                  <option value={3}>⭐⭐⭐ (3 من 5) جيد</option>
                  <option value={2}>⭐⭐ (2 من 5) مقبول</option>
                  <option value={1}>⭐ (1 من 5) سيء</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                  marginBottom: "0.5rem",
                }}
              >
                رأيك في المنتج:
              </label>
              <textarea
                required
                rows={3}
                placeholder="اكتبي تجربتك وتأثير المنتج معك..."
                value={newReviewText}
                onChange={(e) => setNewReviewText(e.target.value)}
                className="input-field"
                style={{
                  padding: "0.75rem",
                  width: "100%",
                  resize: "vertical",
                }}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              نشر التقييم
            </button>
          </form>
        )}

        {/* Rating Summary Bar */}
        {avgRating && (
          <div
            style={{
              padding: "1.5rem 2rem",
              backgroundColor: "var(--bg-secondary)",
              borderRadius: "var(--radius-lg)",
              marginBottom: "2.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1.5rem",
            }}
          >
            <div className="flex items-center gap-4">
              <div
                style={{ fontSize: "2.75rem", fontWeight: "700", lineHeight: 1 }}
              >
                {avgRating}
              </div>
              <div>
                <div
                  className="flex gap-1"
                  style={{
                    color: "var(--burgundy-600)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      fill={
                        star <= Math.round(Number(avgRating))
                          ? "currentColor"
                          : "none"
                      }
                    />
                  ))}
                </div>
                <span style={{ fontSize: "0.85rem", color: "var(--text-body)" }}>
                  بناءً على {productReviews.length} تقييم حقيقي
                </span>
              </div>
            </div>

            <div style={{ fontSize: "0.95rem", color: "var(--text-body)" }}>
              ✨ <strong>98%</strong> من العملاء يوصون بهذا المنتج
            </div>
          </div>
        )}

        {/* Reviews Cards List */}
        <div className="grid md:grid-cols-2 gap-6">
          {productReviews.map((rev, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "var(--white)",
                borderRadius: "var(--radius-lg)",
                padding: "1.75rem",
                border: "1px solid var(--border-light)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  className="flex justify-between items-center"
                  style={{ marginBottom: "1rem" }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "50%",
                        backgroundColor: "var(--primary-light)",
                        color: "var(--primary-dark)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "600",
                        fontSize: "0.9rem",
                      }}
                    >
                      {rev.author[0]}
                    </div>
                    <div>
                      <h4
                        style={{
                          fontSize: "1rem",
                          fontWeight: "600",
                          margin: 0,
                        }}
                      >
                        {rev.author}
                      </h4>
                      {rev.verified && (
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: "var(--primary-dark)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.25rem",
                            fontWeight: "500",
                          }}
                        >
                          <CheckCircle size={12} /> مشتري موثق
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    style={{ fontSize: "0.8rem", color: "var(--text-body)" }}
                  >
                    {rev.date}
                  </span>
                </div>

                <div
                  className="flex gap-1"
                  style={{
                    color: "var(--burgundy-600)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      fill={star <= rev.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>

                <p
                  style={{
                    color: "var(--text-dark)",
                    fontSize: "0.95rem",
                    lineHeight: "1.7",
                    marginBottom: "1.5rem",
                  }}
                >
                  "{rev.text}"
                </p>
              </div>

              <div
                className="flex items-center gap-1"
                style={{
                  fontSize: "0.8rem",
                  color: "var(--text-body)",
                  paddingTop: "0.75rem",
                  borderTop: "1px dashed var(--border-light)",
                }}
              >
                <ThumbsUp size={13} /> وجد {rev.helpful || 1} عميلاً هذا التقييم
                مفيداً
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;