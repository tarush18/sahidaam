import type { CategorySlug, ServiceSlug } from "@/types";

export type AdvisoryField = {
  key: string;
  label: string;
  placeholder: string;
  type?: "text" | "number" | "url" | "textarea" | "date";
  required?: boolean;
};

export const serviceFields: Record<ServiceSlug, AdvisoryField[]> = {
  "buying-advice": [
    { key: "budget", label: "Budget (₹)", placeholder: "e.g. 25,000", type: "number", required: true },
  ],
  "product-comparison": [
    { key: "comparisonOptions", label: "Models & prices to compare", placeholder: "e.g. Model A (₹22,000) vs Model B (₹25,000)", type: "textarea", required: true },
  ],
  "quotation-verification": [
    { key: "quoteAmount", label: "Total quotation amount (₹)", placeholder: "e.g. 8,000", type: "number", required: true },
  ],
  "fair-price-guidance": [
    { key: "quotedPrice", label: "Price offered (₹)", placeholder: "e.g. 32,500", type: "number", required: true },
  ],
  "repair-vs-replace": [
    { key: "productAge", label: "Product age", placeholder: "e.g. 5 years", required: true },
    { key: "repairQuote", label: "Repair quote (₹)", placeholder: "e.g. 8,000", type: "number", required: true },
  ],
  "warranty-guidance": [
    { key: "warrantyType", label: "Warranty or AMC plan", placeholder: "e.g. Extended warranty / AMC ₹3,500", required: true },
  ],
  "expert-consultation": [
    { key: "urgency", label: "When do you need to decide?", placeholder: "e.g. Today, within 3 days", required: true },
  ],
  "second-hand-guidance": [
    { key: "askingPrice", label: "Asking price (₹)", placeholder: "e.g. 45,000", type: "number", required: true },
    { key: "itemAge", label: "Product age / year", placeholder: "e.g. 3 years / 2023", required: true },
  ],
};

const buyingCategoryContextField: Record<CategorySlug, AdvisoryField> = {
  "mobile-phones": {
    key: "phoneBuyingSpec",
    label: "Preferred storage / OS",
    placeholder: "e.g. Android, 256 GB, good battery",
  },
  laptops: {
    key: "laptopBuyingSpec",
    label: "Primary work / specs needed",
    placeholder: "e.g. Study, coding, 16 GB RAM",
  },
  television: {
    key: "tvBuyingSpec",
    label: "Screen size & viewing distance",
    placeholder: "e.g. 43 or 50 inch, ~8 ft away",
  },
  "air-conditioners": {
    key: "acBuyingSpec",
    label: "Room size & daily usage",
    placeholder: "e.g. 150 sq. ft., 7 hrs/night",
  },
  refrigerators: {
    key: "fridgeBuyingSpec",
    label: "Family size / capacity",
    placeholder: "e.g. 4 people, 260–300L double door",
  },
  "washing-machines": {
    key: "washerBuyingSpec",
    label: "Family size / load type",
    placeholder: "e.g. 5 people, top or front load",
  },
  "ro-water-purifiers": {
    key: "roBuyingSpec",
    label: "Water source / TDS (if known)",
    placeholder: "e.g. Borewell / municipal, TDS 450",
  },
  cars: {
    key: "carBuyingSpec",
    label: "Fuel / transmission / monthly km",
    placeholder: "e.g. Petrol automatic, ~800 km/month",
  },
  bikes: {
    key: "bikeBuyingSpec",
    label: "Daily commute & petrol/EV",
    placeholder: "e.g. 30 km/day, city commute",
  },
  "electrical-services": {
    key: "elecBuyingSpec",
    label: "Work / backup requirement",
    placeholder: "e.g. Inverter for 2 fans + Wi-Fi",
  },
  "other-products": {
    key: "otherBuyingSpec",
    label: "Product type & requirement",
    placeholder: "e.g. Kitchen chimney, geyser, furniture",
  },
};

