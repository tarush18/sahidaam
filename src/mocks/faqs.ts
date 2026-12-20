import type { FAQItem } from "@/types";

export const mockFaqs: FAQItem[] = [
  {
    id: "faq-1",
    group: "general",
    question: {
      en: "Does SahiDaam sell products, spare parts or repair services?",
      hi: "क्या SahiDaam उत्पाद, स्पेयर पार्ट्स या रिपेयर सेवाएँ बेचता है?",
    },
    answer: {
      en: "No. SahiDaam is strictly an independent advisory platform. We do not sell electronics, appliances, vehicles, warranties or technician services, so our guidance has no sales target attached.",
      hi: "नहीं। SahiDaam पूरी तरह एक स्वतंत्र सलाह मंच है। हम इलेक्ट्रॉनिक्स, उपकरण, वाहन, वारंटी या तकनीशियन सेवाएँ नहीं बेचते, इसलिए हमारी सलाह पर किसी बिक्री लक्ष्य का दबाव नहीं होता।",
    },
  },
  {
    id: "faq-2",
    group: "general",
    question: {
      en: "Is this website currently connected to a live backend or payment system?",
      hi: "क्या यह वेबसाइट अभी किसी लाइव बैकएंड या पेमेंट सिस्टम से जुड़ी है?",
    },
    answer: {
      en: "No. This version is a frontend demonstration built with clearly labelled mock data. Forms, uploads, dashboards and advice reports simulate the user experience in your browser without storing real personal data or submitting live requests.",
      hi: "नहीं। यह संस्करण केवल मॉक डेटा के साथ बना एक फ़्रंटएंड डेमो है। फ़ॉर्म, फ़ाइल प्रीव्यू, डैशबोर्ड और रिपोर्ट केवल अनुभव दिखाने के लिए हैं; कोई वास्तविक डेटा भेजा या सेव नहीं किया जाता।",
    },
  },
  {
    id: "faq-3",
    group: "process",
    question: {
      en: "What details should I share for a quotation verification?",
      hi: "कोटेशन सत्यापन के लिए मुझे कौन-सी जानकारी साझा करनी चाहिए?",
    },
    answer: {
      en: "Include the product brand, model (if known), age, reported issue, city and an itemized list or clear photo/PDF of the quotation. In production, this lets a human advisor check missing details, warranty coverage and vendor questions.",
      hi: "उत्पाद का ब्रांड, मॉडल (यदि पता हो), उम्र, बताई गई समस्या, शहर और कोटेशन के आइटम या साफ़ फ़ोटो/PDF जोड़ें। लाइव होने पर इससे सलाहकार छूटी हुई जानकारी और वारंटी नियम समझ सकेंगे।",
    },
  },
  {
    id: "faq-4",
    group: "process",
    question: {
      en: "How does SahiDaam handle repair vs replace decisions?",
      hi: "SahiDaam रिपेयर बनाम रिप्लेस का फैसला कैसे समझाता है?",
    },
    answer: {
      en: "We organize the financial comparison (age, purchase price, repair quote vs replacement cost, warranty and usage) alongside practical checks a qualified technician should confirm on-site. Our tool does not issue automated safety or repair verdicts.",
      hi: "हम उम्र, पुरानी कीमत, रिपेयर खर्च बनाम नए उत्पाद की कीमत, वारंटी और उपयोग को एक साथ रखते हैं, साथ ही उन जाँचों को बताते हैं जो मौके पर तकनीशियन से पूछनी चाहिए। हमारा टूल स्वचालित निर्णय नहीं देता।",
    },
  },
  {
    id: "faq-5",
    group: "trust",
    question: {
      en: "Does SahiDaam earn affiliate commissions from brands or showrooms?",
      hi: "क्या SahiDaam ब्रांड्स या शोरूम से कोई कमीशन लेता है?",
    },
    answer: {
      en: "Our core principle is zero hidden commissions and zero vendor kickbacks. Any future commercial model (such as transparent flat consultation fees) will always be shown openly before you confirm.",
      hi: "हमारा मुख्य सिद्धांत है — कोई छिपा हुआ कमीशन नहीं और न ही किसी वेंडर से लाभ। भविष्य में कोई भी सलाह शुल्क पूरी पारदर्शिता के साथ पहले बताया जाएगा।",
    },
  },
  {
    id: "faq-6",
    group: "trust",
    question: {
      en: "Do you replace licensed electricians, mechanics or authorised service inspections?",
      hi: "क्या आप लाइसेंस्ड इलेक्ट्रीशियन, मैकेनिक या अधिकृत सर्विस जाँच का विकल्प हैं?",
    },
    answer: {
      en: "No. SahiDaam offers independent consumer information and quotation-review guidance. Physical safety inspections, electrical testing and warranty repairs must always be performed by qualified, authorised professionals.",
      hi: "नहीं। SahiDaam केवल स्वतंत्र उपभोक्ता जानकारी और कोटेशन समीक्षा मार्गदर्शन देता है। भौतिक सुरक्षा जाँच, इलेक्ट्रिकल टेस्टिंग और वारंटी रिपेयर हमेशा योग्य व अधिकृत तकनीशियन से ही कराएँ।",
    },
  },
  {
    id: "faq-8",
    group: "process",
    question: {
      en: "Can I get guidance in Hindi as well as English?",
      hi: "क्या मुझे हिंदी और अंग्रेज़ी दोनों भाषाओं में सलाह मिल सकती है?",
    },
    answer: {
      en: "Yes. Both the public website and future advisory consultations are designed around clear Hindi and English communication so every family can read recommendations comfortably.",
      hi: "जी हाँ। सार्वजनिक वेबसाइट और भविष्य की सलाह सेवाएँ दोनों सरल हिंदी और अंग्रेज़ी में समझने के लिए तैयार की गई हैं।",
    },
  },
];
