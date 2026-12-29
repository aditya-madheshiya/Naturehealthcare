import type {
  AdvantageItem,
  BlogPreviewItem,
  ClinicServiceItem,
  ConsultationSlotItem,
  DoctorProfileData,
  NavItem,
  PlaceholderReviewItem,
  PrivacySectionItem,
} from "@/types/content";

export const NAV_ITEMS: readonly NavItem[] = [
  { key: "home", href: "/", label: { en: "Home", hi: "होम" } },
  { key: "about", href: "/doctor", label: { en: "About Doctor", hi: "डॉक्टर परिचय" } },
  { key: "services", href: "/services", label: { en: "Services", hi: "सेवाएं" } },
  { key: "reviews", href: "/reviews", label: { en: "Reviews", hi: "समीक्षाएं" } },
  { key: "blog", href: "/blog", label: { en: "Health Blog", hi: "स्वास्थ्य ब्लॉग" } },
  { key: "contact", href: "/contact", label: { en: "Contact", hi: "संपर्क" } },
];

export const HERO_COPY = {
  eyebrow: {
    en: "Professional Healthcare & Personal Care",
    hi: "व्यावसायिक स्वास्थ्य सेवा और व्यक्तिगत देखभाल",
  },
  heading: {
    en: "Your Health, Our Priority",
    hi: "आपका स्वास्थ्य, हमारी प्राथमिकता",
  },
  description: {
    en: "Calm, attentive clinic care with clear communication, bilingual guidance, and direct appointment requests over WhatsApp or phone.",
    hi: "स्पष्ट संवाद, द्विभाषी मार्गदर्शन और WhatsApp या फ़ोन के माध्यम से सरल अपॉइंटमेंट अनुरोध के साथ शांत व संवेदनशील क्लिनिक सेवा।",
  },
  primaryCta: { en: "Book Appointment", hi: "अपॉइंटमेंट बुक करें" },
  callCta: { en: "Call Now", hi: "अभी कॉल करें" },
  trustNote: {
    en: "Placeholder trust bar: Add verified clinic registration or hours here.",
    hi: "प्लेसहोल्डर ट्रस्ट बार: यहाँ सत्यापित क्लिनिक पंजीकरण या समय जोड़ें।",
  },
  imageCaption: {
    en: "Clinic / Doctor Photo Placeholder",
    hi: "क्लिनिक / डॉक्टर फ़ोटो प्लेसहोल्डर",
  },
};

export const DOCTOR_PROFILE: DoctorProfileData = {
  name: { en: "Dr Sahadat Hussain                                                                                                                                                                                                                                             ", hi: "[डॉक्टर का नाम प्लेसहोल्डर]" },
  qualification: {
    en: "[Qualifications Placeholder]",
    hi: "[योग्यता प्लेसहोल्डर]",
  },
  specialization: {
    en: "[Specialization Placeholder]",
    hi: "[विशेषज्ञता प्लेसहोल्डर]",
  },
  experience: {
    en: "[Years of Experience Placeholder]",
    hi: "[अनुभव वर्ष प्लेसहोल्डर]",
  },
  summary: {
    en: "Add the doctor's verified clinical biography, consultation approach, and language support here.",
    hi: "यहाँ डॉक्टर का सत्यापित परिचय, परामर्श शैली और भाषा समर्थन जोड़ें।",
  },
  photoAlt: {
    en: "Placeholder portrait frame for the consulting physician",
    hi: "परामर्श चिकित्सक के लिए प्लेसहोल्डर फ़ोटो फ़्रेम",
  },
  expertise: [
    { en: "[Expertise Area 1 Placeholder]", hi: "[विशेषज्ञता क्षेत्र 1 प्लेसहोल्डर]" },
    { en: "[Expertise Area 2 Placeholder]", hi: "[विशेषज्ञता क्षेत्र 2 प्लेसहोल्डर]" },
    { en: "[Expertise Area 3 Placeholder]", hi: "[विशेषज्ञता क्षेत्र 3 प्लेसहोल्डर]" },
    { en: "[Expertise Area 4 Placeholder]", hi: "[विशेषज्ञता क्षेत्र 4 प्लेसहोल्डर]" },
  ],
  consultationNote: {
    en: "Placeholder: Confirm walk-in vs. appointment timing directly with the clinic.",
    hi: "प्लेसहोल्डर: वॉक-इन या अपॉइंटमेंट समय की पुष्टि सीधे क्लिनिक से करें।",
  },
};