const repairCategoryContextField: Record<CategorySlug, AdvisoryField> = {
  "mobile-phones": {
    key: "phoneRepairPart",
    label: "Quoted part / phone issue",
    placeholder: "e.g. Display, battery, charging port",
  },
  laptops: {
    key: "laptopRepairPart",
    label: "Quoted part / laptop issue",
    placeholder: "e.g. Motherboard, hinge, SSD, screen",
  },
  television: {
    key: "tvRepairPart",
    label: "Quoted part / TV issue",
    placeholder: "e.g. Panel, backlight, motherboard, sound",
  },
  "air-conditioners": {
    key: "acRepairPart",
    label: "Work / part quoted on AC",
    placeholder: "e.g. Gas refill, PCB repair, coil leak",
  },
  refrigerators: {
    key: "fridgeRepairPart",
    label: "Quoted part / cooling issue",
    placeholder: "e.g. Compressor, relay, gas refill, PCB",
  },
  "washing-machines": {
    key: "washerRepairPart",
    label: "Quoted part / washer issue",
    placeholder: "e.g. Drum bearing, motor, drain pump",
  },
  "ro-water-purifiers": {
    key: "roRepairPart",
    label: "Filter / membrane / AMC item",
    placeholder: "e.g. Membrane, SMPS, full filter kit, AMC",
  },
  cars: {
    key: "carRepairPart",
    label: "Service / repair items quoted",
    placeholder: "e.g. Periodic service, clutch, AC, coating",
  },
  bikes: {
    key: "bikeRepairPart",
    label: "Service / repair items quoted",
    placeholder: "e.g. General service, chain kit, battery",
  },
  "electrical-services": {
    key: "elecRepairPart",
    label: "Scope / material in quotation",
    placeholder: "e.g. 2BHK rewiring, MCB box, earthing",
  },
  "other-products": {
    key: "otherRepairPart",
    label: "Product & quoted repair work",
    placeholder: "e.g. Geyser element, chimney motor",
  },
};

const repairOptionalExtraField: Record<CategorySlug, AdvisoryField> = {
  "mobile-phones": {
    key: "phoneShopType",
    label: "Authorised centre or local shop?",
    placeholder: "e.g. Authorised / local shop, OEM or compatible",
  },
  laptops: {
    key: "laptopAgeShop",
    label: "Laptop age & shop type",
    placeholder: "e.g. 4 yrs old, local repair shop",
  },
  television: {
    key: "tvAgeShop",
    label: "TV age & authorised vs local quote",
    placeholder: "e.g. 3.5 yrs old, brand service centre",
  },
  "air-conditioners": {
    key: "acAgeShop",
    label: "AC age & leak test mentioned?",
    placeholder: "e.g. 5 yrs old, leak test not mentioned",
  },
  refrigerators: {
    key: "fridgeAgeWarranty",
    label: "Fridge age & compressor warranty?",
    placeholder: "e.g. 4 yrs old, 10-yr compressor sticker",
  },
  "washing-machines": {
    key: "washerAgeShop",
    label: "Machine age & repair history",
    placeholder: "e.g. 6 yrs old, first major issue",
  },
  "ro-water-purifiers": {
    key: "roTdsAge",
    label: "Purifier age & input TDS reading",
    placeholder: "e.g. 2 yrs old, TDS ~480",
  },
  cars: {
    key: "carYearKm",
    label: "Car year, fuel & km driven",
    placeholder: "e.g. 2021 Petrol, 38,000 km",
  },
  bikes: {
    key: "bikeYearKm",
    label: "Bike year & km driven",
    placeholder: "e.g. 2022, 18,000 km",
  },
  "electrical-services": {
    key: "elecWireSpec",
    label: "Wire gauge / MCB brand mentioned?",
    placeholder: "e.g. Not mentioned / Havells 2.5 sq.mm",
  },
  "other-products": {
    key: "otherAgeQuote",
    label: "Product age & vendor type",
    placeholder: "e.g. 3 yrs old, local technician",
  },
};

const REPAIR_LIKE_SERVICES: ServiceSlug[] = [
  "quotation-verification",
  "repair-vs-replace",
  "warranty-guidance",
];

export function getStep3Fields(serviceSlug: ServiceSlug | "", categorySlug: CategorySlug | "") {
  const isRepairContext = Boolean(serviceSlug && REPAIR_LIKE_SERVICES.includes(serviceSlug));
  const baseService = serviceSlug ? serviceFields[serviceSlug] : [];
  const contextField = categorySlug
    ? isRepairContext
      ? repairCategoryContextField[categorySlug]
      : buyingCategoryContextField[categorySlug]
    : undefined;
  const optionalExtra = categorySlug && isRepairContext
    ? repairOptionalExtraField[categorySlug]
    : undefined;

  return {
    isRepairContext,
    primaryFields: contextField ? [...baseService, contextField] : baseService,
    optionalFields: optionalExtra ? [optionalExtra] : [],
  };
}

