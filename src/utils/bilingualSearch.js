const ARABIC_DIACRITICS = /[\u064B-\u065F\u0670]/g;

export function normalizeText(str) {
  if (!str) return "";
  return String(str)
    .toLowerCase()
    .replace(ARABIC_DIACRITICS, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .trim();
}

const BILINGUAL_SYNONYMS = [
  // Brands
  ["clary", "كلاري"],
  ["shaan", "شان"],
  ["eva", "ايفا"],
  ["bobana", "بوبانا"],
  ["infinity", "انفينيتي", "انفنتي"],
  ["starville", "ستارفيل"],
  ["beesline", "بيزلين"],
  ["cerave", "سيرافي"],
  ["neutrogena", "نيتروجينا"],
  ["bioderma", "بيوديرما"],
  ["garnier", "غارنييه", "جارنييه"],
  ["rashel", "راشيل"],
  ["sanosan", "سانوسان"],
  ["bubbles", "بابلز"],
  ["moist", "مويست"],
  ["dermactive", "ديرماكتيف"],
  ["alejon", "اليجون"],
  ["leylak", "ليلاك"],
  ["nuvera", "نوفيرا"],
  ["skinova", "سكينوفا"],
  ["dermaelle", "ديرمايل"],
  ["richi", "ريتشي"],
  ["glamy", "جلامي"],
  ["fixlite", "فيكسلايت"],
  ["drakon", "دراكون"],
  ["seelit", "see-lit", "سيليت"],
  ["sudocrem", "سودوكريم", "سودو كريم"],
  ["fogg", "فوج"],
  ["nivea", "نيفيا"],
  ["dove", "دوف"],
  ["johnson", "جونسون"],
  ["lux", "لوكس"],
  ["macro", "ماكرو"],
  ["bella", "بيلا"],
  ["lit up", "ليت اب"],
  ["twist", "تويست"],
  ["hair code", "هير كود"],
  ["zero frizz", "زيرو فريز"],

  // Product types & skincare terms
  ["moisturizer", "moisturiser", "moisturizing", "hydrating", "مرطب", "ترطيب"],
  ["cleanser", "wash", "facial wash", "foam", "غسول"],
  ["shampoo", "شامبو"],
  ["conditioner", "بلسم"],
  ["serum", "سيروم"],
  ["cream", "كريم"],
  ["lotion", "لوشن"],
  ["sunscreen", "sunblock", "spf", "صن بلوك", "واقي شمس", "شمس"],
  ["deodorant", "roll-on", "roll on", "مزيل عرق", "ديودرنت", "رول اون"],
  ["toner", "تونر"],
  ["mask", "ماسك"],
  ["scrub", "exfoliator", "peeling", "سكراب", "مقشر", "تقشير"],
  ["whitening", "brightening", "lightening", "تفتيح", "مبيض"],
  ["hair", "شعر", "للشعر"],
  ["skin", "face", "facial", "بشرة", "وجه", "وش"],
  ["body", "جسم", "للجسم"],
  ["hand", "يد", "ايد", "لليد"],
  ["lip", "شفاه", "شفايف"],
  ["eye", "عين", "عيون"],
  ["kids", "baby", "diaper", "nappy", "اطفال", "طفل", "بيبي"],
  ["men", "beard", "رجالي", "رجال", "لحية"],
  ["acne", "sebio", "حبوب", "حب الشباب"],
  ["vitamin c", "فيتامين سي", "فيتامين c"],
  ["hyaluronic", "هيالورونيك"],
  ["niacinamide", "نياسيناميد"],
  ["retinol", "ريتينول"],
  ["panthenol", "بانثينول"],
  ["collagen", "كولاجين"],
  ["oil", "زيت"],
  ["soap", "صابون", "صابونة"],
  ["body mist", "mist", "بودي ميست", "معطر جسم"],
  ["spray", "سبراي", "بخاخ"],
  ["gel", "جل"],
];

function getExpandedTerms(token) {
  const normToken = normalizeText(token);
  if (!normToken) return [];
  const results = new Set([normToken]);

  for (const group of BILINGUAL_SYNONYMS) {
    const normGroup = group.map(normalizeText);
    const matched = normGroup.some(
      (term) => term === normToken || (normToken.length >= 3 && term.includes(normToken))
    );
    if (matched) {
      normGroup.forEach((t) => results.add(t));
    }
  }
  return Array.from(results);
}

export function matchesBilingualSearch(product, rawQuery) {
  const normQuery = normalizeText(rawQuery);
  if (!normQuery) return true;

  const searchableText = normalizeText(
    [
      product.name,
      product.nameAr,
      product.brand,
      product.brandAr,
      product.company,
      product.companyAr,
      product.category,
      product.categoryAr,
      product.subcategory,
      product.subcategoryAr,
      product.description,
      product.descriptionAr,
    ]
      .filter(Boolean)
      .join(" ")
  );

  // Direct full-phrase match
  if (searchableText.includes(normQuery)) return true;

  // Token-by-token bilingual match (every token must match at least one synonym)
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  return tokens.every((token) => {
    const variants = getExpandedTerms(token);
    return variants.some((v) => searchableText.includes(v));
  });
}
