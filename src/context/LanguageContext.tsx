'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'te' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.products': 'Products',
    'nav.quality': 'Quality Promise',
    'nav.gallery': 'Gallery',
    'nav.blog': 'Blogs',
    'nav.contact': 'Contact Us',
    'nav.careers': 'Careers',
    'nav.faq': 'FAQ',
    'nav.dealer': 'Dealer Partner',
    'nav.distributor': 'Distributor Partner',
    'nav.admin': 'Admin Portal',
    
    'hero.title': 'Pure Grains. Pure Trust.',
    'hero.subtitle': 'Sourcing the finest quality rice, premium pulses, and superfood millets directly from farmers to bring natural nourishment to your dining table.',
    'hero.explore': 'Explore Products',
    'hero.partner': 'Become a Partner',
    
    'why.title': 'Why Choose Vemula Foods?',
    'why.subtitle': 'Maintaining the absolute gold standard in processing grains without polishing, preserving raw nutrients.',
    
    'footer.description': 'Vemula Foods is a premium Indian FMCG brand dedicated to packaging unpolished, sortex-cleaned, and natural grains, pulses, and millets. Driven by trust and quality.',
    'footer.quickLinks': 'Quick Links',
    'footer.business Opportunities': 'Partner With Us',
    'footer.contactInfo': 'Get in Touch',
    'footer.rights': 'All rights reserved.',
    
    'common.readMore': 'Read More',
    'common.submit': 'Submit Application',
    'common.loading': 'Processing...',
    'common.success': 'Submitted Successfully!',
    'common.error': 'Something went wrong, please try again.',
    'common.name': 'Full Name',
    'common.email': 'Email Address',
    'common.phone': 'Phone Number',
    'common.company': 'Company / Shop Name',
    'common.state': 'State',
    'common.city': 'City',
    'common.message': 'Your Message',
    'common.compare': 'Compare',
    'common.addToCompare': 'Add to Compare',
    'common.removeFromCompare': 'Remove',
    'common.enquireNow': 'Enquire Now',
    'common.downloadBrochure': 'Download Brochure',
    
    'newsletter.title': 'Subscribe to our Newsletter',
    'newsletter.subtitle': 'Stay updated with recipe guides, health blogs, and business opportunities.',
    'newsletter.placeholder': 'Enter your email address',
    'newsletter.subscribe': 'Subscribe',
    
    'whatsapp.greeting': 'Namaste! How can Vemula Foods help you today?'
  },
  te: {
    'nav.home': 'హోమ్',
    'nav.about': 'మా గురించి',
    'nav.products': 'ఉత్పత్తులు',
    'nav.quality': 'నాణ్యత ప్రమాణాలు',
    'nav.gallery': 'గ్యాలరీ',
    'nav.blog': 'బ్లాగులు',
    'nav.contact': 'సంప్రదించండి',
    'nav.careers': 'ఉద్యోగాలు',
    'nav.faq': 'ప్రశ్నోత్తరాలు',
    'nav.dealer': 'డీలర్ భాగస్వామి',
    'nav.distributor': 'డిస్ట్రిబ్యూటర్ భాగస్వామి',
    'nav.admin': 'అడ్మిన్ పోర్టల్',
    
    'hero.title': 'స్వచ్ఛమైన ధాన్యాలు. నమ్మకమే ప్రాణం.',
    'hero.subtitle': 'అత్యుత్తమ నాణ్యత గల బియ్యం, పప్పులు మరియు సిరిధాన్యాలను నేరుగా రైతుల నుండి సేకరించి మీ కుటుంబానికి సహజమైన పౌష్టికాహారాన్ని అందిస్తున్నాము.',
    'hero.explore': 'ఉత్పత్తులను చూడండి',
    'hero.partner': 'భాగస్వామి అవ్వండి',
    
    'why.title': 'వేముల ఫుడ్స్ ఎందుకు?',
    'why.subtitle': 'ధాన్యాలకు పాలిషింగ్ చేయకుండా సహజసిద్ధమైన పోషకాలను కాపాడుతూ ప్రాసెస్ చేయడంలో అత్యున్నత ప్రమాణాలు పాటిస్తాము.',
    
    'footer.description': 'వేముల ఫుడ్స్ అనేది నాణ్యమైన, పాలిష్ చేయని, శుభ్రపరిచిన పప్పులు, బియ్యం మరియు సిరిధాన్యాలను అందించే ప్రీమియం బ్రాండ్. నమ్మకం మరియు నాణ్యతే మా ధ్యేయం.',
    'footer.quickLinks': 'త్వరిత లింకులు',
    'footer.business Opportunities': 'మాతో భాగస్వామ్యం',
    'footer.contactInfo': 'సంప్రదింపు వివరాలు',
    'footer.rights': 'సర్వ హక్కులు ప్రత్యేకించబడినవి.',
    
    'common.readMore': 'మరింత చదవండి',
    'common.submit': 'దరఖాస్తు సమర్పించు',
    'common.loading': 'ప్రాసెస్ అవుతోంది...',
    'common.success': 'విజయవంతంగా సమర్పించబడింది!',
    'common.error': 'ఏదో పొరపాటు జరిగింది, మళ్లీ ప్రయత్నించండి.',
    'common.name': 'పూర్తి పేరు',
    'common.email': 'ఈమెయిల్ చిరునామా',
    'common.phone': 'ఫోన్ నంబర్',
    'common.company': 'కంపెనీ / షాప్ పేరు',
    'common.state': 'రాష్ట్రం',
    'common.city': 'నగరం',
    'common.message': 'మీ సందేశం',
    'common.compare': 'పోల్చండి',
    'common.addToCompare': 'పోలికకు జోడించు',
    'common.removeFromCompare': 'తీసివేయి',
    'common.enquireNow': 'విచారించండి',
    'common.downloadBrochure': 'వివరాల పత్రం డౌన్‌లోడ్',
    
    'newsletter.title': 'వార్తాలేఖకు సబ్స్క్రైబ్ చేయండి',
    'newsletter.subtitle': 'వంటకాల చిట్కాలు, ఆరోగ్య బ్లాగులు మరియు వ్యాపార అవకాశాల గురించి సమాచారం పొందండి.',
    'newsletter.placeholder': 'మీ ఈమెయిల్ నమోదు చేయండి',
    'newsletter.subscribe': 'సబ్స్క్రైబ్',
    
    'whatsapp.greeting': 'నమస్తే! వేముల ఫుడ్స్ మీకు ఏ విధంగా సహాయపడగలదు?'
  },
  hi: {
    'nav.home': 'होम',
    'nav.about': 'हमारे बारे में',
    'nav.products': 'उत्पाद',
    'nav.quality': 'गुणवत्ता का वादा',
    'nav.gallery': 'गैलरी',
    'nav.blog': 'ब्लॉग',
    'nav.contact': 'संपर्क करें',
    'nav.careers': 'करियर',
    'nav.faq': 'एफएक्यू',
    'nav.dealer': 'डीलर पार्टनर',
    'nav.distributor': 'वितरक पार्टनर',
    'nav.admin': 'एडमिन पोर्टल',
    
    'hero.title': 'शुद्ध अनाज. अटूट विश्वास।',
    'hero.subtitle': 'सीधे किसानों से मंगाई गई बेहतरीन गुणवत्ता वाले चावल, दालों और पौष्टिक बाजरा-रागी को आपकी थाली तक पहुंचाना।',
    'hero.explore': 'उत्पाद देखें',
    'hero.partner': 'साझेदार बनें',
    
    'why.title': 'वेमुला फूड्स क्यों चुनें?',
    'why.subtitle': 'अनाज को बिना पॉलिश किए उनके प्राकृतिक पोषक तत्वों को बनाए रखने का स्वर्ण मानक।',
    
    'footer.description': 'वेमुला फूड्स एक प्रीमियम भारतीय एफएमसीजी ब्रांड है जो बिना पॉलिश, सॉर्टेक्स-साफ और प्राकृतिक अनाज, दालों और बाजरे की पैकिंग के लिए प्रतिबद्ध है।',
    'footer.quickLinks': 'त्वरित लिंक',
    'footer.business Opportunities': 'हमारे साथ जुड़ें',
    'footer.contactInfo': 'संपर्क करें',
    'footer.rights': 'सर्वाधिकार सुरक्षित।',
    
    'common.readMore': 'अधिक पढ़ें',
    'common.submit': 'आवेदन भेजें',
    'common.loading': 'प्रक्रिया जारी है...',
    'common.success': 'सफलतापूर्वक भेजा गया!',
    'common.error': 'कुछ गलत हुआ, कृपया पुन: प्रयास करें।',
    'common.name': 'पूरा नाम',
    'common.email': 'ईमेल पता',
    'common.phone': 'फ़ोन नंबर',
    'common.company': 'कंपनी / दुकान का नाम',
    'common.state': 'राज्य',
    'common.city': 'शहर',
    'common.message': 'आपका संदेश',
    'common.compare': 'तुलना करें',
    'common.addToCompare': 'तुलना में जोड़ें',
    'common.removeFromCompare': 'हटाएं',
    'common.enquireNow': 'पूछताछ करें',
    'common.downloadBrochure': 'विवरणिका डाउनलोड करें',
    
    'newsletter.title': 'न्यूज़लेटर सब्सक्राइब करें',
    'newsletter.subtitle': 'रेसिपी गाइड, स्वास्थ्य ब्लॉग और व्यापार के नए अवसरों की जानकारी पाएं।',
    'newsletter.placeholder': 'अपना ईमेल दर्ज करें',
    'newsletter.subscribe': 'सब्सक्राइब',
    
    'whatsapp.greeting': 'नमस्ते! वेमुला फूड्स आपकी किस प्रकार सहायता कर सकता है?'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'te' || savedLang === 'hi')) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