export const categoryFields: Record<CategorySlug, AdvisoryField[]> = {
  "mobile-phones": [buyingCategoryContextField["mobile-phones"]],
  laptops: [buyingCategoryContextField.laptops],
  television: [buyingCategoryContextField.television],
  "air-conditioners": [buyingCategoryContextField["air-conditioners"]],
  refrigerators: [buyingCategoryContextField.refrigerators],
  "washing-machines": [buyingCategoryContextField["washing-machines"]],
  "ro-water-purifiers": [buyingCategoryContextField["ro-water-purifiers"]],
  cars: [buyingCategoryContextField.cars],
  bikes: [buyingCategoryContextField.bikes],
  "electrical-services": [buyingCategoryContextField["electrical-services"]],
  "other-products": [buyingCategoryContextField["other-products"]],
};

export const comparisonCardHints: Record<
  CategorySlug,
  { nameA: string; nameB: string; specHint: string }
> = {
  "mobile-phones": {
    nameA: "e.g. Samsung Galaxy A55 5G",
    nameB: "e.g. OnePlus Nord CE4",
    specHint: "e.g. 8/256 GB, 5000mAh, 4 yr updates",
  },
  laptops: {
    nameA: "e.g. Lenovo IdeaPad Slim 5",
    nameB: "e.g. HP Pavilion 15",
    specHint: "e.g. i5 13th gen, 16GB RAM, 512GB SSD",
  },
  television: {
    nameA: "e.g. Sony Bravia 43\" 4K",
    nameB: "e.g. LG UQ75 43\" 4K",
    specHint: "e.g. LED/QLED, 2 yr panel warranty",
  },
  "air-conditioners": {
    nameA: "e.g. Daikin 1.5T 5-Star",
    nameB: "e.g. LG 1.5T 3-Star Dual Inverter",
    specHint: "e.g. 5-yr PCB, copper coil, free install?",
  },
  refrigerators: {
    nameA: "e.g. LG 260L Double Door",
    nameB: "e.g. Samsung 253L Frost-Free",
    specHint: "e.g. 3-star, convertible, 10 yr compressor",
  },
  "washing-machines": {
    nameA: "e.g. Bosch 7 kg Front Load",
    nameB: "e.g. IFB 7 kg Front Load",
    specHint: "e.g. 1200 RPM, hard-water filter, motor warranty",
  },
  "ro-water-purifiers": {
    nameA: "e.g. Aquaguard Marvel RO+UV",
    nameB: "e.g. Kent Grand Plus RO",
    specHint: "e.g. 7L tank, copper/alkaline, AMC cost",
  },
  cars: {
    nameA: "e.g. Maruti Baleno Zeta MT",
    nameB: "e.g. Hyundai i20 Sportz MT",
    specHint: "e.g. On-road quote, ext warranty, accessories",
  },
  bikes: {
    nameA: "e.g. Honda Activa 6G",
    nameB: "e.g. TVS iQube Electric",
    specHint: "e.g. Mileage/range, battery warranty, on-road",
  },
  "electrical-services": {
    nameA: "e.g. Contractor A Quote",
    nameB: "e.g. Contractor B Quote",
    specHint: "e.g. Wire brand/gauge, MCB specs, labour incl.",
  },
  "other-products": {
    nameA: "e.g. Option A name",
    nameB: "e.g. Option B name",
    specHint: "e.g. Key specs, warranty or included items",
  },
};

export const servicesRequiringAttachment: ServiceSlug[] = ["quotation-verification"];

export const servicesWithAttachmentStep: ServiceSlug[] = [
  "quotation-verification",
  "fair-price-guidance",
  "repair-vs-replace",
  "warranty-guidance",
  "expert-consultation",
  "second-hand-guidance",
];

