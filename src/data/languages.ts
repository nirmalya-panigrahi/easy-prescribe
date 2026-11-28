import { BilingualText, EncounterType, MealTiming, RegionalLanguage } from '../types/clinical';

export interface LanguageOption {
  code: RegionalLanguage;
  englishName: string;
  nativeName: string;
  scriptNote: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: RegionalLanguage.ENGLISH,
    englishName: 'English',
    nativeName: 'English',
    scriptNote: 'Latin',
  },
  {
    code: RegionalLanguage.HINDI,
    englishName: 'Hindi',
    nativeName: 'हिन्दी',
    scriptNote: 'Devanagari',
  },
  {
    code: RegionalLanguage.KANNADA,
    englishName: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    scriptNote: 'Kannada',
  },
  {
    code: RegionalLanguage.TAMIL,
    englishName: 'Tamil',
    nativeName: 'தமிழ்',
    scriptNote: 'Tamil',
  },
  {
    code: RegionalLanguage.MARATHI,
    englishName: 'Marathi',
    nativeName: 'मराठी',
    scriptNote: 'Devanagari',
  },
];

export function getRegionalText(text: BilingualText, lang: RegionalLanguage): string {
  return text[lang] || text.en;
}

export const UI_BILINGUAL_LABELS = {
  encounterTitles: {
    [EncounterType.OPD_DISCHARGE]: {
      en: 'OPD Discharge & Home-Care Instructions',
      hi: 'ओपीडी छुट्टी और घर पर देखभाल के निर्देश',
      kn: 'ಒಪಿಡಿ ಬಿಡುಗಡೆ ಮತ್ತು ಮನೆಯ ಆರೈಕೆ ಸೂಚನೆಗಳು',
      ta: 'வெளிநோயாளி விடுவிப்பு மற்றும் வீட்டு பராமரிப்பு வழிமுறைகள்',
      mr: 'ओपीडी डिस्चार्ज व घरगुती काळजीच्या सूचना',
    },
    [EncounterType.PROCEDURE_CONSENT]: {
      en: 'Informed Consent for Medical Procedure',
      hi: 'चिकित्सा प्रक्रिया के लिए सूचित सहमति पत्र',
      kn: 'ವೈದ್ಯಕೀಯ ಪ್ರಕ್ರಿಯೆಗೆ ತಿಳುವಳಿಕೆಯುಳ್ಳ ಒಪ್ಪಿಗೆ ಪತ್ರ',
      ta: 'மருத்துவ சிகிச்சைக்கான அறிவுறுத்தப்பட்ட ஒப்புதல் படிவம்',
      mr: 'वैद्यकीय प्रक्रियेसाठी माहितीपूर्ण संमतीपत्र',
    },
    [EncounterType.DAMA_REFUSAL]: {
      en: 'High-Risk Refusal / Discharge Against Medical Advice (DAMA)',
      hi: 'चिकित्सा सलाह के विरुद्ध छुट्टी / उच्च जोखिम अस्वीकृति (DAMA)',
      kn: 'ವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ವಿರುದ್ಧವಾಗಿ ಬಿಡುಗಡೆ / ಹೆಚ್ಚಿನ ಅಪಾಯದ ನಿರಾಕರಣೆ (DAMA)',
      ta: 'மருத்துவ ஆலோசனைக்கு எதிரான விடுவிப்பு / அதிக ஆபத்து மறுப்பு (DAMA)',
      mr: 'वैद्यकीय सल्ल्याविरुद्ध डिस्चार्ज / उच्च जोखीम नकार (DAMA)',
    },
  } satisfies Record<EncounterType, BilingualText>,

  redFlagBannerTitle: {
    en: 'RETURN TO HOSPITAL / CASUALTY IMMEDIATELY IF:',
    hi: 'यदि नीचे दिए गए कोई भी लक्षण दिखें तो तुरंत अस्पताल / इमरजेंसी लौटें:',
    kn: 'ಈ ಕೆಳಗಿನ ಯಾವುದೇ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದರೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆ / ತುರ್ತು ವಿಭಾಗಕ್ಕೆ ಹಿಂತಿರುಗಿ:',
    ta: 'கீழ்க்கண்ட அறிகுறிகள் ஏதேனும் தோன்றினால் உடனடியாக மருத்துவமனைக்கு திரும்பவும்:',
    mr: 'खालीलपैकी कोणतीही लक्षणे दिसल्यास त्वरित रुग्णालयात / आपत्कालीन विभागात या:',
  } satisfies BilingualText,

  risksHeading: {
    en: 'Risks & Complications Explained Before Signing',
    hi: 'हस्ताक्षर करने से पहले समझाए गए जोखिम और जटिलताएं',
    kn: 'ಸಹಿ ಮಾಡುವ ಮೊದಲು ವಿವರಿಸಲಾದ ಅಪಾಯಗಳು ಮತ್ತು ತೊಡಕುಗಳು',
    ta: 'கையொப்பமிடுவதற்கு முன் விளக்கப்பட்ட அபாயங்கள் மற்றும் சிக்கல்கள்',
    mr: 'सही करण्यापूर्वी समजावून सांगितलेले धोके व गुंतागुंत',
  } satisfies BilingualText,

  damaRisksHeading: {
    en: 'Serious Risks of Refusing Recommended Care / Leaving Early',
    hi: 'सुझाए गए इलाज से इनकार करने या जल्दी जाने के गंभीर जोखिम',
    kn: 'ಶಿಫಾರಸು ಮಾಡಿದ ಚಿಕಿತ್ಸೆಯನ್ನು ನಿರಾಕರಿಸುವುದರಿಂದ ಉಂಟಾಗುವ ಗಂಭೀರ ಅಪಾಯಗಳು',
    ta: 'பரிந்துரைக்கப்பட்ட சிகிச்சையை மறுப்பதால் ஏற்படும் தீவிர அபாயங்கள்',
    mr: 'सुचवलेले उपचार नाकारण्याचे किंवा लवकर जाण्याचे गंभीर धोके',
  } satisfies BilingualText,

  careInstructionsHeading: {
    en: 'Home-Care & Recovery Rules',
    hi: 'घर पर देखभाल और सावधानियां',
    kn: 'ಮನೆಯ ಆರೈಕೆ ಮತ್ತು ಸುರಕ್ಷತಾ ನಿಯಮಗಳು',
    ta: 'வீட்டு பராமரிப்பு மற்றும் பாதுகாப்பு விதிகள்',
    mr: 'घरगुती काळजी व खबरदारीचे नियम',
  } satisfies BilingualText,

  medicationScheduleHeading: {
    en: 'Medicine Dosing Schedule',
    hi: 'दवा लेने का समय और मात्रा',
    kn: 'ಔಷಧಿ ಸೇವಿಸುವ ವೇಳಾಪಟ್ಟಿ',
    ta: 'மருந்து உட்கொள்ளும் அட்டவணை',
    mr: 'औषधे घेण्याचे वेळापत्रक',
  } satisfies BilingualText,

  slots: {
    morning: {
      en: 'Morning',
      hi: 'सुबह',
      kn: 'ಬೆಳಿಗ್ಗೆ',
      ta: 'காலை',
      mr: 'सकाळ',
    },
    afternoon: {
      en: 'Afternoon',
      hi: 'दोपहर',
      kn: 'ಮಧ್ಯಾಹ್ನ',
      ta: 'மதியம்',
      mr: 'दुपार',
    },
    night: {
      en: 'Night',
      hi: 'रात',
      kn: 'ರಾತ್ರಿ',
      ta: 'இரவு',
      mr: 'रात्र',
    },
  },

  mealTiming: {
    [MealTiming.BEFORE_FOOD]: {
      en: 'Before Food',
      hi: 'खाने से पहले',
      kn: 'ಊಟಕ್ಕೆ ಮೊದಲು',
      ta: 'உணவுக்கு முன்',
      mr: 'जेवणापूर्वी',
    },
    [MealTiming.AFTER_FOOD]: {
      en: 'After Food',
      hi: 'खाने के बाद',
      kn: 'ಊಟದ ನಂತರ',
      ta: 'உணவுக்குப் பின்',
      mr: 'जेवणानंतर',
    },
    [MealTiming.WITH_FOOD]: {
      en: 'With Food',
      hi: 'खाने के साथ',
      kn: 'ಊಟದ ಜೊತೆಗೆ',
      ta: 'உணவுடன்',
      mr: 'जेवणासोबत',
    },
    [MealTiming.ANYTIME]: {
      en: 'Anytime',
      hi: 'किसी भी समय',
      kn: 'ಯಾವುದೇ ಸಮಯದಲ್ಲಿ',
      ta: 'எப்போது வேண்டுமானாலும்',
      mr: 'केव्हाही',
    },
  } satisfies Record<MealTiming, BilingualText>,

  declarations: {
    [EncounterType.OPD_DISCHARGE]: {
      en: 'I have received and understood the discharge instructions, medicine timings, and emergency warning signs in my preferred language.',
      hi: 'मैंने छुट्टी के निर्देश, दवाओं का समय और खतरे के लक्षण अपनी भाषा में समझ लिए हैं और प्राप्त कर लिए हैं।',
      kn: 'ಬಿಡುಗಡೆ ಸೂಚನೆಗಳು, ಔಷಧಿಯ ಸಮಯ ಮತ್ತು ತುರ್ತು ಎಚ್ಚರಿಕೆ ಲಕ್ಷಣಗಳನ್ನು ನನ್ನ ಭಾಷೆಯಲ್ಲಿ ಅರ್ಥಮಾಡಿಕೊಂಡಿದ್ದೇನೆ.',
      ta: 'விடுவிப்பு வழிமுறைகள், மருந்து நேரங்கள் மற்றும் அவசர எச்சரிக்கை அறிகுறிகளை என் மொழியில் தெளிவாகப் புரிந்துகொண்டேன்.',
      mr: 'मी डिस्चार्ज सूचना, औषधांच्या वेळा आणि धोक्याची लक्षणे माझ्या भाषेत समजून घेतल्या आहेत.',
    },
    [EncounterType.PROCEDURE_CONSENT]: {
      en: 'The doctor has explained the procedure, its risks, expected benefits, and alternatives in a language I understand. I voluntarily give my informed consent.',
      hi: 'डॉक्टर ने मुझे यह प्रक्रिया, इसके संभावित जोखिम, लाभ और अन्य विकल्प मेरी समझ में आने वाली भाषा में समझा दिए हैं। मैं स्वेच्छा से सहमति देता/देती हूं।',
      kn: 'ವೈದ್ಯರು ಈ ಪ್ರಕ್ರಿಯೆ, ಅದರ ಅಪಾಯಗಳು, ಪ್ರಯೋಜನಗಳು ಮತ್ತು ಪರ್ಯಾಯ ಚಿಕಿತ್ಸೆಗಳನ್ನು ನನಗೆ ಅರ್ಥವಾಗುವ ಭಾಷೆಯಲ್ಲಿ ವಿವರಿಸಿದ್ದಾರೆ. ನಾನು ಸ್ವಯಂಪ್ರೇರಿತವಾಗಿ ಒಪ್ಪಿಗೆ ನೀಡುತ್ತೇನೆ.',
      ta: 'மருத்துவர் இந்த சிகிச்சை முறை, அதன் அபாயங்கள், நன்மைகள் மற்றும் மாற்று வழிகளை எனக்குப் புரியும் மொழியில் விளக்கியுள்ளார். நான் சுய விருப்பத்துடன் சம்மதிக்கிறேன்.',
      mr: 'डॉक्टरांनी ही प्रक्रिया, संभाव्य धोके, फायदे आणि पर्यायी उपचार मला समजणाऱ्या भाषेत समजावून सांगितले आहेत. मी स्वेच्छेने संमती देत आहे.',
    },
    [EncounterType.DAMA_REFUSAL]: {
      en: 'I have been clearly warned by the doctor that refusing admission/treatment may cause permanent harm or loss of life. I take full responsibility for leaving against medical advice.',
      hi: 'डॉक्टर ने मुझे स्पष्ट रूप से चेतावनी दी है कि इलाज या भर्ती से इनकार करने पर गंभीर नुकसान या जान का खतरा हो सकता है। मैं अपनी पूरी जिम्मेदारी पर चिकित्सा सलाह के विरुद्ध जा रहा/रही हूं।',
      kn: 'ಚಿಕಿತ್ಸೆ ಅಥವಾ ದಾಖಲಾತಿಯನ್ನು ನಿರಾಕರಿಸುವುದರಿಂದ ಗಂಭೀರ ಹಾನಿ ಅಥವಾ ಪ್ರಾಣಾಪಾಯ ಉಂಟಾಗಬಹುದು ಎಂದು ವೈದ್ಯರು ಸ್ಪಷ್ಟವಾಗಿ ಎಚ್ಚರಿಸಿದ್ದಾರೆ. ನನ್ನ ಸ್ವಂತ ಜವಾಬ್ದಾರಿಯಲ್ಲಿ ಆಸ್ಪತ್ರೆಯಿಂದ ತೆರಳುತ್ತಿದ್ದೇನೆ.',
      ta: 'சிகிச்சை அல்லது மருத்துவமனையில் சேர்வதை மறுப்பதால் உயிரிழப்பு அல்லது நிரந்தர பாதிப்பு ஏற்படலாம் என மருத்துவர் தெளிவாக எச்சரித்துள்ளார். முழுப் பொறுப்புடன் மருத்துவ ஆலோசனைக்கு எதிராக வெளியேறுகிறேன்.',
      mr: 'उपचार किंवा दाखल होण्यास नकार दिल्यास गंभीर इजा किंवा जीवाचा धोका होऊ शकतो असा स्पष्ट इशारा डॉक्टरांनी दिला आहे. मी स्वतःच्या जबाबदारीवर वैद्यकीय सल्ल्याविरुद्ध जात आहे.',
    },
  } satisfies Record<EncounterType, BilingualText>,
};
