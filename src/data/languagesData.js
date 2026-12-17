export const DEFAULT_LANGUAGE_CONFIG = {
  supportedLanguages: [
    {
      id: 'English',
      name: 'English',
      description: 'Standard English support for global ecommerce inquiries and order tracking.',
      enabled: true,
    },
    {
      id: 'Hinglish',
      name: 'Hinglish',
      description: 'Conversational Hindi written in Latin script mixed with common English ecommerce terms.',
      enabled: true,
    },
    {
      id: 'Hindi',
      name: 'Hindi',
      description: 'Native Hindi (Devanagari script) responses for regional storefront customers.',
      enabled: false,
    },
  ],
  defaultLanguage: 'English',
  detection: {
    autoDetect: true,
    detectFromIncoming: true,
    respondSameLanguage: true,
    supportMixed: true,
  },
  preferences: {
    englishStyle: 'Professional',
    hinglishStyle: 'Natural Hinglish',
    preserveCustomerStyle: true,
  },
};

export const LANGUAGE_RULES = [
  'If a customer writes in English, respond in English.',
  'If a customer writes in Hinglish, respond in Hinglish.',
  'If a customer writes in Hindi, respond in Hindi only when Hindi is enabled.',
  'If the language cannot be detected, use the configured default language.',
  'Do not unnecessarily translate product names, brand names, or technical terms.',
  'Preserve product names, prices, order IDs, and other important ecommerce information exactly as provided by the backend.',
];

export const PREVIEW_EXAMPLES = [
  { label: 'English', text: 'Where can I track my order?' },
  { label: 'Hinglish', text: 'Mera order kaha hai?' },
  { label: 'Hindi', text: 'मेरा ऑर्डर कहाँ है?' },
];

const HINGLISH_KEYWORDS = [
  'mera',
  'kaha',
  'kahan',
  'hai',
  'kaise',
  'kya',
  'nahi',
  'karo',
  'chahiye',
  'batao',
  'kab',
  'aayega',
  'kitna',
  'wala',
  'bhai',
];

export function detectSampleLanguage(text) {
  const trimmed = text.trim();
  if (!trimmed) return 'Unknown';

  // Devanagari Unicode block
  if (/[\u0900-\u097F]/.test(trimmed)) {
    return 'Hindi';
  }

  const lower = trimmed.toLowerCase();
  const words = lower.split(/[^a-z0-9]+/).filter(Boolean);
  const hasHinglish = words.some((w) => HINGLISH_KEYWORDS.includes(w));
  if (hasHinglish) {
    return 'Hinglish';
  }

  if (/[a-zA-Z]/.test(trimmed)) {
    return 'English';
  }

  return 'Unknown';
}

export function simulateLanguagePreview(message, selectedLanguage, config) {
  const detected = config.detection.autoDetect ? detectSampleLanguage(message) : 'Auto-detect disabled';

  const enabledMap = Object.fromEntries(
    config.supportedLanguages.map((lang) => [lang.id, lang.enabled])
  );

  let responseLanguage = selectedLanguage;
  if (selectedLanguage === 'Auto') {
    if (detected === 'Hindi' && enabledMap.Hindi && config.detection.respondSameLanguage) {
      responseLanguage = 'Hindi';
    } else if (detected === 'Hinglish' && enabledMap.Hinglish && config.detection.respondSameLanguage) {
      responseLanguage = 'Hinglish';
    } else if (detected === 'English' && enabledMap.English && config.detection.respondSameLanguage) {
      responseLanguage = 'English';
    } else {
      responseLanguage = config.defaultLanguage;
    }
  } else if (!enabledMap[selectedLanguage]) {
    responseLanguage = config.defaultLanguage;
  }

  let response = '';
  if (responseLanguage === 'Hindi') {
    response =
      'आपका ऑर्डर #ORD-77412 (SoundCore Air Lite - $29.99) अभी डिलीवरी के लिए निकल चुका है और आज शाम 6:00 बजे तक पहुंच जाएगा।';
  } else if (responseLanguage === 'Hinglish') {
    if (config.preferences.hinglishStyle === 'Professional Hinglish') {
      response =
        'Aapka order #ORD-77412 (SoundCore Air Lite - $29.99) abhi out for delivery hai aur aaj shaam 6:00 PM tak deliver ho jayega.';
    } else if (config.preferences.hinglishStyle === 'Simple Hinglish') {
      response =
        'Aapka order #ORD-77412 (SoundCore Air Lite - $29.99) raste mein hai. Aaj shaam 6 PM tak aa jayega.';
    } else {
      response =
        'Haan ji! Aapka order #ORD-77412 (SoundCore Air Lite - $29.99) out for delivery hai aur aaj 6:00 PM tak mil jayega.';
    }
  } else {
    if (config.preferences.englishStyle === 'Friendly') {
      response =
        'Good news! Your order #ORD-77412 (SoundCore Air Lite - $29.99) is out for delivery and should arrive today by 6:00 PM.';
    } else if (config.preferences.englishStyle === 'Casual') {
      response =
        'Hey! Your order #ORD-77412 (SoundCore Air Lite - $29.99) is out for delivery and will be with you by 6:00 PM today.';
    } else {
      response =
        'Your order #ORD-77412 (SoundCore Air Lite - $29.99) is currently out for delivery and is scheduled to arrive today by 6:00 PM.';
    }
  }

  return {
    detectedLanguage: detected,
    responseLanguage,
    response,
  };
}