export const categoryDocumentHints: Record<CategorySlug, { en: string; hi: string }> = {
  "mobile-phones": {
    en: "Helpful files: Repair estimate, original bill (for warranty), or used-phone listing screenshot.",
    hi: "उपयोगी फ़ाइलें: रिपेयर एस्टिमेट, पुराना बिल (वारंटी जाँच हेतु), या सेकंड-हैंड लिस्टिंग स्क्रीनशॉट।",
  },
  laptops: {
    en: "Helpful files: Motherboard/screen repair quote, purchase invoice, or refurbished listing screenshot.",
    hi: "उपयोगी फ़ाइलें: मदरबोर्ड/स्क्रीन रिपेयर कोटेशन, खरीद बिल, या रिफर्बिश्ड लिस्टिंग स्क्रीनशॉट।",
  },
  television: {
    en: "Helpful files: Panel/motherboard repair estimate, TV model sticker photo, or warranty card.",
    hi: "उपयोगी फ़ाइलें: पैनल/मदरबोर्ड रिपेयर बिल, TV मॉडल स्टिकर फ़ोटो, या वारंटी कार्ड।",
  },
  "air-conditioners": {
    en: "Helpful files: Technician quotation (gas/PCB/service), AC model sticker, or extended warranty/AMC PDF.",
    hi: "उपयोगी फ़ाइलें: तकनीशियन कोटेशन (गैस/PCB/सर्विस), AC मॉडल स्टिकर, या AMC/वारंटी PDF।",
  },
  refrigerators: {
    en: "Helpful files: Cooling/compressor estimate, warranty sticker/card, or previous repair bill.",
    hi: "उपयोगी फ़ाइलें: कूलिंग/कंप्रेसर एस्टिमेट, वारंटी कार्ड/स्टिकर, या पिछला रिपेयर बिल।",
  },
  "washing-machines": {
    en: "Helpful files: Drum/bearing/motor quote, service job sheet, or warranty card photo.",
    hi: "उपयोगी फ़ाइलें: ड्रम/बेयरिंग/मोटर कोटेशन, सर्विस जॉब शीट, या वारंटी कार्ड फ़ोटो।",
  },
  "ro-water-purifiers": {
    en: "Helpful files: AMC contract PDF, filter/membrane quote, or water TDS reading photo.",
    hi: "उपयोगी फ़ाइलें: AMC अनुबंध PDF, फ़िल्टर/मेम्ब्रेन बिल, या पानी की TDS रीडिंग फ़ोटो।",
  },
  cars: {
    en: "Helpful files: Dealer proforma invoice, service job card, insurance quote, or RC/service booklet (used car).",
    hi: "उपयोगी फ़ाइलें: डीलर प्रोफ़ॉर्मा इनवॉइस, सर्विस जॉब कार्ड, इंश्योरेंस कोट, या RC/सर्विस रिकॉर्ड (पुरानी कार)।",
  },
  bikes: {
    en: "Helpful files: Service bill/estimate, dealer on-road quote, or RC/insurance/challan screenshot (used bike).",
    hi: "उपयोगी फ़ाइलें: सर्विस बिल/एस्टिमेट, डीलर ऑन-रोड कोट, या RC/इंश्योरेंस/चालान स्क्रीनशॉट (पुरानी बाइक)।",
  },
  "electrical-services": {
    en: "Helpful files: Contractor quotation showing wire gauge/MCB brands, material list, or inverter estimate.",
    hi: "उपयोगी फ़ाइलें: वायर गेज/MCB ब्रांड वाला ठेकेदार कोटेशन, सामग्री सूची, या इन्वर्टर एस्टिमेट।",
  },
  "other-products": {
    en: "Helpful files: Any quote, handwritten estimate, warranty/AMC document, or product offer screenshot.",
    hi: "उपयोगी फ़ाइलें: कोई भी कोटेशन, हाथ से लिखा एस्टिमेट, वारंटी/AMC कागज़, या ऑफर स्क्रीनशॉट।",
  },
};

export type CategoryPlaceholderSet = {
  brand: string;
  model: string;
  title: string;
  link: string;
  buyingExampleEn: string;
  buyingExampleHi: string;
  repairExampleEn: string;
  repairExampleHi: string;
};

