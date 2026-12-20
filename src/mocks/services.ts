import type { ServiceItem } from "@/types";

export const mockServices: ServiceItem[] = [
  {
    id: "srv-1",
    slug: "buying-advice",
    icon: "Compass",
    title: { en: "Buying Advice", hi: "खरीद सलाह" },
    shortDescription: {
      en: "Match your budget and real usage before stepping into a showroom or clicking buy.",
      hi: "शोरूम जाने या ऑर्डर करने से पहले अपने बजट और असली ज़रूरत का सही मिलान करें।",
    },
    fullDescription: {
      en: "Before purchasing a phone, laptop, AC, refrigerator or vehicle, independent buying advice strips away marketing jargon and helps you focus on durability, after-sales service and total ownership cost.",
      hi: "फ़ोन, लैपटॉप, AC, फ्रिज या वाहन खरीदने से पहले स्वतंत्र सलाह आपको मार्केटिंग शब्दावली से दूर रखकर टिकाऊपन, सर्विस सुविधा और कुल खर्च समझने में मदद करती है।",
    },
    whoIsItFor: [
      { en: "Households planning a ₹10,000+ electronics or appliance purchase", hi: "₹10,000+ के इलेक्ट्रॉनिक्स या उपकरण खरीदने वाले परिवार" },
      { en: "Buyers overwhelmed by conflicting online reviews and store pitches", hi: "अलग-अलग रिव्यू और स्टोर सुझावों से भ्रमित ग्राहक" },
      { en: "First-time buyers wanting practical ownership guidance", hi: "पहली बार खरीददारी करने वाले ग्राहक" },
    ],
    whatWeCheck: [
      { en: "Real usage requirements vs paid headline features", hi: "असली ज़रूरत बनाम महँगे प्रचारित फ़ीचर" },
      { en: "Local service-centre availability and typical spare part clarity", hi: "स्थानीय सर्विस सेंटर उपलब्धता और स्पेयर पार्ट्स की स्पष्टता" },
      { en: "Energy efficiency, running costs and warranty inclusions", hi: "बिजली खपत, चलने का खर्च और वारंटी नियम" },
    ],
    whatYouReceive: [
      { en: "Shortlisted options matching your stated criteria", hi: "आपकी ज़रूरत के अनुसार चुने गए विकल्प" },
      { en: "Plain-language trade-offs for each option", hi: "हर विकल्प के फायदे और नुकसान सरल भाषा में" },
      { en: "Showroom or online seller checklist before payment", hi: "भुगतान से पहले शोरूम/ऑनलाइन विक्रेता चेकलिस्ट" },
    ],
    typicalInputs: [
      { en: "Product category & budget range", hi: "उत्पाद श्रेणी और बजट" },
      { en: "Primary usage details", hi: "मुख्य उपयोग का विवरण" },
      { en: "Shortlisted links or models (if any)", hi: "पसंद किए गए मॉडल या लिंक (यदि हों)" },
    ],
    sampleScenario: {
      label: { en: "Illustrative Example", hi: "उदाहरणात्मक उदाहरण" },
      situation: {
        en: "A family wants a 1.5-ton AC for a bedroom used 6 hours a night in a humid city and is confused between 3-star and 5-star models.",
        hi: "एक परिवार रात में 6 घंटे चलने वाले बेडरूम के लिए 1.5 टन AC लेना चाहता है और 3-स्टार व 5-स्टार मॉडल में असमंजस में है।",
      },
      howWeHelp: {
        en: "We explain expected payback timing based on daily usage hours, installation cost pitfalls and outdoor unit corrosion protection checks.",
        hi: "हम दैनिक उपयोग घंटों के आधार पर बिजली बचत, इंस्टॉलेशन खर्च और आउटडोर यूनिट सुरक्षा की जाँच समझाते हैं।",
      },
    },
    startingFeeLabel: { en: "Demo fee: ₹299*", hi: "डेमो शुल्क: ₹299*" },
    feeAmount: 299,
    turnaroundLabel: { en: "Illustrative turnaround: 24 hrs", hi: "उदाहरण समय: 24 घंटे" },
    active: true,
  },
  {
    id: "srv-2",
    slug: "product-comparison",
    icon: "Scale",
    title: { en: "Product Comparison", hi: "उत्पाद तुलना" },
    shortDescription: {
      en: "Side-by-side unbiased breakdown of 2 to 4 shortlisted models based on your priorities.",
      hi: "आपकी प्राथमिकताओं के आधार पर 2 से 4 चुने हुए मॉडलों की निष्पक्ष तुलना।",
    },
    fullDescription: {
      en: "Specifications alone rarely tell the full story. Our structured comparison evaluates everyday usability, warranty differences, hidden costs and long-term maintenance across the models you are considering.",
      hi: "केवल स्पेसिफिकेशन शीट से पूरी सच्चाई नहीं दिखती। हमारी तुलना रोज़मर्रा के उपयोग, वारंटी अंतर, छिपे खर्चों और रखरखाव को साथ रखकर देखती है।",
    },
    whoIsItFor: [
      { en: "Buyers stuck between two or three close models", hi: "दो या तीन समान मॉडलों के बीच अटके ग्राहक" },
      { en: "Families comparing online exclusive vs offline retail variants", hi: "ऑनलाइन और ऑफलाइन वेरिएंट की तुलना करने वाले खरीदार" },
    ],
    whatWeCheck: [
      { en: "Meaningful differences vs minor spec-sheet padding", hi: "असली अंतर बनाम छोटे मार्केटिंग अंतर" },
      { en: "After-sales support, warranty length and exclusions", hi: "सर्विस सपोर्ट, वारंटी अवधि और अपवाद" },
      { en: "Accessory, installation and recurring consumable costs", hi: "एक्सेसरीज़, इंस्टॉलेशन और बार-बार होने वाला खर्च" },
    ],
    whatYouReceive: [
      { en: "Structured comparison matrix with reasoning", hi: "कारण सहित व्यवस्थित तुलना तालिका" },
      { en: "Clear trade-off notes for different household priorities", hi: "अलग-अलग ज़रूरतों के लिए स्पष्ट निष्कर्ष" },
    ],
    typicalInputs: [
      { en: "Model names or product links", hi: "मॉडल के नाम या लिंक" },
      { en: "Quoted prices and warranty terms", hi: "मिली हुई कीमतें और वारंटी शर्तें" },
    ],
    sampleScenario: {
      label: { en: "Illustrative Example", hi: "उदाहरणात्मक उदाहरण" },
      situation: {
        en: "Comparing two ₹55,000 laptops where one offers a newer CPU and the other provides better screen brightness, keyboard durability and upgradeable RAM.",
        hi: "दो ₹55,000 के लैपटॉप की तुलना जहाँ एक में नया प्रोसेसर है और दूसरे में बेहतर स्क्रीन, टिकाऊ कीबोर्ड और अपग्रेड योग्य RAM है।",
      },
      howWeHelp: {
        en: "We map which specification genuinely affects your stated workload over 3–4 years of daily use.",
        hi: "हम स्पष्ट करते हैं कि आपके काम के लिए अगले 3–4 वर्षों में कौन-सा फ़ीचर वास्तव में ज़्यादा मायने रखता है।",
      },
    },
    startingFeeLabel: { en: "Demo fee: ₹249*", hi: "डेमो शुल्क: ₹249*" },
    feeAmount: 249,
    turnaroundLabel: { en: "Illustrative turnaround: 12–24 hrs", hi: "उदाहरण समय: 12–24 घंटे" },
    active: true,
  },
  {
    id: "srv-3",
    slug: "quotation-verification",
    icon: "FileSearch",
    title: { en: "Quotation Verification", hi: "कोटेशन सत्यापन" },
    shortDescription: {
      en: "Line-by-line review of appliance, vehicle or electrical repair bills before you approve work.",
      hi: "काम मंज़ूर करने से पहले उपकरण, वाहन या इलेक्ट्रिकल रिपेयर बिल की लाइन-दर-लाइन समीक्षा।",
    },
    fullDescription: {
      en: "Repair estimates often lump parts, consumables, labour and taxes into one figure. Quotation verification helps you identify missing details, duplicate charges, unclear warranty terms and questions to ask your technician.",
      hi: "रिपेयर एस्टिमेट में अक्सर पार्ट्स, लेबर और टैक्स बिना स्पष्टता के जोड़ दिए जाते हैं। यह सेवा अस्पष्ट शुल्क, दोहराए गए आइटम और पूछने योग्य सवालों को सामने लाती है।",
    },
    whoIsItFor: [
      { en: "Anyone holding a repair or service quotation above ₹1,500", hi: "₹1,500 से अधिक का रिपेयर या सर्विस कोटेशन रखने वाला कोई भी ग्राहक" },
      { en: "Vehicle owners reviewing periodic service job cards", hi: "सर्विस जॉब कार्ड देख रहे कार या बाइक मालिक" },
    ],
    whatWeCheck: [
      { en: "Itemized part descriptions vs vague lump-sum lines", hi: "स्पष्ट पार्ट विवरण बनाम गोल-मोल एकमुश्त शुल्क" },
      { en: "Duplicate labour charges and optional add-ons", hi: "दोहरा लेबर चार्ज और अनावश्यक वैकल्पिक जोड़" },
      { en: "Missing GST, diagnostic proof or part warranty notes", hi: "GST, जाँच प्रमाण और पार्ट वारंटी की अनुपस्थिति" },
    ],
    whatYouReceive: [
      { en: "Annotated quotation review with potential red flags", hi: "संभावित आपत्तिजनक बिंदुओं सहित कोटेशन समीक्षा" },
      { en: "Practical question list to verify with the vendor", hi: "वेंडर या तकनीशियन से पूछने योग्य सवालों की सूची" },
      { en: "Next-step checklist before authorising repair", hi: "काम शुरू कराने से पहले की चेकलिस्ट" },
    ],
    typicalInputs: [
      { en: "Quotation photo/PDF or line items", hi: "कोटेशन की फ़ोटो/PDF या आइटम सूची" },
      { en: "Product age and reported symptom", hi: "उत्पाद की उम्र और बताई गई समस्या" },
    ],
    sampleScenario: {
      label: { en: "Illustrative Example", hi: "उदाहरणात्मक उदाहरण" },
      situation: {
        en: "An AC technician provides an ₹8,000 estimate covering gas refill, PCB repair and deep service without noting leak testing.",
        hi: "AC तकनीशियन लीक टेस्ट बताए बिना गैस रिफिल, PCB रिपेयर और सर्विस का ₹8,000 का कोटेशन देता है।",
      },
      howWeHelp: {
        en: "We highlight why leak verification should precede refilling and list documentation to confirm before paying.",
        hi: "हम समझाते हैं कि रिफिल से पहले लीक टेस्ट क्यों ज़रूरी है और बिल पर कौन-सी लिखित पुष्टि लेनी चाहिए।",
      },
    },
    startingFeeLabel: { en: "Demo fee: ₹199*", hi: "डेमो शुल्क: ₹199*" },
    feeAmount: 199,
    turnaroundLabel: { en: "Illustrative turnaround: Same day – 24 hrs", hi: "उदाहरण समय: उसी दिन – 24 घंटे" },
    active: true,
  },
  {
    id: "srv-4",
    slug: "fair-price-guidance",
    icon: "IndianRupee",
    title: { en: "Fair Price Guidance", hi: "सही दाम मार्गदर्शन" },
    shortDescription: {
      en: "Understand real total cost including offers, exchange terms, installation and accessories.",
      hi: "ऑफ़र, एक्सचेंज शर्तें, इंस्टॉलेशन और एक्सेसरीज़ सहित वास्तविक कुल खर्च को समझें।",
    },
    fullDescription: {
      en: "Showroom discounts, festive sales and exchange bonuses can be confusing. We help you read the net effective price clearly, separate genuine offers from bundled extras and evaluate negotiation scope.",
      hi: "शोरूम डिस्काउंट, फ़ेस्टिव सेल और एक्सचेंज बोनस कई बार भ्रमित करते हैं। हम आपको शुद्ध प्रभावी कीमत और असली बनाम बंडल्ड ऑफ़र साफ समझाते हैं।",
    },
    whoIsItFor: [
      { en: "Buyers checking whether a quoted deal is genuinely worthwhile", hi: "यह जाँचने वाले ग्राहक कि ऑफर वाकई फायदेमंद है या नहीं" },
      { en: "Consumers evaluating multi-vendor quotes for appliances or vehicles", hi: "अलग-अलग डीलरों से मिले कोटेशन देखने वाले ग्राहक" },
    ],
    whatWeCheck: [
      { en: "Net payable price after taxes, delivery and mandatory add-ons", hi: "टैक्स, डिलीवरी और ज़रूरी चार्जेज़ के बाद कुल देय राशि" },
      { en: "Conditions attached to cashback, no-cost EMI or exchange", hi: "कैशबैक, EMI या एक्सचेंज से जुड़ी छिपी शर्तें" },
      { en: "On-road quote clarity for cars and bikes", hi: "कार और बाइक के ऑन-रोड कोटेशन की पारदर्शिता" },
    ],
    whatYouReceive: [
      { en: "Clear effective-price breakdown", hi: "प्रभावी कीमत का पारदर्शी विवरण" },
      { en: "List of negotiable or optional dealer add-ons", hi: "वैकल्पिक या चर्चा योग्य डीलर चार्जेज़ की सूची" },
    ],
    typicalInputs: [
      { en: "Dealer invoice/quote or online screenshot", hi: "डीलर कोटेशन या ऑनलाइन स्क्रीनशॉट" },
      { en: "City and payment preference", hi: "शहर और भुगतान तरीका" },
    ],
    sampleScenario: {
      label: { en: "Illustrative Example", hi: "उदाहरणात्मक उदाहरण" },
      situation: {
        en: "A showroom offers a ₹5,000 festive discount on a refrigerator while adding an optional ₹3,200 extended cover and ₹1,100 stand/stabiliser package.",
        hi: "शोरूम फ्रिज पर ₹5,000 छूट दिखाता है लेकिन ₹3,200 एक्सटेंडेड कवर और ₹1,100 एक्सेसरीज़ पैक जोड़ देता है।",
      },
      howWeHelp: {
        en: "We separate the appliance price from optional add-ons so you can judge the actual discount objectively.",
        hi: "हम उपकरण की असली कीमत को वैकल्पिक पैकेज से अलग कर सही तस्वीर दिखाते हैं।",
      },
    },
    startingFeeLabel: { en: "Demo fee: ₹199*", hi: "डेमो शुल्क: ₹199*" },
    feeAmount: 199,
    turnaroundLabel: { en: "Illustrative turnaround: 24 hrs", hi: "उदाहरण समय: 24 घंटे" },
    active: true,
  },
  {
    id: "srv-5",
    slug: "repair-vs-replace",
    icon: "RefreshCcw",
    title: { en: "Repair vs Replace", hi: "रिपेयर बनाम रिप्लेस" },
    shortDescription: {
      en: "Weigh repair cost, appliance age, energy use and warranty before deciding to fix or buy new.",
      hi: "मरम्मत कराएँ या नया लें — उम्र, खर्च, बिजली खपत और वारंटी के आधार पर स्पष्ट तुलना।",
    },
    fullDescription: {
      en: "Spending heavily on an aging appliance can feel risky, yet replacing a repairable machine unnecessarily wastes money. We review age, failure pattern, spare part availability and replacement cost to frame your decision calmly.",
      hi: "पुराने उपकरण पर बड़ा खर्च जोखिम भरा लग सकता है, वहीं ठीक हो सकने वाली चीज़ बदलना भी व्यर्थ है। हम उम्र, समस्या का पैटर्न, पार्ट्स और नए खर्च की संतुलित समीक्षा करते हैं।",
    },
    whoIsItFor: [
      { en: "Owners facing a high repair bill on appliances older than 4–5 years", hi: "4–5 साल से पुराने उपकरण पर बड़ा रिपेयर बिल देख रहे मालिक" },
      { en: "Households weighing repeat repairs vs a fresh warranty cycle", hi: "बार-बार होने वाली रिपेयर बनाम नई वारंटी में असमंजस" },
    ],
    whatWeCheck: [
      { en: "Repair quote as a share of comparable replacement cost", hi: "नए उत्पाद के मुकाबले रिपेयर खर्च का अनुपात" },
      { en: "Remaining practical lifespan and recurring fault risk", hi: "अनुमानित बची हुई उम्र और दोबारा खराबी की संभावना" },
      { en: "Ongoing energy or water efficiency difference", hi: "बिजली या पानी खपत का संभावित अंतर" },
    ],
    whatYouReceive: [
      { en: "Side-by-side financial comparison", hi: "आर्थिक तुलना का स्पष्ट खाका" },
      { en: "Additional diagnostic checks needed before deciding", hi: "फैसले से पहले ज़रूरी अतिरिक्त जाँचें" },
    ],
    typicalInputs: [
      { en: "Product age & original purchase price", hi: "उत्पाद की उम्र और खरीद कीमत" },
      { en: "Repair quotation & replacement estimate", hi: "रिपेयर कोटेशन और नए उत्पाद की अनुमानित कीमत" },
    ],
    sampleScenario: {
      label: { en: "Illustrative Example", hi: "उदाहरणात्मक उदाहरण" },
      situation: {
        en: "A 7-year-old washing machine requires a ₹6,500 drum and bearing quote while a similar new model costs ₹21,000.",
        hi: "7 साल पुरानी वॉशिंग मशीन के लिए ₹6,500 का ड्रम रिपेयर बिल है जबकि समान नया मॉडल ₹21,000 का है।",
      },
      howWeHelp: {
        en: "We compare the 31% repair ratio alongside motor warranty, rust condition and second-opinion diagnostic checks.",
        hi: "हम 31% रिपेयर अनुपात को मोटर वारंटी, बॉडी स्थिति और दूसरी जाँच के विकल्पों के साथ रखते हैं।",
      },
    },
    startingFeeLabel: { en: "Demo fee: ₹249*", hi: "डेमो शुल्क: ₹249*" },
    feeAmount: 249,
    turnaroundLabel: { en: "Illustrative turnaround: 24 hrs", hi: "उदाहरण समय: 24 घंटे" },
    active: true,
  },
  {
    id: "srv-6",
    slug: "warranty-guidance",
    icon: "ShieldCheck",
    title: { en: "Warranty Guidance", hi: "वारंटी मार्गदर्शन" },
    shortDescription: {
      en: "Decode standard warranty, extended plans, AMC contracts and claim exclusions in plain language.",
      hi: "स्टैंडर्ड वारंटी, एक्सटेंडेड प्लान, AMC और अपवादों को सरल भाषा में समझें।",
    },
    fullDescription: {
      en: "Fine print decides whether a warranty actually helps when something breaks. We review policy terms, AMC pricing, physical-damage exclusions and claim steps before you purchase an add-on plan.",
      hi: "खराबी आने पर वारंटी काम आएगी या नहीं, यह छोटे अक्षरों की शर्तों से तय होता है। हम प्लान खरीदने से पहले अपवाद, क्लेम प्रक्रिया और AMC कीमत समझाते हैं।",
    },
    whoIsItFor: [
      { en: "Buyers offered an extended warranty or AMC at checkout", hi: "खरीद के समय एक्सटेंडेड वारंटी या AMC ऑफर पा रहे ग्राहक" },
      { en: "Consumers uncertain whether a current fault is covered", hi: "यह जानने वाले ग्राहक कि मौजूदा खराबी वारंटी में आती है या नहीं" },
    ],
    whatWeCheck: [
      { en: "Coverage overlap with manufacturer standard warranty", hi: "कंपनी की सामान्य वारंटी से दोहराव" },
      { en: "Exclusions, depreciation clauses and claim caps", hi: "अपवाद, डिप्रिसिएशन नियम और क्लेम सीमाएँ" },
      { en: "Annual cost vs realistic expected maintenance", hi: "वार्षिक खर्च बनाम सामान्य रखरखाव जरूरत" },
    ],
    whatYouReceive: [
      { en: "Plain-language summary of inclusions and exclusions", hi: "क्या शामिल है और क्या नहीं — सरल सारांश" },
      { en: "Key questions to get answered in writing before buying", hi: "खरीद से पहले लिखित में पूछने योग्य सवाल" },
    ],
    typicalInputs: [
      { en: "Warranty brochure/PDF or checkout offer screenshot", hi: "वारंटी ब्रोशर/PDF या ऑफर स्क्रीनशॉट" },
      { en: "Purchase date and appliance details", hi: "खरीद तिथि और उपकरण विवरण" },
    ],
    sampleScenario: {
      label: { en: "Illustrative Example", hi: "उदाहरणात्मक उदाहरण" },
      situation: {
        en: "An RO service provider pitches a ₹4,800 annual AMC when only basic sediment and carbon filters may need scheduled replacement.",
        hi: "RO सर्विस प्रदाता ₹4,800 का वार्षिक AMC सुझाता है जबकि शायद केवल सामान्य फ़िल्टर बदलने की ज़रूरत हो।",
      },
      howWeHelp: {
        en: "We verify whether membrane, pump and electrical parts are actually included or excluded in the contract.",
        hi: "हम जाँचते हैं कि मेम्ब्रेन, पंप और इलेक्ट्रिकल पार्ट्स वाकई अनुबंध में शामिल हैं या बाहर रखे गए हैं।",
      },
    },
    startingFeeLabel: { en: "Demo fee: ₹199*", hi: "डेमो शुल्क: ₹199*" },
    feeAmount: 199,
    turnaroundLabel: { en: "Illustrative turnaround: 24 hrs", hi: "उदाहरण समय: 24 घंटे" },
    active: true,
  },
  {
    id: "srv-7",
    slug: "expert-consultation",
    icon: "MessagesSquare",
    title: { en: "Expert Consultation", hi: "विशेषज्ञ परामर्श" },
    shortDescription: {
      en: "Speak directly with a human advisor over chat, audio or video for complex buying or repair doubts.",
      hi: "जटिल खरीद या रिपेयर सवालों के लिए चैट, ऑडियो या वीडियो पर सीधे मानवीय सलाहकार से बात करें।",
    },
    fullDescription: {
      en: "Some decisions combine multiple quotes, family budgets and urgent timelines. A focused 1-on-1 consultation lets you walk through your exact context and leave with calm, structured next steps.",
      hi: "कुछ फैसलों में कई कोटेशन, परिवार का बजट और जल्दी निर्णय लेने की ज़रूरत शामिल होती है। 1-ऑन-1 परामर्श में आप अपनी पूरी स्थिति रखकर स्पष्ट अगले कदम समझ सकते हैं।",
    },
    whoIsItFor: [
      { en: "Major household upgrades or multiple simultaneous purchases", hi: "घर के बड़े अपग्रेड या एक साथ कई खरीददारी" },
      { en: "Urgent service disagreements requiring structured discussion", hi: "तुरंत चर्चा की ज़रूरत वाले सर्विस मामले" },
    ],
    whatWeCheck: [
      { en: "Your priorities, budget flexibility and timeline", hi: "आपकी प्राथमिकताएँ, बजट और समयसीमा" },
      { en: "All attached estimates, model sheets or history notes", hi: "सभी जुड़े हुए बिल, मॉडल और पिछली जानकारी" },
    ],
    whatYouReceive: [
      { en: "Scheduled chat, audio or video session (demo UI)", hi: "चैट, ऑडियो या वीडियो सत्र (डेमो UI)" },
      { en: "Written advice report summarizing key takeaways", hi: "मुख्य बिंदुओं के साथ लिखित सलाह रिपोर्ट" },
    ],
    typicalInputs: [
      { en: "Short summary of your decision", hi: "निर्णय का संक्षिप्त विवरण" },
      { en: "Preferred mode (chat/audio/video)", hi: "पसंदीदा माध्यम (चैट/ऑडियो/वीडियो)" },
    ],
    sampleScenario: {
      label: { en: "Illustrative Example", hi: "उदाहरणात्मक उदाहरण" },
      situation: {
        en: "A family renovating a kitchen needs help sequencing appliance purchases across fridge, RO purifier, chimney and wiring checks.",
        hi: "रसोई नवीनीकरण करा रहा परिवार फ्रिज, RO, चिमनी और इलेक्ट्रिकल जाँच के बजट और क्रम को लेकर सलाह चाहता है।",
      },
      howWeHelp: {
        en: "A single consultation organizes priorities, separates essential specs from cosmetic upgrades and flags installation prep early.",
        hi: "एक सत्र में प्राथमिकताओं को व्यवस्थित किया जाता है और ज़रूरी बनाम गैर-ज़रूरी खर्च अलग किए जाते हैं।",
      },
    },
    startingFeeLabel: { en: "Demo fee: ₹499*", hi: "डेमो शुल्क: ₹499*" },
    feeAmount: 499,
    turnaroundLabel: { en: "Illustrative slot: Next available", hi: "उदाहरण स्लॉट: अगला उपलब्ध" },
    active: true,
  },
  {
    id: "srv-8",
    slug: "second-hand-guidance",
    icon: "History",
    title: { en: "Second-hand Product Guidance", hi: "सेकंड-हैंड उत्पाद मार्गदर्शन" },
    shortDescription: {
      en: "Inspection checklists, pricing sanity checks and document verification for used purchases.",
      hi: "पुराने उत्पाद खरीदते समय जाँच सूची, कीमत की समझ और दस्तावेज़ सत्यापन मार्गदर्शन।",
    },
    fullDescription: {
      en: "Used phones, laptops, bikes and cars can offer strong value — or expensive hidden repairs. We help you prepare a practical inspection checklist and spot red flags before transferring money.",
      hi: "पुराने फ़ोन, लैपटॉप, बाइक या कार अच्छे दाम पर मिल सकते हैं — या छिपे रिपेयर खर्च बन सकते हैं। हम पैसे देने से पहले जाँचने योग्य बिंदुओं की तैयारी कराते हैं।",
    },
    whoIsItFor: [
      { en: "Buyers considering a used phone, laptop, car, bike or appliance", hi: "पुराना फ़ोन, लैपटॉप, कार, बाइक या उपकरण देखने वाले ग्राहक" },
      { en: "Sellers wanting fair documentation expectations", hi: "सही दस्तावेज़ प्रक्रिया समझने वाले ग्राहक" },
    ],
    whatWeCheck: [
      { en: "Original invoice, ownership transfer and warranty status", hi: "असली बिल, स्वामित्व ट्रांसफर और वारंटी स्थिति" },
      { en: "Category-specific physical & functional inspection steps", hi: "श्रेणी के अनुसार भौतिक और कार्यशीलता जाँच" },
      { en: "Upcoming wear-and-tear costs (battery, tyres, service)", hi: "आगामी रखरखाव खर्च (बैटरी, टायर, सर्विस)" },
    ],
    whatYouReceive: [
      { en: "Tailored pre-purchase inspection checklist", hi: "खरीद से पहले की विशेष जाँच सूची" },
      { en: "Risk flags and document requirements list", hi: "जोखिम संकेत और आवश्यक दस्तावेज़ सूची" },
    ],
    typicalInputs: [
      { en: "Listing screenshots, age and asking price", hi: "लिस्टिंग स्क्रीनशॉट, उम्र और माँगी गई कीमत" },
      { en: "Available service or bill history", hi: "उपलब्ध सर्विस या बिल इतिहास" },
    ],
    sampleScenario: {
      label: { en: "Illustrative Example", hi: "उदाहरणात्मक उदाहरण" },
      situation: {
        en: "A buyer finds a 3-year-old scooter online at a tempting price but has not checked pending challans, tyre wear or service booklet entries.",
        hi: "एक खरीदार को ऑनलाइन 3 साल पुराना स्कूटर अच्छे दाम में दिखता है लेकिन उसने चालान, टायर और सर्विस रिकॉर्ड नहीं देखा।",
      },
      howWeHelp: {
        en: "We list immediate document checks, estimated near-term upkeep items and safe handover steps.",
        hi: "हम ज़रूरी दस्तावेज़ जाँच, निकट भविष्य के खर्च और सुरक्षित हैंडओवर के कदम स्पष्ट करते हैं।",
      },
    },
    startingFeeLabel: { en: "Demo fee: ₹299*", hi: "डेमो शुल्क: ₹299*" },
    feeAmount: 299,
    turnaroundLabel: { en: "Illustrative turnaround: 24 hrs", hi: "उदाहरण समय: 24 घंटे" },
    active: true,
  },
];