export const SERVICES_DATA: readonly ClinicServiceItem[] = [
  {
    id: "svc-1",
    slug: "general-consultation",
    title: { en: "[Service 1 Placeholder]", hi: "[सेवा 1 प्लेसहोल्डर]" },
    summary: {
      en: "Replace with an approved clinic service description.",
      hi: "स्वीकृत क्लिनिक सेवा विवरण से बदलें।",
    },
    detailedDescription: {
      en: "Placeholder detailed overview for Service 1. Add verified scope, duration, and patient guidance once approved.",
      hi: "सेवा 1 के लिए प्लेसहोल्डर विस्तृत विवरण। स्वीकृति के बाद सत्यापित दायरा और मार्गदर्शन जोड़ें।",
    },
    preparationNotes: [
      { en: "[Preparation Note 1 Placeholder]", hi: "[तैयारी नोट 1 प्लेसहोल्डर]" },
      { en: "[Preparation Note 2 Placeholder]", hi: "[तैयारी नोट 2 प्लेसहोल्डर]" },
    ],
    iconName: "stethoscope",
  },
  {
    id: "svc-2",
    slug: "preventive-checkup",
    title: { en: "[Service 2 Placeholder]", hi: "[सेवा 2 प्लेसहोल्डर]" },
    summary: {
      en: "Replace with an approved preventive or follow-up service.",
      hi: "स्वीकृत निवारक या फ़ॉलो-अप सेवा से बदलें।",
    },
    detailedDescription: {
      en: "Placeholder detailed overview for Service 2. Replace with approved clinic follow-up or screening details.",
      hi: "सेवा 2 के लिए प्लेसहोल्डर विस्तृत विवरण। अनुमोदित फ़ॉलो-अप या जांच जानकारी से बदलें।",
    },
    preparationNotes: [
      { en: "[Preparation Note 1 Placeholder]", hi: "[तैयारी नोट 1 प्लेसहोल्डर]" },
    ],
    iconName: "clipboardCheck",
  },
  {
    id: "svc-3",
    slug: "chronic-care-guidance",
    title: { en: "[Service 3 Placeholder]", hi: "[सेवा 3 प्लेसहोल्डर]" },
    summary: {
      en: "Replace with an approved long-term care overview.",
      hi: "स्वीकृत दीर्घकालिक देखभाल विवरण से बदलें।",
    },
    detailedDescription: {
      en: "Placeholder detailed overview for Service 3. Do not add unverified medical outcomes or guarantees.",
      hi: "सेवा 3 के लिए प्लेसहोल्डर विस्तृत विवरण। बिना सत्यापन के कोई दावा न जोड़ें।",
    },
    preparationNotes: [
      { en: "[Preparation Note 1 Placeholder]", hi: "[तैयारी नोट 1 प्लेसहोल्डर]" },
    ],
    iconName: "heartPulse",
  },
  {
    id: "svc-4",
    slug: "wellness-counseling",
    title: { en: "[Service 4 Placeholder]", hi: "[सेवा 4 प्लेसहोल्डर]" },
    summary: {
      en: "Replace with an approved consultation topic.",
      hi: "स्वीकृत परामर्श विषय से बदलें।",
    },
    detailedDescription: {
      en: "Placeholder detailed overview for Service 4. Replace with verified consultation guidance.",
      hi: "सेवा 4 के लिए प्लेसहोल्डर विस्तृत विवरण। सत्यापित परामर्श जानकारी से बदलें।",
    },
    preparationNotes: [
      { en: "[Preparation Note 1 Placeholder]", hi: "[तैयारी नोट 1 प्लेसहोल्डर]" },
    ],
    iconName: "shieldCheck",
  },
];

export const ADVANTAGES_DATA: readonly AdvantageItem[] = [
  {
    id: "adv-1",
    title: { en: "Patient-Focused Care", hi: "रोगी-केंद्रित देखभाल" },
    description: {
      en: "Placeholder: Unhurried consultations tailored to individual questions.",
      hi: "प्लेसहोल्डर: व्यक्तिगत प्रश्नों के अनुसार शांत परामर्श।",
    },
    iconName: "heartHandshake",
  },
  {
    id: "adv-2",
    title: { en: "Convenient Appointment Requests", hi: "सुविधाजनक अपॉइंटमेंट अनुरोध" },
    description: {
      en: "Request preferred slots directly via WhatsApp without creating an account.",
      hi: "बिना खाता बनाए WhatsApp के माध्यम से पसंदीदा समय का अनुरोध करें।",
    },
    iconName: "calendarClock",
  },
  {
    id: "adv-3",
    title: { en: "Professional Consultation", hi: "व्यावसायिक परामर्श" },
    description: {
      en: "Placeholder: Structured explanations in English and Hindi.",
      hi: "प्लेसहोल्डर: अंग्रेज़ी और हिंदी में स्पष्ट जानकारी।",
    },
    iconName: "userCheck",
  },
  {
    id: "adv-4",
    title: { en: "Accessible Clinic Location", hi: "सुलभ क्लिनिक स्थान" },
    description: {
      en: "Placeholder: Add landmark, parking, or lift access notes once verified.",
      hi: "प्लेसहोल्डर: सत्यापन के बाद लैंडमार्क या पहुँच विवरण जोड़ें।",
    },
    iconName: "mapPin",
  },
];

