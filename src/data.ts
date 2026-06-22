import { Service, GovDocument, FAQ, MultilingualText } from "./types";

export const DOCUMENTS: GovDocument[] = [
  {
    id: "aadhaar",
    name: {
      en: "Aadhaar Card",
      te: "ఆధార్ కార్డ్"
    },
    description: {
      en: "Essential identity and residence verification document issued by UIDAI.",
      te: "UIDAI జారీ చేసిన గుర్తింపు మరియు నివాస ధృవీకరణ పత్రం."
    },
    icon: "CreditCard"
  },
  {
    id: "ration-card-doc",
    name: {
      en: "Ration Card",
      te: "రేషన్ కార్డ్"
    },
    description: {
      en: "Sufficient for family member structure verification and address proof.",
      te: "కుటుంబ సభ్యుల వివరాలు మరియు చిరునామా ధృవీకరణ కోసం ఉపయోగపడుతుంది."
    },
    icon: "FileText"
  },
  {
    id: "address-proof",
    name: {
      en: "Address Proof",
      te: "చిరునామా ధృవీకరణ"
    },
    description: {
      en: "Electricity Bill, Water Bill, or Registered Sale Deed document.",
      te: "కరెంట్ బిల్లు, వాటర్ బిల్లు లేదా రిజిస్టర్డ్ సేల్ డీడ్ పత్రం."
    },
    icon: "Home"
  },
  {
    id: "income-proof",
    name: {
      en: "Income Proof (Salary Slip / Tax Return / Affiliate Affidavit)",
      te: "ఆదాయ నిరూపణ పత్రం (జీతం స్లిప్ / అఫిడవిట్)"
    },
    description: {
      en: "Employer salary slip, farm income self-declaration, or income affidavit.",
      te: "యజమాని జీతం పత్రం, వ్యవసాయ ఆదాయ స్వయం నివేదిక లేదా అఫిడవిట్."
    },
    icon: "DollarSign"
  },
  {
    id: "ssc-memo",
    name: {
      en: "SSC / Educational Certificate",
      te: "ఎస్ఎస్సి / విద్యా అర్హత పత్రం"
    },
    description: {
      en: "For age verification and correct spelling of applicant and parent names.",
      te: "వయస్సు నిర్ధారణ మరియు పేరు యొక్క సరైన స్పెల్లింగ్ కోసం."
    },
    icon: "GraduationCap"
  },
  {
    id: "passport-photo",
    name: {
      en: "Passport Size Photograph",
      te: "పాస్‌పోర్ట్ సైజు ఫోటో"
    },
    description: {
      en: "Recent color photograph with a light white background.",
      te: "ఇటీవల తీసుకున్న తెల్లటి బ్యాక్‌గ్రౌండ్ గల రంగుల ఫోటో."
    },
    icon: "User"
  },
  {
    id: "birth-report",
    name: {
      en: "Hospital Birth Report / Birth Proof",
      te: "ఆసుపత్రి జనన నివేదిక"
    },
    description: {
      en: "Official report provided by the hospital or local mid-wife register.",
      te: "ఆసుపత్రి లేదా నర్సింగ్ హోమ్ వారు ఇచ్చిన నివేదిక."
    },
    icon: "Baby"
  }
];

