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
  ["aloekita", "الوكيتا", "الو كيتا"],
  ["aloeeva", "الو ايفا", "الوايفا"],
  ["capixy", "كابكسي", "كبكسي", "كابيكسي"],
  ["anona", "انونا"],
  ["argento", "ارجينتو"],
  ["hepta", "هيبتا"],
  ["hayah", "هايا", "حياة"],
  ["topi", "توبي"],
  ["granya", "جرانيا"],
  ["seropipe", "سيروبايب"],
  ["vacation", "فاكيشن"],
  ["disaar", "ديسار"],
  ["africana", "افريكانا"],
  ["raw african", "رو افريكان"],
  ["bless", "بليس"],
  ["bobai", "بوباي"],
  ["bonabella", "بونابيلا"],
  ["bio soft", "بايو سوفت", "بيو سوفت"],
  ["care and more", "كير اند مور"],
  ["coco", "كوكو"],
  ["dabur", "vatika", "دابر", "فاتيكا"],
  ["daky", "داكي"],
  ["derma ten", "ديرما تن"],
  ["dermatique", "ديرماتيك"],
  ["glysolid", "جليسوليد"],
  ["go nuts", "جو ناتس"],
  ["hairoots", "هيروتس"],
  ["hydrensa", "هيدرينسا"],
  ["kenta", "كينتا"],
  ["kolagra", "كولاجرا"],
  ["loreal", "l'oreal", "لوريال"],
  ["labello", "لابيلو"],
  ["leaves", "ليفز"],
  ["luna", "لونا"],
  ["malinda", "ماليندا"],
  ["mancera", "مانسيرا"],
  ["melatime", "ميلاتايم"],
  ["nano treat", "نانو تريت"],
  ["nawah", "نواه"],
  ["ogx", "او جي اكس"],
  ["old spice", "اولد سبايس"],
  ["one bond", "ون بوند"],
  ["o-pedal", "اوبيدال", "او بيدال"],
  ["parkville", "باركفيل"],
  ["penduline", "بندولين"],
  ["pharma image", "فارما ايمدج"],
  ["root to end", "روت تو اند"],
  ["skinside", "سكين سايد"],
  ["axe", "اكس"],
  ["el oud el malaki", "العود الملكي"],

  // Product types & skincare terms
  ["moisturizer", "moisturiser", "moisturizing", "hydrating", "emollient", "مرطب", "مرطبات", "ترطيب"],
  ["cleanser", "wash", "facial wash", "foam", "غسول"],
  ["shampoo", "شامبو"],
  ["conditioner", "بلسم", "كوندشنر", "كونديشنر"],
  ["serum", "سيروم", "سيرم"],
  ["cream", "كريم"],
  ["lotion", "لوشن"],
  ["sunscreen", "sunblock", "spf", "صن بلوك", "واقي شمس", "شمس"],
  ["deodorant", "roll-on", "roll on", "مزيل عرق", "ديودرنت", "رول اون"],
  ["toner", "تونر"],
  ["hair mask", "deep treatment mask", "mask", "هير ماسك", "حمام كريم", "ماسك شعر", "ماسك"],
  ["diaper rash", "nappy cream", "diaper", "nappy", "كريم حفاض", "كريم حفاضات", "حفاض", "حفاضات"],
  ["hair oil", "زيت شعر", "زيت للشعر"],
  ["anti-aging", "anti-ageing", "anti aging", "anti ageing", "anti-wrinkle", "wrinkle", "wrinkles", "rejuvenating", "تجاعيد", "للتجاعيد", "خطوط تعبيرية", "الخطوط التعبيرية", "علامات التقدم", "شيخوخة"],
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

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

function fuzzyIncludes(words, target) {
  if (target.length < 4) return false;
  const maxDist = target.length >= 7 ? 2 : 1;
  return words.some((w) => w.length >= 4 && levenshtein(w, target) <= maxDist);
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

  const searchableWords = searchableText.split(/\s+/).filter(Boolean);

  // Token-by-token bilingual + fuzzy match
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  return tokens.every((token) => {
    const variants = getExpandedTerms(token);
    return variants.some(
      (v) => searchableText.includes(v) || fuzzyIncludes(searchableWords, v)
    );
  });
}