export const REVIEWS_PLACEHOLDER_DATA: readonly PlaceholderReviewItem[] = [
  {
    id: "rev-1",
    patientDisplay: { en: "Patient Initials [A.K.]", hi: "रोगी [क.ख.]" },
    quote: {
      en: "[Placeholder Review — Replace with verified patient feedback]",
      hi: "[प्लेसहोल्डर समीक्षा — सत्यापित रोगी प्रतिक्रिया से बदलें]",
    },
    isPlaceholder: true,
  },
  {
    id: "rev-2",
    patientDisplay: { en: "Patient Initials [R.S.]", hi: "रोगी [र.स.]" },
    quote: {
      en: "[Placeholder Review — Replace with verified patient feedback]",
      hi: "[प्लेसहोल्डर समीक्षा — सत्यापित रोगी प्रतिक्रिया से बदलें]",
    },
    isPlaceholder: true,
  },
  {
    id: "rev-3",
    patientDisplay: { en: "Patient Initials [M.P.]", hi: "रोगी [म.प.]" },
    quote: {
      en: "[Placeholder Review — Replace with verified patient feedback]",
      hi: "[प्लेसहोल्डर समीक्षा — सत्यापित रोगी प्रतिक्रिया से बदलें]",
    },
    isPlaceholder: true,
  },
];

export const BLOG_PREVIEW_DATA: readonly BlogPreviewItem[] = [
  {
    id: "blog-1",
    slug: "preparing-for-your-visit",
    title: {
      en: "[Health Article Title Placeholder 1]",
      hi: "[स्वास्थ्य लेख शीर्षक प्लेसहोल्डर 1]",
    },
    excerpt: {
      en: "Placeholder summary: List past reports and questions before your appointment.",
      hi: "प्लेसहोल्डर सारांश: अपॉइंटमेंट से पहले पुरानी रिपोर्ट और प्रश्न साथ रखें।",
    },
    dateLabel: { en: "[Date Placeholder]", hi: "[दिनांक प्लेसहोल्डर]" },
    imageAlt: {
      en: "Placeholder thumbnail for health article 1",
      hi: "स्वास्थ्य लेख 1 के लिए प्लेसहोल्डर चित्र",
    },
    attribution: { en: "[Attribution Placeholder]", hi: "[स्रोत प्लेसहोल्डर]" },
    bodyParagraphs: [
      {
        en: "Placeholder draft content. Replace with medically reviewed educational copy before publishing.",
        hi: "प्लेसहोल्डर ड्राफ्ट सामग्री। प्रकाशन से पहले सत्यापित जानकारी से बदलें।",
      },
    ],
    isPlaceholder: true,
  },
  {
    id: "blog-2",
    slug: "daily-hydration-and-sleep",
    title: {
      en: "[Health Article Title Placeholder 2]",
      hi: "[स्वास्थ्य लेख शीर्षक प्लेसहोल्डर 2]",
    },
    excerpt: {
      en: "Placeholder summary: General educational notes—always consult a clinician.",
      hi: "प्लेसहोल्डर सारांश: सामान्य शैक्षिक नोट्स—चिकित्सक से परामर्श अवश्य लें।",
    },
    dateLabel: { en: "[Date Placeholder]", hi: "[दिनांक प्लेसहोल्डर]" },
    imageAlt: {
      en: "Placeholder thumbnail for health article 2",
      hi: "स्वास्थ्य लेख 2 के लिए प्लेसहोल्डर चित्र",
    },
    attribution: { en: "[Attribution Placeholder]", hi: "[स्रोत प्लेसहोल्डर]" },
    bodyParagraphs: [
      {
        en: "Placeholder draft content. Do not treat unverified placeholders as medical advice.",
        hi: "प्लेसहोल्डर ड्राफ्ट सामग्री। इसे चिकित्सा सलाह न मानें।",
      },
    ],
    isPlaceholder: true,
  },
  {
    id: "blog-3",
    slug: "understanding-follow-ups",
    title: {
      en: "[Health Article Title Placeholder 3]",
      hi: "[स्वास्थ्य लेख शीर्षक प्लेसहोल्डर 3]",
    },
    excerpt: {
      en: "Placeholder summary: How to track symptoms calmly between visits.",
      hi: "प्लेसहोल्डर सारांश: मुलाक़ातों के बीच लक्षणों को कैसे दर्ज रखें।",
    },
    dateLabel: { en: "[Date Placeholder]", hi: "[दिनांक प्लेसहोल्डर]" },
    imageAlt: {
      en: "Placeholder thumbnail for health article 3",
      hi: "स्वास्थ्य लेख 3 के लिए प्लेसहोल्डर चित्र",
    },
    attribution: { en: "[Attribution Placeholder]", hi: "[स्रोत प्लेसहोल्डर]" },
    bodyParagraphs: [
      {
        en: "Placeholder draft content. Replace with verified clinic notes once available.",
        hi: "प्लेसहोल्डर ड्राफ्ट सामग्री। उपलब्ध होने पर सत्यापित नोट्स से बदलें।",
      },
    ],
    isPlaceholder: true,
  },
];