export const SERVICES: Service[] = [
  {
    id: "income-cert",
    name: {
      en: "Income Certificate",
      te: "ఆదాయ ధృవీకరణ పత్రం"
    },
    category: {
      en: "Revenue Department",
      te: "రెవెన్యూ శాఖ"
    },
    shortDescription: {
      en: "Official document certifying the annual income of an individual or family for scholarships, welfare schemes, and subsidies.",
      te: "విద్యార్థుల స్కాలర్‌షిప్‌లు, సంక్షేమ పథకాలు మరియు రాయితీల కొరకు కుటుంబ వార్షిక ఆదాయాన్ని ధృవీకరించే అధికారిక పత్రం."
    },
    description: {
      en: "Income Certificate is issued by the Revenue Department to certify the annual income of an individual or household. This certificate is crucial for obtaining education fee reimbursements, Government scholarships, subsidised food grains via civil supplies, and various welfare benefits under state and central schemes.",
      te: "ఆదాయ ధృవీకరణ పత్రం రెవెన్యూ శాఖ ద్వారా జారీ చేయబడుతుంది. విద్యా ఫీజు రీయింబర్స్‌మెంట్, ప్రభుత్వ స్కాలర్‌షిప్‌లు, రేషన్ కార్డు మరియు వివిధ రాష్ట్ర, కేంద్ర సంక్షేమ పథకాల ప్రయోజనాలను పొందడానికి ఈ ధృవీకరణ పత్రం చాలా కీలకం."
    },
    eligibility: [
      {
        en: "Resident of the concerned village/ward and state.",
        te: "సంబంధిత గ్రామ/వార్డు మరియు రాష్ట్ర అభ్యర్థి అయి ఉండాలి."
      },
      {
        en: "Annual household income should fall within specified limits for welfare schemes.",
        te: "కుటుంబ వార్షిక ఆదాయం అర్హత పరిమితుల లోపల ఉండాలి."
      }
    ],
    timeRequired: {
      en: "7 to 15 Working Days",
      te: "7 నుండి 15 పని దినాలు"
    },
    fee: {
      en: "₹35 + Sachivalayam Service Charges",
      te: "₹35 + సచివాలయం సేవా రుసుము"
    },
    requiredDocuments: ["aadhaar", "ration-card-doc", "income-proof", "passport-photo"],
    popular: true
  },
  {
    id: "caste-cert",
    name: {
      en: "Caste / Community Certificate",
      te: "కుల ధృవీకరణ పత్రం"
    },
    category: {
      en: "Revenue Department",
      te: "రెవెన్యూ శాఖ"
    },
    shortDescription: {
      en: "Certifies the specific caste/community category of a resident to access educational and job reservations and government benefits.",
      te: "విద్య మరియు ఉద్యోగ రిజర్వేషన్లు మరియు ప్రభుత్వ ప్రయోజనాలను యాక్సెస్ చేయడానికి నివాసి యొక్క కులాన్ని ధృవీకరిస్తుంది."
    },
    description: {
      en: "Integrated Community, Nativity and Date of Birth Certificate is issued by the Revenue Department to citizens belonging to SC, ST, BC, OBC, and Minorities. It helps verify caste status for reservation benefits in educational academic admissions, competitive examinations, and public employment hiring.",
      te: "సమీకృత కమ్యూనిటీ, నేటివిటీ మరియు పుట్టిన తేదీ ధృవీకరణ పత్రాన్ని ఎస్సీ, ఎస్టీ, బీసీ, ఓబీసీ మరియు మైనారిటీలకు చెందిన పౌరులకు రెవెన్యూ శాఖ జారీ చేస్తుంది. విద్యా ప్రవేశాలు, ఉద్యోగ పోటీ పరీక్షలలో రిజర్వేషన్ల కొరకు ఇది ఉపయోగపడుతుంది."
    },
    eligibility: [
      {
        en: "Must belong to SC, ST, BC, OBC, or other recognised community groups.",
        te: "ఎస్సీ, ఎస్టీ, బీసీ, ఓబీసీ లేదా ఇతర గుర్తింపు పొందిన సామాజిక వర్గాలకు చెందినవారై ఉండాలి."
      },
      {
        en: "Permanent resident of Andhra Pradesh/concerned region.",
        te: "ఆంధ్రప్రదేశ్ శాశ్వత నివాసి అయి ఉండాలి."
      }
    ],
    timeRequired: {
      en: "15 to 30 Working Days",
      te: "15 నుండి 30 పని దినాలు"
    },
    fee: {
      en: "₹35 (Standard processing charges)",
      te: "₹35 (ప్రామాణిక ప్రాసెసింగ్ సేవా రుసుము)"
    },
    requiredDocuments: ["aadhaar", "ration-card-doc", "ssc-memo", "passport-photo"],
    popular: true
  },
  {
    id: "birth-death-cert",
    name: {
      en: "Birth / Death Certificate",
      te: "జనన / మరణ ధృవీకరణ పత్రం"
    },
    category: {
      en: "Municipal Administration / Panchayat Raj",
      te: "మునిసిపల్ అడ్మినిస్ట్రేషన్ / పంచాయతీ రాజ్"
    },
    shortDescription: {
      en: "Provides legal proof of birth or death registration, required for naming, school admission, passport, and family pension claims.",
      te: "జనన లేదా మరణాన్ని చట్టబద్ధంగా ధృవీకరిస్తుంది. బడిలో చేరడానికి, పాస్‌పోర్ట్ లేదా పింఛన్ సదుపాయాలకు అవసరం."
    },
    description: {
      en: "Birth Certificate acts as the primary legal identity document establishing name, date, place of birth, and parents details. Death Certificate proves the legal demise of an individual, allowing heirs to process insurance claims, property transfer, and close credentials safely.",
      te: "జనన ధృవీకరణ పత్రం ప్రాథమిక చట్టబద్ధ గుర్తింపు పత్రం. ఇది పేరు, పుట్టిన తేదీ మరియు ప్రదేశాన్ని తెలుపుతుంది. మరణ పత్రం వారసులకు బీమా, ఆస్తి బదిలీ మరియు వంశపారంపర్య ప్రయోజనాల కొరకు అవసరం."
    },
    eligibility: [
      {
        en: "Birth/Death must have occurred within the local municipal/village jurisdiction.",
        te: "జననం/మరణం స్థానిక మునిసిపాలిటీ లేదా గ్రామీణ పరిధిలో జరిగి ఉండాలి."
      },
      {
        en: "Registration should ideally happen within 21 days of occurrence.",
        te: "ఘటన జరిగిన 21 రోజులలోగా నమోదు చేసుకోవడం ఉత్తమం."
      }
    ],
    timeRequired: {
      en: "3 to 5 Working Days",
      te: "3 నుండి 5 పని దినాలు"
    },
    fee: {
      en: "₹30 + Late fee applicable as per duration delay",
      te: "₹30 + ఆలస్యమైన కాలపరిమితిని బట్టి ఆలస్య రుసుము వర్తిస్తుంది"
    },
    requiredDocuments: ["aadhaar", "birth-report", "address-proof", "passport-photo"],
    popular: true
  },
  {
    id: "ration-card",
    name: {
      en: "Ration Card Services",
      te: "రేషన్ కార్డ్ సేవలు"
    },
    category: {
      en: "Civil Supplies Department",
      te: "పౌర సరఫరాల శాఖ"
    },
    shortDescription: {
      en: "Allows citizens to apply for new rice/ration cards, add family members, modify details, split cards, or replace lost cards.",
      te: "కొత్త బియ్యం/రేషన్ కార్డు కొరకు దరఖాస్తు చేసుకోవడం, సభ్యుల పేరు చేర్చడం, వివరాలు మార్చడం వంటి సేవలు."
    },
    description: {
      en: "Civil Supplies Department issues Ration Cards (Rice Cards) to eligible BPL and APL households. This index helps citizens get essential commodities at highly subsidized prices through Fair Price Shops. Services include issue of New Card, Addition / Deletion of Member, Card Split, Address Change, and Correction.",
      te: "పౌర సరఫరాల శాఖ అర్హులైన పేద కుటుంబాలకు బియ్యం కార్డు జారీ చేస్తుంది. దీని ద్వారా చౌక ధరల దుకాణాల నుండి సరుకులను పంపిణీ చేస్తారు. దీనిలో కొత్త కార్డు, సభ్యుల చేరిక/తొలగింపు మరియు చిరునామా మార్పు సేవలు ఉన్నాయి."
    },
    eligibility: [
      {
        en: "Must be a legal citizen/family residing inside the locality.",
        te: "స్థానికంగా నివసిస్తున్న కుటుంబం అయి ఉండాలి."
      },
      {
        en: "Must qualify under the Income limits specified for BPL (Below Poverty Line) category.",
        te: "దారిద్ర్య రేఖకు దిగువున ఉన్న ఆదాయ పరిమితులకు లోబడి ఉండాలి."
      }
    ],
    timeRequired: {
      en: "15 to 21 Working Days",
      te: "15 నుండి 21 పని దినాలు"
    },
    fee: {
      en: "₹45 (Processing + smart card delivery charges)",
      te: "₹45 (ప్రాసెసింగ్ + స్మార్ట్ కార్డ్ డెలివరీ ఛార్జీలు)"
    },
    requiredDocuments: ["aadhaar", "address-proof", "income-proof", "passport-photo"],
    popular: true
  },
  {
    id: "residence-cert",
    name: {
      en: "Residence / Nativity Certificate",
      te: "నివాస / నేటివిటీ ధృవీకరణ పత్రం"
    },
    category: {
      en: "Revenue Department",
      te: "రెవెన్యూ శాఖ"
    },
    shortDescription: {
      en: "Certifies that a citizen has resided in a particular village, town, or state for a specified number of years.",
      te: "ఒక పౌరుడు నిర్దిష్ట సంవత్సరాలుగా ఒక గ్రామం, పట్టణం లేదా రాష్ట్రంలో నివసిస్తున్నట్లు ధృవీకరిస్తుంది."
    },
    description: {
      en: "A Residence or Nativity Certificate acts as the proof of residence in a specific town, ward, or village. This is widely used by students seeking admissions under local candidate quotas in Andhra Pradesh universities, or applicants for municipal and village-level government jobs.",
      te: "నివాసి నిర్దిష్ట ప్రాంతంలో నివసిస్తున్నట్లు ఈ పత్రం నిరూపిస్తుంది. ఆంధ్రదేశ విశ్వవిద్యాలయాలలో స్థానిక కోటా సీట్ల కోసం లేదా గ్రామీణ స్థాయి ఉద్యోగాల కోసం విద్యార్థులు దీనిని ఉపయోగిస్తారు."
    },
    eligibility: [
      {
        en: "Continuous residence in Andhra Pradesh/locality for at least 7 years (for academic purposes).",
        te: "విద్యా ప్రయోజనాల కోసం కనీసం 7 సంవత్సరాలు స్థానికంగా నివసించి ఉండాలి."
      },
      {
        en: "Should provide school study certificates or local property documents.",
        te: "పాఠశాల స్టడీ సర్టిఫికెట్లు లేదా స్థానిక ఆస్తి పత్రాలు సమర్పించాలి."
      }
    ],
    timeRequired: {
      en: "7 to 10 Working Days",
      te: "7 నుండి 10 పని దినాలు"
    },
    fee: {
      en: "₹35 (Standard service fees)",
      te: "₹35 (ప్రామాణిక సేవా రుసుము)"
    },
    requiredDocuments: ["aadhaar", "address-proof", "ssc-memo", "passport-photo"],
    popular: true
  },
  {
    id: "pension-services",
    name: {
      en: "Pension Service (Social Welfare)",
      te: "సాంఘిక సంక్షేమ పింఛను సేవలు"
    },
    category: {
      en: "Social Welfare Department",
      te: "సాంఘిక సంక్షేమ శాఖ"
    },
    shortDescription: {
      en: "Enables older citizens, widows, and disabled individuals to apply for monthly welfare financial pension support.",
      te: "వృద్ధులు, వితంతువులు, మరియు దివ్యాంగులు నెలవారీ ప్రభుత్వ పింఛను ఆర్థిక సహాయం కొరకు దరఖాస్తు చేసుకోవడానికి."
    },
    description: {
      en: "Provides social security pensions to vulnerable sections like Old Age people, Widows, Weavers, Toddy Tappers, fishermen, Single Women, and Persons with Disabilities (PwD). The monthly financial assistance is distributed directly to beneficiaries' doorsteps via Ward/Village volunteers.",
      te: "వృద్ధులు, వితంతువులు, చేనేత కార్మికులు, ఒకంటరి మహిళలు మరియు దివ్యాంగులకు సామాజిక భద్రతా పింఛన్లను అందిస్తుంది. నెలకు నిర్ణీత ఆర్థిక సహాయాన్ని వాలంటీర్లు నేరుగా ఇంటి వద్ద పంపిణీ చేస్తారు."
    },
    eligibility: [
      {
        en: "Minimum age of 60 for Old Age pension, or valid death certificate of spouse for Widow pension.",
        te: "వృద్ధాప్య పింఛనుకు కనీసం 60 సంవత్సరాలుండాలి, వితంతు పింఛనుకు భర్త మరణ ధృవీకరణ పత్రం ఉండాలి."
      },
      {
        en: "Medical certificate with defined disability percentage (>40%) for Disabled pension.",
        te: "దివ్యాంగ పింఛను కొరకు కనీసం 40% వైకల్యం ఉన్నట్లు వైద్య పత్రం సమర్పించాలి."
      }
    ],
    timeRequired: {
      en: "30 to 45 Working Days (verification by volunteer and welfare assistant)",
      te: "30 నుండి 45 పని దినాలు (వాలంటీర్ మరియు వెల్ఫేర్ అసిస్టెంట్ ధృవీకరణ సమయం)"
    },
    fee: {
      en: "₹0 (Completely Free of cost)",
      te: "₹0 (పూర్తి ఉచితం)"
    },
    requiredDocuments: ["aadhaar", "ration-card-doc", "address-proof", "passport-photo"],
    popular: true
  },
  {
    id: "aadhaar-services",
    name: {
      en: "Aadhaar Services (Demographic Updates)",
      te: "ఆధార్ సేవలు (మార్పులు)"
    },
    category: {
      en: "UIDAI Coordination Desk",
      te: "UIDAI సమన్వయ డెస్క్"
    },
    shortDescription: {
      en: "Apply for Aadhaar registration, correct spelling of name, update mobile number, date of birth, or change of residential address.",
      te: "కొత్త ఆధార్ కొరకు నమోదు, పేరు స్పెల్లింగ్ సవరణ, మొబైల్ నంబర్ లింక్ మరియు చిరునామా మార్పులు చేసుకోవడం."
    },
    description: {
      en: "Aadhaar demographic update services at your nearest Secretariat center helps users correct their spellings, link a mobile number for online OTP authentication, change current residential address, or register biometric updates for growing children.",
      te: "సమీప సచివాలయంలో ఆధార్ సేవలు మొబైల్ నంబర్ లింకింగ్, చిరునామా మార్పిడి, పేరు తప్పుల సరిదిద్దడం మరియు పిల్లల బయోమెట్రిక్ నవీకరణ కోసం దోహదపడతాయి."
    },
    eligibility: [
      {
        en: "Any resident citizen needing Aadhaar demographic change or child enrollment.",
        te: "ఆధార్‌లో చిరునామా మార్చడం లేదా కొత్తగా నమోదు అవసరమైన ఏ పౌరుడైనా అర్హుడే."
      },
      {
        en: "Must present valid supportive proof documents list issued by UIDAI.",
        te: "UIDAI ద్వారా ఆమోదించబడిన గుర్తింపు/చిరునామా పత్రాలు కలిగి ఉండాలి."
      }
    ],
    timeRequired: {
      en: "10 to 15 Working Days for UIDAI processing",
      te: "UIDAI ప్రాసెసింగ్ కొరకు 10 నుండి 15 పని దినాలు"
    },
    fee: {
      en: "₹50 (Demographic updates) / ₹100 (Biometric updates)",
      te: "₹50 (డెమోగ్రాఫిక్ అప్‌డేట్) / ₹100 (బయోమెట్రిక్ అప్‌డేట్)"
    },
    requiredDocuments: ["aadhaar", "address-proof", "passport-photo"],
    popular: true
  }
];

