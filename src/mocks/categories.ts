import type { CategoryItem } from "@/types";

export const mockCategories: CategoryItem[] = [
  {
    id: "cat-1",
    slug: "mobile-phones",
    icon: "Smartphone",
    group: "electronics",
    title: { en: "Mobile Phones", hi: "मोबाइल फ़ोन" },
    shortDescription: {
      en: "Buying comparisons, display/battery repair quotes, exchange value checks and warranty doubts.",
      hi: "खरीद तुलना, स्क्रीन/बैटरी रिपेयर कोटेशन, एक्सचेंज मूल्यांकन और वारंटी सवाल।",
    },
    fullDescription: {
      en: "From choosing the right ₹15,000 everyday smartphone to verifying a cracked-screen replacement quote or checking used phone authenticity, we help you avoid overpaying or buying mismatched specs.",
      hi: "सही ₹15,000 स्मार्टफोन चुनने से लेकर स्क्रीन रिप्लेसमेंट बिल जाँचने और पुराने फ़ोन की स्थिति समझने तक — हर कदम पर निष्पक्ष मार्गदर्शन।",
    },
    commonSituations: [
      { en: "Comparing 2–3 phones with similar marketing specs", hi: "एक जैसे स्पेक्स वाले 2–3 फ़ोन की तुलना" },
      { en: "Checking authorised vs local screen replacement quotes", hi: "अधिकृत बनाम लोकल स्क्रीन रिप्लेसमेंट कोटेशन" },
      { en: "Deciding on extended warranty or accidental damage plans", hi: "एक्सटेंडेड वारंटी या डैमेज प्रोटेक्शन पर फैसला" },
    ],
    commonQuestions: [
      { en: "Do I really need more RAM or storage for my usage?", hi: "क्या मेरे उपयोग के लिए अधिक RAM या स्टोरेज ज़रूरी है?" },
      { en: "Is repairing a 3-year-old phone display worth it?", hi: "क्या 3 साल पुराने फ़ोन की स्क्रीन बदलवाना सही है?" },
    ],
    typicalDocuments: [
      { en: "Product link or showroom quote", hi: "उत्पाद लिंक या शोरूम कोटेशन" },
      { en: "Service-centre repair estimate", hi: "सर्विस सेंटर का रिपेयर एस्टिमेट" },
      { en: "Original invoice (for warranty/exchange)", hi: "मूल बिल (वारंटी/एक्सचेंज हेतु)" },
    ],
    keyChecks: [
      { en: "Software update policy and service-centre reach", hi: "सॉफ्टवेयर अपडेट नीति और सर्विस उपलब्धता" },
      { en: "Part originality and post-repair warranty", hi: "पार्ट की असलियत और रिपेयर वारंटी" },
      { en: "Battery health and charging accessories included", hi: "बैटरी स्थिति और शामिल चार्जर/एक्सेसरीज़" },
    ],
    active: true,
  },
  {
    id: "cat-2",
    slug: "laptops",
    icon: "Laptop",
    group: "electronics",
    title: { en: "Laptops", hi: "लैपटॉप" },
    shortDescription: {
      en: "Work/study laptop selection, upgrade advice, motherboard quotes and used laptop checks.",
      hi: "काम/पढ़ाई के लिए लैपटॉप चयन, अपग्रेड सलाह, मदरबोर्ड कोटेशन और पुराने लैपटॉप की जाँच।",
    },
    fullDescription: {
      en: "Laptop prices vary wildly for subtle differences in displays, thermals, RAM upgradeability and hinges. We help students, families and professionals pick or repair sensibly.",
      hi: "डिस्प्ले, थर्मल्स, RAM अपग्रेड और हिंज गुणवत्ता के छोटे अंतर से लैपटॉप कीमत बहुत बदल जाती है। हम छात्रों और परिवारों को सही चुनाव में मदद करते हैं।",
    },
    commonSituations: [
      { en: "Choosing a student or office laptop under a fixed budget", hi: "तय बजट में छात्र या ऑफिस लैपटॉप चुनना" },
      { en: "Verifying SSD/RAM upgrade vs full motherboard replacement", hi: "SSD/RAM अपग्रेड बनाम मदरबोर्ड रिप्लेसमेंट की जाँच" },
      { en: "Evaluating refurbished or second-hand laptops", hi: "रिफर्बिश्ड या पुराने लैपटॉप का मूल्यांकन" },
    ],
    commonQuestions: [
      { en: "Will an SSD/RAM upgrade fix my slow laptop?", hi: "क्या SSD/RAM अपग्रेड से मेरा धीमा लैपटॉप ठीक हो जाएगा?" },
      { en: "Is accidental damage protection worth adding?", hi: "क्या एक्सीडेंटल डैमेज प्रोटेक्शन लेना उपयोगी है?" },
    ],
    typicalDocuments: [
      { en: "Shortlisted spec sheets", hi: "चुने गए मॉडलों की स्पेक्स शीट" },
      { en: "Repair shop estimate", hi: "रिपेयर शॉप एस्टिमेट" },
    ],
    keyChecks: [
      { en: "RAM/storage upgrade slots and battery replacement cost", hi: "RAM/स्टोरेज स्लॉट और बैटरी खर्च" },
      { en: "Processor generation vs model age", hi: "प्रोसेसर जनरेशन और मॉडल की उम्र" },
    ],
    active: true,
  },
  {
    id: "cat-3",
    slug: "television",
    icon: "Tv",
    group: "electronics",
    title: { en: "Television", hi: "टेलीविज़न" },
    shortDescription: {
      en: "Room-size TV guidance, panel repair vs replace reviews and smart TV warranty clarity.",
      hi: "कमरे के अनुसार TV चयन, पैनल रिपेयर बनाम नया TV और वारंटी स्पष्टता।",
    },
    fullDescription: {
      en: "When a TV panel fails or showroom lighting makes every screen look bright, calm advice helps you compare real viewing distance, panel costs and warranty coverage.",
      hi: "TV पैनल खराब होने पर या शोरूम लाइटिंग में सब स्क्रीन समान दिखने पर, शांत सलाह आपको सही दूरी, खर्च और वारंटी समझने में मदद करती है।",
    },
    commonSituations: [
      { en: "Panel replacement quote approaching new TV cost", hi: "पैनल बदलने का खर्च नए TV के करीब होना" },
      { en: "Choosing right screen size for viewing distance", hi: "देखने की दूरी के अनुसार सही स्क्रीन साइज़ चुनना" },
    ],
    commonQuestions: [
      { en: "Why does panel repair cost so much?", hi: "पैनल रिपेयर इतना महँगा क्यों होता है?" },
      { en: "What should I check in a TV warranty?", hi: "TV वारंटी में क्या देखना चाहिए?" },
    ],
    typicalDocuments: [
      { en: "TV model sticker photo & repair quote", hi: "TV मॉडल स्टिकर फ़ोटो और रिपेयर कोटेशन" },
    ],
    keyChecks: [
      { en: "Viewing distance & room lighting", hi: "देखने की दूरी और कमरे की रोशनी" },
      { en: "Panel warranty vs motherboard coverage", hi: "पैनल वारंटी बनाम मदरबोर्ड कवर" },
    ],
    active: true,
  },
  {
    id: "cat-4",
    slug: "air-conditioners",
    icon: "Wind",
    group: "appliances",
    title: { en: "Air Conditioners", hi: "एयर कंडीशनर (AC)" },
    shortDescription: {
      en: "Tonnage selection, gas-refill & PCB quotes, annual servicing checks and repair vs replace.",
      hi: "टन क्षमता चयन, गैस रिफिल व PCB कोटेशन, वार्षिक सर्विस जाँच और रिपेयर बनाम रिप्लेस।",
    },
    fullDescription: {
      en: "AC servicing and repair bills are among the most common sources of household confusion. From verifying gas-refill claims to sizing a split AC for Indian summers, we break it down plainly.",
      hi: "AC सर्विस और रिपेयर बिल घरेलू परिवारों के लिए सबसे आम चिंता हैं। गैस रिफिल दावों से लेकर सही क्षमता चुनने तक — सब कुछ सरल भाषा में।",
    },
    commonSituations: [
      { en: "Gas refill quoted without mentioning leak test", hi: "लीक टेस्ट बताए बिना गैस रिफिल का बिल" },
      { en: "PCB repair vs replacement on older inverter ACs", hi: "पुराने इन्वर्टर AC पर PCB रिपेयर बनाम बदलाव" },
      { en: "Extra copper pipe and mounting charges during installation", hi: "इंस्टॉलेशन के दौरान अतिरिक्त कॉपर पाइप और ब्रैकेट शुल्क" },
    ],
    commonQuestions: [
      { en: "Does an AC really need gas refilling every summer?", hi: "क्या AC में हर गर्मी गैस भरवाना ज़रूरी होता है?" },
      { en: "3-star vs 5-star: which fits my usage hours?", hi: "3-स्टार बनाम 5-स्टार: मेरे उपयोग के लिए कौन-सा ठीक है?" },
    ],
    typicalDocuments: [
      { en: "Technician estimate or handwritten bill", hi: "तकनीशियन एस्टिमेट या हाथ से लिखा बिल" },
      { en: "Room size & usage hours", hi: "कमरे का आकार और दैनिक उपयोग घंटे" },
    ],
    keyChecks: [
      { en: "Leak detection before any refrigerant charge", hi: "गैस भरने से पहले लीक टेस्ट" },
      { en: "Written warranty on repaired PCB or compressor", hi: "रिपेयर हुए PCB या कंप्रेसर पर लिखित वारंटी" },
    ],
    active: true,
  },
  {
    id: "cat-5",
    slug: "refrigerators",
    icon: "Refrigerator",
    group: "appliances",
    title: { en: "Refrigerators", hi: "रेफ़्रिजरेटर (फ्रिज)" },
    shortDescription: {
      en: "Capacity guidance, compressor & cooling repair reviews and warranty clarity.",
      hi: "क्षमता चयन, कंप्रेसर व कूलिंग रिपेयर समीक्षा और वारंटी स्पष्टता।",
    },
    fullDescription: {
      en: "Understanding compressor warranties, convertible features and cooling-issue quotes prevents rushed replacements or recurring repair bills.",
      hi: "कंप्रेसर वारंटी, कन्वर्टिबल फ़ीचर और कूलिंग समस्या के बिल को समझकर आप जल्दबाज़ी में होने वाले बड़े खर्च से बच सकते हैं।",
    },
    commonSituations: [
      { en: "Cooling loss quoted as compressor failure without relay check", hi: "रिले जाँच के बिना सीधे कंप्रेसर खराब बताना" },
      { en: "Single vs double-door sizing for family needs", hi: "परिवार के आकार के अनुसार सिंगल बनाम डबल डोर" },
    ],
    commonQuestions: [
      { en: "If compressor has a 10-year warranty, why is there a bill?", hi: "10 साल की कंप्रेसर वारंटी होने पर भी बिल क्यों?" },
    ],
    typicalDocuments: [
      { en: "Service estimate & warranty card", hi: "सर्विस एस्टिमेट और वारंटी कार्ड" },
    ],
    keyChecks: [
      { en: "Distinguishing gas/labour exclusions inside compressor warranty", hi: "कंप्रेसर वारंटी में गैस और लेबर के नियम" },
    ],
    active: true,
  },
  {
    id: "cat-6",
    slug: "washing-machines",
    icon: "WashingMachine",
    group: "appliances",
    title: { en: "Washing Machines", hi: "वॉशिंग मशीन" },
    shortDescription: {
      en: "Top-load vs front-load advice, drum/motor repair bills and water-pressure suitability.",
      hi: "टॉप-लोड बनाम फ्रंट-लोड सलाह, ड्रम/मोटर रिपेयर बिल और पानी दबाव उपयुक्तता।",
    },
    fullDescription: {
      en: "Evaluate hard-water impact, drain pump repairs, drum bearing quotes and machine age before approving costly repairs or choosing a new washer.",
      hi: "हार्ड वाटर का असर, ड्रेन पंप रिपेयर, ड्रम बेयरिंग बिल और मशीन की उम्र देखकर ही नया लेने या रिपेयर कराने का फैसला करें।",
    },
    commonSituations: [
      { en: "Drum/spider-arm replacement quote on aging front-load washer", hi: "पुरानी फ्रंट-लोड मशीन में ड्रम बदलने का महँगा बिल" },
      { en: "Descaling and add-on powders pushed during demo visits", hi: "डेमो के समय अतिरिक्त पाउडर या डीस्केलर बेचना" },
    ],
    commonQuestions: [
      { en: "Are branded descalers mandatory for warranty?", hi: "क्या वारंटी के लिए कंपनी का डीस्केलर ज़रूरी है?" },
    ],
    typicalDocuments: [
      { en: "Repair quotation & machine age", hi: "रिपेयर कोटेशन और मशीन की उम्र" },
    ],
    keyChecks: [
      { en: "Water pressure compatibility & installation space", hi: "पानी का दबाव और रखने की जगह" },
    ],
    active: true,
  },
  {
    id: "cat-7",
    slug: "ro-water-purifiers",
    icon: "Droplets",
    group: "appliances",
    title: { en: "RO Water Purifiers", hi: "RO वाटर प्यूरीफायर" },
    shortDescription: {
      en: "TDS suitability checks, filter/membrane quotes and AMC transparency.",
      hi: "TDS उपयुक्तता जाँच, फ़िल्टर/मेम्ब्रेन कोटेशन और AMC पारदर्शिता।",
    },
    fullDescription: {
      en: "RO upkeep often becomes an expensive annual surprise. Know what your input TDS needs, which filters genuinely require scheduled replacement and what an AMC actually covers.",
      hi: "RO का सालाना खर्च कई बार चौंका देता है। जानें कि आपके पानी के TDS के अनुसार क्या ज़रूरी है और AMC में क्या शामिल होता है।",
    },
    commonSituations: [
      { en: "Entire filter kit recommended when only sediment filter is clogged", hi: "केवल सेडिमेंट फ़िल्टर जाम होने पर पूरा किट बदलना" },
      { en: "Annual AMC pricing vs pay-as-you-go filter cost", hi: "वार्षिक AMC बनाम ज़रूरत पर फ़िल्टर बदलवाने का खर्च" },
    ],
    commonQuestions: [
      { en: "Does my home actually need RO based on water TDS?", hi: "क्या मेरे घर के पानी के TDS के अनुसार RO ज़रूरी है?" },
    ],
    typicalDocuments: [
      { en: "AMC contract PDF & recent TDS reading", hi: "AMC अनुबंध PDF और हालिया TDS रीडिंग" },
    ],
    keyChecks: [
      { en: "Individual part warranty vs service visit inclusion", hi: "अलग पार्ट वारंटी और विज़िट शुल्क की स्पष्टता" },
    ],
    active: true,
  },
  {
    id: "cat-8",
    slug: "cars",
    icon: "Car",
    group: "vehicles",
    title: { en: "Cars", hi: "कार" },
    shortDescription: {
      en: "On-road quote breakdowns, periodic service job-cards, insurance add-ons and used car checks.",
      hi: "ऑन-रोड कोटेशन समीक्षा, सर्विस जॉब-कार्ड, इंश्योरेंस ऐड-ऑन और पुरानी कार की जाँच।",
    },
    fullDescription: {
      en: "Dealer quotes and service centre job cards routinely bundle optional coatings, additives and handling fees. We help you separate manufacturer-recommended items from upsells.",
      hi: "डीलर कोटेशन और सर्विस जॉब कार्ड में अक्सर वैकल्पिक कोटिंग और एडिटिव जुड़े होते हैं। हम कंपनी की ज़रूरी सर्विस को अपसेल से अलग करने में मदद करते हैं।",
    },
    commonSituations: [
      { en: "New car proforma invoice with handling/accessory packages", hi: "नई कार के कोटेशन में हैंडलिंग और एक्सेसरी पैक" },
      { en: "Service job card padded with AC disinfectant & engine flush", hi: "सर्विस बिल में गैर-ज़रूरी फ़्लश और कोटिंग जोड़ना" },
      { en: "Pre-purchase document & inspection checklist for used cars", hi: "पुरानी कार खरीदने से पहले दस्तावेज़ और जाँच सूची" },
    ],
    commonQuestions: [
      { en: "Is buying insurance directly from the dealer mandatory?", hi: "क्या डीलर से ही इंश्योरेंस लेना अनिवार्य है?" },
    ],
    typicalDocuments: [
      { en: "Proforma invoice or workshop job card", hi: "प्रोफ़ॉर्मा इनवॉइस या वर्कशॉप जॉब कार्ड" },
    ],
    keyChecks: [
      { en: "Cross-checking service items against owner's manual schedule", hi: "ओनर मैनुअल शेड्यूल से सर्विस आइटम मिलाना" },
    ],
    active: true,
  },
  {
    id: "cat-9",
    slug: "bikes",
    icon: "Bike",
    group: "vehicles",
    title: { en: "Bikes", hi: "बाइक व स्कूटर" },
    shortDescription: {
      en: "Buying comparisons, servicing bill checks, accident repair quotes and used two-wheeler prep.",
      hi: "खरीद तुलना, सर्विस बिल जाँच, रिपेयर कोटेशन और पुरानी बाइक/स्कूटर की तैयारी।",
    },
    fullDescription: {
      en: "From comparing commuter bikes and EV scooters to checking periodic service bills and second-hand handover papers, get straightforward advice before you pay.",
      hi: "कम्यूटर बाइक व EV स्कूटर तुलना से लेकर सर्विस बिल और सेकंड-हैंड कागज़ात जाँचने तक — हर कदम पर सीधी सलाह।",
    },
    commonSituations: [
      { en: "Unexpected consumables added during free/paid service", hi: "फ्री/पेड सर्विस के दौरान अचानक जोड़े गए खर्च" },
      { en: "EV vs petrol total-cost assessment for daily commute", hi: "दैनिक आवागमन के लिए EV बनाम पेट्रोल लागत तुलना" },
    ],
    commonQuestions: [
      { en: "Which documents must I check before buying a used scooter?", hi: "पुराना स्कूटर लेने से पहले कौन से दस्तावेज़ देखूँ?" },
    ],
    typicalDocuments: [
      { en: "Dealer quote or service estimate", hi: "डीलर कोटेशन या सर्विस एस्टिमेट" },
    ],
    keyChecks: [
      { en: "Challan, RC hypothecation and service record check", hi: "चालान, RC और सर्विस रिकॉर्ड की जाँच" },
    ],
    active: true,
  },
  {
    id: "cat-10",
    slug: "electrical-services",
    icon: "Zap",
    group: "home",
    title: { en: "Electrical Services", hi: "इलेक्ट्रिकल सेवाएँ" },
    shortDescription: {
      en: "Wiring estimates, inverter/UPS sizing, MCB panel quotes and material-spec reviews.",
      hi: "वायरिंग एस्टिमेट, इन्वर्टर/UPS क्षमता, MCB पैनल कोटेशन और सामग्री जाँच।",
    },
    fullDescription: {
      en: "Home electrical quotes are hard to compare when wire gauges, MCB brands and labour units aren't standardised. We help you read and structure quotes clearly — note we do not replace licensed on-site safety inspection.",
      hi: "जब वायर गेज, MCB ब्रांड और लेबर इकाई स्पष्ट न हों तो इलेक्ट्रिकल कोटेशन समझना कठिन होता है। हम कोटेशन स्पष्ट करने में मदद करते हैं (यह ऑन-साइट लाइसेंस्ड जाँच का विकल्प नहीं है)।",
    },
    commonSituations: [
      { en: "Comparing two contractor quotes for room/home rewiring", hi: "घर या कमरे की वायरिंग के दो ठेकेदार कोटेशन की तुलना" },
      { en: "Selecting inverter battery capacity for backup needs", hi: "ज़रूरत के अनुसार इन्वर्टर बैटरी क्षमता चुनना" },
    ],
    commonQuestions: [
      { en: "How should I request an itemized electrical quotation?", hi: "अलग-अलग आइटम वाला इलेक्ट्रिकल कोटेशन कैसे माँगें?" },
    ],
    typicalDocuments: [
      { en: "Contractor quotation with point/material list", hi: "पॉइंट/सामग्री सूची वाला कोटेशन" },
    ],
    keyChecks: [
      { en: "Wire gauge, brand grade and labour vs material separation", hi: "वायर गेज, ब्रांड और लेबर व सामग्री का अलग विवरण" },
    ],
    active: true,
  },
  {
    id: "cat-11",
    slug: "other-products",
    icon: "Package",
    group: "home",
    title: { en: "Other Products", hi: "अन्य उत्पाद" },
    shortDescription: {
      en: "Chimneys, geysers, microwaves, furniture, solar/UPS setups and miscellaneous service bills.",
      hi: "चिमनी, गीज़र, माइक्रोवेव, फर्नीचर, सोलर/UPS और अन्य सर्विस बिल।",
    },
    fullDescription: {
      en: "If a purchase or service quotation matters to your household budget and does not fit neatly above, share it here. We review everyday consumer spending decisions with the same independent lens.",
      hi: "यदि कोई खर्च आपके परिवार के बजट के लिए महत्वपूर्ण है और ऊपर की श्रेणी में नहीं आता, तो उसे यहाँ साझा करें।",
    },
    commonSituations: [
      { en: "Evaluating kitchen appliance or home-improvement quotations", hi: "रसोई उपकरण या घरेलू काम के कोटेशन की समीक्षा" },
      { en: "Understanding service contracts and warranty exclusions", hi: "सर्विस अनुबंध और वारंटी शर्तों को समझना" },
    ],
    commonQuestions: [
      { en: "Can I submit a quote for a product not listed above?", hi: "क्या मैं ऊपर न दिए गए उत्पाद का कोटेशन भी भेज सकता हूँ?" },
    ],
    typicalDocuments: [
      { en: "Any quote, invoice or brochure photo/PDF", hi: "कोई भी कोटेशन, बिल या ब्रोशर फ़ोटो/PDF" },
    ],
    keyChecks: [
      { en: "Total cost, exclusions and practical vendor questions", hi: "कुल खर्च, अपवाद और वेंडर से पूछने योग्य सवाल" },
    ],
    active: true,
  },
];
