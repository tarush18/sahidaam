import type { ArticleItem } from "@/types";

export const mockArticles: ArticleItem[] = [
  {
    id: "art-1",
    slug: "ac-repair-quotation-checklist-before-you-pay",
    type: "repair_guide",
    categorySlug: "air-conditioners",
    title: {
      en: "7 Things to Verify on an AC Repair Quotation Before Approving Work",
      hi: "AC रिपेयर कोटेशन मंज़ूर करने से पहले जाँचने योग्य 7 ज़रूरी बातें",
    },
    summary: {
      en: "How to spot vague gas-refill lines, check leak-testing requirements and ask for clear part warranty terms.",
      hi: "अस्पष्ट गैस रिफिल शुल्क, लीक टेस्ट की ज़रूरत और पार्ट वारंटी शर्तों को कैसे पहचानें।",
    },
    readTime: { en: "5 min read", hi: "5 मिनट पठन" },
    publishedLabel: { en: "Editorial Guide", hi: "उपभोक्ता गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/ac-scenario.jpg",
    tags: ["AC", "Quotation", "Repair"],
    featured: true,
    sections: [
      {
        heading: {
          en: "1. Separate diagnosis from gas refilling",
          hi: "1. जाँच (डायग्नोसिस) और गैस रिफिल को अलग-अलग देखें",
        },
        paragraphs: [
          {
            en: "An air conditioner operates as a sealed loop. Refrigerant does not normally vanish with seasonal use — if cooling drops because of low gas, a leak is usually present.",
            hi: "AC एक बंद सिस्टम की तरह काम करता है। सामान्य उपयोग से गैस अपने आप खत्म नहीं होती — अगर गैस कम होने से कूलिंग घटती है, तो आमतौर पर कहीं लीक होता है।",
          },
          {
            en: "Before approving a gas charge, ask the technician to specify how the leak was located and fixed.",
            hi: "गैस भरवाने की मंज़ूरी देने से पहले पूछें कि लीक कहाँ मिला और उसे कैसे ठीक किया गया।",
          },
        ],
        bullets: [
          { en: "Ask for pressure/nitrogen leak-test confirmation", hi: "प्रेशर/नाइट्रोजन लीक टेस्ट की पुष्टि माँगें" },
          { en: "Request the exact refrigerant type (e.g. R32 or R410A)", hi: "गैस का सही प्रकार लिखवाएँ (जैसे R32 या R410A)" },
        ],
      },
      {
        heading: {
          en: "2. Ask for written part warranty and old-part return",
          hi: "2. लिखित पार्ट वारंटी और पुराना पार्ट वापस लेने की बात करें",
        },
        paragraphs: [
          {
            en: "PCB repairs, capacitors and fan motors should carry a clear warranty period printed on the invoice, along with clarity on whether labour is included if the fault returns.",
            hi: "PCB रिपेयर, कैपेसिटर और फैन मोटर जैसे कामों पर बिल में लिखित वारंटी अवधि और दोबारा खराबी होने पर लेबर शुल्क की शर्त साफ होनी चाहिए।",
          },
        ],
      },
      {
        heading: {
          en: "3. Compare repair share against replacement age",
          hi: "3. AC की उम्र के मुकाबले रिपेयर खर्च की तुलना करें",
        },
        paragraphs: [
          {
            en: "When an aging unit faces repeated breakdowns, map the quoted amount alongside its original price, electricity star rating and expected remaining service years.",
            hi: "अगर पुराना AC बार-बार खराब हो रहा है, तो कोटेशन को उसकी खरीद कीमत, बिजली खपत रेटिंग और बची हुई उम्र के साथ रखकर देखें।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Itemized labour and spare-part lines", hi: "लेबर और स्पेयर पार्ट्स के अलग-अलग दाम" },
      { en: "Leak detection performed before gas refill", hi: "गैस रिफिल से पहले लीक टेस्ट की पुष्टि" },
      { en: "GST bill / receipt with technician details", hi: "GST बिल / रसीद और तकनीशियन विवरण" },
      { en: "Written warranty period for replaced parts", hi: "बदले गए पार्ट्स पर लिखित वारंटी अवधि" },
    ],
  },
  {
    id: "art-2",
    slug: "how-to-compare-smartphones-beyond-marketing-specs",
    type: "buying_guide",
    categorySlug: "mobile-phones",
    title: {
      en: "How to Compare Two Smartphones Without Falling for Spec-Sheet Hype",
      hi: "स्पेक्स के शोर में उलझे बिना दो स्मार्टफोन की सही तुलना कैसे करें",
    },
    summary: {
      en: "Focus on battery endurance, software support, display readability and local repairability instead of inflated camera numbers.",
      hi: "बड़े कैमरा नंबरों के बजाय बैटरी बैकअप, सॉफ्टवेयर अपडेट, डिस्प्ले स्पष्टता और स्थानीय रिपेयर सुविधा देखें।",
    },
    readTime: { en: "4 min read", hi: "4 मिनट पठन" },
    publishedLabel: { en: "Buying Guide", hi: "खरीद गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/buying-advice.jpg",
    tags: ["Mobile Phones", "Comparison", "Buying"],
    featured: true,
    sections: [
      {
        heading: {
          en: "Separate everyday reliability from headline numbers",
          hi: "रोज़मर्रा के भरोसे को बड़े विज्ञापन नंबरों से अलग रखें",
        },
        paragraphs: [
          {
            en: "Megapixel counts and synthetic benchmark numbers rarely predict whether a phone will still feel smooth, hold charge and receive security updates three years after purchase.",
            hi: "मेगापिक्सल या बेंचमार्क स्कोर यह नहीं बताते कि तीन साल बाद फ़ोन की बैटरी, सॉफ्टवेयर अपडेट और स्मूदनेस कैसी रहेगी।",
          },
        ],
        bullets: [
          { en: "Check promised OS and security update duration", hi: "OS और सिक्योरिटी अपडेट की अवधि जाँचें" },
          { en: "Verify service-centre presence in your city", hi: "अपने शहर में सर्विस सेंटर की उपलब्धता देखें" },
          { en: "Ask about approximate out-of-warranty display cost", hi: "वारंटी के बाद स्क्रीन बदलने के अनुमानित खर्च की जानकारी लें" },
        ],
      },
      {
        heading: {
          en: "Read showroom offers line by line",
          hi: "शोरूम ऑफ़र को लाइन-दर-लाइन पढ़ें",
        },
        paragraphs: [
          {
            en: "Compare the final cash outflow after factoring card cashback conditions, processing fees on EMIs and any bundled cover or accessory pack.",
            hi: "कार्ड कैशबैक की शर्तें, EMI प्रोसेसिंग शुल्क और साथ में जोड़े गए कवर या एक्सेसरीज़ जोड़कर असली देय कीमत देखें।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Charger included in box or separate cost?", hi: "चार्जर बॉक्स में है या अलग से लेना होगा?" },
      { en: "Software update years committed", hi: "सॉफ्टवेयर अपडेट के घोषित वर्ष" },
      { en: "Storage capacity for 3+ years of photos/apps", hi: "3+ साल के लिए पर्याप्त स्टोरेज" },
    ],
  },
  {
    id: "art-3",
    slug: "extended-warranty-and-amc-what-to-read-first",
    type: "buying_guide",
    categorySlug: "refrigerators",
    title: {
      en: "Extended Warranty & AMC Contracts: Fine Print Worth Checking First",
      hi: "एक्सटेंडेड वारंटी और AMC: साइन करने से पहले ये शर्तें ज़रूर पढ़ें",
    },
    summary: {
      en: "Understand overlap with manufacturer warranties, depreciation deductions and what is excluded during claims.",
      hi: "कंपनी वारंटी से दोहराव, डिप्रिसिएशन कटौती और क्लेम अपवादों को सरल भाषा में समझें।",
    },
    readTime: { en: "6 min read", hi: "6 मिनट पठन" },
    publishedLabel: { en: "Warranty Guide", hi: "वारंटी गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/warranty-guidance.jpg",
    tags: ["Warranty", "AMC", "Appliances"],
    featured: true,
    sections: [
      {
        heading: {
          en: "Check what the standard warranty already covers",
          hi: "पहले देखें कि स्टैंडर्ड वारंटी में क्या पहले से शामिल है",
        },
        paragraphs: [
          {
            en: "Many refrigerators, ACs and washing machines already advertise long compressor or motor warranties. Always ask whether consumables, PCB boards, gas refilling and technician visits are excluded.",
            hi: "कई फ्रिज, AC और वॉशिंग मशीन में कंप्रेसर या मोटर पर लंबी वारंटी पहले से मिलती है। यह जरूर पूछें कि PCB, गैस रिफिल और विज़िट शुल्क इसमें शामिल हैं या नहीं।",
          },
        ],
      },
      {
        heading: {
          en: "Verify the claim handler",
          hi: "यह जाँचें कि क्लेम कौन संभालेगा",
        },
        paragraphs: [
          {
            en: "Confirm whether an extended plan uses the brand's authorised service network or a third-party repair partner, and read the maximum payout cap per claim.",
            hi: "पुष्टि करें कि एक्सटेंडेड प्लान ब्रांड के अधिकृत सर्विस सेंटर के ज़रिए चलता है या किसी थर्ड-पार्टी पार्टनर के ज़रिए, और प्रति क्लेम अधिकतम सीमा क्या है।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Start date (after standard warranty or overlap?)", hi: "शुरुआती तारीख (स्टैंडर्ड वारंटी के बाद या साथ में?)" },
      { en: "List of excluded parts and damage types", hi: "बाहर रखे गए पार्ट्स और नुकसान की सूची" },
      { en: "Visit/handling fee per claim", hi: "प्रति क्लेम विज़िट या हैंडलिंग शुल्क" },
    ],
  },
  {
    id: "art-4",
    slug: "car-periodic-service-job-card-awareness",
    type: "repair_guide",
    categorySlug: "cars",
    title: {
      en: "Reading a Car Service Job Card: Mandatory Maintenance vs Add-Ons",
      hi: "कार सर्विस जॉब कार्ड कैसे पढ़ें: ज़रूरी काम बनाम अतिरिक्त ऐड-ऑन",
    },
    summary: {
      en: "Cross-check dealership estimates against your owner's manual before approving flushes, coatings or disinfectants.",
      hi: "फ़्लश, कोटिंग या अतिरिक्त स्प्रे मंज़ूर करने से पहले डीलर एस्टिमेट को ओनर मैनुअल से मिलाएँ।",
    },
    readTime: { en: "5 min read", hi: "5 मिनट पठन" },
    publishedLabel: { en: "Repair Guide", hi: "रिपेयर गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    tags: ["Cars", "Servicing", "Job Card"],
    sections: [
      {
        heading: {
          en: "Your owner's manual is the best starting checklist",
          hi: "ओनर मैनुअल आपकी सबसे भरोसेमंद चेकलिस्ट है",
        },
        paragraphs: [
          {
            en: "Manufacturers publish exact km/time intervals for engine oil, filters, brake fluid and coolant. Any extra treatment not listed there should be explained clearly as optional.",
            hi: "कार कंपनियाँ इंजन ऑयल, फ़िल्टर, ब्रेक फ़्लूइड और कूलेंट के लिए सटीक समय और किलोमीटर बताती हैं। इसके बाहर के किसी भी काम के लिए साफ पूछें कि वह वैकल्पिक है या ज़रूरी।",
          },
        ],
      },
    ],
  },
  {
    id: "art-5",
    slug: "reel-gas-refill-myth-ac-service",
    type: "reel",
    categorySlug: "air-conditioners",
    title: {
      en: "Does Every AC Need Gas Refilling Every Summer?",
      hi: "क्या हर गर्मी में AC में गैस भरवाना ज़रूरी है?",
    },
    summary: {
      en: "Short awareness reel placeholder explaining sealed-system AC cooling and when to request a leak test.",
      hi: "शॉर्ट जागरूकता रील प्लेसहोल्डर — AC के बंद सिस्टम और लीक टेस्ट को समझाने के लिए।",
    },
    readTime: { en: "60 sec reel", hi: "60 सेकंड रील" },
    publishedLabel: { en: "Reel Preview Slot", hi: "रील प्रीव्यू स्लॉट" },
    authorLabel: { en: "SahiDaam Social (Configurable)", hi: "SahiDaam सोशल (कॉन्फ़िगरेबल)" },
    image: "/images/ac-scenario.jpg",
    tags: ["Reel", "AC", "Awareness"],
    sections: [
      {
        heading: { en: "Video embed placeholder", hi: "वीडियो एम्बेड प्लेसहोल्डर" },
        paragraphs: [
          {
            en: "Connect SahiDaam's official Instagram Reel URL here when publishing. No external embed or fabricated view count is used in this frontend build.",
            hi: "पब्लिश करते समय यहाँ SahiDaam के आधिकारिक Instagram रील का लिंक जोड़ें। इस डेमो में कोई बाहरी एम्बेड या बनावटी व्यू काउंट नहीं रखा गया है।",
          },
        ],
      },
    ],
  },
  {
    id: "art-6",
    slug: "post-second-hand-vehicle-paper-check",
    type: "awareness_post",
    categorySlug: "bikes",
    title: {
      en: "5 Papers to Check Before Paying Token Money for a Used Bike or Car",
      hi: "पुरानी बाइक या कार का टोकन देने से पहले जाँचने वाले 5 कागज़ात",
    },
    summary: {
      en: "Carousel awareness post placeholder covering RC match, hypothecation, pending challans, insurance and service history.",
      hi: "RC मिलान, हाइपोथिकेशन, लंबित चालान, इंश्योरेंस और सर्विस इतिहास से जुड़ा जागरूकता पोस्ट प्लेसहोल्डर।",
    },
    readTime: { en: "2 min swipe", hi: "2 मिनट पोस्ट" },
    publishedLabel: { en: "Awareness Post Slot", hi: "जागरूकता पोस्ट स्लॉट" },
    authorLabel: { en: "SahiDaam Social (Configurable)", hi: "SahiDaam सोशल (कॉन्फ़िगरेबल)" },
    image: "/images/warranty-guidance.jpg",
    tags: ["Used Vehicle", "Documents", "Checklist"],
    sections: [
      {
        heading: { en: "Quick document reminders", hi: "त्वरित दस्तावेज़ जाँच सूची" },
        paragraphs: [
          {
            en: "Always verify engine/chassis numbers against the RC, confirm loan closure/NOC if hypothecated, check official challan status and review the service booklet before handover.",
            hi: "RC से इंजन/चेसिस नंबर मिलाएँ, लोन होने पर NOC की पुष्टि करें, चालान स्टेटस जाँचें और हैंडओवर से पहले सर्विस रिकॉर्ड देखें।",
          },
        ],
      },
    ],
  },
  {
    id: "art-7",
    slug: "3-star-vs-5-star-ac-which-to-buy-india",
    type: "buying_guide",
    categorySlug: "air-conditioners",
    title: {
      en: "3-Star vs 5-Star AC in India: Which Split AC Should You Buy?",
      hi: "3-स्टार बनाम 5-स्टार AC: आपके घर के लिए कौन-सा AC सही है?",
    },
    summary: {
      en: "Compare tonnage sizing, daily usage hours, installation extras, copper coil checks and stabilizer needs before buying a split AC.",
      hi: "कमरे के आकार, रोज़ के उपयोग घंटों, इंस्टॉलेशन खर्च और कॉपर कॉइल जाँच के आधार पर सही AC चुनें।",
    },
    readTime: { en: "5 min read", hi: "5 मिनट पठन" },
    publishedLabel: { en: "Buying Guide", hi: "खरीद गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/ac-scenario.jpg",
    tags: ["AC buying guide India", "3 star vs 5 star AC", "split AC checklist", "AC tonnage"],
    sections: [
      {
        heading: { en: "Match daily running hours, not showroom claims", hi: "शोरूम दावे नहीं, अपने रोज़ के उपयोग घंटे देखें" },
        paragraphs: [
          {
            en: "If an AC runs lightly (2–4 hours a day for a few summer months), the upfront price gap of a 5-star unit may take many years to recover. Heavy daily use (7+ hours or top-floor heat) usually benefits more from higher efficiency.",
            hi: "यदि AC दिन में सिर्फ 2–4 घंटे चलता है तो 5-स्टार की अतिरिक्त कीमत वसूल होने में कई साल लग सकते हैं। रोज़ 7+ घंटे या टॉप फ़्लोर के लिए अधिक दक्षता वाला मॉडल बेहतर रहता है।",
          },
        ],
        bullets: [
          { en: "Room size, floor height and direct afternoon sun affect tonnage", hi: "कमरे का आकार, मंज़िल और सीधी धूप से सही टन क्षमता तय होती है" },
          { en: "Confirm what installation includes: stand, copper pipe per foot and drain pipe", hi: "इंस्टॉलेशन में ब्रैकेट, अतिरिक्त कॉपर पाइप और ड्रेन पाइप का शुल्क पहले पूछें" },
        ],
      },
      {
        heading: { en: "Check PCB and compressor warranty exclusions", hi: "PCB और कंप्रेसर वारंटी के नियम पढ़ें" },
        paragraphs: [
          {
            en: "Long compressor warranties often exclude gas refilling, labour charges or annual preventive service requirements. Confirm written PCB coverage duration before paying.",
            hi: "लंबी कंप्रेसर वारंटी में अक्सर गैस रिफिल, लेबर शुल्क या वार्षिक सर्विस शर्तें अलग होती हैं। खरीद से पहले PCB वारंटी अवधि लिखित में जाँचें।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Measured room sq. ft. & ceiling heat check", hi: "कमरे का सही आकार और धूप की स्थिति" },
      { en: "Exact copper pipe rate per foot written upfront", hi: "अतिरिक्त कॉपर पाइप का प्रति फ़ीट रेट पहले से स्पष्ट" },
      { en: "Written PCB + compressor warranty conditions", hi: "PCB और कंप्रेसर वारंटी की लिखित शर्तें" },
    ],
  },
  {
    id: "art-8",
    slug: "laptop-buying-guide-students-office-india",
    type: "buying_guide",
    categorySlug: "laptops",
    title: {
      en: "Laptop Buying Checklist for Students & Office Use in India",
      hi: "छात्रों और ऑफिस के लिए लैपटॉप खरीदने से पहले ज़रूरी चेकलिस्ट",
    },
    summary: {
      en: "Avoid underpowered CPUs and soldered RAM traps. Focus on display clarity, battery life, hinge durability and upgradeability.",
      hi: "कमज़ोर प्रोसेसर और नॉन-अपग्रेडेबल RAM से बचें। स्क्रीन, बैटरी, हिंज और सर्विस सपोर्ट पर ध्यान दें।",
    },
    readTime: { en: "5 min read", hi: "5 मिनट पठन" },
    publishedLabel: { en: "Buying Guide", hi: "खरीद गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/buying-advice.jpg",
    tags: ["laptop buying guide India", "student laptop checklist", "office laptop", "RAM SSD upgrade"],
    sections: [
      {
        heading: { en: "Check upgradeability before paying", hi: "खरीदने से पहले अपग्रेड विकल्प जाँचें" },
        paragraphs: [
          {
            en: "Many slim laptops solder RAM directly onto the motherboard. Checking whether RAM and SSD can be upgraded later helps your laptop remain usable for 4+ years without an early replacement.",
            hi: "कई पतले लैपटॉप में RAM मदरबोर्ड पर फ़िक्स (soldered) होती है। पहले से जान लें कि RAM और SSD बाद में बढ़ाई जा सकती हैं या नहीं।",
          },
        ],
        bullets: [
          { en: "Check processor generation year, not only i3/i5/i7 labels", hi: "सिर्फ i3/i5/i7 नाम नहीं, प्रोसेसर की जनरेशन भी जाँचें" },
          { en: "Verify local service-centre reach and charger availability", hi: "अपने शहर में सर्विस सेंटर और चार्जर उपलब्धता देखें" },
        ],
      },
    ],
    checklist: [
      { en: "Confirmed RAM/SSD upgrade slots", hi: "RAM और SSD अपग्रेड स्लॉट की पुष्टि" },
      { en: "Display brightness & keyboard comfort tested", hi: "डिस्प्ले ब्राइटनेस और कीबोर्ड सुविधा" },
      { en: "Standard warranty vs extended plan exclusions", hi: "स्टैंडर्ड और एक्सटेंडेड वारंटी के अपवाद" },
    ],
  },
  {
    id: "art-9",
    slug: "tv-panel-repair-vs-replace-buying-guide-india",
    type: "repair_guide",
    categorySlug: "television",
    title: {
      en: "Smart TV Buying Size & Panel Repair vs Replace Guide (India)",
      hi: "स्मार्ट TV साइज़ कैसे चुनें और पैनल रिपेयर बनाम नया TV गाइड",
    },
    summary: {
      en: "Pick the right TV screen size for your viewing distance and understand why panel replacement quotes need careful comparison.",
      hi: "देखने की दूरी के अनुसार सही TV साइज़ चुनें और महँगे पैनल रिपेयर कोटेशन की समझदारी से तुलना करें।",
    },
    readTime: { en: "4 min read", hi: "4 मिनट पठन" },
    publishedLabel: { en: "Repair & Buying Guide", hi: "रिपेयर व खरीद गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/warranty-guidance.jpg",
    tags: ["TV panel repair vs replace", "smart TV buying guide India", "43 inch vs 50 inch TV"],
    sections: [
      {
        heading: { en: "Compare panel cost against remaining TV value", hi: "पैनल खर्च को TV की उम्र और नए दाम से मिलाएँ" },
        paragraphs: [
          {
            en: "The display panel makes up a major share of any television's cost. Before approving a panel quote, confirm exact written panel warranty and compare the net difference against a comparable new model with full warranty.",
            hi: "TV की कुल लागत का बड़ा हिस्सा उसका डिस्प्ले पैनल होता है। रिपेयर मंज़ूर करने से पहले पैनल की लिखित वारंटी और नए TV के कुल अंतर की तुलना करें।",
          },
        ],
      },
      {
        heading: { en: "Match screen size to room seating distance", hi: "बैठने की दूरी के अनुसार स्क्रीन साइज़ चुनें" },
        paragraphs: [
          {
            en: "Store walls make small TVs look tiny and bright demo modes hide glare. Measure actual sofa-to-wall distance and check panel brightness under normal home lighting before buying.",
            hi: "शोरूम की चमकदार लाइटिंग से घर का अनुभव अलग होता है। खरीद से पहले सोफे से दीवार की सही दूरी नापें और वारंटी में पैनल कवर की पुष्टि करें।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Written panel warranty duration on repair bill", hi: "रिपेयर बिल पर पैनल वारंटी अवधि" },
      { en: "Verified motherboard vs backlight vs panel diagnosis", hi: "मदरबोर्ड, बैकलाइट या पैनल — सही समस्या की पुष्टि" },
      { en: "Measured sofa-to-TV viewing distance", hi: "सोफे से TV की वास्तविक दूरी" },
    ],
  },
  {
    id: "art-10",
    slug: "refrigerator-buying-and-cooling-repair-guide-india",
    type: "buying_guide",
    categorySlug: "refrigerators",
    title: {
      en: "Refrigerator Buying & Cooling Repair Quotation Checklist (India)",
      hi: "फ्रिज खरीद और कूलिंग रिपेयर कोटेशन चेकलिस्ट",
    },
    summary: {
      en: "Right capacity by family size, single vs double door trade-offs, and questions to ask before approving a compressor quote.",
      hi: "परिवार के अनुसार सही फ्रिज क्षमता चुनें और कंप्रेसर रिपेयर बिल मंज़ूर करने से पहले ज़रूरी सवाल पूछें।",
    },
    readTime: { en: "4 min read", hi: "4 मिनट पठन" },
    publishedLabel: { en: "Buying Guide", hi: "खरीद गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/warranty-guidance.jpg",
    tags: ["refrigerator buying guide India", "fridge compressor repair", "double door fridge"],
    sections: [
      {
        heading: { en: "Cooling loss is not always a dead compressor", hi: "हर कूलिंग समस्या कंप्रेसर खराब होने से नहीं होती" },
        paragraphs: [
          {
            en: "Thermostats, starter relays, door gaskets and defrost heaters can stop cooling at a fraction of compressor replacement cost. Always ask which component failed during testing.",
            hi: "थर्मोस्टैट, स्टार्टर रिले, डोर रबर या डीफ़्रॉस्ट हीटर की खराबी भी कूलिंग रोक सकती है। कंप्रेसर बदलने से पहले जाँच का कारण पूछें।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Starter relay / thermostat tested before compressor quote", hi: "कंप्रेसर से पहले रिले और थर्मोस्टैट जाँच" },
      { en: "10-yr compressor warranty labour & gas rules clarified", hi: "कंप्रेसर वारंटी में गैस व लेबर शुल्क की स्पष्टता" },
    ],
  },
  {
    id: "art-11",
    slug: "front-load-vs-top-load-washing-machine-india",
    type: "buying_guide",
    categorySlug: "washing-machines",
    title: {
      en: "Front-Load vs Top-Load Washing Machine: Honest Indian Home Checklist",
      hi: "फ्रंट-लोड बनाम टॉप-लोड वॉशिंग मशीन: सही चुनाव कैसे करें",
    },
    summary: {
      en: "Compare water pressure, hard-water care, detergent costs, drum repairs and installation space before choosing a washer.",
      hi: "पानी का दबाव, हार्ड वाटर, डिटर्जेंट खर्च और ड्रम रिपेयर की तुलना कर सही वॉशिंग मशीन चुनें।",
    },
    readTime: { en: "5 min read", hi: "5 मिनट पठन" },
    publishedLabel: { en: "Buying Guide", hi: "खरीद गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/buying-advice.jpg",
    tags: ["front load vs top load India", "washing machine buying guide", "drum repair cost"],
    sections: [
      {
        heading: { en: "Check home water pressure & hardness first", hi: "पहले घर के पानी का दबाव और कठोरता जाँचें" },
        paragraphs: [
          {
            en: "Front-load machines generally clean thoroughly and use less water, while top-load machines handle low water pressure, frequent pause/add-clothes use and simpler servicing well.",
            hi: "फ्रंट-लोड मशीनें सामान्यतः कम पानी में बेहतर धुलाई देती हैं, वहीं टॉप-लोड कम पानी के दबाव और आसान रखरखाव में सुविधाजनक रहती हैं।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Tap water pressure & borewell hardness checked", hi: "नल के पानी का दबाव और हार्ड वाटर स्थिति" },
      { en: "Written motor & drum repair warranty reviewed", hi: "मोटर और ड्रम वारंटी की लिखित शर्तें" },
    ],
  },
  {
    id: "art-12",
    slug: "ro-water-purifier-tds-and-amc-guide-india",
    type: "buying_guide",
    categorySlug: "ro-water-purifiers",
    title: {
      en: "RO Water Purifier TDS Guide & AMC Fine-Print Checklist (India)",
      hi: "RO वाटर प्यूरीफायर TDS गाइड और AMC से पहले ज़रूरी जाँच",
    },
    summary: {
      en: "Check whether your home actually needs RO based on input TDS, and separate essential filters from expensive annual AMC add-ons.",
      hi: "अपने पानी के TDS के अनुसार जानें कि RO ज़रूरी है या नहीं, और AMC की छुपी शर्तों को साफ समझें।",
    },
    readTime: { en: "4 min read", hi: "4 मिनट पठन" },
    publishedLabel: { en: "Buying Guide", hi: "खरीद गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/warranty-guidance.jpg",
    tags: ["RO water purifier buying guide", "TDS check India", "RO AMC checklist"],
    sections: [
      {
        heading: { en: "Know your TDS reading before buying", hi: "खरीदने से पहले पानी का TDS जानें" },
        paragraphs: [
          {
            en: "Choosing an RO system blindly can waste water and add recurring filter expenses when municipal supply is already low-TDS. Always check source water TDS and ask what an AMC truly includes.",
            hi: "कम TDS वाले सप्लाई पानी पर बिना ज़रूरत RO लगाने से पानी और सालाना फ़िल्टर खर्च दोनों बढ़ सकते हैं। AMC लेने से पहले लिखित शर्तें पढ़ें।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Input water TDS tested from source", hi: "स्रोत पानी की TDS रीडिंग की जाँच" },
      { en: "AMC explicitly lists membrane, pump & SMPS coverage", hi: "AMC में मेम्ब्रेन, पंप और SMPS कवर की स्पष्टता" },
    ],
  },
  {
    id: "art-13",
    slug: "new-and-used-car-buying-checklist-india",
    type: "buying_guide",
    categorySlug: "cars",
    title: {
      en: "New Car On-Road Quote & Used Car Inspection Checklist (India)",
      hi: "नई कार ऑन-रोड कोटेशन और पुरानी कार खरीदने की चेकलिस्ट",
    },
    summary: {
      en: "Spot optional dealer handling/accessory bundles on new car quotes and verify RC, challans, hypothecation and service history on used cars.",
      hi: "नई कार के कोटेशन में वैकल्पिक एक्सेसरीज़ पहचानें और पुरानी कार लेते समय RC, चालान व सर्विस रिकॉर्ड जाँचें।",
    },
    readTime: { en: "6 min read", hi: "6 मिनट पठन" },
    publishedLabel: { en: "Buying Guide", hi: "खरीद गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/buying-advice.jpg",
    tags: ["new car buying checklist India", "used car inspection India", "on road price breakup"],
    sections: [
      {
        heading: { en: "Break down the dealer proforma invoice", hi: "डीलर प्रोफ़ॉर्मा इनवॉइस को अलग-अलग समझें" },
        paragraphs: [
          {
            en: "Compare ex-showroom price, road tax/registration, insurance quotes (including outside quotes), optional accessory kits and extended warranties independently before signing.",
            hi: "एक्स-शोरूम कीमत, रजिस्ट्रेशन, इंश्योरेंस (बाहरी कोटेशन सहित), एक्सेसरीज़ पैक और एक्सटेंडेड वारंटी की अलग-अलग तुलना करें।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Insurance add-ons & outside quote compared", hi: "इंश्योरेंस ऐड-ऑन और बाहरी कोटेशन की तुलना" },
      { en: "Used car RC, loan NOC & pending challans verified", hi: "पुरानी कार के लिए RC, NOC और चालान की जाँच" },
      { en: "Independent mechanic inspection before token money", hi: "टोकन से पहले स्वतंत्र मैकेनिक जाँच" },
    ],
  },
  {
    id: "art-14",
    slug: "home-electrical-wiring-quotation-guide-india",
    type: "repair_guide",
    categorySlug: "electrical-services",
    title: {
      en: "How to Compare Home Electrical Wiring & Inverter Quotations in India",
      hi: "घर की इलेक्ट्रिकल वायरिंग और इन्वर्टर कोटेशन की तुलना कैसे करें",
    },
    summary: {
      en: "Ask contractors to separate labour from material, specify wire gauges and MCB/RCCB brands clearly, and pair with licensed on-site safety checks.",
      hi: "ठेकेदार से लेबर व सामग्री अलग लिखवाएँ, वायर गेज और MCB ब्रांड स्पष्ट रखें और लाइसेंस्ड जाँच ज़रूर कराएँ।",
    },
    readTime: { en: "4 min read", hi: "4 मिनट पठन" },
    publishedLabel: { en: "Quotation Guide", hi: "कोटेशन गाइड" },
    authorLabel: { en: "SahiDaam Editorial Team", hi: "SahiDaam संपादकीय टीम" },
    image: "/images/ac-scenario.jpg",
    tags: ["electrical wiring quotation India", "inverter buying guide", "MCB wire gauge"],
    sections: [
      {
        heading: { en: "Never compare two lump-sum electrical quotes", hi: "दो एकमुश्त इलेक्ट्रिकल कोटेशन की सीधी तुलना न करें" },
        paragraphs: [
          {
            en: "One contractor may quote thin wires or unbranded switches while another quotes flame-retardant cables and branded RCCB protection. Standardize specs first so comparison stays fair.",
            hi: "अलग-अलग ठेकेदार अलग गुणवत्ता की वायर और स्विच का अंदाज़ा लगाते हैं। सही तुलना के लिए पहले वायर गेज, ब्रांड और पॉइंट संख्या समान करें।",
          },
        ],
      },
    ],
    checklist: [
      { en: "Material vs labour rates separated", hi: "सामग्री और लेबर शुल्क अलग-अलग लिखे हों" },
      { en: "Exact wire gauge (sq.mm) & MCB/RCCB brand specified", hi: "वायर गेज (sq.mm) और MCB/RCCB ब्रांड स्पष्ट" },
      { en: "Final safety inspection by licensed electrician", hi: "लाइसेंस्ड इलेक्ट्रीशियन से अंतिम सुरक्षा जाँच" },
    ],
  },
];