export const FAQS: FAQ[] = [
  {
    id: "faq-1",
    question: {
      en: "What is the standard processing time for government certificates at Sachivalayam?",
      te: "సచివాలయంలో ప్రభుత్వ ధృవీకరణ పత్రాల ప్రాసెసింగ్ సమయం ఎంత?"
    },
    answer: {
      en: "The processing time varies by service. Certificates like Income and Residence generally take 7 to 15 working days, while Caste Certificates might take up to 30 days due to comprehensive field verification by Revenue Inspectors.",
      te: "ప్రాసెసింగ్ సమయం ఒక్కో సేవపై ఆధారపడి ఉంటుంది. ఆదాయ మరియు నివాస పత్రాలు 7 నుండి 15 పని దినాలు పడుతుంది, అదే కుల నిర్ధారణ పత్రానికి రెవెన్యూ సిబ్బంది క్షేత్రస్థాయి పరిశీలన వలన దాదాపు 30 రోజుల సమయం పట్టవచ్చు."
    }
  },
  {
    id: "faq-2",
    question: {
      en: "Are there any application fees for services, and how can I pay?",
      te: "సేవలకు ఏమైనా దరఖాస్తు రుసుము ఉందా, మరియు ఎలా చెల్లించవచ్చు?"
    },
    answer: {
      en: "Yes, small official statutory fees (ranging from ₹30 to ₹50) apply for services to cover printing, stationaries and gateway fees. Payments can be submitted in cash at the cash counter of your Ward/Village Sachivalayam, or online via debit card/UPI if applying via the portal.",
      te: "అవును, ప్రచురణ మరియు స్టేషనరీ ఖర్చుల కోసం ₹30 నుండి ₹50 వరకు చిన్న ప్రభుత్వ రుసుము ఉంటుంది. దీనిని మీరు మీ సచివాలయంలో నగదు రూపంలో లేదా ఆన్‌లైన్ ద్వారా యుపీఐ/డెబిట్ కార్డు ద్వారా చెల్లించవచ్చు."
    }
  },
  {
    id: "faq-3",
    question: {
      en: "How can I track the exact status of my submitted service application?",
      te: "నేను సమర్పించిన దరఖాస్తు యొక్క ప్రస్తుత స్థితిని ఎలా ట్రాక్ చేయగలను?"
    },
    answer: {
      en: "You can easily track it on our Digital Help Desk section by entering your unique 15-digit Application Reference Number. Alternatively, you can search or consult your assigned Village/Ward Secretariat volunteer to scan your status using their volunteer mobile application.",
      te: "మీరు దరఖాస్తు సమర్పించినప్పుడు వచ్చిన 15 అంకెల రిఫరెన్స్ నంబర్‌ను మా 'డిజిటల్ సహాయం' విభాగంలో నమోదు చేయడం ద్వారా తెలుసుకోవచ్చు. లేదా మీ గ్రామ/వార్డు వాలంటీర్ మొబైల్ యాప్ ద్వారా అయినా ట్రాక్ చేయమని అడగవచ్చు."
    }
  },
  {
    id: "faq-4",
    question: {
      en: "What should I do if my application gets rejected?",
      te: "నా దరఖాస్తు తిరస్కరించబడితే నేను ఏమి చేయాలి?"
    },
    answer: {
      en: "If your application gets rejected, the system always issues a specific reason (e.g., 'missing proof of income' or 'unclear photograph'). You can view the reason on the tracking page, attach the missing document, and submit a fresh application or appeal to the Welfare Officer/Tahsildar.",
      te: "దరఖాస్తు తిరస్కరించబడితే సిస్టమ్ ఒక స్పష్టమైన కారణాన్ని చూపుతుంది (ఉదా: ఆదాయ పత్రం సరిగ్గా లేకపోవడం). మీరు ఆ తిరస్కరణ కారణాన్ని చూసి, సరైన పత్రాలతో మళ్లీ దరఖాస్తు దాఖలు చేయవచ్చు లేదా సచివాలయంలో వెల్ఫేర్ అసిస్టెంట్‌ని సంప్రదించవచ్చు."
    }
  }
];

