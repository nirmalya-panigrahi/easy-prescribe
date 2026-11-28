import { ClinicalTemplate, EncounterType, MealTiming } from '../types/clinical';

export const PROCEDURE_DAMA_TEMPLATES: ClinicalTemplate[] = [
  {
    id: 'proc_upper_gi_endoscopy',
    encounterType: EncounterType.PROCEDURE_CONSENT,
    category: 'Gastroenterology Procedure',
    title: {
      en: 'Upper GI Endoscopy (OGD) & Biopsy Consent',
      hi: 'अपर जीआई एंडोस्कोपी (दूरबीन जांच) और बायोप्सी सहमति पत्र',
      kn: 'ಮೇಲ್ಭಾಗದ ಜಠರದ ಎಂಡೋಸ್ಕೋಪಿ (OGD) ಮತ್ತು ಬಯಾಪ್ಸಿ ಒಪ್ಪಿಗೆ ಪತ್ರ',
      ta: 'மேல் வயிற்று எண்டோஸ்கோபி (OGD) மற்றும் பயாப்ஸி ஒப்புதல்',
      mr: 'अपर जीआय एन्डोस्कोपी (दुर्बीण तपासणी) व बायोप्सी संमतीपत्र',
    },
    clinicalSummary:
      'Diagnostic/therapeutic upper gastrointestinal endoscopy via oral route under topical pharyngeal anaesthesia with or without conscious sedation and mucosal biopsy.',
    medicoLegalRationale:
      'Material risks (perforation, post-biopsy bleed, aspiration, sedation-induced cardiopulmonary depression, dental/mucosal injury) and fasting verification documented.',
    preProcedureChecks: [
      'Minimum 6-hour solid / 2-hour clear liquid fasting (NPO) verified',
      'Loose dentures/removable dental appliances removed prior to bite-block',
      'Anticoagulant/antiplatelet hold & platelet/INR verified if biopsy/banding planned',
    ],
    specificRisks: [
      {
        en: 'Sore throat, bloating, or minor self-limiting mucosal ooze after biopsy',
        hi: 'गले में खराश, पेट फूलना, या बायोप्सी के बाद हल्का रक्तस्राव',
        kn: 'ಗಂಟಲು ನೋವು, ಹೊಟ್ಟೆ ಉಬ್ಬರ ಅಥವಾ ಬಯಾಪ್ಸಿ ನಂತರ ಸಣ್ಣ ರಕ್ತಸ್ರಾವ',
        ta: 'தொண்டை வலி, வயிறு உப்புசம் அல்லது பயாப்ஸிக்கு பின் சிறிய இரத்தப்போக்கு',
        mr: 'घशात खवखव, पोट फुगणे किंवा बायोप्सीनंतर सौम्य रक्तस्राव',
      },
      {
        en: 'Rare but serious risks (<1 in 1,000): esophageal/gastric perforation requiring surgery, major bleeding, aspiration, or sedation reaction',
        hi: 'दुर्लभ गंभीर जोखिम: भोजन नली/पेट में छेद (ऑपरेशन की जरूरत), अधिक खून बहना, या बेहोशी की दवा से सांस/बीपी पर असर',
        kn: 'ಅಪರೂಪದ ಗಂಭೀರ ಅಪಾಯಗಳು: ಅನ್ನನಾಳ/ಹೊಟ್ಟೆಯಲ್ಲಿ ರಂಧ್ರ, ತೀವ್ರ ರಕ್ತಸ್ರಾವ ಅಥವಾ ನಿದ್ರಾಜನಕ ಔಷಧಿಯ ಪ್ರತಿಕ್ರಿಯೆ',
        ta: 'அரிய தீவிர அபாயங்கள்: உணவுக்குழாய்/வயிற்றில் துளை, அதிக இரத்தப்போக்கு அல்லது மயக்க மருந்து எதிர்வினை',
        mr: 'दुर्मिळ गंभीर धोके: अन्ननलिका/पोटाला छिद्र पडणे, जास्त रक्तस्राव किंवा गुंगीच्या औषधाची प्रतिक्रिया',
      },
    ],
    alternatives: [
      {
        en: 'Empirical medical therapy without direct visualization, barium swallow, or CT imaging (less accurate; cannot obtain biopsy)',
        hi: 'बिना दूरबीन जांच के केवल दवाइयां, बेरियम एक्स-रे या सीटी स्कैन (बायोप्सी संभव नहीं)',
        kn: 'ಔಷಧಿ ಚಿಕಿತ್ಸೆ, ಬೇರಿಯಂ ಎಕ್ಸ್-ರೇ ಅಥವಾ ಸಿಟಿ ಸ್ಕ್ಯಾನ್ (ನೇರ ಪರೀಕ್ಷೆ ಮತ್ತು ಬಯಾಪ್ಸಿ ಸಾಧ್ಯವಿಲ್ಲ)',
        ta: 'மருந்து சிகிச்சை, பேரியம் எக்ஸ்-ரே அல்லது சிடி ஸ்கேன் (நேரடி பார்வை மற்றும் பயாப்ஸி இயலாது)',
        mr: 'दुर्बिणीशिवाय केवळ औषधे, बेरियम एक्स-रे किंवा सीटी स्कॅन (बायोप्सी घेता येत नाही)',
      },
    ],
    redFlags: [
      {
        en: 'Severe chest/upper abdominal pain, fever, difficulty swallowing, vomiting blood, or black stools after procedure',
        hi: 'जांच के बाद सीने/पेट में तेज दर्द, बुखार, निगलने में दर्द, खून की उल्टी या काला मल',
        kn: 'ಪರೀಕ್ಷೆಯ ನಂತರ ಎದೆ/ಹೊಟ್ಟೆ ನೋವು, ಜ್ವರ, ನುಂಗಲು ಕಷ್ಟ, ರಕ್ತ ವಾಂತಿ ಅಥವಾ ಕಪ್ಪು ಮಲ',
        ta: 'பரிசோதனைக்கு பின் நெஞ்சு/வயிற்று வலி, காய்ச்சல், விழுங்குவதில் சிரமம், இரத்த வாந்தி அல்லது கருப்பு மலம்',
        mr: 'तपासणीनंतर छाती/पोटात तीव्र वेदना, ताप, गिळताना त्रास, रक्ताची उलटी किंवा काळी शौचास',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Do NOT eat or drink anything for 2 hours until throat numbness wears off completely. Do not drive for 24h if sedated.',
        hi: 'गले का सुन्नपन पूरी तरह हटने तक 2 घंटे कुछ न खाएं-पिएं। बेहोशी की दवा लगी हो तो 24 घंटे वाहन न चलाएं।',
        kn: 'ಗಂಟಲು ಮರಗಟ್ಟುವಿಕೆ ಹೋಗುವವರೆಗೆ 2 ಗಂಟೆ ಏನೂ ತಿನ್ನಬೇಡಿ/ಕುಡಿಯಬೇಡಿ. ನಿದ್ರಾಜನಕ ನೀಡಿದ್ದರೆ 24 ಗಂಟೆ ವಾಹನ ಚಲಾಯಿಸಬೇಡಿ.',
        ta: 'தொண்டை மரத்துப் போன உணர்வு நீங்கும் வரை 2 மணி நேரம் எதுவும் உண்ண/குடிக்க வேண்டாம்; 24 மணி நேரம் வாகனம் ஓட்ட வேண்டாம்.',
        mr: 'घशाचा बधिरपणा पूर्ण जाईपर्यंत २ तास काहीही खाऊ-पिऊ नका. गुंगीचे औषध दिल्यास २४ तास वाहन चालवू नका.',
      },
    ],
    defaultMedications: [],
    followUpInstruction: {
      en: 'Collect histopathology biopsy report (if taken) in 5–7 days and review in OPD.',
      hi: 'यदि बायोप्सी ली गई है तो 5–7 दिन में रिपोर्ट लेकर ओपीडी में दिखाएं।',
      kn: 'ಬಯಾಪ್ಸಿ ತೆಗೆದಿದ್ದರೆ 5–7 ದಿನಗಳಲ್ಲಿ ವರದಿಯೊಂದಿಗೆ ಒಪಿಡಿಗೆ ಬನ್ನಿ.',
      ta: 'பயாப்ஸி எடுக்கப்பட்டிருந்தால் 5–7 நாட்களில் அறிக்கையுடன் மருத்துவரை சந்திக்கவும்.',
      mr: 'बायोप्सी घेतली असल्यास ५–७ दिवसांत रिपोर्ट घेऊन ओपीडीमध्ये भेटा.',
    },
  },
  {
    id: 'proc_lumbar_puncture',
    encounterType: EncounterType.PROCEDURE_CONSENT,
    category: 'Neurology / Emergency',
    title: {
      en: 'Lumbar Puncture (CSF Tap) Informed Consent',
      hi: 'लंबर पंक्चर (कमर से रीढ़ के पानी की जांच) सहमति पत्र',
      kn: 'ಲಂಬಾರ್ ಪಂಕ್ಚರ್ (ಬೆನ್ನುಹುರಿ ದ್ರವ ಪರೀಕ್ಷೆ) ಒಪ್ಪಿಗೆ ಪತ್ರ',
      ta: 'லம்பர் பஞ்சர் (முதுகுத் தண்டுவட நீர் பரிசோதனை) ஒப்புதல்',
      mr: 'लंबर पंक्चर (पाठीच्या कण्यातून पाणी तपासणी) संमतीपत्र',
    },
    clinicalSummary:
      'Aseptic diagnostic/therapeutic cerebrospinal fluid sampling from L3–L4 or L4–L5 interspace under local anaesthesia.',
    medicoLegalRationale:
      'Focal mass lesion / raised ICP herniation ruled out clinically or via CT brain prior to tap; coagulopathy and post-dural puncture headache disclosed.',
    preProcedureChecks: [
      'Raised ICP / space-occupying lesion ruled out (CT/fundoscopy as indicated)',
      'Platelets (>50,000/mm³), PT/INR (<1.5) & anticoagulant hold verified',
      'Local anaesthetic sensitivity and lumbar skin infection absence verified',
    ],
    specificRisks: [
      {
        en: 'Post-lumbar puncture headache (worse on sitting/standing), localized backache, or transient leg tingling',
        hi: 'जांच के बाद सिरदर्द (बैठने/खड़े होने पर बढ़ना), कमर में हल्का दर्द या पैर में झुनझुनी',
        kn: 'ಪರೀಕ್ಷೆಯ ನಂತರ ತಲೆನೋವು (ಕುಳಿತಾಗ/ನಿಂತಾಗ ಹೆಚ್ಚು), ಸೊಂಟ ನೋವು ಅಥವಾ ಕಾಲಿನಲ್ಲಿ ಜುಮ್ಮೆನಿಸುವಿಕೆ',
        ta: 'பரிசோதனைக்கு பின் தலைவலி (உட்காரும்போது/நிற்கும்போது அதிகரிக்கும்), முதுகு வலி அல்லது காலில் கூச்சம்',
        mr: 'तपासणीनंतर डोकेदुखी (बसल्यावर/उभे राहिल्यावर वाढणारी), कंबरदुखी किंवा पायात मुंग्या येणे',
      },
      {
        en: 'Rare serious risks: spinal hematoma (bleeding), meningitis/infection, dry tap requiring repeat attempt, or brain herniation if pressure acutely shifts',
        hi: 'दुर्लभ गंभीर जोखिम: रीढ़ के पास खून जमना, संक्रमण, दोबारा सुई लगाने की जरूरत, या मस्तिष्क पर दबाव का खतरा',
        kn: 'ಅಪರೂಪದ ಗಂಭೀರ ಅಪಾಯಗಳು: ಬೆನ್ನುಹುರಿ ರಕ್ತಸ್ರಾವ, ಸೋಂಕು, ಮರು ಪ್ರಯತ್ನದ ಅಗತ್ಯ ಅಥವಾ ಮೆದುಳಿನ ಒತ್ತಡದ ಬದಲಾವಣೆ',
        ta: 'அரிய தீவிர அபாயங்கள்: தண்டுவட இரத்தக்கசிவு, தொற்று, மறுமுறை முயற்சி அல்லது மூளை அழுத்த மாற்றம்',
        mr: 'दुर्मिळ गंभीर धोके: पाठीच्या कण्यात रक्त साचणे, संसर्ग, पुन्हा प्रयत्न करावा लागणे किंवा मेंदूवरील दाब बदलणे',
      },
    ],
    alternatives: [
      {
        en: 'Empirical antimicrobial/medical therapy without CSF confirmation (carries risk of missed/wrong diagnosis and antibiotic resistance)',
        hi: 'बिना पानी जांच के अनुमान से दवा चलाना (जिससे सटीक बीमारी न पकड़ पाने का बड़ा जोखिम रहता है)',
        kn: 'ಸಿಎಸ್‌ಎಫ್ ಪರೀಕ್ಷೆಯಿಲ್ಲದೆ ಅಂದಾಜು ಔಷಧಿ ನೀಡುವುದು (ಸರಿಯಾದ ರೋಗನಿರ್ಣಯ ತಪ್ಪುವ ಅಪಾಯವಿದೆ)',
        ta: 'திரவ பரிசோதனையின்றி ஊக சிகிச்சை அளிப்பது (சரியான நோயறிதல் தவறும் அபாயம் உள்ளது)',
        mr: 'पाण्याची तपासणी न करता अंदाजाने औषधे देणे (ज्यामुळे अचूक निदान चुकण्याचा धोका राहतो)',
      },
    ],
    redFlags: [
      {
        en: 'New leg weakness, numbness, inability to pass urine, severe worsening headache, or fever/pus at puncture site',
        hi: 'पैरों में कमजोरी/सुन्नपन, पेशाब रुकना, असहनीय सिरदर्द, या सुई वाली जगह से मवाद/बुखार',
        kn: 'ಕಾಲುಗಳಲ್ಲಿ ದೌರ್ಬಲ್ಯ/ಮರಗಟ್ಟುವಿಕೆ, ಮೂತ್ರ ತಡೆ, ತೀವ್ರ ತಲೆನೋವು ಅಥವಾ ಚುಚ್ಚಿದ ಜಾಗದಲ್ಲಿ ಕೀವು/ಜ್ವರ',
        ta: 'கால்களில் பலவீனம்/மரத்துப் போதல், சிறுநீர் தடை, கடுமையான தலைவலி அல்லது ஊசி போட்ட இடத்தில் சீழ்/காய்ச்சல்',
        mr: 'पायांमध्ये कमजोरी/बधिरपणा, लघवी अडकणे, असह्य डोकेदुखी किंवा सुईच्या जागी पू/ताप',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Lie flat/supine for 2–4 hours post-procedure and maintain good oral hydration unless restricted.',
        hi: 'जांच के बाद 2–4 घंटे सीधे लेटे रहें और पर्याप्त तरल पदार्थ पिएं।',
        kn: 'ಪ್ರಕ್ರಿಯೆಯ ನಂತರ 2–4 ಗಂಟೆ ನೇರವಾಗಿ ಮಲಗಿ ಮತ್ತು ಸಾಕಷ್ಟು ದ್ರವ ಕುಡಿಯಿರಿ.',
        ta: 'பரிசோதனைக்குப் பின் 2–4 மணி நேரம் மல்லாந்து படுத்து ஓய்வெடுக்கவும்; போதுமான நீர் அருந்தவும்.',
        mr: 'प्रक्रियेनंतर २–४ तास सरळ झोपून राहा आणि भरपूर पाणी प्या.',
      },
    ],
    defaultMedications: [],
    followUpInstruction: {
      en: 'CSF cytology, protein/glucose, and culture results will guide inpatient/OPD antimicrobial plan.',
      hi: 'सीएसएफ जांच रिपोर्ट के आधार पर आगे का इलाज तय किया जाएगा।',
      kn: 'ಸಿಎಸ್‌ಎಫ್ ವರದಿಯ ಆಧಾರದ ಮೇಲೆ ಮುಂದಿನ ಚಿಕಿತ್ಸೆಯನ್ನು ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.',
      ta: 'CSF பரிசோதனை முடிவுகளின் அடிப்படையில் தொடர் சிகிச்சை தீர்மானிக்கப்படும்.',
      mr: 'सीएसएफ रिपोर्टनुसार पुढील उपचार निश्चित केले जातील.',
    },
  },
  {
    id: 'proc_incision_drainage',
    encounterType: EncounterType.PROCEDURE_CONSENT,
    category: 'Minor Surgery',
    title: {
      en: 'Incision & Drainage (I&D) of Abscess under Local Anaesthesia',
      hi: 'फोड़े का चीरा और मवाद निकासी (I&D) सहमति पत्र',
      kn: 'ಬಾವು/ಕೀವು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ (I&D) ಒಪ್ಪಿಗೆ ಪತ್ರ',
      ta: 'சீழ் கட்டி கீறி வெளியேற்றும் சிகிச்சை (I&D) ஒப்புதல்',
      mr: 'गळू फोडणे व पू काढण्याची शस्त्रक्रिया (I&D) संमतीपत्र',
    },
    clinicalSummary:
      'Surgical incision, loculation breakdown, pus evacuation, and aseptic packing of localized fluctuant abscess under local infiltration / ring block.',
    medicoLegalRationale:
      'Pain despite local anaesthesia in inflamed acidic tissue, scar formation, recurrence, and deep-space extension risks explained.',
    preProcedureChecks: [
      'Site/side marked and neurovascular status distal to abscess documented',
      'Diabetic glycemic status & tetanus toxoid immunization checked',
      'Lignocaine allergy and bleeding tendency screened',
    ],
    specificRisks: [
      {
        en: 'Incomplete anaesthesia due to infected acidic tissue causing brief procedural discomfort, bleeding, and permanent scar',
        hi: 'संक्रमण के कारण सुन्न करने की दवा का कम असर (हल्का दर्द), खून बहना और स्थायी निशान',
        kn: 'ಸೋಂಕಿನ ಕಾರಣ ಅರಿವಳಿಕೆ ಸಂಪೂರ್ಣ ಕೆಲಸ ಮಾಡದಿರುವುದು (ತಾತ್ಕಾಲಿಕ ನೋವು), ರಕ್ತಸ್ರಾವ ಮತ್ತು ಕಲೆ',
        ta: 'தொற்று காரணமாக மயக்க மருந்து முழுமையாக வேலை செய்யாமை, இரத்தப்போக்கு மற்றும் தழும்பு',
        mr: 'संसर्गामुळे बधिरपणा कमी जाणवणे (थोडे दुखणे), रक्तस्राव आणि कायमचा व्रण',
      },
      {
        en: 'Recollection of pus requiring repeat drainage, delayed healing (especially in diabetes), or spreading cellulitis/sepsis',
        hi: 'मवाद दोबारा भरना (दोबारा चीरा लगना), घाव देर से भरना, या संक्रमण फैलना',
        kn: 'ಮತ್ತೆ ಕೀವು ತುಂಬಿಕೊಳ್ಳುವುದು, ಗಾಯ ನಿಧಾನವಾಗಿ ಒಣಗುವುದು ಅಥವಾ ಸೋಂಕು ಹರಡುವುದು',
        ta: 'மீண்டும் சீழ் சேருதல், காயம் மெதுவாக ஆறுதல் அல்லது தொற்று பரவுதல்',
        mr: 'पुन्हा पू साचणे, जखम उशिरा भरणे किंवा संसर्ग पसरणे',
      },
    ],
    alternatives: [
      {
        en: 'Oral/IV antibiotics alone (often ineffective once pus pocket has formed, risking deeper tissue spread)',
        hi: 'केवल एंटीबायोटिक दवाइयां (मवाद बन जाने के बाद अकेले दवा अक्सर असर नहीं करती)',
        kn: 'ಕೇವಲ ಆಂಟಿಬಯೋಟಿಕ್ ಮಾತ್ರೆಗಳು (ಕೀವು ಗಟ್ಟಿಯಾದ ನಂತರ ಔಷಧಿ ಮಾತ್ರದಿಂದ ಗುಣವಾಗುವುದು ಕಷ್ಟ)',
        ta: 'ஆன்டிபயாடிக் மருந்துகள் மட்டும் (சீழ் சேர்ந்த பிறகு மருந்து மட்டும் பலனளிக்காது)',
        mr: 'केवळ अँटिबायोटिक गोळ्या (पू साचल्यावर फक्त गोळ्यांनी बरा होत नाही)',
      },
    ],
    redFlags: [
      {
        en: 'Active bright red bleeding soaking through dressing, high fever with chills, or rapidly spreading redness',
        hi: 'पट्टी से ताजा खून बहना, कंपकंपी के साथ तेज बुखार, या लाली का तेजी से फैलना',
        kn: 'ಬ್ಯಾಂಡೇಜ್ ಮೂಲಕ ತಾಜಾ ರಕ್ತ ಸೋರುವುದು, ಚಳಿ ಜ್ವರ ಅಥವಾ ಕೆಂಪು ಊತ ವೇಗವಾಗಿ ಹರಡುವುದು',
        ta: 'கட்டை நனைக்கும் அளவு இரத்தப்போக்கு, குளிர் காய்ச்சல் அல்லது சிவத்தல் வேகமாகப் பரவுதல்',
        mr: 'पट्टी ओलावून ताजे रक्त येणे, थंडी वाजून ताप येणे किंवा लालसरपणा वेगाने पसरणे',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Keep dressing clean and dry; attend daily or alternate-day sterile dressing changes until cavity closes.',
        hi: 'पट्टी को साफ और सूखा रखें; डॉक्टर के बताए अनुसार रोज़ या एक दिन छोड़कर ड्रेसिंग कराएं।',
        kn: 'ಬ್ಯಾಂಡೇಜ್ ಒಣಗಿಸಿ ಸ್ವಚ್ಛವಾಗಿಡಿ; ವೈದ್ಯರ ಸಲಹೆಯಂತೆ ನಿಯಮಿತ ಡ್ರೆಸ್ಸಿಂಗ್ ಮಾಡಿಸಿ.',
        ta: 'கட்டை சுத்தமாகவும் உலர்வாகவும் வைக்கவும்; மருத்துவர் கூறியபடி தவறாமல் கட்டு மாற்றவும்.',
        mr: 'पट्टी स्वच्छ व कोरडी ठेवा; डॉक्टरांच्या सल्ल्यानुसार नियमित ड्रेसिंग करून घ्या.',
      },
    ],
    defaultMedications: [
      {
        name: 'Tab. Amoxicillin-Clavulanate 625 mg',
        dose: '1 Tablet twice daily',
        route: 'Oral',
        morning: true,
        afternoon: false,
        night: true,
        mealTiming: MealTiming.AFTER_FOOD,
        durationDays: '5',
      },
      {
        name: 'Tab. Paracetamol 650 mg (SOS for pain)',
        dose: '1 Tablet SOS',
        route: 'Oral',
        morning: true,
        afternoon: true,
        night: true,
        mealTiming: MealTiming.AFTER_FOOD,
        durationDays: '3',
      },
    ],
    followUpInstruction: {
      en: 'Mandatory wound & pack-removal review in 24–48 hours.',
      hi: '24–48 घंटे में घाव की जांच और पैक निकलवाने के लिए अवश्य आएं।',
      kn: '24–48 ಗಂಟೆಗಳಲ್ಲಿ ಗಾಯ ಪರೀಕ್ಷೆ ಮತ್ತು ಪ್ಯಾಕ್ ತೆಗೆಯಲು ಕಡ್ಡಾಯವಾಗಿ ಬನ್ನಿ.',
      ta: '24–48 மணி நேரத்தில் காயம் பரிசோதனை மற்றும் பேக் அகற்ற கட்டாயம் வரவும்.',
      mr: '२४–४८ तासांत जखमेची तपासणी व पट्टी बदलण्यासाठी येणे आवश्यक आहे.',
    },
  },
  {
    id: 'proc_wound_suturing',
    encounterType: EncounterType.PROCEDURE_CONSENT,
    category: 'Casualty / Surgery',
    title: {
      en: 'Wound Exploration, Debridement & Primary Suturing Consent',
      hi: 'घाव की सफाई और टांके लगाने (स्यूचरिंग) की सहमति',
      kn: 'ಗಾಯ ಶುಚಿಗೊಳಿಸುವಿಕೆ ಮತ್ತು ಹೊಲಿಗೆ (Suturing) ಒಪ್ಪಿಗೆ ಪತ್ರ',
      ta: 'காயத்தை சுத்தம் செய்து தையல் போடுவதற்கான ஒப்புதல்',
      mr: 'जखम स्वच्छ करणे व टाके घालण्याचे (स्यूचरिंग) संमतीपत्र',
    },
    clinicalSummary:
      'Wound irrigation, foreign body exploration, devitalized tissue debridement, and layered/skin closure under local anaesthesia.',
    medicoLegalRationale:
      'Possibility of retained microscopic debris, tendon/nerve injury recognition, wound infection, dehiscence, and cosmetic scar explicitly explained.',
    preProcedureChecks: [
      'Distal motor, sensory & capillary refill status checked before local block',
      'Tetanus toxoid / TIG immunization status verified',
      'Local anaesthetic dose limit & lignocaine allergy checked',
    ],
    specificRisks: [
      {
        en: 'Permanent visible scar, stitch granuloma, wound infection, or suture dehiscence (opening)',
        hi: 'स्थायी निशान, घाव में संक्रमण/मवाद, या टांकों का खुल जाना',
        kn: 'ಶಾಶ್ವತ ಕಲೆ, ಗಾಯದ ಸೋಂಕು ಅಥವಾ ಹೊಲಿಗೆ ಬಿಚ್ಚಿಕೊಳ್ಳುವ ಅಪಾಯ',
        ta: 'நிரந்தர தழும்பு, காயம் தொற்று அல்லது தையல் பிரிதல்',
        mr: 'कायमचा व्रण, जखमेचा संसर्ग किंवा टाके सुटणे',
      },
      {
        en: 'Possibility of underlying occult tendon, nerve, or vascular damage requiring specialist repair or secondary procedure',
        hi: 'अंदरूनी नस या टेंडन की चोट का पता चलना जिसके लिए आगे विशेषज्ञ ऑपरेशन की जरूरत पड़ सकती है',
        kn: 'ಒಳಗಿನ ನರ ಅಥವಾ ಸ್ನಾಯುರಜ್ಜು ಹಾನಿ ಕಂಡುಬಂದರೆ ತಜ್ಞರ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಾಗಬಹುದು',
        ta: 'உள்ளிருக்கும் நரம்பு அல்லது தசைநார் பாதிப்பு இருந்தால் சிறப்பு அறுவை சிகிச்சை தேவைப்படலாம்',
        mr: 'आतील नस किंवा स्नायूला इजा असल्यास तज्ज्ञांच्या पुढील शस्त्रक्रियेची गरज लागू शकते',
      },
    ],
    alternatives: [
      {
        en: 'Healing by secondary intention (open dressing without sutures — slower healing, wider scar, higher infection risk)',
        hi: 'बिना टांके के खुली पट्टी द्वारा भरना (जिसमें समय अधिक लगता है और निशान बड़ा बनता है)',
        kn: 'ಹೊಲಿಗೆ ಇಲ್ಲದೆ ತೆರೆದ ಡ್ರೆಸ್ಸಿಂಗ್ ಮೂಲಕ ಗುಣವಾಗುವುದು (ಹೆಚ್ಚು ಸಮಯ ಮತ್ತು ದೊಡ್ಡ ಕಲೆ)',
        ta: 'தையலின்றி திறந்த கட்டு மூலம் ஆறவிடுதல் (அதிக காலம் மற்றும் பெரிய தழும்பு ஏற்படும்)',
        mr: 'टाक्यांशिवाय खुल्या ड्रेसिंगने जखम भरणे (जास्त वेळ लागतो व मोठा व्रण राहतो)',
      },
    ],
    redFlags: [
      {
        en: 'Pus discharge, spreading redness, throbbing pain, fever, or numbness/coldness in distal fingers or toes',
        hi: 'मवाद आना, लाली फैलना, तेज टीस, बुखार, या आगे की उंगलियां सुन्न/ठंडी पड़ना',
        kn: 'ಕೀವು, ಕೆಂಪು ಊತ ಹರಡುವುದು, ತೀವ್ರ ನೋವು, ಜ್ವರ ಅಥವಾ ಬೆರಳುಗಳು ಮರಗಟ್ಟುವುದು',
        ta: 'சீழ் வடிதல், சிவத்தல் பரவுதல், துடிக்கும் வலி, காய்ச்சல் அல்லது விரல்கள் மரத்துப் போதல்',
        mr: 'पू येणे, लालसरपणा पसरणे, ठणकणारी वेदना, ताप किंवा पुढील बोटे बधिर/थंड पडणे',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Keep sutured area dry and elevated for 48 hours; do not cut sutures yourself.',
        hi: 'टांके वाली जगह को 48 घंटे सूखा रखें और ऊंचाई पर रखें; खुद टांके न काटें।',
        kn: 'ಹೊಲಿಗೆ ಹಾಕಿದ ಭಾಗವನ್ನು 48 ಗಂಟೆ ಒಣಗಿಸಿಡಿ; ನೀವೇ ಹೊಲಿಗೆ ತೆಗೆಯಬೇಡಿ.',
        ta: 'தையல் போட்ட இடத்தை 48 மணி நேரம் உலர்வாக வைக்கவும்; நீங்களே தையலைப் பிரிக்க வேண்டாம்.',
        mr: 'टाके घातलेली जागा ४८ तास कोरडी ठेवा; स्वतःहून टाके काढू नका.',
      },
    ],
    defaultMedications: [
      {
        name: 'Inj. Tetanus Toxoid 0.5 ml IM (stat if due >5 yrs)',
        dose: '1 Dose IM',
        route: 'IM',
        morning: true,
        afternoon: false,
        night: false,
        mealTiming: MealTiming.ANYTIME,
        durationDays: '1',
      },
    ],
    followUpInstruction: {
      en: 'First dressing review in 48 hours; return on scheduled date for suture removal.',
      hi: '48 घंटे में पहली ड्रेसिंग और तय तारीख पर टांके कटवाने के लिए आएं।',
      kn: '48 ಗಂಟೆಯಲ್ಲಿ ಮೊದಲ ಡ್ರೆಸ್ಸಿಂಗ್‌ಗೆ ಮತ್ತು ನಿಗದಿತ ದಿನದಂದು ಹೊಲಿಗೆ ತೆಗೆಯಲು ಬನ್ನಿ.',
      ta: '48 மணி நேரத்தில் முதல் கட்டு மாற்றமும் குறிப்பிட்ட தேதியில் தையல் பிரிக்கவும் வரவும்.',
      mr: '४८ तासांनी पहिल्या ड्रेसिंगसाठी व ठरलेल्या तारखेला टाके काढण्यासाठी या.',
    },
  },
  {
    id: 'proc_pleural_ascitic_tap',
    encounterType: EncounterType.PROCEDURE_CONSENT,
    category: 'Medicine / Pulmonology',
    title: {
      en: 'Pleural Tap (Thoracocentesis) / Ascitic Tap (Paracentesis) Consent',
      hi: 'छाती या पेट से पानी निकालने (टैपिंग) की सहमति',
      kn: 'ಎದೆ ಅಥವಾ ಹೊಟ್ಟೆಯ ದ್ರವ ತೆಗೆಯುವಿಕೆ (Tapping) ಒಪ್ಪಿಗೆ ಪತ್ರ',
      ta: 'நெஞ்சு அல்லது வயிற்று நீர் எடுக்கும் சிகிச்சை (Tapping) ஒப்புதல்',
      mr: 'छाती किंवा पोटातून पाणी काढण्याच्या प्रक्रियेचे (टॅपिंग) संमतीपत्र',
    },
    clinicalSummary:
      'Diagnostic and/or therapeutic needle drainage of pleural effusion or ascitic fluid under aseptic precautions (with ultrasound guidance where indicated).',
    medicoLegalRationale:
      'Pneumothorax, hemothorax, hollow viscus perforation, re-expansion pulmonary edema, and post-paracentesis hypotension risks disclosed.',
    preProcedureChecks: [
      'Ultrasound localization/marking of safe fluid pocket confirmed',
      'Coagulation profile (PT/INR, platelets) & anticoagulant status reviewed',
      'Baseline vitals, SpO2 & IV access established',
    ],
    specificRisks: [
      {
        en: 'Pain or bruising at needle site, vasovagal dizziness, or drop in blood pressure during fluid drainage',
        hi: 'सुई वाली जगह पर दर्द/नील पड़ना, चक्कर आना या बीपी कम होना',
        kn: 'ಸೂಜಿ ಚುಚ್ಚಿದ ಜಾಗದಲ್ಲಿ ನೋವು/ಗಾಯ, ತಲೆಸುತ್ತು ಅಥವಾ ರಕ್ತದೊತ್ತಡ ಕುಸಿತ',
        ta: 'ஊசி போட்ட இடத்தில் வலி/காயக்கட்டு, தலைச்சுற்றல் அல்லது இரத்த அழுத்தம் குறைதல்',
        mr: 'सुईच्या जागी दुखणे/निळे पडणे, चक्कर येणे किंवा रक्तदाब कमी होणे',
      },
      {
        en: 'Rare serious risks: pneumothorax (air leak in chest requiring chest tube), internal bleeding, organ puncture, or infection',
        hi: 'दुर्लभ गंभीर जोखिम: फेफड़े के बाहर हवा भरना (चेस्ट ट्यूब की जरूरत), अंदरूनी रक्तस्राव, अंग में चोट या संक्रमण',
        kn: 'ಅಪರೂಪದ ಗಂಭೀರ ಅಪಾಯಗಳು: ಎದೆಯಲ್ಲಿ ಗಾಳಿ ತುಂಬುವುದು (ಚೆಸ್ಟ್ ಟ್ಯೂಬ್ ಅಗತ್ಯ), ಆಂತರಿಕ ರಕ್ತಸ್ರಾವ ಅಥವಾ ಸೋಂಕು',
        ta: 'அரிய தீவிர அபாயங்கள்: நுரையீரல் காற்று கசிவு (நெஞ்சு குழாய் தேவை), உள் இரத்தப்போக்கு அல்லது தொற்று',
        mr: 'दुर्मिळ गंभीर धोके: फुफ्फुसाभोवती हवा भरणे (चेस्ट ट्यूबची गरज), अंतर्गत रक्तस्राव किंवा संसर्ग',
      },
    ],
    alternatives: [
      {
        en: 'Conservative diuretic therapy and imaging alone (delays diagnostic fluid cytology/culture and does not rapidly relieve breathing/abdominal tension)',
        hi: 'केवल सूजन कम करने की दवाइयां (जिससे पानी की सटीक जांच नहीं हो पाती और सांस की तकलीफ में तुरंत आराम नहीं मिलता)',
        kn: 'ಕೇವಲ ಔಷಧಿ ಚಿಕಿತ್ಸೆ (ದ್ರವ ಪರೀಕ್ಷೆ ವಿಳಂಬವಾಗುತ್ತದೆ ಮತ್ತು ಉಸಿರಾಟದ ತೊಂದರೆ ತಕ್ಷಣ ಕಡಿಮೆಯಾಗುವುದಿಲ್ಲ)',
        ta: 'மருந்துகள் மட்டும் (திரவ பரிசோதனை தாமதமாகும் மற்றும் உடனடி நிவாரணம் கிடைக்காது)',
        mr: 'केवळ औषधोपचार (पाण्याची अचूक तपासणी होत नाही व श्वासाचा त्रास लगेच कमी होत नाही)',
      },
    ],
    redFlags: [
      {
        en: 'Sudden shortness of breath, sharp chest pain, dizziness/fainting, severe abdominal pain, or persistent fluid/blood leak',
        hi: 'अचानक सांस फूलना, सीने में तेज दर्द, चक्कर/बेहोशी, तेज पेट दर्द या छेद से लगातार पानी/खून बहना',
        kn: 'ಹಠಾತ್ ಉಸಿರಾಟದ ತೊಂದರೆ, ಎದೆ ನೋವು, ತಲೆಸುತ್ತು, ತೀವ್ರ ಹೊಟ್ಟೆ ನೋವು ಅಥವಾ ನಿರಂತರ ದ್ರವ/ರಕ್ತ ಸೋರಿಕೆ',
        ta: 'திடீர் மூச்சுத்திணறல், நெஞ்சு வலி, மயக்கம், கடுமையான வயிற்று வலி அல்லது தொடர் நீர்/இரத்த கசிவு',
        mr: 'अचानक श्वास लागणे, छातीत तीव्र वेदना, चक्कर/बेशुद्धी, तीव्र पोटदुखी किंवा सतत पाणी/रक्त गळणे',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Remain under observation for 2–4 hours post-tap; keep puncture dressing dry for 24 hours.',
        hi: 'प्रक्रिया के बाद 2–4 घंटे निगरानी में रहें और 24 घंटे पट्टी सूखी रखें।',
        kn: 'ಪ್ರಕ್ರಿಯೆಯ ನಂತರ 2–4 ಗಂಟೆ ನಿಗಾದಲ್ಲಿರಿ ಮತ್ತು 24 ಗಂಟೆ ಬ್ಯಾಂಡೇಜ್ ಒಣಗಿಸಿಡಿ.',
        ta: 'சிகிச்சைக்குப் பின் 2–4 மணி நேரம் கண்காணிப்பில் இருக்கவும்; 24 மணி நேரம் கட்டை உலர்வாக வைக்கவும்.',
        mr: 'प्रक्रियेनंतर २–४ तास निरीक्षणाखाली राहा आणि २४ तास पट्टी कोरडी ठेवा.',
      },
    ],
    defaultMedications: [],
    followUpInstruction: {
      en: 'Review with pleural/ascitic fluid ADA, cytology, cell count & culture reports.',
      hi: 'पानी की जांच (ADA, साइटोलॉजी, कल्चर) रिपोर्ट आने पर डॉक्टर से मिलें।',
      kn: 'ದ್ರವ ಪರೀಕ್ಷೆಯ (ADA, ಸೈಟಾಲಜಿ, ಕಲ್ಚರ್) ವರದಿಗಳೊಂದಿಗೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.',
      ta: 'திரவ பரிசோதனை (ADA, சைட்டாலஜி, கல்ச்சர்) அறிக்கைகளுடன் மருத்துவரை சந்திக்கவும்.',
      mr: 'पाण्याच्या तपासणीचे (ADA, सायटॉलॉजी, कल्चर) रिपोर्ट आल्यावर डॉक्टरांना भेटा.',
    },
  },
  {
    id: 'proc_central_venous_line',
    encounterType: EncounterType.PROCEDURE_CONSENT,
    category: 'Critical Care',
    title: {
      en: 'Central Venous / Arterial Catheterization Consent',
      hi: 'सेंट्रल लाइन / आर्टेरियल कैथेटर लगाने की सहमति',
      kn: 'ಸೆಂಟ್ರಲ್ ವೀನಸ್ / ಆರ್ಟೀರಿಯಲ್ ಲೈನ್ ಅಳವಡಿಕೆ ಒಪ್ಪಿಗೆ ಪತ್ರ',
      ta: 'சென்ட்ரல் லைன் / தமனி குழாய் பொருத்துவதற்கான ஒப்புதல்',
      mr: 'सेंट्रल लाईन / आर्टेरियल कॅथेटर बसवण्याचे संमतीपत्र',
    },
    clinicalSummary:
      'Ultrasound-guided or landmark central venous (IJV/Subclavian/Femoral) or arterial cannulation for vasopressors, hemodynamic monitoring, or difficult IV access.',
    medicoLegalRationale:
      'Pneumothorax, arterial puncture/hematoma, catheter-related bloodstream infection (CLABSI), arrhythmia, and thrombosis explained.',
    preProcedureChecks: [
      'Site selection (IJV/Subclavian/Femoral) & bedside ultrasound check completed',
      'Coagulation / platelet status verified; full barrier sterile precautions ready',
      'Post-insertion chest X-ray ordered for tip confirmation (IJV/Subclavian)',
    ],
    specificRisks: [
      {
        en: 'Bleeding, local hematoma, transient irregular heartbeat during guidewire insertion, or catheter dislodgement/blockage',
        hi: 'रक्तस्राव, नील पड़ना, तार डालते समय धड़कन का थोड़ी देर अनियमित होना, या नली का बंद होना',
        kn: 'ರಕ್ತಸ್ರಾವ, ಗಡ್ಡೆ ಕಟ್ಟುವುದು, ತಾತ್ಕಾಲಿಕ ಹೃದಯ ಬಡಿತದ ವ್ಯತ್ಯಾಸ ಅಥವಾ ಕೊಳವೆ ತಡೆಯಾಗುವುದು',
        ta: 'இரத்தப்போக்கு, இரத்தக்கட்டு, தற்காலிக இதயத் துடிப்பு மாறுபாடு அல்லது குழாய் அடைப்பு',
        mr: 'रक्तस्राव, रक्त साचणे, तार घालताना तात्पुरती धडधड अनियमित होणे किंवा नळी बंद पडणे',
      },
      {
        en: 'Rare serious risks: pneumothorax (collapsed lung needing chest drain), inadvertent arterial puncture, air embolism, vein thrombosis, or bloodstream infection',
        hi: 'दुर्लभ गंभीर जोखिम: फेफड़ा सिकुड़ना (न्यूमोथोरैक्स), धमनी में पंक्चर, खून में हवा का बुलबुला, थक्का जमना या गंभीर संक्रमण',
        kn: 'ಅಪರೂಪದ ಗಂಭೀರ ಅಪಾಯಗಳು: ನ್ಯೂಮೋಥೊರಾಕ್ಸ್, ಅಪಧಮನಿ ಗಾಯ, ಗಾಳಿ ಗುಳ್ಳೆ, ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ ಅಥವಾ ರಕ್ತದ ಸೋಂಕು',
        ta: 'அரிய தீவிர அபாயங்கள்: நுரையீரல் சுருக்கம் (நியூமோதோராக்ஸ்), தமனி காயம், காற்று குமிழி, இரத்த உறைவு அல்லது இரத்த தொற்று',
        mr: 'दुर्मिळ गंभीर धोके: फुफ्फुस आकुंचन (न्यूमोथोरॅक्स), धमनीला इजा, हवेचा बुडबुडा, रक्ताची गुठळी किंवा रक्ताचा संसर्ग',
      },
    ],
    alternatives: [
      {
        en: 'Multiple peripheral IV cannulas (unsuitable for high-concentration vasopressors, TPN, or prolonged shock resuscitation)',
        hi: 'हाथ-पैर की नसों में साधारण कैनुला (जो जीवनरक्षक बीपी बढ़ाने वाली दवाओं के लिए सुरक्षित नहीं है)',
        kn: 'ಸಾಮಾನ್ಯ ಪೆರಿಫೆರಲ್ ಐವಿ ಕ್ಯಾನುಲಾ (ತುರ್ತು ಬಿಪಿ ಔಷಧಿಗಳಿಗೆ ಸುರಕ್ಷಿತವಲ್ಲ)',
        ta: 'சாதாரண நரம்பு கேனுலா (உயிர்காக்கும் பிபி மருந்துகளுக்கு பாதுகாப்பற்றது)',
        mr: 'हात-पायातील साधी कॅन्युला (जीवरक्षक बीपी वाढवणाऱ्या औषधांसाठी सुरक्षित नाही)',
      },
    ],
    redFlags: [
      {
        en: 'Sudden breathlessness, chest pain, swelling/coldness of the limb, or soaking blood around catheter site',
        hi: 'अचानक सांस फूलना, सीने में दर्द, हाथ/पैर में सूजन या ठंडापन, या नली के पास से अधिक खून बहना',
        kn: 'ಹಠಾತ್ ಉಸಿರಾಟದ ತೊಂದರೆ, ಎದೆ ನೋವು, ಕೈ/ಕಾಲು ಊತ ಅಥವಾ ಕೊಳವೆಯ ಬಳಿ ರಕ್ತಸ್ರಾವ',
        ta: 'திடீர் மூச்சுத்திணறல், நெஞ்சு வலி, கை/கால் வீக்கம் அல்லது குழாயைச் சுற்றி இரத்தப்போக்கு',
        mr: 'अचानक श्वास लागणे, छातीत दुखणे, हात/पाय सुजणे किंवा नळीभोवती जास्त रक्तस्राव',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Do not pull or wet the central line dressing; report any redness, fever, or loose sutures immediately to nursing staff.',
        hi: 'नली की पट्टी को न खींचें और न गीला करें; लाली, बुखार या टांका ढीला होने पर तुरंत नर्स को बताएं।',
        kn: 'ಕೊಳವೆಯನ್ನು ಎಳೆಯಬೇಡಿ ಅಥವಾ ಒದ್ದೆ ಮಾಡಬೇಡಿ; ಕೆಂಪಾಗುವುದು ಅಥವಾ ಜ್ವರ ಕಂಡರೆ ತಕ್ಷಣ ನರ್ಸ್‌ಗೆ ತಿಳಿಸಿ.',
        ta: 'குழாயை இழுக்கவோ நனைக்கவோ வேண்டாம்; சிவத்தல், காய்ச்சல் இருந்தால் உடனே செவிலியரிடம் தெரிவிக்கவும்.',
        mr: 'नळी ओढू नका किंवा ओली करू नका; लालसरपणा, ताप किंवा टाके सैल झाल्यास त्वरित नर्सला सांगा.',
      },
    ],
    defaultMedications: [],
    followUpInstruction: {
      en: 'Daily line necessity audit; remove promptly when central access is no longer required.',
      hi: 'नली की आवश्यकता की दैनिक समीक्षा की जाएगी और जरूरत न रहने पर हटा दी जाएगी।',
      kn: 'ಕೊಳವೆಯ ಅಗತ್ಯವನ್ನು ಪ್ರತಿದಿನ ಪರಿಶೀಲಿಸಿ, ಅಗತ್ಯವಿಲ್ಲದಿದ್ದಾಗ ತೆಗೆಯಲಾಗುತ್ತದೆ.',
      ta: 'குழாயின் தேவை தினமும் மதிப்பாய்வு செய்யப்பட்டு தேவையில்லாதபோது அகற்றப்படும்.',
      mr: 'नळीच्या गरजेची दररोज तपासणी करून गरज संपल्यावर काढली जाईल.',
    },
  },
  {
    id: 'proc_closed_reduction_pop',
    encounterType: EncounterType.PROCEDURE_CONSENT,
    category: 'Orthopedics Procedure',
    title: {
      en: 'Closed Reduction & Plaster Cast (POP) Application Consent',
      hi: 'बिना चीरे हड्डी बिठाना और प्लास्टर (POP) लगाने की सहमति',
      kn: 'ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಿಲ್ಲದೆ ಮೂಳೆ ಜೋಡಣೆ ಮತ್ತು ಪ್ಲಾಸ್ಟರ್ (POP) ಒಪ್ಪಿಗೆ ಪತ್ರ',
      ta: 'அறுவையின்றி எலும்பு சரிசெய்தல் மற்றும் மாவுக்கட்டு (POP) ஒப்புதல்',
      mr: 'शस्त्रक्रियेविना हाड बसवणे व प्लास्टर (POP) लावण्याचे संमतीपत्र',
    },
    clinicalSummary:
      'Closed manipulation/reduction of displaced fracture or joint dislocation under regional/conscious sedation followed by plaster slab/cast immobilization.',
    medicoLegalRationale:
      'Re-displacement risk requiring open surgical fixation later, compartment syndrome warning signs, and cast care strictly communicated.',
    preProcedureChecks: [
      'Pre-reduction X-ray and distal neurovascular status (pulse, sensation, finger motion) documented',
      'Side (Left/Right) verified & marked',
      'Fasting status checked if procedural sedation planned',
    ],
    specificRisks: [
      {
        en: 'Loss of reduction / re-displacement during healing potentially requiring future surgery, joint stiffness, or malunion',
        hi: 'हड्डी का अपनी जगह से दोबारा खिसकना (जिसमें आगे ऑपरेशन की जरूरत पड़ सकती है), जोड़ में जकड़न या टेढ़ा जुड़ना',
        kn: 'ಮೂಳೆ ಮತ್ತೆ ಜಾರುವುದು (ಮುಂದೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಬೇಕಾಗಬಹುದು), ಕೀಲು ಬಿಗಿತ ಅಥವಾ ಅಸಮರ್ಪಕ ಜೋಡಣೆ',
        ta: 'எலும்பு மீண்டும் நகர்தல் (எதிர்கால அறுவை சிகிச்சை தேவைப்படலாம்), மூட்டு விறைப்பு அல்லது கோணல் இணைப்பு',
        mr: 'हाड पुन्हा सरकणे (पुढे शस्त्रक्रियेची गरज लागू शकते), सांधा आखडणे किंवा वाकडे जुळणे',
      },
      {
        en: 'Plaster tightness leading to compartment syndrome (nerve/blood vessel compression) or pressure sores if swelling increases',
        hi: 'सूजन बढ़ने से प्लास्टर का टाइट होना जिससे नस/खून का दौरा दबने (कंपार्टमेंट सिंड्रोम) या छाले पड़ने का जोखिम',
        kn: 'ಊತ ಹೆಚ್ಚಾದರೆ ಪ್ಲಾಸ್ಟರ್ ಬಿಗಿಯಾಗಿ ನರ/ರಕ್ತನಾಳ ಒತ್ತಡ (ಕಂಪಾರ್ಟ್‌ಮೆಂಟ್ ಸಿಂಡ್ರೋಮ್) ಅಥವಾ ಚರ್ಮದ ಹುಣ್ಣು',
        ta: 'வீக்கம் அதிகரித்தால் மாவுக்கட்டு இறுகி நரம்பு/இரத்த ஓட்ட பாதிப்பு அல்லது அழுத்தப் புண்',
        mr: 'सूज वाढल्यास प्लास्टर घट्ट होऊन नस/रक्तपुरवठा दाबला जाणे (कंपार्टमेंट सिंड्रोम) किंवा जखम होणे',
      },
    ],
    alternatives: [
      {
        en: 'Primary surgical internal fixation (ORIF with plates/wires) or acceptance of deformity without reduction',
        hi: 'सीधे ऑपरेशन द्वारा प्लेट/तार लगाना या बिना बिठाए टेढ़ेपन को स्वीकार करना',
        kn: 'ನೇರ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ (ಪ್ಲೇಟ್/ತಂತಿ ಅಳವಡಿಕೆ) ಅಥವಾ ಮೂಳೆ ಜೋಡಿಸದೆ ಬಿಡುವುದು',
        ta: 'நேரடி அறுவை சிகிச்சை (பிளேட்/கம்பி பொருத்துதல்) அல்லது சரிசெய்யாமல் விடுதல்',
        mr: 'थेट शस्त्रक्रियेने प्लेट/तार बसवणे किंवा हाड न बसवता ठेवणे',
      },
    ],
    redFlags: [
      {
        en: 'Severe escalating pain inside cast not relieved by elevation/painkillers, pale/blue fingers or toes, numbness, or inability to move digits',
        hi: 'प्लास्टर के अंदर असहनीय बढ़ता दर्द, उंगलियों का सफेद/नीला पड़ना, सुन्न होना या हिला न पाना',
        kn: 'ಪ್ಲಾಸ್ಟರ್ ಒಳಗೆ ತೀವ್ರ ಹೆಚ್ಚುವ ನೋವು, ಬೆರಳುಗಳು ಬಿಳಿ/ನೀಲಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುವುದು, ಮರಗಟ್ಟುವುದು ಅಥವಾ ಚಲಿಸಲು ಆಗದಿರುವುದು',
        ta: 'மாவுக்கட்டுக்குள் தாங்க முடியாத வலி, விரல்கள் வெளிறுதல்/நீல நிறமாதல், மரத்துப் போதல் அல்லது அசைக்க முடியாமை',
        mr: 'प्लास्टरच्या आत असह्य वाढणारी वेदना, बोटे पांढरी/निळी पडणे, बधिर होणे किंवा हलवता न येणे',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Keep limb elevated on pillows above heart level for 48–72 hours; wiggle exposed fingers/toes hourly; keep plaster completely dry.',
        hi: 'हाथ/पैर को 48–72 घंटे तक तकिये पर ऊंचा रखें; बाहर दिखती उंगलियां हर घंटे चलाएं; प्लास्टर को सूखा रखें।',
        kn: 'ಕೈ/ಕಾಲನ್ನು 48–72 ಗಂಟೆ ದಿಂಬಿನ ಮೇಲೆ ಎತ್ತರಿಸಿಡಿ; ಬೆರಳುಗಳನ್ನು ಗಂಟೆಗೊಮ್ಮೆ ಆಡಿಸಿ; ಪ್ಲಾಸ್ಟರ್ ಒಣಗಿಸಿಡಿ.',
        ta: 'கை/காலை 48–72 மணி நேரம் தலையணை மேல் உயர்த்தி வைக்கவும்; விரல்களை அடிக்கடி அசைக்கவும்; மாவுக்கட்டை நனைக்காதீர்கள்.',
        mr: 'हात/पाय ४८–७२ तास उशीवर उंच ठेवा; मोकळी बोटे दर तासाला हलवा; प्लास्टर पूर्णपणे कोरडे ठेवा.',
      },
    ],
    defaultMedications: [
      {
        name: 'Tab. Paracetamol 650 mg + Serratiopeptidase',
        dose: '1 Tablet twice daily',
        route: 'Oral',
        morning: true,
        afternoon: false,
        night: true,
        mealTiming: MealTiming.AFTER_FOOD,
        durationDays: '5',
      },
    ],
    followUpInstruction: {
      en: 'Check X-ray & neurovascular status in 24–48 hours and repeat X-ray at Day 7 to confirm alignment.',
      hi: '24–48 घंटे में प्लास्टर की जांच और 7वें दिन हड्डी की स्थिति देखने के लिए एक्स-रे कराएं।',
      kn: '24–48 ಗಂಟೆಯಲ್ಲಿ ಪ್ಲಾಸ್ಟರ್ ಪರಿಶೀಲನೆ ಮತ್ತು 7ನೇ ದಿನದಂದು ಮರು ಎಕ್ಸ್-ರೇ ಮಾಡಿಸಿ.',
      ta: '24–48 மணி நேரத்தில் மாவுக்கட்டு பரிசோதனைக்கும் 7வது நாளில் எக்ஸ்-ரே எடுக்கவும் வரவும்.',
      mr: '२४–४८ तासांत प्लास्टर तपासणी व ७ व्या दिवशी हाडाची स्थिती पाहण्यासाठी एक्स-रे करा.',
    },
  },
  {
    id: 'proc_minor_excision_biopsy',
    encounterType: EncounterType.PROCEDURE_CONSENT,
    category: 'Minor Surgery / Pathology',
    title: {
      en: 'Minor Excision Biopsy / FNAC under Local Anaesthesia',
      hi: 'लोकल एनेस्थीसिया में गांठ निकालने / बायोप्सी (FNAC) की सहमति',
      kn: 'ಲೋಕಲ್ ಅನಸ್ತೇಷಿಯಾದಲ್ಲಿ ಗಡ್ಡೆ ತೆಗೆಯುವಿಕೆ / ಬಯಾಪ್ಸಿ (FNAC) ಒಪ್ಪಿಗೆ ಪತ್ರ',
      ta: 'உள்ளூர் மயக்க மருந்தில் கட்டி அகற்றல் / பயாப்ஸி (FNAC) ஒப்புதல்',
      mr: 'लोकल अॅनेस्थेशियामध्ये गाठ काढणे / बायोप्सी (FNAC) संमतीपत्र',
    },
    clinicalSummary:
      'Diagnostic fine-needle aspiration cytology or minor superficial excision biopsy under aseptic local infiltration.',
    medicoLegalRationale:
      'Non-diagnostic/inconclusive sample possibility requiring repeat biopsy, local nerve branch numbness, hematoma, and scar discussed.',
    preProcedureChecks: [
      'Lesion site/laterality marked and consented',
      'Antiplatelet/anticoagulant & lignocaine allergy status checked',
      'Specimen labeling & histopathology dispatch plan confirmed',
    ],
    specificRisks: [
      {
        en: 'Bruising, localized hematoma, mild soreness, or visible scar / keloid tendency at incision site',
        hi: 'नील पड़ना, हल्का खून जमना, दर्द, या चीरे की जगह निशान/केलॉइड बनना',
        kn: 'ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ, ನೋವು ಅಥವಾ ಕತ್ತರಿಸಿದ ಜಾಗದಲ್ಲಿ ಕಲೆ/ಕೆಲಾಯ್ಡ್ ಉಂಟಾಗುವುದು',
        ta: 'காயக்கட்டு, லேசான வலி அல்லது வெட்டிய இடத்தில் தழும்பு/கெலாய்டு உருவாதல்',
        mr: 'निळे पडणे, रक्त साचणे, सौम्य दुखणे किंवा जखमेवर व्रण/केलॉइड येणे',
      },
      {
        en: 'Possibility of inconclusive pathology needing repeat sampling, or superficial sensory nerve numbness near lesion',
        hi: 'रिपोर्ट अनिर्णीत आने पर दोबारा जांच की जरूरत, या आसपास की त्वचा में हल्का सुन्नपन',
        kn: 'ವರದಿ ಅಸ್ಪಷ್ಟವಾಗಿದ್ದರೆ ಮರು ಪರೀಕ್ಷೆಯ ಅಗತ್ಯ ಅಥವಾ ಸುತ್ತಲಿನ ಚರ್ಮದಲ್ಲಿ ಮರಗಟ್ಟುವಿಕೆ',
        ta: 'அறிக்கை தெளிவற்றதாக இருந்தால் மறுபரிசோதனை தேவை அல்லது அருகிலுள்ள தோல் மரத்துப் போதல்',
        mr: 'रिपोर्ट अपुरा आल्यास पुन्हा तपासणीची गरज किंवा आजूबाजूच्या त्वचेत बधिरपणा',
      },
    ],
    alternatives: [
      {
        en: 'Watchful waiting with serial ultrasound/clinical follow-up (cannot confirm tissue diagnosis or rule out malignancy)',
        hi: 'बिना जांच के केवल निगरानी और अल्ट्रासाउंड (जिससे गांठ की सटीक प्रकृति पता नहीं चल सकती)',
        kn: 'ಕೇವಲ ನಿಗಾ ಮತ್ತು ಅಲ್ಟ್ರಾಸೌಂಡ್ (ಗಡ್ಡೆಯ ನಿಖರ ಸ್ವರೂಪ ತಿಳಿಯಲು ಸಾಧ್ಯವಿಲ್ಲ)',
        ta: 'தொடர் கண்காணிப்பு மற்றும் ஸ்கேன் மட்டும் (கட்டியின் தன்மையை உறுதியாக அறிய முடியாது)',
        mr: 'तपासणीशिवाय केवळ देखरेख व सोनोग्राफी (गाठीचे अचूक निदान करता येत नाही)',
      },
    ],
    redFlags: [
      {
        en: 'Rapidly expanding tense swelling at biopsy site, persistent bleeding, fever, or pus discharge',
        hi: 'बायोप्सी वाली जगह पर तेजी से सूजन बढ़ना, लगातार खून बहना, बुखार या मवाद आना',
        kn: 'ಬಯಾಪ್ಸಿ ಜಾಗದಲ್ಲಿ ವೇಗವಾಗಿ ಊತ ಹೆಚ್ಚಾಗುವುದು, ನಿರಂತರ ರಕ್ತಸ್ರಾವ, ಜ್ವರ ಅಥವಾ ಕೀವು',
        ta: 'பயாப்ஸி இடத்தில் வேகமாக வீக்கம் அதிகரித்தல், தொடர் இரத்தப்போக்கு, காய்ச்சல் அல்லது சீழ்',
        mr: 'बायोप्सीच्या जागी झपाट्याने सूज वाढणे, सतत रक्तस्राव, ताप किंवा पू येणे',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Keep dressing dry for 48 hours; avoid strenuous lifting with the affected region.',
        hi: 'पट्टी 48 घंटे सूखी रखें और उस हिस्से से भारी वजन न उठाएं।',
        kn: '48 ಗಂಟೆ ಬ್ಯಾಂಡೇಜ್ ಒಣಗಿಸಿಡಿ; ಆ ಭಾಗದಿಂದ ಭಾರ ಎತ್ತಬೇಡಿ.',
        ta: '48 மணி நேரம் கட்டை உலர்வாக வைக்கவும்; அந்தப் பகுதியில் கனமான வேலை செய்ய வேண்டாம்.',
        mr: '४८ तास पट्टी कोरडी ठेवा; त्या भागावर ताण पडेल असे जड काम करू नका.',
      },
    ],
    defaultMedications: [
      {
        name: 'Tab. Paracetamol 650 mg (SOS for soreness)',
        dose: '1 Tablet SOS',
        route: 'Oral',
        morning: true,
        afternoon: true,
        night: true,
        mealTiming: MealTiming.AFTER_FOOD,
        durationDays: '2',
      },
    ],
    followUpInstruction: {
      en: 'Follow up in 5–7 days with histopathology/cytology report (and suture removal if applicable).',
      hi: '5–7 दिन में पैथोलॉजी रिपोर्ट के साथ (और टांके कटवाने हेतु) ओपीडी में मिलें।',
      kn: '5–7 ದಿನಗಳಲ್ಲಿ ಪ್ಯಾಥಾಲಜಿ ವರದಿಯೊಂದಿಗೆ ಒಪಿಡಿಗೆ ಬನ್ನಿ.',
      ta: '5–7 நாட்களில் பரிசோதனை அறிக்கையுடன் மருத்துவரை சந்திக்கவும்.',
      mr: '५–७ दिवसांनी पॅथॉलॉजी रिपोर्टसह (व असल्यास टाके काढण्यासाठी) ओपीडीमध्ये भेटा.',
    },
  },
  {
    id: 'dama_acs_cardiac',
    encounterType: EncounterType.DAMA_REFUSAL,
    category: 'High-Risk Refusal / DAMA',
    title: {
      en: 'DAMA / LAMA: Refusal of Urgent Cardiac Admission / ACS Referral',
      hi: 'चिकित्सा सलाह के विरुद्ध छुट्टी (DAMA): हृदय आघात (ACS) भर्ती/रेफरल से इनकार',
      kn: 'ವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ವಿರುದ್ಧ ಬಿಡುಗಡೆ (DAMA): ಹೃದಯಾಘಾತ ದಾಖಲಾತಿ ನಿರಾಕರಣೆ',
      ta: 'மருத்துவ ஆலோசனைக்கு எதிரான வெளியேற்றம் (DAMA): இதய அவசர சிகிச்சை மறுப்பு',
      mr: 'वैद्यकीय सल्ल्याविरुद्ध डिस्चार्ज (DAMA): हृदयविकार उपचारास/भरतीस नकार',
    },
    clinicalSummary:
      'Patient presenting with suspected Acute Coronary Syndrome / high-risk cardiac chest pain has declined recommended immediate hospital admission, continuous ECG monitoring, troponin evaluation, and urgent PCI-center transfer.',
    medicoLegalRationale:
      'High mortality risk (sudden cardiac arrest, fatal arrhythmia, cardiogenic shock, permanent myocardial damage) explicitly communicated to patient and attendant in regional language.',
    specificRisks: [
      {
        en: 'Sudden fatal heart attack (cardiac arrest), lethal heart rhythm disturbance, or sudden death during travel or at home',
        hi: 'रास्ते में या घर पर अचानक जानलेवा हार्ट अटैक (कार्डियक अरेस्ट), धड़कन रुकना या आकस्मिक मृत्यु का गंभीर खतरा',
        kn: 'ದಾರಿಯಲ್ಲಿ ಅಥವಾ ಮನೆಯಲ್ಲಿ ಹಠಾತ್ ಪ್ರಾಣಾಪಾಯಕಾರಿ ಹೃದಯಾಘಾತ (Cardiac Arrest), ಹೃದಯ ಸ್ತಂಭನ ಅಥವಾ ಸಾವಿನ ಅಪಾಯ',
        ta: 'பயணத்திலோ அல்லது வீட்டிலோ திடீர் உயிரிழப்பு, மாரடைப்பு (Cardiac Arrest) அல்லது இதயத் துடிப்பு நிறுத்தம் ஏற்படும் அபாயம்',
        mr: 'प्रवासात किंवा घरी अचानक जीवघेणा हृदयविकाराचा झटका (कार्डियाक अरेस्ट), हृदयाची गती थांबणे किंवा आकस्मिक मृत्यूचा गंभीर धोका',
      },
      {
        en: 'Irreversible heart muscle damage leading to lifelong severe heart failure and inability to breathe',
        hi: 'हृदय की मांसपेशियों को स्थायी नुकसान जिससे जीवनभर गंभीर हार्ट फेल्योर और सांस फूलने की समस्या हो सकती है',
        kn: 'ಹೃದಯ ಸ್ನಾಯುಗಳಿಗೆ ಸರಿಪಡಿಸಲಾಗದ ಹಾನಿ ಮತ್ತು ಜೀವನಪರ್ಯಂತ ತೀವ್ರ ಹೃದಯ ವೈಫಲ್ಯ',
        ta: 'இதயத் தசைகளுக்கு நிரந்தர பாதிப்பு ஏற்பட்டு வாழ்நாள் முழுவதும் இதய செயலிழப்பு ஏற்படும் அபாயம்',
        mr: 'हृदयाच्या स्नायूंना कायमस्वरूपी इजा होऊन आयुष्यभर गंभीर हार्ट फेल्युअर होण्याचा धोका',
      },
    ],
    alternatives: [
      {
        en: 'Recommended safe alternative: Immediate admission to ICU / ambulance transfer to nearest cardiac PCI hospital right now',
        hi: 'सुझाया गया सुरक्षित विकल्प: तुरंत आईसीयू में भर्ती होना या कार्डियक एम्बुलेंस से बड़े हृदय अस्पताल जाना',
        kn: 'ಶಿಫಾರಸು ಮಾಡಿದ ಸುರಕ್ಷಿತ ಆಯ್ಕೆ: ತಕ್ಷಣ ICU ದಾಖಲಾತಿ ಅಥವಾ ಆಂಬ್ಯುಲೆನ್ಸ್ ಮೂಲಕ ಹೃದಯ ಆಸ್ಪತ್ರೆಗೆ ತೆರಳುವುದು',
        ta: 'பரிந்துரைக்கப்பட்ட பாதுகாப்பான வழி: உடனடியாக ICU-வில் சேருதல் அல்லது ஆம்புலன்ஸ் மூலம் இதய மருத்துவமனைக்குச் செல்லுதல்',
        mr: 'सुचवलेला सुरक्षित पर्याय: त्वरित आयसीयूमध्ये दाखल होणे किंवा रुग्णवाहिकेने मोठ्या हृदयरोग रुग्णालयात जाणे',
      },
    ],
    redFlags: [
      {
        en: 'You may return to this Emergency Department or call 108 at ANY second—refusal today never bars emergency care later',
        hi: 'आप किसी भी क्षण वापस इमरजेंसी आ सकते हैं या 108 पर कॉल कर सकते हैं—आज मना करने पर भविष्य में इलाज से वंचित नहीं किया जाएगा',
        kn: 'ನೀವು ಯಾವುದೇ ಕ್ಷಣದಲ್ಲಿ ತುರ್ತು ವಿಭಾಗಕ್ಕೆ ಹಿಂತಿರುಗಬಹುದು ಅಥವಾ 108 ಕ್ಕೆ ಕರೆ ಮಾಡಬಹುದು',
        ta: 'எந்த நொடியிலும் மீண்டும் அவசர பிரிவுக்கு வரலாம் அல்லது 108-ஐ அழைக்கலாம்—மறுப்பு பிற்கால சிகிச்சையைத் தடுக்காது',
        mr: 'तुम्ही कोणत्याही क्षणी पुन्हा इमर्जन्सी विभागात येऊ शकता किंवा १०८ वर कॉल करू शकता—आज नकार दिल्याने पुढील उपचारास अडथळा येणार नाही',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Patient MUST NOT walk, exert, or drive. Keep emergency ambulance numbers ready and go straight to nearest cardiac emergency if any symptom worsens.',
        hi: 'मरीज बिल्कुल न चलें, मेहनत न करें और गाड़ी न चलाएं। लक्षण बढ़ते ही तुरंत नजदीकी कार्डियक इमरजेंसी जाएं।',
        kn: 'ರೋಗಿಯು ನಡೆಯಬಾರದು ಮತ್ತು ವಾಹನ ಚಲಾಯಿಸಬಾರದು. ಲಕ್ಷಣ ಹೆಚ್ಚಾದರೆ ತಕ್ಷಣ ಹತ್ತಿರದ ಹೃದಯ ತುರ್ತು ವಿಭಾಗಕ್ಕೆ ತೆರಳಿ.',
        ta: 'நோயாளி நடக்கவோ வாகனம் ஓட்டவோ கூடாது. அறிகுறிகள் அதிகரித்தால் உடனே அருகிலுள்ள இதய அவசர பிரிவுக்கு செல்லவும்.',
        mr: 'रुग्णाने अजिबात चालू नये व वाहन चालवू नये. त्रास वाढताच त्वरित जवळच्या हृदयरोग इमर्जन्सीमध्ये जावे.',
      },
    ],
    defaultMedications: [],
    followUpInstruction: {
      en: 'Strongly advised to reconsider and admit immediately to nearest PCI-capable hospital.',
      hi: 'अत्यंत सलाह दी जाती है कि तुरंत निर्णय बदलकर नजदीकी हृदय अस्पताल में भर्ती हों।',
      kn: 'ತಕ್ಷಣ ನಿರ್ಧಾರ ಬದಲಿಸಿ ಹತ್ತಿರದ ಹೃದಯ ಆಸ್ಪತ್ರೆಗೆ ದಾಖಲಾಗಲು ಬಲವಾಗಿ ಸಲಹೆ ನೀಡಲಾಗುತ್ತದೆ.',
      ta: 'உடனடியாக முடிவை மாற்றி அருகிலுள்ள இதய மருத்துவமனையில் சேருமாறு வலியுறுத்தப்படுகிறது.',
      mr: 'निर्णय बदलून त्वरित जवळच्या हृदयरोग रुग्णालयात दाखल होण्याचा कळकळीचा सल्ला दिला जातो.',
    },
  },
  {
    id: 'dama_general_critical',
    encounterType: EncounterType.DAMA_REFUSAL,
    category: 'High-Risk Refusal / DAMA',
    title: {
      en: 'DAMA / LAMA: Refusal of Inpatient Admission / Recommended Treatment',
      hi: 'चिकित्सा सलाह के विरुद्ध छुट्टी (DAMA): भर्ती / आवश्यक इलाज से इनकार',
      kn: 'ವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ವಿರುದ್ಧ ಬಿಡುಗಡೆ (DAMA): ದಾಖಲಾತಿ / ಚಿಕಿತ್ಸೆ ನಿರಾಕರಣೆ',
      ta: 'மருத்துவ ஆலோசனைக்கு எதிரான வெளியேற்றம் (DAMA): உள்நோயாளி சிகிச்சை மறுப்பு',
      mr: 'वैद्यकीय सल्ल्याविरुद्ध डिस्चार्ज (DAMA): रुग्णालयात दाखल होण्यास / उपचारास नकार',
    },
    clinicalSummary:
      'Patient/legal surrogate is voluntarily declining recommended inpatient admission, continuous monitoring, IV therapy, or urgent specialist workup despite explicit medical counseling.',
    medicoLegalRationale:
      'Capacity verified, risks of clinical deterioration/organ failure/mortality disclosed in regional language, and unconditional right to return documented.',
    specificRisks: [
      {
        en: 'Rapid clinical deterioration outside hospital monitoring—risk of sepsis, respiratory failure, severe dehydration, internal bleeding, or organ failure',
        hi: 'अस्पताल की निगरानी से बाहर जाने पर स्थिति तेजी से बिगड़ने—गंभीर संक्रमण (सेप्सिस), सांस रुकने या अंग फेल होने का खतरा',
        kn: 'ಆಸ್ಪತ್ರೆಯ ನಿಗಾದಿಂದ ಹೊರಹೋದರೆ ಸ್ಥಿತಿ ವೇಗವಾಗಿ ಹದಗೆಡುವ—ಸೆಪ್ಸಿಸ್, ಉಸಿರಾಟದ ವೈಫಲ್ಯ ಅಥವಾ ಅಂಗಾಂಗ ವೈಫಲ್ಯದ ಅಪಾಯ',
        ta: 'மருத்துவமனை கண்காணிப்பு இன்றி நிலைமை வேகமாக மோசமடைந்து செப்சிஸ், சுவாச செயலிழப்பு அல்லது உறுப்பு செயலிழப்பு ஏற்படும் அபாயம்',
        mr: 'रुग्णालयाच्या देखरेखीशिवाय प्रकृती झपाट्याने खालावण्याचा—सेप्सिस, श्वास बंद पडणे किंवा अवयव निकामी होण्याचा गंभीर धोका',
      },
      {
        en: 'Permanent disability or loss of life due to delayed emergency intervention',
        hi: 'समय पर इलाज न मिलने के कारण स्थायी अपंगता या जान जाने (मृत्यु) का जोखिम',
        kn: 'ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಚಿಕಿತ್ಸೆ ಸಿಗದ ಕಾರಣ ಶಾಶ್ವತ ಅಂಗವೈಕಲ್ಯ ಅಥವಾ ಪ್ರಾಣಹಾನಿಯ ಅಪಾಯ',
        ta: 'உரிய நேரத்தில் சிகிச்சை கிடைக்காததால் நிரந்தர ஊனம் அல்லது உயிரிழப்பு ஏற்படும் அபாயம்',
        mr: 'वेळेवर उपचार न मिळाल्यास कायमचे अपंगत्व किंवा जीवाचा धोका (मृत्यू) उद्भवू शकतो',
      },
    ],
    alternatives: [
      {
        en: 'Stay admitted for stabilization, OR transfer directly via equipped ambulance to another hospital of patient’s choice',
        hi: 'स्थिति स्थिर होने तक यहीं भर्ती रहें, या सुसज्जित एम्बुलेंस द्वारा अपनी पसंद के किसी अन्य अस्पताल में तुरंत स्थानांतरित हों',
        kn: 'ಸ್ಥಿತಿ ಸ್ಥಿರವಾಗುವವರೆಗೆ ಇಲ್ಲಿಯೇ ದಾಖಲಾಗಿರಿ ಅಥವಾ ಸುಸಜ್ಜಿತ ಆಂಬ್ಯುಲೆನ್ಸ್ ಮೂಲಕ ಬೇರೆ ಆಸ್ಪತ್ರೆಗೆ ತೆರಳಿ',
        ta: 'நிலைமை சீராகும் வரை இங்கேயே தங்கி சிகிச்சை பெறுங்கள் அல்லது ஆம்புலன்ஸ் மூலம் வேறு மருத்துவமனைக்குச் செல்லுங்கள்',
        mr: 'प्रकृती स्थिर होईपर्यंत येथेच दाखल राहा किंवा सुसज्ज रुग्णवाहिकेने तुमच्या पसंतीच्या दुसऱ्या रुग्णालयात तात्काळ जा',
      },
    ],
    redFlags: [
      {
        en: 'Return IMMEDIATELY to Casualty if breathing worsens, high fever, fainting, severe pain, bleeding, or confusion occurs',
        hi: 'सांस फूलने, तेज बुखार, बेहोशी, तेज दर्द, खून बहने या घबराहट होने पर बिना देरी किए तुरंत इमरजेंसी लौटें',
        kn: 'ಉಸಿರಾಟದ ತೊಂದರೆ, ತೀವ್ರ ಜ್ವರ, ಮೂರ್ಛೆ, ತೀವ್ರ ನೋವು, ರಕ್ತಸ್ರಾವ ಅಥವಾ ಗೊಂದಲವಾದರೆ ತಕ್ಷಣ ತುರ್ತು ವಿಭಾಗಕ್ಕೆ ಹಿಂತಿರುಗಿ',
        ta: 'மூச்சுத்திணறல், அதிக காய்ச்சல், மயக்கம், கடுமையான வலி, இரத்தப்போக்கு ஏற்பட்டால் உடனே அவசர பிரிவுக்கு திரும்பவும்',
        mr: 'श्वास लागणे, जास्त ताप, चक्कर/बेशुद्धी, तीव्र वेदना, रक्तस्राव किंवा गोंधळ झाल्यास त्वरित आपत्कालीन विभागात परत या',
      },
    ],
    homeCareOrPostCare: [
      {
        en: 'Carry this DAMA summary and all investigation reports when seeking care at another emergency department.',
        hi: 'अन्य किसी भी अस्पताल की इमरजेंसी में जाते समय यह DAMA पत्र और सभी जांच रिपोर्ट साथ ले जाएं।',
        kn: 'ಬೇರೆ ಯಾವುದೇ ಆಸ್ಪತ್ರೆಯ ತುರ್ತು ವಿಭಾಗಕ್ಕೆ ಹೋಗುವಾಗ ಈ DAMA ಪತ್ರ ಮತ್ತು ಎಲ್ಲಾ ವರದಿಗಳನ್ನು ತೆಗೆದುಕೊಂಡು ಹೋಗಿ.',
        ta: 'வேறு மருத்துவமனை அவசர பிரிவுக்கு செல்லும்போது இந்த DAMA ஆவணம் மற்றும் அனைத்து அறிக்கைகளையும் எடுத்துச் செல்லவும்.',
        mr: 'इतर कोणत्याही रुग्णालयाच्या इमर्जन्सीमध्ये जाताना हा DAMA कागद आणि सर्व तपासणी रिपोर्ट सोबत न्या.',
      },
    ],
    defaultMedications: [],
    followUpInstruction: {
      en: 'Patient/attendant advised to seek immediate inpatient hospital care without delay.',
      hi: 'मरीज व परिजन को बिना किसी देरी के तुरंत अस्पताल में भर्ती होने की सलाह दी गई है।',
      kn: 'ರೋಗಿ ಮತ್ತು ಸಂಬಂಧಿಕರಿಗೆ ಯಾವುದೇ ವಿಳಂಬವಿಲ್ಲದೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ದಾಖಲಾಗಲು ಸಲಹೆ ನೀಡಲಾಗಿದೆ.',
      ta: 'நோயாளி மற்றும் உறவினர்களுக்கு தாமதமின்றி உடனே மருத்துவமனையில் சேருமாறு அறிவுறுத்தப்படுகிறது.',
      mr: 'रुग्ण व नातेवाईकांना कोणताही विलंब न करता त्वरित रुग्णालयात दाखल होण्याचा सल्ला दिला आहे.',
    },
  },
];