export const categoryPlaceholders: Record<CategorySlug, CategoryPlaceholderSet> = {
  "mobile-phones": {
    brand: "e.g. Samsung, OnePlus, Apple, Xiaomi",
    model: "e.g. Galaxy A55 5G, Nord CE4, iPhone 15",
    title: "e.g. Choosing a smartphone under ₹25,000",
    link: "e.g. Amazon / Flipkart / brand store product link",
    buyingExampleEn: "“Need a reliable smartphone under ₹25,000 with good battery life and clean software for daily use.”",
    buyingExampleHi: "“रोज़मर्रा के उपयोग के लिए ₹25,000 के अंदर अच्छी बैटरी और साफ़ सॉफ्टवेयर वाला फ़ोन चाहिए।”",
    repairExampleEn: "“Service centre quoted ₹6,500 for screen replacement on my 2-year-old phone — is it worth repairing?”",
    repairExampleHi: "“2 साल पुराने फ़ोन की स्क्रीन बदलने के ₹6,500 माँगे जा रहे हैं — क्या रिपेयर कराना सही रहेगा?”",
  },
  laptops: {
    brand: "e.g. HP, Dell, Lenovo, Apple",
    model: "e.g. ThinkPad E14, MacBook Air M2, Inspiron 15",
    title: "e.g. Student / office laptop under ₹55,000",
    link: "e.g. Laptop store or online listing link",
    buyingExampleEn: "“Looking for a durable laptop under ₹55,000 for college coding, Excel and 4+ years of use.”",
    buyingExampleHi: "“पढ़ाई और ऑफिस काम के लिए ₹55,000 के अंदर टिकाऊ लैपटॉप चाहिए।”",
    repairExampleEn: "“Shop quoted ₹12,000 for motherboard replacement on my 4-year-old laptop. Should I repair or upgrade?”",
    repairExampleHi: "“4 साल पुराने लैपटॉप के मदरबोर्ड के ₹12,000 बता रहे हैं — रिपेयर कराएँ या नया लें?”",
  },
  television: {
    brand: "e.g. LG, Sony, Samsung, TCL",
    model: "e.g. 43-inch 4K Smart LED TV",
    title: "e.g. 43-inch TV selection or panel repair review",
    link: "e.g. TV product link",
    buyingExampleEn: "“Living room viewing distance is 8 feet — confused between 43-inch and 50-inch smart TVs under ₹35,000.”",
    buyingExampleHi: "“कमरे में TV देखने की दूरी 8 फ़ीट है — 43 इंच और 50 इंच में कौन-सा ठीक रहेगा?”",
    repairExampleEn: "“Technician quoted ₹14,000 to replace the panel on a 4-year-old ₹28,000 TV.”",
    repairExampleHi: "“4 साल पुराने ₹28,000 के TV का पैनल बदलने का ₹14,000 का कोटेशन मिला है।”",
  },
  "air-conditioners": {
    brand: "e.g. Voltas, Daikin, LG, Blue Star",
    model: "e.g. 1.5 Ton 3-Star Dual Inverter Split AC",
    title: "e.g. 1.5T Split AC buying advice or repair quote",
    link: "e.g. AC model or dealer link",
    buyingExampleEn: "“Need a 1.5-ton AC for a top-floor bedroom running 7 hours nightly — 3-star or 5-star?”",
    buyingExampleHi: "“टॉप फ़्लोर के कमरे में रात भर चलने के लिए 1.5 टन AC चाहिए — 3-स्टार या 5-स्टार?”",
    repairExampleEn: "“Technician quoted ₹8,000 for gas refill + PCB on my 5-year-old AC without mentioning leak test.”",
    repairExampleHi: "“5 साल पुराने AC के लिए बिना लीक टेस्ट बताए गैस रिफिल और PCB का ₹8,000 बिल दिया गया है।”",
  },
  refrigerators: {
    brand: "e.g. Whirlpool, Samsung, LG, Godrej",
    model: "e.g. 265L Double Door Frost-Free",
    title: "e.g. Double-door fridge selection or cooling repair",
    link: "e.g. Refrigerator product link",
    buyingExampleEn: "“Family of 4 needs a frost-free double-door fridge around 260–300L under ₹32,000.”",
    buyingExampleHi: "“4 लोगों के परिवार के लिए ₹32,000 के अंदर 260–300L डबल-डोर फ्रिज चाहिए।”",
    repairExampleEn: "“Fridge stopped cooling; technician quoted compressor replacement without checking relay.”",
    repairExampleHi: "“फ्रिज में कूलिंग बंद हो गई है — तकनीशियन सीधे कंप्रेसर बदलने को बोल रहे हैं।”",
  },
  "washing-machines": {
    brand: "e.g. Bosch, IFB, LG, Samsung",
    model: "e.g. 7 kg Front Load Inverter",
    title: "e.g. Top-load vs front-load washer under ₹28,000",
    link: "e.g. Washing machine product link",
    buyingExampleEn: "“Hard water area, 5-member family — should we buy a 7 kg top-load or front-load washer?”",
    buyingExampleHi: "“हमारे यहाँ हार्ड वाटर है — 5 सदस्यों के लिए टॉप-लोड ठीक रहेगा या फ्रंट-लोड?”",
    repairExampleEn: "“Drum vibration on 7-year-old front-load washer; quoted ₹6,500 for bearing replacement.”",
    repairExampleHi: "“7 साल पुरानी मशीन के ड्रम बेयरिंग का ₹6,500 का कोटेशन मिला है।”",
  },
  "ro-water-purifiers": {
    brand: "e.g. Kent, Aquaguard, Pureit, Livpure",
    model: "e.g. RO + UV + Copper 7L",
    title: "e.g. RO purifier buying or AMC quote review",
    link: "e.g. Purifier model or AMC brochure link",
    buyingExampleEn: "“Municipal water with TDS around 180 — do I even need RO or is UV+UF enough?”",
    buyingExampleHi: "“पानी का TDS करीब 180 है — क्या RO ज़रूरी है या UV+UF काफ़ी होगा?”",
    repairExampleEn: "“Service vendor is pitching a ₹4,800 annual AMC without confirming membrane coverage.”",
    repairExampleHi: "“सर्विस वाले ₹4,800 का AMC बेच रहे हैं — मेम्ब्रेन शामिल है या नहीं, यह साफ़ नहीं है।”",
  },
  cars: {
    brand: "e.g. Maruti Suzuki, Hyundai, Tata, Mahindra",
    model: "e.g. Baleno Zeta, i20 Sportz, Nexon Creative",
    title: "e.g. Car on-road quote or service job-card check",
    link: "e.g. Dealer listing or used car ad link",
    buyingExampleEn: "“Dealer quoted ₹8.2L on-road with ₹28,000 accessory & coating pack — what is optional?”",
    buyingExampleHi: "“डीलर ने ₹8.2 लाख ऑन-रोड के साथ ₹28,000 एक्सेसरी और कोटिंग जोड़ी है — क्या ज़रूरी है?”",
    repairExampleEn: "“Service centre added engine flush, AC disinfectant and underbody coat to my periodic service.”",
    repairExampleHi: "“सर्विस जॉब कार्ड में इंजन फ़्लश, AC स्प्रे और कोटिंग जोड़ दिए गए हैं।”",
  },
  bikes: {
    brand: "e.g. Honda, TVS, Royal Enfield, Ather",
    model: "e.g. Activa 6G, Apache RTR 160, iQube",
    title: "e.g. Commuter bike / EV scooter decision or service bill",
    link: "e.g. Bike or used scooter listing link",
    buyingExampleEn: "“Daily 35 km city commute — comparing petrol commuter bike vs EV scooter total cost.”",
    buyingExampleHi: "“रोज़ 35 किमी आना-जाना है — पेट्रोल बाइक और EV स्कूटर में क्या बेहतर रहेगा?”",
    repairExampleEn: "“Workshop gave a ₹4,500 service estimate on a 2-year-old scooter with unclear consumables.”",
    repairExampleHi: "“2 साल पुराने स्कूटर की सर्विस के लिए ₹4,500 का बिल मिला है।”",
  },
  "electrical-services": {
    brand: "e.g. Havells, Polycab, Anchor, Luminous",
    model: "e.g. 2BHK rewiring / 150Ah inverter setup",
    title: "e.g. Home wiring or inverter quotation review",
    link: "e.g. Contractor quote or inverter model link",
    buyingExampleEn: "“Need a reliable inverter + battery setup for 2 fans, lights and Wi-Fi with 4 hours backup.”",
    buyingExampleHi: "“2 पंखे, लाइट और Wi-Fi के लिए 4 घंटे बैकअप वाला इन्वर्टर सेटअप लेना है।”",
    repairExampleEn: "“Electrician quoted lump-sum ₹28,000 for rewiring without mentioning wire gauge or MCB brands.”",
    repairExampleHi: "“इलेक्ट्रीशियन ने बिना वायर गेज और MCB ब्रांड बताए ₹28,000 का एकमुश्त कोटेशन दिया है।”",
  },
  "other-products": {
    brand: "e.g. Brand or vendor name",
    model: "e.g. Capacity, size or variant",
    title: "e.g. Geyser, chimney or furniture decision",
    link: "e.g. Product or quote link",
    buyingExampleEn: "“Comparing two kitchen chimneys around ₹15,000 and unsure about auto-clean upkeep costs.”",
    buyingExampleHi: "“₹15,000 के आसपास दो चिमनी में से कौन-सी लेनी चाहिए, समझ नहीं आ रहा।”",
    repairExampleEn: "“Received a repair or maintenance quote and want to verify missing terms before paying.”",
    repairExampleHi: "“मुझे एक रिपेयर कोटेशन मिला है — भुगतान से पहले शर्तें समझना चाहता हूँ।”",
  },
};