export const DICTIONARY: { [key: string]: MultilingualText } = {
  portalName: {
    en: "Smart Citizen Service Portal",
    te: "స్మార్ట్ సిటిజన్ సర్వీస్ పోర్టల్"
  },
  sachivalayamTitle: {
    en: "Sachivalayam Services",
    te: "సచివాలయ సేవలు"
  },
  logoSubtitle: {
    en: "Govt. of Andhra Pradesh",
    te: "ఆంధ్రప్రదేశ్ ప్రభుత్వం"
  },
  navHome: {
    en: "Home",
    te: "హోమ్"
  },
  navServices: {
    en: "Services",
    te: "సేవలు"
  },
  navAboutUs: {
    en: "About Us",
    te: "మా గురించి"
  },
  navFAQs: {
    en: "FAQs",
    te: "ప్రశ్నోత్తరాలు"
  },
  navFeedback: {
    en: "Feedback",
    te: "అభిప్రాయాలు"
  },
  navContact: {
    en: "Contact",
    te: "సంప్రదించండి"
  },
  welcomeHeader: {
    en: "Your One Stop Portal for",
    te: "మీ కోసం ఒకే సులభమైన వేదిక"
  },
  welcomeBigTitle: {
    en: "Sachivalayam Services",
    te: "గ్రామ/వార్డు సచివాలయ సేవలు"
  },
  welcomeSubtitle: {
    en: "Find information about services, required documents, application process and more in simple language.",
    te: "ప్రభుత్వ సేవలు, కావలసిన పత్రాలు మరియు దరఖాస్తు విధానాన్ని అతి సరళమైన భాషలో ఇక్కడ సులభంగా తెలుసుకోండి."
  },
  searchPlaceholder: {
    en: "Search for a service (e.g. Income Certificate, Ration)...",
    te: "సేవ కోసం వెతకండి (ఉదా. ఆదాయ పత్రం, రేషన్ కార్డ్)..."
  },
  searchBtn: {
    en: "Search",
    te: "వెతకండి"
  },
  quickNavTitle: {
    en: "Quick Actions",
    te: "త్వరిత నావిగేషన్"
  },
  popularServicesHeader: {
    en: "Popular Citizen Services",
    te: "అత్యధికంగా ఉపయోగించే సేవలు"
  },
  viewAllBtn: {
    en: "View All Services",
    te: "అన్ని సేవలు చూడండి"
  },
  cardSearchService: {
    en: "Search for a Service",
    te: "వెతకండి"
  },
  cardSearchServiceDesc: {
    en: "Search any civic service by name or department.",
    te: "పేరు లేదా శాఖ ద్వారా ఏదైనా సేవను వెతకండి."
  },
  cardBrowseServices: {
    en: "Browse All Services",
    te: "అన్ని సేవలను చూడండి"
  },
  cardBrowseServicesDesc: {
    en: "Explore all available digital and offline services.",
    te: "అందుబాటులో ఉన్న అన్ని రకాల సేవలను పరిశీలించండి."
  },
  cardHelpFAQ: {
    en: "Help & FAQ",
    te: "సహాయం & ప్రశ్నలు"
  },
  cardHelpFAQDesc: {
    en: "Get answers to your common questions immediately.",
    te: "మీకు తరచుగా వచ్చే సందేహాలకు సమాధానాలు పొందండి."
  },
  advantageEasyAccess: {
    en: "Easy Access",
    te: "సులభమైన యాక్సెస్"
  },
  advantageEasyAccessDesc: {
    en: "Information in basic steps designed for rural users.",
    te: "గ్రామీణ వినియోగదారుల కోసం సరళమైన పద్ధతి."
  },
  advantageMultilingual: {
    en: "Multilingual Support",
    te: "ద్విభాషా సహకారం"
  },
  advantageMultilingualDesc: {
    en: "Complete details in both English & Telugu UI.",
    te: "ఇంగ్లీష్ మరియు తెలుగు భాషలలో సమాచారం."
  },
  advantageTransparent: {
    en: "Transparent Process",
    te: "పారదర్శక విధానం"
  },
  advantageTransparentDesc: {
    en: "Clear details regarding processing fees and times.",
    te: "ఫీజులు మరియు పని దినాలపై స్పష్టమైన అవగాహన."
  },
  advantageFeedback: {
    en: "Citizen Feedback",
    te: "పౌరుల అభిప్రాయాలు"
  },
  advantageFeedbackDesc: {
    en: "Your valuable suggestions help us serve better.",
    te: "మీ అభిప్రాయాలు సేవలను మెరుగుపరచడంలో తోడ్పడతాయి."
  },
  viewDetailsBtn: {
    en: "View Details",
    te: "వివరాలు చూడండి"
  },
  servicesTitle: {
    en: "Available Citizen Services",
    te: "అందుబాటులో ఉన్న సేవలు"
  },
  servicesSubtitle: {
    en: "Select a service to view eligibility, required documents, fee, and how to apply.",
    te: "అర్హత, కావలసిన పత్రాలు, ఫీజు మరియు దరఖాస్తు విధానాన్ని తెలుసుకోవడానికి సేవను ఎంచుకోండి."
  },
  serviceDetailsTitle: {
    en: "Service Information Details",
    te: "సేవా సమాచార వివరాలు"
  },
  eligibilityHeader: {
    en: "Eligibility Criteria",
    te: "అర్హత ప్రమాణాలు"
  },
  timeRequiredLabel: {
    en: "Time Required",
    te: "పట్టే కాలపరిమితి"
  },
  feeLabel: {
    en: "Official Processing Fee",
    te: "అధికారిక సేవా రుసుము"
  },
  requiredDocsBtn: {
    en: "Check Required Documents",
    te: "కావలసిన పత్రాలు చూసుకోండి"
  },
  howToApplyBtn: {
    en: "How to Apply",
    te: "దరఖాస్తు విధానం"
  },
  backToServicesBtn: {
    en: "Back to Services",
    te: "సేవల పేజీకి తిరిగి వెళ్ళండి"
  },
  requiredDocsTitle: {
    en: "Documents Checklist",
    te: "కావలసిన పత్రాల జాబితా"
  },
  requiredDocsSubtitle: {
    en: "Ensure you have physical or scanned copies of these documents before applying.",
    te: "దరఖాస్తు చేయడానికి ముందు ఈ పత్రాల యొక్క కాపీలు మీ వద్ద ఉన్నట్లు సరిచూసుకోండి."
  },
  importantNoteTitle: {
    en: "Important Note for Rural Applicants",
    te: "గ్రామీణ దరఖాస్తుదారులకు ముఖ్య గమనిక"
  },
  importantNoteDesc: {
    en: "Please ensure all supportive cards (Aadhaar, Ration) contain identical spellings of your name and father's name. Small errors in spelling mismatch is a primary reason for certificate rejections.",
    te: "దయచేసి మీ ఆధార్ మరియు రేషన్ కార్డులలో మీ పేరు మరియు మీ తండ్రిగారి పేరు అక్షర క్రమం (స్పెల్లింగ్) ఒకేలా ఉండేలా చూసుకోండి. పేరులో అక్షరాల తేడా వలన దరఖాస్తులు ఎక్కువగా తిరస్కరించబడుతుంటాయి."
  },
  howToApplyPageTitle: {
    en: "How to Apply Process Step-by-Step",
    te: "దరఖాస్తు చేసుకునే క్రమ పద్ధతి"
  },
  howToApplySubtitle: {
    en: "Follow this visual flow directory for both online and offline application methods.",
    te: "ఆన్‌లైన్ మరియు ఆఫ్‌లైన్ మార్గాలలో దరఖాస్తు చేసుకునే సరళమైన క్రమం కింద ఇవ్వబడింది."
  },
  offlineProcessTab: {
    en: "Offline Method (via Sachivalayam Center)",
    te: "ఆఫ్‌లైన్ విధానం (సచివాలయం ద్వారా)"
  },
  onlineProcessTab: {
    en: "Online Method (via Portal)",
    te: "ఆన్‌లైన్ విధానం (పోర్టల్ ద్వారా)"
  },
  offlineStep1: {
    en: "Visit nearest Sachivalayam Center with all physical document copies.",
    te: "అన్ని అసలు పత్రాల నకలు కాపీలతో సమీప సచివాలయాన్ని సందర్శించండి."
  },
  offlineStep2: {
    en: "Collect application form for the specific service from the helper desk.",
    te: "సహాయ డెస్క్ నుండి సంబంధిత సేవ యొక్క దరఖాస్తు పత్రాన్ని తీసుకోండి."
  },
  offlineStep3: {
    en: "Fill in the required fields and attach supportive documents clearly.",
    te: "అడిగిన వివరాలను నింపి, పత్రాలను దరఖాస్తుకు జత చేయండి."
  },
  offlineStep4: {
    en: "Submit the form to Digital Assistant / Welfare Assistant at counter and pay fee.",
    te: "కౌంటర్‌లో ఫామ్‌ను సమర్పించి, సంబంధిత రుసుము చెల్లించి రసీదు పొందండి."
  },
  offlineStep5: {
    en: "Receive an acknowledgment slip with tracking ID to check final progress.",
    te: "ట్రాకింగ్ ఐడీ గల రసీదును భద్ర పరుచుకుని స్థితిని తెలుసుకోండి."
  },
  onlineStep1: {
    en: "Select desired Government Service on the services listing tab.",
    te: "మా సేవలు పేజీలో మీకు కావలసిన సేవను ఎంచుకోండి."
  },
  onlineStep2: {
    en: "Click 'Apply Online' on the details page to open digital entry forms.",
    te: "ఆన్‌లైన్ దరఖాస్తు ఫారాన్ని సులభంగా ఓపెన్ చేసుకోండి."
  },
  onlineStep3: {
    en: "Fill applicant info and upload scanned copies of documents from hand.",
    te: "మొబైల్ ద్వారా ఫారమ్ పూర్తి చేసి, డాక్యుమెంట్ల ఫోటోలు తీసి అప్‌లోడ్ చేయండి."
  },
  onlineStep4: {
    en: "Pay the prescribed fees securely online via UPI / Debit Card / QR Code.",
    te: "UPI లేదా డెబిట్ ఆన్‌లైన్ పేమెంట్ సహాయంతో ఫీజును సులభంగా చెల్లించండి."
  },
  onlineStep5: {
    en: "An SMS text carrying a tracking code will be dispatched to your phone.",
    te: "మీ రిజిస్టర్డ్ మొబైల్ నంబరుకు ట్రాకింగ్ ఎస్ఎంఎస్ పంపబడుతుంది."
  },
  digitalSupportTitle: {
    en: "Digital Assistance & Help Desk Desk",
    te: "డిజిటల్ సహాయ కేంద్రం & హెల్ప్ డెస్క్"
  },
  voiceAssistanceTitle: {
    en: "Voice Assistance (Interactive Telugu & English Guide)",
    te: "వాయిస్ సహాయం (తెలుగు & ఇంగ్లీష్ ఆడియో గైడ్)"
  },
  voiceAssistanceDesc: {
    en: "Rural friendly speech assistant to guide you dynamically. Press play to hear application instructions read aloud.",
    te: "గ్రామీణ సోదరుల సౌకర్యార్థం మాట్లాడే సహాయకి. దరఖాస్తు ఫారమ్ సూచనలను వినడానికి మైక్ లేదా ప్లే బటన్ నొక్కండి."
  },
  voicePlayEn: {
    en: "Listen Guide in English 🔊",
    te: "ఇంగ్లీషులో వినండి 🔊"
  },
  voicePlayTe: {
    en: "Listen Guide in Telugu 🔊",
    te: "తెలుగులో వినండి 🔊"
  },
  liveChatHeader: {
    en: "Live Chat Help Support Window",
    te: "లైవ్ చాట్ సహాయ విండో"
  },
  liveChatSub: {
    en: "Chat virtually with our helpdesk agent to clarify simple document questions.",
    te: "పత్రాల గురించిన క్లిష్టమైన సందేహాల నివృత్తికి మాతో నేరుగా చాట్ చేయండి."
  },
  trackAppSectionTitle: {
    en: "Track Application Status",
    te: "మీ దరఖాస్తు ప్రస్తుత స్థితి"
  },
  trackPlaceholderText: {
    en: "Enter 15-digit App ID (e.g. SAC123456789012)",
    te: "15 అంకెల రిఫరెన్స్ నంబర్ నమోదు చేయండి"
  },
  trackBtnText: {
    en: "Check Status",
    te: "స్థితిని తెలుసుకోండి"
  },
  faqPageTitle: {
    en: "Frequently Asked Questions (FAQs)",
    te: "తరచుగా అడిగే ప్రశ్నలు (FAQs)"
  },
  contactPageTitle: {
    en: "Help & Office Contact details",
    te: "సచివాలయం కార్యాలయం & సంప్రదింపులు"
  },
  officeAddressLabel: {
    en: "Sachivalayam Address",
    te: "సచివాలయం చిరునామా"
  },
  officeAddressVal: {
    en: "Secretariat Building, Block B, Main Road, Guntur District, Andhra Pradesh - 522002",
    te: "సచివాలయ భవనం, బ్లాక్ బి, మెయిన్ రోడ్డు, గుంటూరు జిల్లా, ఆంధ్రప్రదేశ్ - 522002"
  },
  workingHoursLabel: {
    en: "Working Hours",
    te: "పని వేళలు"
  },
  workingHoursVal: {
    en: "Monday to Saturday: 10:00 AM to 05:00 PM (Sunday Closed)",
    te: "సోమవారం నుండి శనివారం: ఉదయం 10:00 నుండి సాయంత్రం 05:00 వరకు (ఆదివారం సెలవు)"
  },
  tollFreeLabel: {
    en: "Toll-Free Helpline Number",
    te: "టోల్-ఫ్రీ సహాయవాణి సంఖ్య"
  },
  tollFreeVal: {
    en: "1902 (Direct Spandana Grievance Helpline)",
    te: "1902 (స్పందన నేరుగా సహాయక కేంద్రం)"
  },
  emailLabel: {
    en: "Official Support Email",
    te: "అధికారిక ఇమెయిల్ సహాయం"
  },
  feedbackGreeting: {
    en: "We Value Your Feedback",
    te: "మీ విలువైన అభిప్రాయాన్ని పంచుకోండి"
  },
  feedbackSubtitle: {
    en: "Your suggestions help us improve public interface services for villages.",
    te: "మీ సలహాలు గ్రామ సచివాలయ సేవలను మరింత మెరుగుపరిచేందుకు దోహదపడతాయి."
  },
  labelSelectService: {
    en: "Select Service to rate",
    te: "సేవను ఎంచుకోండి"
  },
  labelRatingStar: {
    en: "Your Rating",
    te: "మీ రేటింగ్"
  },
  labelFeedbackText: {
    en: "Your Feedback or Suggestion",
    te: "మీ అభిప్రాయం లేదా సలహా"
  },
  feedbackTextPlaceholder: {
    en: "Type your message here... (ఇక్కడ మీ సందేశాన్ని టైప్ చేయండి...)",
    te: "ఇక్కడ మీ సందేశాన్ని టైప్ చేయండి..."
  },
  feedbackSubmitBtn: {
    en: "Submit Feedback",
    te: "అభిప్రాయాన్ని సమర్పించండి"
  },
  feedbackSuccess: {
    en: "Thank you for your feedback! It has been successfully logged.",
    te: "మీ అభిప్రాయాన్ని సమర్పించినందుకు ధన్యవాదాలు! ఇది విజయవంతంగా నమోదైంది."
  }
};
