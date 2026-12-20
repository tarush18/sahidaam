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
];