export const CONSULTATION_HOURS: readonly ConsultationSlotItem[] = [
  {
    id: "slot-1",
    days: { en: "[Days Placeholder — e.g. Mon–Sat]", hi: "[दिन प्लेसहोल्डर]" },
    hours: { en: "[Hours Placeholder]", hi: "[समय प्लेसहोल्डर]" },
  },
  {
    id: "slot-2",
    days: { en: "[Sunday / Holidays]", hi: "[रविवार / अवकाश]" },
    hours: { en: "[By Prior Confirmation / Closed]", hi: "[पूर्व पुष्टि के अनुसार / बंद]" },
  },
];

export const PRIVACY_SECTIONS: readonly PrivacySectionItem[] = [
  {
    id: "no-accounts",
    heading: { en: "No Patient Accounts or Login", hi: "कोई रोगी खाता या लॉगिन नहीं" },
    body: {
      en: "This frontend-only clinic website does not provide patient logins, user profiles, or password authentication.",
      hi: "यह फ्रंटएंड-केवल क्लिनिक वेबसाइट रोगी लॉगिन, प्रोफ़ाइल या पासवर्ड प्रमाणीकरण प्रदान नहीं करती है।",
    },
  },
  {
    id: "no-db",
    heading: { en: "No Website Database or Record Storage", hi: "कोई डेटाबेस या रिकॉर्ड संग्रहण नहीं" },
    body: {
      en: "There is no backend server, database, or online medical record storage attached to this site.",
      hi: "इस साइट से कोई बैकएंड सर्वर, डेटाबेस या ऑनलाइन मेडिकल रिकॉर्ड संग्रहण जुड़ा नहीं है।",
    },
  },
  {
    id: "whatsapp-channel",
    heading: { en: "WhatsApp Communication", hi: "WhatsApp संवाद" },
    body: {
      en: "Appointment requests open in WhatsApp using click-to-chat links and are handled directly through WhatsApp's own platform terms.",
      hi: "अपॉइंटमेंट अनुरोध क्लिक-टू-चैट लिंक के माध्यम से WhatsApp में खुलते हैं और WhatsApp की शर्तों के अनुसार संचालित होते हैं।",
    },
  },
  {
    id: "sensitive-info",
    heading: { en: "Avoid Sharing Sensitive Records Online", hi: "संवेदनशील रिपोर्ट ऑनलाइन न भेजें" },
    body: {
      en: "Please avoid sending sensitive medical reports, government IDs, or unnecessary private details through public or unencrypted channels.",
      hi: "कृपया सार्वजनिक या अनएन्क्रिप्टेड माध्यमों से संवेदनशील मेडिकल रिपोर्ट, पहचान पत्र या अनावश्यक निजी जानकारी न भेजें।",
    },
  },
];

export const DISCLAIMER_COPY = {
  title: {
    en: "Informational Notice",
    hi: "सूचनात्मक नोट",
  },
  body: {
    en: "This website is an informational frontend preview with placeholder content. It does not provide medical diagnosis, emergency care, or store patient data.",
    hi: "यह वेबसाइट प्लेसहोल्डर सामग्री के साथ केवल सूचनात्मक पूर्वावलोकन है। यह चिकित्सा निदान या आपातकालीन सेवा नहीं देती और रोगी डेटा संग्रहीत नहीं करती।",
  },
};

export function getServiceBySlug(slug: string) {
  return SERVICES_DATA.find((item) => item.slug === slug);
}

export function getBlogBySlug(slug: string) {
  return BLOG_PREVIEW_DATA.find((item) => item.slug === slug);
}

export const CONSULTATION_TYPES = [
  { id: "general", label: { en: "General Consultation", hi: "सामान्य परामर्श" } },
  { id: "followup", label: { en: "Follow-up Visit", hi: "फॉलो-अप विज़िट" } },
  { id: "tele", label: { en: "Video / Phone Consultation", hi: "वीडियो / फ़ोन परामर्श" } },
] as const;