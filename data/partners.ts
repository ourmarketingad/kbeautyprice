// 코메디(같은 회사) 협력 병원 — 케이뷰티프라이스 「입점 병원」 쪽의 원본.
// 원본은 comedi-care-renewal/data/clinics.ts(isPartner). 사진은 병원 공식 홈페이지 것(photoSource).
// [결정 2026-11-11 대표] 입점 병원 금액은 어디에도 싣지 않는다 — 시술 이름과 「상담 뒤 서면 견적」만.
// 예외 [결정 2026-12-22 대표 「KBP에 실어」]: 화접몽한의원 인천점은 병원이 서면으로 준 가격(prices)을 싣는다.
// treatmentSlugs: 병원 자료에 이름이 나온 시술만 연결한다(추정 금지).
export type Partner = {
  slug: string; name: string; koName: string; area: string; areaLine: string;
  field: string; tagline: string; lead: string; specialties: string[];
  address: string; nearestStation?: string | null; hours?: string | null;
  facts: { label: string; value: string }[];
  hero: { src: string; alt: string; caption: string; position?: string } | null;
  gallery: { src: string; alt: string; contain?: boolean }[];
  doctors: { name: string; koName?: string; photo?: string; board: string | null; boardNote?: string }[];
  treatments: { title: string; text: string; items: string }[];
  steps: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  photoSource?: string | null; checked: string; treatmentSlugs: string[];
  // [결정 2026-12-22 대표 「KBP에 실어」] 화접몽만 병원이 서면으로 준 가격을 병원 이름과 함께 싣는다(11-11 비노출의 예외).
  prices?: { label: string; price: string; note?: string }[]; priceNote?: string;
  /** 병원 찾기 분야 — registered-providers.json 의 field 와 같은 말 */
  category: "skin" | "surgery" | "dental" | "eye" | "women" | "korean" | "general";
  /** 병원 공식 사이트가 밝힌 상담 언어만 */
  languages?: string[];
  website?: string | null;
  /** 아직 코메디와 계약 전(대표 지정, 10-19) — 「협력」이라 쓰지 않고 「코메디가 연결」로 보인다 */
  arranged?: boolean;
};
export const PARTNERS: Partner[] = [
 {
  "slug": "aurora",
  "category": "surgery",
  "name": "Aurora Clinic",
  "koName": "오로라의원",
  "area": "gangnam",
  "areaLine": "5F Gangnam Building, 647 Eonju-ro, Nonhyeon-dong, Gangnam-gu, Seoul",
  "field": "Hair transplant, and surgery for excessive underarm sweating and odour.",
  "tagline": "Hair transplant, and surgery for excessive underarm sweating and odour.",
  "lead": "A small Gangnam clinic for hair transplant and underarm sweating surgery.",
  "specialties": [
   "Hair transplant",
   "Hyperhidrosis",
   "Bromhidrosis"
  ],
  "address": "5F Gangnam Building, 647 Eonju-ro, Nonhyeon-dong, Gangnam-gu, Seoul",
  "nearestStation": "Gangnam-gu Office Station (Line 7 / Bundang Line)",
  "hours": "Mon–Fri 10:00–19:00 · Sat 10:00–16:00 · Closed Sun and public holidays",
  "facts": [],
  "hero": null,
  "gallery": [],
  "doctors": [
   {
    "name": "Lee Ji-young",
    "koName": "이지영",
    "board": null
   }
  ],
  "treatments": [],
  "steps": [],
  "faq": [],
  "photoSource": null,
  "checked": "2026-08-24",
  "treatmentSlugs": [
   "hair-transplant"
  ]
 },
 {
  "slug": "lunn",
  "category": "skin",
  "name": "LUNN Dermatology Clinic",
  "koName": "룬피부과의원",
  "area": "cheongdam",
  "areaLine": "Cheongdam · Gangnam-gu, Seoul",
  "field": "Non-surgical dermatology: lifting devices, injectables, and laser work for pigment and texture. No surgery.",
  "tagline": "Non-surgical dermatology with one board-certified dermatologist.",
  "lead": "A single-doctor dermatology clinic a minute from Apgujeong Rodeo Station. The clinic says the same doctor sees you from consultation through treatment and aftercare, and that a consultation on its own is fine.",
  "specialties": [
   "Lifting",
   "Filler",
   "Skin boosters",
   "Pigment",
   "Redness",
   "Acne scars",
   "Botox"
  ],
  "address": "5F, 822 Seolleung-ro, Gangnam-gu, Seoul",
  "nearestStation": "Apgujeong Rodeo Station, exit 4 (Suin-Bundang Line)",
  "hours": "Mon–Fri 10:30–20:00 (closed 13:30–14:30) · Sat 10:00–16:00, no lunch break · Closed Sun",
  "facts": [
   {
    "label": "Doctor",
    "value": "Dr Park Hyungkwon, dermatology board"
   },
   {
    "label": "Nearest station",
    "value": "Apgujeong Rodeo, exit 4 · 1 minute"
   },
   {
    "label": "Saturday",
    "value": "10:00–16:00, no lunch break"
   },
   {
    "label": "International patients",
    "value": "Registered with Medical Korea"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/lunn-lobby.webp",
   "alt": "LUNN Dermatology Clinic waiting area",
   "caption": "Waiting area · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/lunn-room.webp",
    "alt": "Treatment room at LUNN Dermatology Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Park Hyungkwon",
    "koName": "박형권",
    "photo": "/img/photo/partners/lunn-dr-park.webp",
    "board": "Dermatology",
    "boardNote": "A board-certified dermatologist, which is not a given in Korean aesthetic clinics — any licensed physician may perform these treatments regardless of their board. If that matters to you, this is one of the clinics where the answer is on the record."
   }
  ],
  "treatments": [
   {
    "title": "Lifting and firmness",
    "text": "Ultrasound and radiofrequency lifting for the face and jawline.",
    "items": "Ulthera · Thermage · Sofwave · Onda"
   },
   {
    "title": "Pigment, redness and texture",
    "text": "Laser work for spots, flushing, pores and acne scars.",
    "items": "PicoWay · Pico Fraxel · Fraxel · CO2 · Potenza · GV laser"
   },
   {
    "title": "Injectables and boosters",
    "text": "Fillers, collagen stimulators, boosters and toxin.",
    "items": "Rejuran · Juvelook · Sculptra · SkinVive · Xeomin · Coretox · Allergan Botox"
   }
  ],
  "steps": [
   {
    "title": "Consultation",
    "text": "Dr Park looks at your skin and explains the options."
   },
   {
    "title": "Decide in your own time",
    "text": "A consultation alone is fine; you do not have to book treatment the same day."
   },
   {
    "title": "Treatment by the same doctor",
    "text": "No hand-over to another practitioner."
   },
   {
    "title": "Aftercare",
    "text": "Follow-up with the same doctor."
   }
  ],
  "faq": [],
  "photoSource": "https://lunnclinic.com/en",
  "checked": "2026-11-10",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "sofwave",
   "onda",
   "pico-toning",
   "fraxel",
   "mole-removal",
   "potenza",
   "rejuran",
   "juvelook",
   "sculptra",
   "skinvive",
   "dermal-filler",
   "jaw-botox",
   "forehead-botox",
   "crows-feet-botox",
   "skin-botox"
  ]
 },
 {
  "slug": "clear-seoul-eye",
  "category": "eye",
  "name": "Clear Seoul Eye Clinic",
  "koName": "클리어서울안과의원",
  "area": "seocho",
  "areaLine": "6F BLOCK77, 17 Seocho-daero 77-gil, Seocho-gu, Seoul",
  "field": "Vision correction (SMILE, LASIK, LASEK, implantable lenses), cataract and presbyopia surgery, glaucoma and dry eye.",
  "tagline": "Vision correction (SMILE, LASIK, LASEK, implantable lenses), cataract and presbyopia surgery, glaucoma and dry eye.",
  "lead": "An eye clinic three minutes from Gangnam Station, which matters more than it sounds — laser vision correction needs a same-week follow-up before you fly, so distance from where you are staying is part of the decision. It offers the full range from SMILE through implantable lenses, and also treats cataract, glaucoma and dry eye, meaning the consultation can end in \"you are not a candidate\" rather than a sale.",
  "specialties": [
   "SMILE",
   "LASIK",
   "LASEK",
   "Implantable lens",
   "Presbyopia",
   "Cataract",
   "Glaucoma",
   "Dry eye"
  ],
  "address": "6F BLOCK77, 17 Seocho-daero 77-gil, Seocho-gu, Seoul",
  "nearestStation": "Gangnam Station (Line 2 / Sinbundang Line)",
  "hours": "Consultation hours 09:30–18:30, by appointment",
  "facts": [],
  "hero": null,
  "gallery": [],
  "doctors": [
   {
    "name": "Taehyung Lim",
    "koName": "임태형",
    "board": "Ophthalmology"
   },
   {
    "name": "Jaehyung Kim",
    "koName": "김재형",
    "board": null
   },
   {
    "name": "Jayoung Lee",
    "koName": "이자영",
    "board": null
   },
   {
    "name": "Yong Hee Kim",
    "koName": "김용희",
    "board": "Ophthalmology"
   },
   {
    "name": "Jeon Hye-won",
    "koName": "전혜원",
    "board": null
   }
  ],
  "treatments": [],
  "steps": [],
  "faq": [],
  "photoSource": null,
  "checked": "2026-08-26",
  "treatmentSlugs": [
   "smile-lasik",
   "lasik",
   "lasek",
   "icl",
   "cataract-surgery"
  ]
 },
 {
  "slug": "boncure",
  "category": "korean",
  "name": "Boncure Korean Medicine Clinic",
  "koName": "본큐어한의원",
  "area": "gangnam",
  "areaLine": "Cheongdam · Gangnam-gu, Seoul",
  "field": "Korean medicine for tinnitus, dizziness, facial palsy, TMJ disorder, and spinal and postural problems. Not an aesthetic clinic.",
  "tagline": "Korean medicine for tinnitus, dizziness, facial palsy and the spine. Open every day.",
  "lead": "A Korean medicine clinic between Cheongdam and Apgujeong Rodeo stations, open 365 days a year with weekday evenings until 21:00. One of its four doctors studied in Tianjin and, the clinic says, consults in Korean, Chinese and English.",
  "specialties": [
   "Tinnitus",
   "Hearing loss",
   "Dizziness",
   "Autonomic dysfunction",
   "Facial palsy",
   "TMJ disorder",
   "Disc and stenosis",
   "Frozen shoulder",
   "Scoliosis"
  ],
  "address": "3F, 767 Samseong-ro, Gangnam-gu, Seoul",
  "nearestStation": "Cheongdam Station (Line 7)",
  "hours": "Mon–Fri 10:00–21:00 · Sat, Sun and public holidays 10:00–18:00 · Open every day",
  "facts": [
   {
    "label": "Open",
    "value": "Every day · weekdays until 21:00"
   },
   {
    "label": "Language",
    "value": "One doctor consults in English (clinic says)"
   },
   {
    "label": "Nearest station",
    "value": "Cheongdam (line 7) or Apgujeong Rodeo"
   },
   {
    "label": "International patients",
    "value": "Registered with Medical Korea"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/boncure-doctors.webp",
   "alt": "The four doctors of Boncure Korean Medicine Clinic",
   "caption": "The doctors · photo from the clinic",
   "position": "center 30%"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/boncure-room.webp",
    "alt": "Treatment room at Boncure Korean Medicine Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Lee Jaecheol",
    "koName": "이재철",
    "photo": "/img/photo/partners/boncure-dr-lee.webp",
    "board": null,
    "boardNote": "A Korean Medicine doctor. The clinic says he studied at Tianjin University of Traditional Chinese Medicine and consults in Korean, Chinese and English."
   },
   {
    "name": "Oh Yerin",
    "koName": "오예린",
    "board": null
   },
   {
    "name": "Song Jeonghyeon",
    "koName": "송정현",
    "photo": "/img/photo/partners/boncure-dr-song.webp",
    "board": null,
    "boardNote": "A Korean Medicine doctor (한의사). This is a separate national licence from a Western medical doctor in Korea — six years of training, its own exam, its own scope. It is not a lesser version of an MD and it is not the same thing either. If you are coming for tinnitus or facial palsy, that distinction is the first thing to understand."
   },
   {
    "name": "Min Jeongjun",
    "koName": "민정준",
    "board": null
   }
  ],
  "treatments": [
   {
    "title": "Ear and balance",
    "text": "Tinnitus, sudden hearing loss and dizziness, including when scans have found nothing.",
    "items": "Acupuncture · care for autonomic dysfunction"
   },
   {
    "title": "Face and jaw",
    "text": "Facial palsy and TMJ disorder.",
    "items": "Acupuncture · acupotomy"
   },
   {
    "title": "Spine and joints",
    "text": "Disc problems, stenosis, frozen shoulder and posture.",
    "items": "Acupotomy · structural correction"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://bonecure.co.kr/doctors",
  "checked": "2026-11-10",
  "treatmentSlugs": [
   "acupuncture"
  ]
 },
 {
  "slug": "lewell",
  "category": "skin",
  "name": "Lewell Clinic",
  "koName": "르웰의원",
  "area": "seocho",
  "areaLine": "Banpo · Seocho-gu, Seoul",
  "field": "Non-surgical skin and face work: lifting devices, skin boosters, pigment and redness, plus body and IV wellness care.",
  "tagline": "Lifting, skin quality and wellness. No surgery.",
  "lead": "An appointment-led clinic by the Express Bus Terminal. The clinic says you see the skin scan, the genuine-product card and the planned dose before anything is done.",
  "specialties": [
   "Lifting",
   "Skin boosters",
   "Contouring",
   "Pigment",
   "Redness",
   "Acne and pores",
   "Body",
   "IV drips"
  ],
  "address": "1F, Building 7, Banpo Shopping Town, 213 Sinbanpo-ro, Seocho-gu, Seoul",
  "nearestStation": "Express Bus Terminal Station (Lines 3, 7 and 9)",
  "hours": "Mon–Fri 10:30–19:30 (closed 14:00–15:00) · Sat 10:00–16:00, no lunch break · Closed Sun and public holidays",
  "facts": [
   {
    "label": "Doctor",
    "value": "Dr Hyunhee Lee, family medicine board"
   },
   {
    "label": "Nearest station",
    "value": "Express Bus Terminal, lines 3 · 7 · 9"
   },
   {
    "label": "Saturday",
    "value": "10:00–16:00, no lunch break"
   },
   {
    "label": "International patients",
    "value": "Registered with Medical Korea"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/lewell-reception.webp",
   "alt": "Lewell Clinic reception and corridor",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/lewell-lounge.webp",
    "alt": "Lewell Clinic waiting lounge"
   },
   {
    "src": "/img/photo/partners/lewell-desk.webp",
    "alt": "Lewell Clinic reception desk"
   },
   {
    "src": "/img/photo/partners/lewell-device.webp",
    "alt": "Treatment device at Lewell Clinic",
    "contain": true
   }
  ],
  "doctors": [
   {
    "name": "Hyunhee Lee",
    "koName": "이현희",
    "photo": "/img/photo/partners/lewell-dr-lee.webp",
    "board": "Family medicine"
   }
  ],
  "treatments": [
   {
    "title": "Firmness and jawline",
    "text": "Energy-based lifting, with cooling during treatment for comfort.",
    "items": "Thermage FLX with CoolPot · Ultherapy PRIME · Density · Onda"
   },
   {
    "title": "Tone, pigment and redness",
    "text": "Light-based treatment for uneven tone, spots and flushing.",
    "items": "BBL HERO · laser toning"
   },
   {
    "title": "Skin quality",
    "text": "Boosters for texture, fine lines and glow, planned after a skin scan.",
    "items": "Rejuran · Juvelook · Gouri · EVE V MUSE scan"
   }
  ],
  "steps": [
   {
    "title": "Skin and face scan",
    "text": "A look at where your skin is today."
   },
   {
    "title": "Consultation",
    "text": "Your concerns, past treatments and schedule."
   },
   {
    "title": "Check before treatment",
    "text": "Product, dose, area and aftercare explained."
   },
   {
    "title": "Follow-up",
    "text": "How your skin responded, and what comes next."
   }
  ],
  "faq": [],
  "photoSource": "https://lewellclinic.com/",
  "checked": "2026-11-10",
  "treatmentSlugs": [
   "thermage",
   "ultherapy",
   "density",
   "onda",
   "bbl",
   "laser-toning",
   "rejuran",
   "juvelook"
  ]
 },
 {
  "slug": "cell365well",
  "category": "general",
  "name": "Cell365 Well Clinic",
  "koName": "셀365웰 신사",
  "area": "sinsa",
  "areaLine": "Sinsa · Gangnam-gu, Seoul",
  "field": "Orthopaedics and rehabilitation medicine, with a stem cell centre and a separate aesthetic skin department.",
  "tagline": "Orthopaedics, rehabilitation medicine and skin.",
  "lead": "An orthopaedic and rehabilitation clinic in front of Sinsa Station, with a skin department and an own-cell programme. The doctors examine you before any treatment is planned.",
  "specialties": [
   "Knee",
   "Shoulder",
   "Spine",
   "Sports injuries",
   "Stem cell (own cells)",
   "Lifting",
   "Skin boosters"
  ],
  "address": "4–5F, 117 Dosan-daero, Gangnam-gu, Seoul",
  "nearestStation": "Sinsa Station, exit 8 (Line 3 / Sinbundang Line)",
  "hours": "Mon, Wed, Fri 09:30–19:00 · Tue, Thu 09:30–20:00 · Sat 09:30–17:00 (stem cell centre) or 09:30–14:00 (orthopaedics) · No lunch closure · Closed Sun and public holidays",
  "facts": [
   {
    "label": "Doctors",
    "value": "Rehabilitation and orthopaedic specialists"
   },
   {
    "label": "Nearest station",
    "value": "Sinsa, exit 8 · line 3 and Sinbundang"
   },
   {
    "label": "Late opening",
    "value": "Tue and Thu until 20:00, no lunch break"
   },
   {
    "label": "International patients",
    "value": "Registered with Medical Korea"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/cell365well-dr-lee.webp",
   "alt": "Dr Lee Jae-hwan, representative director of Cell365 Well Clinic, Sinsa",
   "caption": "Dr Lee Jae-hwan · photo from the clinic",
   "position": "center 20%"
  },
  "gallery": [],
  "doctors": [
   {
    "name": "Lee Jae-hwan",
    "koName": "이재환",
    "photo": "/img/photo/partners/cell365well-dr-lee.webp",
    "board": "Rehabilitation Medicine",
    "boardNote": "Representative director of the Sinsa branch. The board is stated by the clinic."
   },
   {
    "name": "Jung Sung-taek",
    "koName": "정성택",
    "photo": "/img/photo/partners/cell365well-dr-jung.webp",
    "board": "Orthopaedic Surgery",
    "boardNote": "The board is stated by the clinic."
   },
   {
    "name": "Ha Ki-yong",
    "koName": "하기용",
    "photo": "/img/photo/partners/cell365well-dr-ha.webp",
    "board": null,
    "boardNote": "Honorary director. The clinic lists him as a former head of orthopaedics and of the spine centre at Seoul St. Mary’s Hospital and a past president of the Korean Society of Spine Surgery; the site does not state the board line itself, so we have not printed one."
   }
  ],
  "treatments": [
   {
    "title": "Joints and spine",
    "text": "Knee, shoulder, back, neck and foot, assessed by orthopaedic and rehabilitation specialists.",
    "items": "Examination before any treatment · own-cell options from blood, bone marrow or fat"
   },
   {
    "title": "Runners and active people",
    "text": "A programme the clinic runs for runners and recovery after exercise.",
    "items": "Sports medicine certification, Korean Society of Sports Medicine"
   },
   {
    "title": "Skin",
    "text": "A separate aesthetic department for lifting and skin boosters.",
    "items": "Ultherapy PRIME · Thermage FLX · Tentherma · Onda · Potenza · Rejuran · Juvelook"
   }
  ],
  "steps": [],
  "faq": [
   {
    "q": "Is Cell365 Well registered to treat international patients?",
    "a": "Yes. It is listed as active in the Medical Korea register of institutions registered to receive international patients (official export, October 2026)."
   },
   {
    "q": "What are the opening hours?",
    "a": "Monday, Wednesday and Friday 09:30–19:00; Tuesday and Thursday 09:30–20:00; Saturday 09:30–17:00 for the stem cell centre or 09:30–14:00 for orthopaedics. No lunch closure. Closed on Sundays and public holidays."
   },
   {
    "q": "Where is it and how do I get there?",
    "a": "4–5F, 117 Dosan-daero, Gangnam-gu, Seoul, in front of Sinsa Station exit 8 on Line 3 and the Sinbundang Line. Valet parking is available in the building."
   },
   {
    "q": "Which own-cell sources does the clinic use?",
    "a": "The clinic names three: blood, bone marrow and fat. For fat it describes three programmes in its English materials: Cell Boost (used on the day of harvest), Cell Banking (stored) and Re·Cell (stored cells used later). Ask which source is proposed for you and whether anything is cultured."
   },
   {
    "q": "Does the clinic publish prices?",
    "a": "No. You get a written, itemised quote through COMEDI before you book, covering the consultation, any tests, harvesting or preparation, the procedure and follow-up."
   },
   {
    "q": "How do I ask a question in English?",
    "a": "Send your question through COMEDI by the form or WhatsApp. We get the clinic’s written answer and arrange interpretation for the consultation."
   }
  ],
  "photoSource": "https://cell365well.com/page/about-clinic/medical-staff",
  "checked": "2026-11-10",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "onda",
   "potenza",
   "rejuran",
   "juvelook"
  ]
 },
 {
  "slug": "bona",
  "category": "korean",
  "name": "Bona Korean Medicine Clinic",
  "koName": "본아한의원",
  "area": "gwanak",
  "areaLine": "Gwanak-gu, Seoul",
  "field": "Korean medicine for back and joint pain, digestive and autonomic complaints, and women’s health. Not an aesthetic clinic.",
  "tagline": "Korean medicine for pain, digestion and the autonomic system.",
  "lead": "A neighbourhood Korean medicine clinic in south-west Seoul, open until 21:00 on weekdays and on Saturdays. Its main areas, the clinic says, are ultrasound-guided pharmacopuncture, digestive complaints and the autonomic system.",
  "specialties": [
   "Back and neck pain",
   "Disc and stenosis",
   "Digestive complaints",
   "Autonomic symptoms",
   "Facial palsy",
   "Dizziness",
   "Menopause"
  ],
  "address": "2F, 1619-1 Nambusunhwan-ro, Gwanak-gu, Seoul",
  "nearestStation": null,
  "hours": "Mon–Fri 10:00–21:00 (lunch 13:00–14:00) · Sat 10:00–15:30, no lunch break · Sun and public holidays: not listed as open",
  "facts": [
   {
    "label": "Doctor",
    "value": "Dr Ji Hyun-woo, Korean medicine doctor"
   },
   {
    "label": "Weekdays",
    "value": "10:00–21:00 · lunch 13:00–14:00"
   },
   {
    "label": "Saturday",
    "value": "10:00–15:30, no lunch break"
   },
   {
    "label": "International patients",
    "value": "Registered with Medical Korea"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/bona-dr-ji.webp",
   "alt": "Dr Ji Hyun-woo, director of Bona Korean Medicine Clinic",
   "caption": "Dr Ji Hyun-woo · photo from the clinic",
   "position": "center 20%"
  },
  "gallery": [],
  "doctors": [
   {
    "name": "Ji Hyun-woo",
    "koName": "지현우",
    "photo": "/img/photo/partners/bona-dr-ji.webp",
    "board": null,
    "boardNote": "A Korean Medicine doctor (한의사), a separate national licence from a Western medical doctor in Korea."
   }
  ],
  "treatments": [
   {
    "title": "Back, neck and joints",
    "text": "Disc problems, stenosis, and shoulder, arm and leg pain.",
    "items": "Ultrasound-guided pharmacopuncture · acupuncture"
   },
   {
    "title": "Digestion and the autonomic system",
    "text": "Long-running stomach complaints, headaches, poor sleep and dizziness.",
    "items": "Consultation-led Korean medicine care"
   },
   {
    "title": "Women’s health",
    "text": "Menopause symptoms and care before pregnancy.",
    "items": "Consultation-led Korean medicine care"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "http://www.bonahani.com/page/center01.php",
  "checked": "2026-11-10",
  "treatmentSlugs": [
   "pharmacopuncture",
   "acupuncture"
  ]
 },
 {
  "slug": "blanc",
  "category": "women",
  "name": "Blanc OB-GYN",
  "koName": "블랑산부인과",
  "area": "seocho",
  "areaLine": "Sinnonhyeon · Seocho-gu, Seoul",
  "field": "Women’s health checks, pregnancy planning and functional gynaecology, with female doctors.",
  "tagline": "Gynaecology with female doctors, a minute from Sinnonhyeon Station.",
  "lead": "An obstetrics and gynaecology clinic on Gangnam-daero. The clinic says every consultation is one-to-one with a female doctor trained at Samsung Medical Center, and that it orders only the tests you need.",
  "specialties": [
   "Women’s health check",
   "Cervical screening",
   "HPV",
   "Pregnancy planning",
   "Contraception",
   "Vaginal dryness",
   "Bladder leakage"
  ],
  "address": "4F, Cheongho Building, 483 Gangnam-daero, Seocho-gu, Seoul",
  "nearestStation": "Sinnonhyeon Station, exit 2 (Line 9 / Sinbundang Line)",
  "hours": "Mon, Fri 10:00–20:00 · Tue–Thu 10:00–19:00 · Sat and public holidays 10:00–16:00 · Closed Sun",
  "facts": [
   {
    "label": "Doctors",
    "value": "Female OB-GYN specialists"
   },
   {
    "label": "Nearest station",
    "value": "Sinnonhyeon, exit 2 · 1 minute"
   },
   {
    "label": "Saturday",
    "value": "10:00–16:00, also public holidays"
   },
   {
    "label": "International patients",
    "value": "Registered with Medical Korea"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/blanc-dr-lee.webp",
   "alt": "Dr Lee Eun-jin, director of Blanc OB-GYN",
   "caption": "Dr Lee Eun-jin · photo from the clinic",
   "position": "center 20%"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/blanc-ultrasound.webp",
    "alt": "Ultrasound system at Blanc OB-GYN",
    "contain": true
   },
   {
    "src": "/img/photo/partners/blanc-exam-chair.webp",
    "alt": "Motorised examination chair at Blanc OB-GYN",
    "contain": true
   }
  ],
  "doctors": [
   {
    "name": "Lee Eun-jin",
    "koName": "이은진",
    "photo": "/img/photo/partners/blanc-dr-lee.webp",
    "board": "Obstetrics and Gynaecology",
    "boardNote": "The board is stated by the clinic."
   },
   {
    "name": "Lee Yu-min",
    "koName": "이유민",
    "board": "Obstetrics and Gynaecology",
    "boardNote": "The board is stated by the clinic."
   },
   {
    "name": "Yang Yeon-jin",
    "koName": "양연진",
    "photo": "/img/photo/partners/blanc-dr-yang.webp",
    "board": "Obstetrics and Gynaecology",
    "boardNote": "The board is stated by the clinic."
   }
  ],
  "treatments": [
   {
    "title": "Women’s health checks",
    "text": "Pelvic ultrasound, cervical screening and HPV testing.",
    "items": "Samsung Medison V6 and GE ultrasound · motorised examination chairs"
   },
   {
    "title": "Pregnancy planning and contraception",
    "text": "Tests and advice before trying for a baby, and contraception.",
    "items": "Consultation with a specialist"
   },
   {
    "title": "Functional gynaecology",
    "text": "Vaginal dryness, laxity and bladder leakage, treated without surgery.",
    "items": "Laser · radiofrequency · sedation available for some procedures"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://www.blancclinic.com/",
  "checked": "2026-11-10",
  "treatmentSlugs": [
   "womens-health-check"
  ]
 },
 {
  "slug": "jryn-eye",
  "category": "eye",
  "name": "Jryn Eye Clinic",
  "koName": "제이린안과",
  "area": "busan",
  "areaLine": "Seomyeon · Busan",
  "field": "Vision correction (SMILE, LASIK, LASEK, ICL), cataract and presbyopia, retina, and dry eye.",
  "tagline": "Vision correction, cataract and retina, with three ophthalmologists.",
  "lead": "An eye clinic in central Busan, across three floors of its own medical building: surgery on 3F, examinations on 14F and reception on 15F. The doctors cover laser and lens-based vision correction, cataract and retinal disease.",
  "specialties": [
   "SMILE",
   "LASIK",
   "LASEK",
   "ICL",
   "Cataract",
   "Presbyopia",
   "Retina",
   "Dry eye"
  ],
  "address": "3F, 14F and 15F, 753 Gaya-daero, Busanjin-gu, Busan",
  "nearestStation": "Seomyeon area, Busanjin-gu",
  "hours": "Mon–Fri 09:00–18:00 (lunch 12:30–14:00) · Sat 09:00–13:00 · Closed Sun and public holidays",
  "facts": [
   {
    "label": "English",
    "value": "Coordinator with you; the doctors also consult in English"
   },
   {
    "label": "Booking",
    "value": "One day ahead is enough, the clinic says"
   },
   {
    "label": "Payment",
    "value": "Visa and Mastercard accepted; no tax refund"
   },
   {
    "label": "International patients",
    "value": "Registered with Medical Korea"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/jryn-reception.webp",
   "alt": "Reception and waiting area at Jryn Eye Clinic, 15th floor",
   "caption": "Reception, 15F · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/jryn-exam-floor.webp",
    "alt": "Examination floor at Jryn Eye Clinic, 14th floor"
   },
   {
    "src": "/img/photo/partners/jryn-corridor.webp",
    "alt": "Corridor at Jryn Eye Clinic, 15th floor"
   },
   {
    "src": "/img/photo/partners/jryn-operating.webp",
    "alt": "Entrance to the operating centre, 3rd floor"
   }
  ],
  "doctors": [
   {
    "name": "Han Sang-yeop",
    "koName": "한상엽",
    "photo": "/img/photo/partners/jryn-dr-han.webp",
    "board": "Ophthalmology",
    "boardNote": "Representative director. The board is stated by the clinic."
   },
   {
    "name": "Heo Jung-gu",
    "koName": "허중구",
    "photo": "/img/photo/partners/jryn-dr-heo.webp",
    "board": "Ophthalmology",
    "boardNote": "Representative director. The board is stated by the clinic."
   },
   {
    "name": "Lee Jae Jung",
    "koName": "이재정",
    "photo": "/img/photo/partners/jryn-dr-lee.webp",
    "board": "Ophthalmology",
    "boardNote": "Retina. The board is stated by the clinic."
   }
  ],
  "treatments": [
   {
    "title": "Vision correction",
    "text": "Laser and lens-based correction, chosen after a full set of eye measurements.",
    "items": "SMILE · LASIK · LASEK · EVO Visian ICL"
   },
   {
    "title": "Cataract and presbyopia",
    "text": "Cataract surgery including multifocal lenses, and options for near vision.",
    "items": "Multifocal lens cataract surgery · presbyopia LASIK"
   },
   {
    "title": "Retina and follow-up care",
    "text": "Macular degeneration and diabetic retinopathy, and care after eye surgery done elsewhere.",
    "items": "Retina clinic · corneal ectasia and keratoconus care · dry eye"
   }
  ],
  "steps": [
   {
    "title": "Ask us with your dates",
    "text": "Tell us what you want checked. The clinic says one day’s notice is enough; we ask for its written quote before you book."
   },
   {
    "title": "Eye measurements, about one to two hours",
    "text": "The doctor decides from these whether you are suitable and for which method. You can stop at the consultation."
   },
   {
    "title": "If you go ahead, surgery can be the same day",
    "text": "The clinic says to plan on three to four hours there in total, then a short check the next day of under an hour."
   },
   {
    "title": "Languages on the day",
    "text": "English is covered on weekdays 09:00–18:00. Chinese has an interpreter on site this year; Japanese uses a freelance interpreter booked ahead. Other languages may use a translation device."
   }
  ],
  "faq": [],
  "photoSource": "https://www.jryneye.com/sub_0/1_0.php",
  "checked": "2026-11-11",
  "treatmentSlugs": [
   "smile-lasik",
   "lasik",
   "lasek",
   "icl",
   "cataract-surgery"
  ]
 },
 {
  "slug": "maison-piv",
  "category": "skin",
  "name": "Maison PIV Clinic",
  "koName": "메종피브의원",
  "area": "cheongdam",
  "areaLine": "Cheongdam · Gangnam-gu, Seoul",
  "field": "Non-surgical face work: thread lifting, collagen boosters, energy-based lifting and skin boosters.",
  "tagline": "Thread lifting, collagen boosters and lifting devices. No surgery.",
  "lead": "A Cheongdam clinic that opened in 2026, about 250 m from Apgujeong Rodeo Station. Two doctors: one who lectures on thread lifting and skin boosters, and an anaesthesiology and pain medicine specialist.",
  "specialties": [
   "Thread lifting",
   "Collagen boosters",
   "Lifting devices",
   "Skin boosters",
   "Pain care"
  ],
  "address": "5F, 428 Dosan-daero, Cheongdam-dong, Gangnam-gu, Seoul",
  "nearestStation": "Apgujeong Rodeo Station, exit 4 (Suin-Bundang Line)",
  "hours": "Mon–Thu 10:00–19:00 · Fri 10:00–21:00 · Sat–Sun 10:00–16:00 · Public holidays: confirm with the clinic",
  "facts": [
   {
    "label": "Doctors",
    "value": "Dr Seoyeong Hong · Dr Hanseul Oh (anaesthesiology and pain medicine board)"
   },
   {
    "label": "Nearest station",
    "value": "Apgujeong Rodeo, exit 4 · about 250 m"
   },
   {
    "label": "Open",
    "value": "Seven days, by appointment"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/maison-piv-about-hero.webp",
   "alt": "Maison PIV Clinic interior, Cheongdam",
   "caption": "Clinic interior · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/maison-piv-facilities-space-1.webp",
    "alt": "Corridor at Maison PIV Clinic"
   },
   {
    "src": "/img/photo/partners/maison-piv-about-space-1.webp",
    "alt": "Interior at Maison PIV Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Seoyeong Hong",
    "koName": "홍서영",
    "photo": "/img/photo/partners/maison-piv-about-hong.webp",
    "board": null,
    "boardNote": "The profile the clinic published does not state a specialty board, so we have not printed one. The clinic lists conference lectures and hands-on teaching on thread lifting, skin boosters and energy devices, 2023–2026."
   },
   {
    "name": "Hanseul Oh",
    "koName": "오한슬",
    "photo": "/img/photo/partners/maison-piv-about-oh.webp",
    "board": "Anaesthesiology and Pain Medicine",
    "boardNote": "Specialist training at Yonsei University Severance Hospital, as the clinic states. In Korea any licensed physician may perform aesthetic treatments regardless of board, so ask how often the doctor performs the treatment you want."
   }
  ],
  "treatments": [
   {
    "title": "Thread lifting",
    "text": "Threads combined with collagen boosters, with the clinic's pain-care steps.",
    "items": "Silhouette Soft · MINT"
   },
   {
    "title": "Collagen boosters",
    "text": "Injections that work on volume and firmness over time.",
    "items": "Ellansé · Sculptra · Radiesse"
   },
   {
    "title": "Energy-based lifting",
    "text": "Ultrasound and radiofrequency devices for firmness and the jawline.",
    "items": "Ultherapy PRIME · Thermage FLX · Sofwave"
   },
   {
    "title": "Skin boosters",
    "text": "Injections for texture, fine lines and hydration.",
    "items": "Rejuran · Juvelook · CellREDM"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://www.maisonpiv.com",
  "checked": "2026-12-04",
  "treatmentSlugs": [
   "thread-lift",
   "sculptra",
   "ultherapy",
   "thermage",
   "sofwave",
   "rejuran",
   "juvelook"
  ]
 },
 {
  "slug": "vital",
  "category": "surgery",
  "name": "VITAL Plastic Surgery",
  "koName": "바이탈성형외과의원",
  "area": "apgujeong",
  "areaLine": "Apgujeong · Gangnam-gu, Seoul",
  "field": "Plastic surgery: eyelids, facelift, nose, breast and body, with one board-certified plastic surgeon.",
  "tagline": "Eyelid, facelift, nose, breast and body surgery by one board-certified plastic surgeon.",
  "lead": "A plastic surgery clinic that opened on 16 November 2026, a minute's walk from Apgujeong Station. Dr Hyungwoo Yim, a board-certified plastic surgeon since 2013, graduated from Seoul National University College of Medicine and its graduate school and completed a plastic surgery fellowship at Seoul National University Bundang Hospital. The clinic says he sees you at consultation and performs the surgery himself.",
  "specialties": [
   "Eyelid surgery",
   "Ptosis correction",
   "Lower blepharoplasty",
   "Facelift",
   "Rhinoplasty",
   "Breast surgery",
   "Liposuction"
  ],
  "address": "3F, 867 Nonhyeon-ro, Gangnam-gu, Seoul",
  "nearestStation": "Apgujeong Station, exit 4 (Line 3)",
  "hours": "Mon, Tue, Thu, Fri 10:00–19:00 · Sat 10:00–16:00 · Closed Wed, Sun and public holidays",
  "facts": [
   {
    "label": "Doctor",
    "value": "Dr Hyungwoo Yim, plastic surgery board (2013)"
   },
   {
    "label": "Nearest station",
    "value": "Apgujeong, exit 4 · 1 minute"
   },
   {
    "label": "Opened",
    "value": "16 November 2026"
   },
   {
    "label": "Languages",
    "value": "Korean, English and Chinese; a professional Japanese interpreter is being prepared"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/vital-reception.webp",
   "alt": "VITAL Plastic Surgery reception and waiting area",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/vital-consult.webp",
    "alt": "Consultation room at VITAL Plastic Surgery"
   },
   {
    "src": "/img/photo/partners/vital-or.webp",
    "alt": "Operating room at VITAL Plastic Surgery"
   },
   {
    "src": "/img/photo/partners/vital-recovery.webp",
    "alt": "Recovery room at VITAL Plastic Surgery"
   }
  ],
  "doctors": [
   {
    "name": "Hyungwoo Yim",
    "koName": "임형우",
    "photo": "/img/photo/partners/vital-dr-yim.webp",
    "board": "Plastic Surgery",
    "boardNote": "A board-certified plastic surgeon, which is not a given in Korean aesthetic clinics — any licensed physician may perform cosmetic procedures regardless of their board. Whatever clinic you choose, ask who will actually operate."
   }
  ],
  "treatments": [
   {
    "title": "Eyes",
    "text": "Upper and lower eyelids, ptosis correction and revision.",
    "items": "Upper blepharoplasty · Sub-brow lift · Double eyelid · Ptosis correction · Lower blepharoplasty · Under-eye fat repositioning"
   },
   {
    "title": "Face",
    "text": "Facelift and neck lift, forehead lift, fat grafting.",
    "items": "Deep plane facelift · Neck lift · Midface lift · Endoscopic forehead lift · Facial fat grafting"
   },
   {
    "title": "Nose, breast and body",
    "text": "Primary and revision nose surgery, breast and body contouring.",
    "items": "Rhinoplasty · Revision rhinoplasty · Breast augmentation · Breast lift · Liposuction"
   }
  ],
  "steps": [
   {
    "title": "Consultation",
    "text": "Dr Yim examines you and explains the options and the risks."
   },
   {
    "title": "Decide in your own time",
    "text": "A consultation alone is fine; you do not have to decide the same day."
   },
   {
    "title": "Surgery by the same doctor",
    "text": "The surgeon you met at consultation performs the operation."
   },
   {
    "title": "Aftercare",
    "text": "Stitch removal and check-ups at the clinic; ask how follow-up works after you fly home."
   }
  ],
  "faq": [],
  "photoSource": "https://vitalplasticsurgery.com/en/",
  "checked": "2026-12-04",
  "treatmentSlugs": [
   "double-eyelid-incision",
   "double-eyelid-non-incision",
   "ptosis-correction",
   "under-eye-fat-repositioning",
   "rhinoplasty",
   "liposuction"
  ]
 },
 {
  "slug": "laurel",
  "name": "Laurel Clinic",
  "koName": "로렐의원",
  "area": "cheongdam",
  "areaLine": "Cheongdam · Gangnam-gu, Seoul",
  "category": "skin",
  "field": "Non-surgical lifting and skin work: ultrasound and radiofrequency devices, skin boosters, fillers and toxin, plus scalp care.",
  "tagline": "A Cheongdam clinic built around device lifting and skin boosters.",
  "lead": "A non-surgical clinic on the 7th floor of a building in Cheongdam-dong, a short walk from Apgujeong Rodeo Station. The clinic says the doctor does the consultation directly, and that it plans treatment around facial expression and movement as well as the face at rest.",
  "specialties": [
   "Lifting",
   "Skin boosters",
   "Filler",
   "Botox",
   "Scalp care"
  ],
  "address": "7F, 88-37 Cheongdam-dong, Gangnam-gu, Seoul",
  "nearestStation": "Apgujeong Rodeo Station, exit 4 (Suin-Bundang Line)",
  "hours": "Mon–Wed 10:00–19:00 · Thu–Fri 10:00–20:30 (lunch 13:00–14:00) · Sat 10:00–17:00, no lunch break · Closed Sun and public holidays",
  "facts": [
   {
    "label": "Doctors",
    "value": "Three: Dr Joonhyuk Hur (chief) and two associate doctors"
   },
   {
    "label": "Nearest station",
    "value": "Apgujeong Rodeo, exit 4"
   },
   {
    "label": "Saturday",
    "value": "10:00–17:00, no lunch break"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/laurel-lounge.webp",
   "alt": "Lounge at Laurel Clinic",
   "caption": "Lounge · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/laurel-waiting.webp",
    "alt": "Waiting lounge at Laurel Clinic"
   },
   {
    "src": "/img/photo/partners/laurel-room.webp",
    "alt": "Private treatment room at Laurel Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Joonhyuk Hur",
    "koName": "허준혁",
    "board": "Family medicine",
    "boardNote": "The clinic's English site lists Dr Hur as a family medicine specialist. That is not a dermatology or plastic surgery board; in Korea any licensed physician may perform these treatments regardless of their board."
   },
   {
    "name": "Hyun-Jae Seok",
    "koName": "현재석",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Seung-hoon Lee",
    "koName": "이승훈",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   }
  ],
  "treatments": [
   {
    "title": "Lifting and firmness",
    "text": "Ultrasound and radiofrequency lifting for the face, eyes and neck, alone or in combination.",
    "items": "Ultherapy · Thermage FLX · Sofwave · XERF · Titanium lifting · Thread lift"
   },
   {
    "title": "Skin boosters and volume",
    "text": "Injectables for skin quality and facial volume.",
    "items": "Rejuran Healer · Rejuran HB Plus · Juvelook · Re2O · Radiesse · Exosome · Dermal fillers"
   },
   {
    "title": "Toxin",
    "text": "Botox for expression lines (forehead, between the brows, around the eyes) and the jaw muscle, assessed at consultation.",
    "items": "Botulinum toxin"
   },
   {
    "title": "Scalp",
    "text": "Scalp programmes and scalp micropigmentation.",
    "items": "Mesotherapy · SMP"
   }
  ],
  "steps": [
   {
    "title": "Ask COMEDI",
    "text": "Send your treatment interests and travel dates to COMEDI by the form or WhatsApp. We reply within 24 hours."
   },
   {
    "title": "Booking confirmed",
    "text": "COMEDI checks the clinic’s availability and confirms the date and time with you."
   },
   {
    "title": "Consultation",
    "text": "The doctor examines you and explains the plan."
   },
   {
    "title": "Tell them your flight date",
    "text": "The clinic asks you to confirm with the doctor how much time to leave before flying home."
   }
  ],
  "faq": [
   {
    "q": "Do I need to speak Korean?",
    "a": "The clinic says consultation support in English is available, and suggests confirming current language support when you get in touch."
   }
  ],
  "photoSource": "https://laurelclinicseoul.com/en",
  "website": "https://www.laurelclinic.com",
  "languages": [
   "English"
  ],
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "sofwave",
   "xerf",
   "thread-lift",
   "rejuran",
   "juvelook",
   "exosome",
   "dermal-filler",
   "forehead-botox",
   "crows-feet-botox",
   "jaw-botox"
  ]
 },
 {
  "slug": "forever-myeongdong",
  "name": "4EVER Clinic Myeongdong",
  "koName": "포에버의원 명동점",
  "area": "myeongdong",
  "areaLine": "Myeongdong · Jung-gu, Seoul",
  "field": "Non-surgical aesthetic clinic: lifting devices, injectables, skin boosters, laser and hair removal.",
  "tagline": "The Myeongdong branch of the 4EVER clinic group, open seven days.",
  "lead": "One of more than 20 4EVER branches in Korea, on the first and second floors of the Timewalk Building on Namdaemun-ro. The branch lists three doctors and is open on both Saturday and Sunday.",
  "specialties": [
   "Lifting",
   "Thread lift",
   "Botox",
   "Filler",
   "Skin boosters",
   "Pigment",
   "Pores and acne",
   "Hair removal"
  ],
  "address": "1st–2nd Floors, Timewalk Building, 78 Namdaemun-ro, Jung-gu, Seoul",
  "nearestStation": null,
  "hours": "Mon–Fri 10:00–20:30 · Sat–Sun 10:00–18:00",
  "facts": [
   {
    "label": "Doctors",
    "value": "Three listed for this branch"
   },
   {
    "label": "Weekends",
    "value": "Sat–Sun 10:00–18:00"
   },
   {
    "label": "Group",
    "value": "4EVER clinic group, 20+ branches in Korea"
   }
  ],
  "hero": null,
  "gallery": [],
  "doctors": [
   {
    "name": "Lee Chanjong",
    "koName": "이찬종",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Lee Jiwoon",
    "koName": "이지운",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Kim Khan",
    "koName": "김건",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   }
  ],
  "treatments": [
   {
    "title": "Lifting",
    "text": "Ultrasound and radiofrequency lifting, plus thread lifting.",
    "items": "Ultherapy Prime · Thermage FLX · XERF · Alltite · Onda · InMode · Duotite · Thread lifting"
   },
   {
    "title": "Pigment, pores and acne",
    "text": "Laser and energy devices for spots, tone, pores and acne.",
    "items": "Pico Toning (Pico K) · CO2 laser · Derma V · Accento N · AccuToning · Potenza · Sylfirm X"
   },
   {
    "title": "Injectables and boosters",
    "text": "Toxin, filler and skin boosters.",
    "items": "Botox · Skin Botox · Filler · Rejuran · Juvelook · SkinVive · Sculptra · Re2O · GOURI"
   },
   {
    "title": "Hair removal",
    "text": "Laser hair removal for men and women.",
    "items": "GentleMax Pro Plus"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://4-ever.co.kr/en/myeongdong/brand",
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "xerf",
   "onda",
   "thread-lift",
   "pico-toning",
   "potenza",
   "skin-botox",
   "dermal-filler",
   "rejuran",
   "juvelook",
   "skinvive",
   "sculptra",
   "laser-hair-removal"
  ],
  "website": "https://4-ever.co.kr/en/myeongdong",
  "languages": [],
  "category": "skin"
 },
 {
  "slug": "gowa",
  "name": "GOWA Clinic",
  "koName": "고와의원",
  "area": "gangnam",
  "areaLine": "Sinnonhyeon · Seocho-gu, Seoul (by Gangnam)",
  "field": "Non-surgical aesthetic clinic: lifting devices, injectables, skin boosters, pigment and hair-removal lasers. No surgery.",
  "tagline": "A non-surgical aesthetic clinic at Sinnonhyeon Station, with English consultations directly with the doctor.",
  "lead": "An aesthetic clinic on the 12th floor of the Duo Sinnonhyeon Building, in front of Sinnonhyeon Station exit 9. The clinic says consultations are held in English directly with the doctor, without an interpreter, and that aftercare is explained in English before you leave.",
  "specialties": [
   "Lifting",
   "Filler",
   "Skin boosters",
   "Botox",
   "Pigment",
   "Acne and pores",
   "Hair removal"
  ],
  "address": "12F, Duo Sinnonhyeon Building, 368 Sapyeong-daero, Seocho-gu, Seoul",
  "nearestStation": "Sinnonhyeon Station, exit 9 (Line 9)",
  "hours": "Mon, Tue, Thu, Fri 10:00–20:00 · Sat, Sun and public holidays 10:00–17:00 · Closed Wed",
  "facts": [
   {
    "label": "Doctors",
    "value": "Dr Kang Hyun-wook (medical director), Dr Kim Sang-yoon, Dr Park Hye-sun"
   },
   {
    "label": "Nearest station",
    "value": "Sinnonhyeon, exit 9 · building with Twosome Place"
   },
   {
    "label": "Closed",
    "value": "Wednesdays"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/gowa-reception.webp",
   "alt": "GOWA Clinic reception desk",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/gowa-lounge.webp",
    "alt": "Waiting lounge at GOWA Clinic"
   },
   {
    "src": "/img/photo/partners/gowa-powder-room.webp",
    "alt": "Powder room at GOWA Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Kang Hyun-wook",
    "koName": "강현욱",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Kim Sang-yoon",
    "koName": "김상윤",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Park Hye-sun",
    "koName": "박혜선",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   }
  ],
  "treatments": [
   {
    "title": "Lifting and firmness",
    "text": "Ultrasound, radiofrequency and microwave lifting for the face.",
    "items": "Ulthera Prime · Thermage FLX · Shrink Universe · Onda"
   },
   {
    "title": "Pigment, texture and hair removal",
    "text": "Laser work for spots, tattoo removal, pores, acne scars and hair removal.",
    "items": "PicoSure · Genesis toning · Clarity II · CO2 · Potenza · Clear Coco laser"
   },
   {
    "title": "Injectables and boosters",
    "text": "Fillers, collagen stimulators, boosters, toxin and stem-cell treatments.",
    "items": "Rejuran · Juvelook · Radiesse · Exosome · water-glow injection · Xeomin · Coretox · Allergan"
   }
  ],
  "steps": [
   {
    "title": "Ask COMEDI",
    "text": "Send your treatment interests and travel dates to COMEDI by the form or WhatsApp. We reply within 24 hours."
   },
   {
    "title": "Consultation in English",
    "text": "The doctor talks through your concerns and options in English."
   },
   {
    "title": "Treatment",
    "text": "Same-day treatment is often possible, depending on your skin and the treatment; some need time for numbing cream."
   },
   {
    "title": "Aftercare",
    "text": "The doctor explains aftercare in English before you leave; questions can be sent by message afterwards."
   }
  ],
  "faq": [
   {
    "q": "Can I have my consultation in English?",
    "a": "The clinic says yes: consultations are held in English directly with the doctor, without an interpreter."
   },
   {
    "q": "Can I pay by card?",
    "a": "The clinic lists international credit cards, cash (KRW), Alipay and WeChat Pay."
   }
  ],
  "photoSource": "https://gowaclinic.com",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "shurink",
   "onda",
   "potenza",
   "pico-toning",
   "mole-removal",
   "laser-hair-removal",
   "rejuran",
   "juvelook",
   "exosome",
   "water-glow-injection",
   "dermal-filler",
   "lip-filler",
   "under-eye-filler",
   "chin-filler",
   "jaw-botox",
   "skin-botox",
   "forehead-botox",
   "crows-feet-botox",
   "trap-botox"
  ],
  "website": "https://gowaclinic.com",
  "languages": [
   "English"
  ],
  "category": "skin",
  "checked": "2026-12-09"
 },
 {
  "slug": "barog",
  "name": "Barog Clinic Gangnam",
  "koName": "바로그의원 강남점",
  "area": "gangnam",
  "areaLine": "Gangnam-daero · Gangnam-gu, Seoul",
  "field": "Non-surgical aesthetic clinic: toxin, fillers, lifting devices, thread lifts, laser toning, skin boosters and hair removal. Part of the Barog network of clinics across Korea.",
  "tagline": "A multi-doctor aesthetic clinic on Gangnam-daero, open weekends.",
  "lead": "The Gangnam branch of Barog, a network with about twenty clinics across Korea. The branch lists ten doctors and publishes contact channels for Chinese, Japanese, English and Thai speakers.",
  "specialties": [
   "Lifting",
   "Botox",
   "Filler",
   "Thread lift",
   "Skin boosters",
   "Laser toning",
   "Hair removal"
  ],
  "address": "2–3F, Woosin Building, 410 Gangnam-daero, Gangnam-gu, Seoul",
  "nearestStation": null,
  "hours": "Mon–Fri 11:00–20:00 · Sat, Sun and public holidays 10:00–17:00",
  "facts": [
   {
    "label": "Doctors",
    "value": "10 listed for the Gangnam branch"
   },
   {
    "label": "Weekends",
    "value": "Sat, Sun and holidays 10:00–17:00"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/barog-reception.webp",
   "alt": "Reception desk at Barog Clinic Gangnam",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/barog-lounge.webp",
    "alt": "Waiting lounge and stairs at Barog Clinic Gangnam"
   },
   {
    "src": "/img/photo/partners/barog-waiting.webp",
    "alt": "Waiting area at Barog Clinic Gangnam"
   }
  ],
  "doctors": [
   {
    "name": "Park Jeong-nam",
    "koName": "박정남",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Bae Geun-woo",
    "koName": "배근우",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Joo Si-hwan",
    "koName": "주시환",
    "board": null
   },
   {
    "name": "Jeong Jin-i",
    "koName": "정진이",
    "board": "Family medicine",
    "boardNote": "The site lists a family medicine board, not dermatology. In Korea any licensed physician may perform aesthetic treatments regardless of board."
   },
   {
    "name": "Kim Seong-hwan",
    "koName": "김성환",
    "board": null
   },
   {
    "name": "Lim Sang-yeop",
    "koName": "임상엽",
    "board": null
   },
   {
    "name": "Park Seung-woo",
    "koName": "박승우",
    "board": null
   },
   {
    "name": "Choi Geun-ho",
    "koName": "최근호",
    "board": null
   },
   {
    "name": "Ham Jun-han",
    "koName": "함준한",
    "board": null
   },
   {
    "name": "Park Ki-seong",
    "koName": "박기성",
    "board": null
   },
   {
    "name": "Yoon Hyeok-gi",
    "koName": "윤혁기",
    "board": null
   }
  ],
  "treatments": [
   {
    "title": "Lifting",
    "text": "Ultrasound and radiofrequency lifting devices, plus thread lifts.",
    "items": "Ulthera Prime · Thermage · Onda · Oligio · Shurink Universe · Doublo Gold · InMode · Thread lift"
   },
   {
    "title": "Toxin and filler",
    "text": "Several toxin brands and hyaluronic acid filler.",
    "items": "Hightox · Botulax · Coretox · Xeomin · Allergan · Juvederm"
   },
   {
    "title": "Skin and toning",
    "text": "Laser programmes for pigment, pores, scars and acne, and skin boosters.",
    "items": "Pico toning · Dual toning · Toning · Rejuran Healer · Filorga 135 · Neuramis"
   },
   {
    "title": "Hair removal",
    "text": "Laser hair removal for women and men.",
    "items": "Women's hair removal · Men's hair removal"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://barogclinic.com/gangnam/",
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "onda",
   "oligio",
   "shurink",
   "thread-lift",
   "dermal-filler",
   "pico-toning",
   "laser-toning",
   "rejuran",
   "laser-hair-removal"
  ],
  "website": "https://barogclinic.com/gangnam/",
  "languages": [
   "Chinese",
   "Japanese",
   "English",
   "Thai"
  ],
  "category": "skin"
 },
 {
  "slug": "node",
  "name": "Nohd Clinic",
  "koName": "노드의원",
  "area": "gangnam",
  "areaLine": "Gangnam Station · Gangnam-gu, Seoul",
  "field": "Non-surgical aesthetic clinic: lifting devices, skin boosters, fillers, thread lifting and toxin. No surgery.",
  "tagline": "A non-surgical aesthetic clinic a short walk from Gangnam Station.",
  "lead": "An aesthetic clinic on the 4th floor of the F&F Building near Gangnam Station, with five doctors listed on its site. The building's ground-floor gate needs a QR code, which the clinic sends before your appointment.",
  "specialties": [
   "Lifting",
   "Skin boosters",
   "Filler",
   "Thread lifting",
   "Botox",
   "Pores and scars",
   "Skin care"
  ],
  "address": "4F, F&F Building, 8 Teheran-ro 8-gil, Gangnam-gu, Seoul",
  "nearestStation": "Gangnam Station, exit 1 (about 6 minutes on foot)",
  "hours": "Mon–Fri 10:00–19:00 · Sat 10:00–17:00 · Closed Sun and public holidays",
  "facts": [
   {
    "label": "Doctors",
    "value": "Five doctors, led by Dr Bongjae Park"
   },
   {
    "label": "Nearest station",
    "value": "Gangnam, exit 1 · about 6 minutes"
   },
   {
    "label": "Saturday",
    "value": "10:00–17:00"
   },
   {
    "label": "Building entry",
    "value": "QR code sent before your visit"
   }
  ],
  "hero": null,
  "gallery": [],
  "doctors": [
   {
    "name": "Bongjae Park",
    "koName": "박봉재",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Woosung Cho",
    "koName": "조우성",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Minso Kim",
    "koName": "김민소",
    "board": "Family medicine"
   },
   {
    "name": "Eunyoung Chae",
    "koName": "채은영",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Bangjoo Kim",
    "koName": "김방주",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   }
  ],
  "treatments": [
   {
    "title": "Lifting and firmness",
    "text": "Ultrasound, radiofrequency and microwave lifting.",
    "items": "Ultherapy Prime · Thermage FLX · Onda · Shrink Universe · Alltite · Potenza"
   },
   {
    "title": "Skin boosters",
    "text": "Injected and needle-free boosters for texture and hydration.",
    "items": "Rejuran · Juvelook · Retigen · SkinVive · Belotero Revive · Exosome · CureJet"
   },
   {
    "title": "Filler, threads and toxin",
    "text": "Volume, contour and wrinkle work.",
    "items": "Sculptra · Juvelook Volume · Radiesse · area fillers · Mint and Jamber threads · jaw, wrinkle and skin botox"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://nohdclinic.com",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "onda",
   "shurink",
   "potenza",
   "rejuran",
   "juvelook",
   "skinvive",
   "exosome",
   "sculptra",
   "dermal-filler",
   "under-eye-filler",
   "nose-filler",
   "lip-filler",
   "chin-filler",
   "thread-lift",
   "jaw-botox",
   "skin-botox"
  ],
  "website": "https://nohdclinic.com",
  "languages": [],
  "category": "skin",
  "checked": "2026-12-09"
 },
 {
  "slug": "vmoment",
  "name": "V MOMENT Clinic",
  "koName": "브이모먼트클리닉",
  "area": "apgujeong",
  "areaLine": "Sinsa-dong, Apgujeong area · Gangnam-gu, Seoul",
  "category": "skin",
  "field": "Non-surgical skin and body care: skin boosters, device lifting, body contouring devices and hair removal. Sedation is offered for treatments.",
  "tagline": "Skin, lifting and body care, open every day of the year.",
  "lead": "A skin and body clinic on Dosan-daero 49-gil in the Apgujeong area. The clinic says it is open 365 days a year, including public holidays, and that it offers sedation to make treatment less stressful.",
  "specialties": [
   "Skin boosters",
   "Lifting",
   "Body contouring",
   "Hair removal",
   "Sedation"
  ],
  "address": "4F, 22 Dosan-daero 49-gil, Gangnam-gu, Seoul",
  "nearestStation": null,
  "hours": "Mon–Fri 10:00–20:00 · Sat–Sun 10:00–16:00 · Lunch 13:00–14:00 · Open on public holidays",
  "facts": [
   {
    "label": "Doctors",
    "value": "Dr Choi Seung-woon (chief) and Dr Cha Hyun-seo"
   },
   {
    "label": "Open",
    "value": "365 days a year, per the clinic"
   },
   {
    "label": "Weekends",
    "value": "Sat–Sun 10:00–16:00"
   },
   {
    "label": "Sedation",
    "value": "Offered, per the clinic"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/vmoment-lounge.webp",
   "alt": "Lounge at V MOMENT Clinic",
   "caption": "Lounge · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/vmoment-waiting.webp",
    "alt": "Waiting area at V MOMENT Clinic"
   },
   {
    "src": "/img/photo/partners/vmoment-entrance.webp",
    "alt": "Reception entrance at V MOMENT Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Choi Seung-woon",
    "koName": "최승운",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Cha Hyun-seo",
    "koName": "차현서",
    "board": "Pathology",
    "boardNote": "The clinic's site lists Dr Cha as a pathology specialist (Gangnam Severance Hospital). That is not a dermatology board; in Korea any licensed physician may perform these treatments regardless of their board."
   }
  ],
  "treatments": [
   {
    "title": "Skin boosters",
    "text": "Injectables for hydration, texture and firmness.",
    "items": "Rejuran · SkinVive · Juvelook · Revive · Byryzn · Fillmed · Ultracol"
   },
   {
    "title": "Lifting",
    "text": "Ultrasound, radiofrequency and microneedle RF devices for the face and jawline.",
    "items": "Ulthera Prime · Thermage FLX · Titanium · Tuneface · Density · Oligio X · Potenza · Opus RF · V-OLET"
   },
   {
    "title": "Body and hair removal",
    "text": "Body contouring devices and laser hair removal.",
    "items": "Ulthera · Tune Body · Body HIFU · LaseMD · LPG Endermologie · Oligio X"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://vmoment.co.kr",
  "website": "https://vmoment.co.kr",
  "languages": [],
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "rejuran",
   "skinvive",
   "juvelook",
   "ultherapy",
   "thermage",
   "density",
   "oligio",
   "potenza",
   "laser-hair-removal"
  ]
 },
 {
  "slug": "thecell",
  "name": "Cheongdam Park Cell Clinic",
  "koName": "청담박셀의원",
  "area": "cheongdam",
  "areaLine": "Cheongdam · Gangnam-gu, Seoul",
  "category": "general",
  "field": "Regenerative and anti-ageing care (stem cell, PRF/PRP, IV therapy, hyperbaric oxygen) alongside device lifting and injectables.",
  "tagline": "A single-doctor regenerative clinic that also offers device lifting.",
  "lead": "A clinic on Dosan-daero in Cheongdam built around stem-cell and regenerative programmes. The clinic says the same doctor handles diagnosis, planning, treatment and follow-up, and that stem-cell consultations are done by the chief doctor in person. Appointments are by reservation.",
  "specialties": [
   "Stem cell",
   "PRF / PRP",
   "Lifting",
   "Skin boosters",
   "Botox",
   "Filler",
   "IV therapy"
  ],
  "address": "3F, 412 Dosan-daero, Gangnam-gu, Seoul",
  "nearestStation": "Apgujeong Rodeo Station (Suin-Bundang Line) or Gangnam-gu Office Station (Line 7, Suin-Bundang Line)",
  "hours": "Mon–Fri 10:10–19:00 · Sat 10:00–16:00 · Closed Sun and public holidays",
  "facts": [
   {
    "label": "Doctor",
    "value": "Dr Park Ki-beom, chief doctor"
   },
   {
    "label": "Saturday",
    "value": "10:00–16:00"
   },
   {
    "label": "Parking",
    "value": "In the building"
   },
   {
    "label": "International patients",
    "value": "Coordinator and interpretation in English, Chinese and Japanese, per the clinic"
   },
   {
    "label": "Also known as",
    "value": "Cheongdam The Cell Clinic (청담더셀의원)"
   }
  ],
  "hero": null,
  "gallery": [],
  "doctors": [
   {
    "name": "Park Ki-beom",
    "koName": "박기범",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   }
  ],
  "treatments": [
   {
    "title": "Regenerative care",
    "text": "Stem-cell and blood-derived programmes, assessed at consultation.",
    "items": "CGP stem cell · SVF (adipose-derived) · PRF · PRP · IV therapy · Hyperbaric oxygen"
   },
   {
    "title": "Lifting",
    "text": "Ultrasound, radiofrequency and microwave devices for the face and body.",
    "items": "Ultherapy Prime · Thermage FLX · Sofwave · ONDA · Virtue RF"
   },
   {
    "title": "Injectables",
    "text": "Collagen stimulators, skin boosters, filler and toxin.",
    "items": "Sculptra · Juvelook · Gouri · Rejuran · Re2O · Revive · Xeomin · Hyaluronic acid filler · V-OLET"
   }
  ],
  "steps": [
   {
    "title": "Video pre-consultation",
    "text": "Your condition and goals are discussed by video before you travel."
   },
   {
    "title": "Interpretation",
    "text": "Language support is provided through consultation and treatment."
   },
   {
    "title": "Schedule planning",
    "text": "Visits are planned around your stay; appointments are by reservation."
   },
   {
    "title": "Aftercare from home",
    "text": "The clinic continues to answer questions about your progress after you return home."
   }
  ],
  "faq": [],
  "photoSource": null,
  "website": "https://cheongdamthecell.com",
  "languages": [
   "English",
   "Chinese",
   "Japanese"
  ],
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "sofwave",
   "onda",
   "sculptra",
   "juvelook",
   "rejuran",
   "dermal-filler",
   "skin-botox",
   "jaw-botox",
   "forehead-botox",
   "crows-feet-botox",
   "trap-botox",
   "body-fat-injection"
  ]
 },
 {
  "slug": "balancelab",
  "name": "Balance Lab Clinic",
  "koName": "밸런스랩의원",
  "area": "sinsa",
  "areaLine": "Sinsa · Gangnam-gu, Seoul",
  "field": "Face and neck lifting (thread, device and surgical), liposuction and fat grafting, injectables, and a medical weight-management centre.",
  "tagline": "Lifting and body-contouring clinic run with board-certified plastic surgeons and an internist.",
  "lead": "On the 3rd and 4th floors of the Dongwon Building on Dosan-daero, in front of Sinsa Station exit 8. Three plastic surgeons, a general surgeon and an internal-medicine specialist are listed; the clinic also runs a weight-management centre.",
  "specialties": [
   "Facelift",
   "Mini lift",
   "Neck lift",
   "Thread lift",
   "Liposuction",
   "Fat grafting",
   "Lifting devices",
   "Skin boosters",
   "Weight management"
  ],
  "address": "3F–4F, Dongwon Building, 109 Dosan-daero, Gangnam-gu, Seoul",
  "nearestStation": "Sinsa Station, exit 8 (Line 3 · Shinbundang Line)",
  "hours": "Mon–Fri 10:00–20:00 · Sat 10:00–16:30 · Closed Sun",
  "facts": [
   {
    "label": "Doctors",
    "value": "Three plastic surgery board, one general surgery, one internal medicine"
   },
   {
    "label": "Nearest station",
    "value": "Sinsa, exit 8 · in front of the exit"
   },
   {
    "label": "Saturday",
    "value": "10:00–16:30"
   },
   {
    "label": "Parking",
    "value": "Valet parking behind the building"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/balancelab-lobby.webp",
   "alt": "Lobby and reception at Balance Lab Clinic",
   "caption": "Lobby · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/balancelab-reception.webp",
    "alt": "Reception desk at Balance Lab Clinic"
   },
   {
    "src": "/img/photo/partners/balancelab-corridor.webp",
    "alt": "Corridor at Balance Lab Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Soo-seong Leem",
    "koName": "임수성",
    "board": "Plastic surgery",
    "boardNote": "The clinic's site states that Dr Leem is a board-certified plastic surgeon."
   },
   {
    "name": "Jang-won Lee",
    "koName": "이장원",
    "board": "Plastic surgery",
    "boardNote": "The clinic's site states that Dr Lee is a board-certified plastic surgeon."
   },
   {
    "name": "Min-koo Kang",
    "koName": "강민구",
    "board": "Internal medicine",
    "boardNote": "The clinic's site states that Dr Kang is a board-certified internist; he leads the weight-management side, not surgery."
   },
   {
    "name": "Areum Shin",
    "koName": "신아름",
    "board": "General surgery",
    "boardNote": "The clinic's site states that Dr Shin is a board-certified general surgeon."
   },
   {
    "name": "Jae-hoon Kim",
    "koName": "김재훈",
    "board": "Plastic surgery",
    "boardNote": "The clinic's site states that Dr Kim is a board-certified plastic surgeon."
   }
  ],
  "treatments": [
   {
    "title": "Surgical lifting",
    "text": "Mini lift, SMAS facelift, neck lift, double-chin and neck-line surgery, brow and forehead lifts, and revision lifting.",
    "items": "Mini lift · SMAS facelift · Neck lift · Endoscopic forehead lift · Lower brow lift"
   },
   {
    "title": "Thread and device lifting",
    "text": "Thread lifting and ultrasound/radiofrequency devices.",
    "items": "APTOS threads · Thread lifting · Ultherapy Prime · Thermage · Onda"
   },
   {
    "title": "Body contouring",
    "text": "Liposuction, liposuction revision, face liposuction, abdominal lifts and fat grafting.",
    "items": "Liposuction · Face liposuction · Buccal fat removal · Abdominoplasty · Fat grafting"
   },
   {
    "title": "Injectables and boosters",
    "text": "Fillers and skin boosters.",
    "items": "Rejuran · Juvelook · Exosome ASCE+ · Potenza · Re2O · Lip filler · Body filler"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://balancelab.kr/sub/interior.php",
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "thread-lift",
   "ultherapy",
   "thermage",
   "onda",
   "liposuction",
   "rejuran",
   "juvelook",
   "exosome",
   "potenza",
   "dermal-filler",
   "lip-filler"
  ],
  "website": "https://balancelab.kr/",
  "languages": [],
  "category": "surgery"
 },
 {
  "slug": "vc-plastic",
  "name": "VC Plastic Surgery",
  "koName": "VC성형외과의원",
  "area": "cheongdam",
  "areaLine": "Cheongdam · Gangnam-gu, Seoul",
  "category": "surgery",
  "field": "Eye and lower-face surgery and liposuction, plus device lifting, skin boosters, fillers and toxin under one roof.",
  "tagline": "A Cheongdam plastic surgery clinic led by a board-certified plastic surgeon.",
  "lead": "A plastic surgery clinic on Apgujeong-ro 80-gil in Cheongdam-dong. The clinic says a board-certified plastic surgeon does the consultation, surgery and follow-up himself, and that waiting, consultation, treatment and recovery take place in one private space.",
  "specialties": [
   "Under-eye fat repositioning",
   "Lower blepharoplasty",
   "Double eyelid",
   "Double chin",
   "Liposuction",
   "Lifting",
   "Skin boosters",
   "Filler",
   "Botox"
  ],
  "address": "2F–3F, 31 Apgujeong-ro 80-gil, Gangnam-gu, Seoul (Cheongdam-dong)",
  "nearestStation": null,
  "hours": "Mon, Wed, Thu 10:00–19:00 · Tue, Fri 10:00–20:00 · Lunch 13:00–14:00 · Sat 10:00–16:30",
  "facts": [
   {
    "label": "Doctor",
    "value": "Dr Choi Min-seok, plastic surgery board"
   },
   {
    "label": "Saturday",
    "value": "10:00–16:30"
   },
   {
    "label": "Late days",
    "value": "Tue and Fri until 20:00"
   },
   {
    "label": "Anaesthesia",
    "value": "Sedation for eye and double-chin surgery, per the clinic"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/vc-plastic-reception.webp",
   "alt": "Reception at VC Plastic Surgery",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/vc-plastic-room.webp",
    "alt": "Private lounge at VC Plastic Surgery"
   },
   {
    "src": "/img/photo/partners/vc-plastic-corridor.webp",
    "alt": "Corridor at VC Plastic Surgery"
   }
  ],
  "doctors": [
   {
    "name": "Choi Min-seok",
    "koName": "최민석",
    "board": "Plastic surgery",
    "boardNote": "A board-certified plastic surgeon, trained at Asan Medical Center according to the clinic. Any licensed physician in Korea may perform cosmetic procedures, so the board is worth checking; here it is on the record."
   }
  ],
  "treatments": [
   {
    "title": "Eye surgery",
    "text": "Under-eye fat repositioning with septum reinforcement, lower blepharoplasty with midface lift, and double eyelid surgery (incisional or non-incisional).",
    "items": "Under-eye fat repositioning · Lower blepharoplasty · Midface lift · Double eyelid"
   },
   {
    "title": "Lower face and body",
    "text": "A ten-step double-chin procedure under sedation, and manual liposuction combined with laser skin tightening.",
    "items": "Double-chin repositioning · Liposuction"
   },
   {
    "title": "Devices",
    "text": "Ultrasound, radiofrequency and laser devices for lifting, pigment, scars and hair removal.",
    "items": "Ultherapy Prime · Thermage FLX · Potenza · Finewave · Dermashine · Blue toning · Hyperbaric oxygen chamber"
   },
   {
    "title": "Injectables and threads",
    "text": "Skin boosters, fillers, toxin, fat-dissolving injections and thread lifting.",
    "items": "Rejuran · Juvelook · Re2O · Radiesse · SkinVive · Exosome · Restylane · Belotero · Juvederm · Neuramis · Coretox · Xeomin · V-OLET · Thread lift"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://vcps.kr",
  "website": "https://vcps.kr",
  "languages": [],
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "under-eye-fat-repositioning",
   "double-eyelid-incision",
   "double-eyelid-non-incision",
   "liposuction",
   "ultherapy",
   "thermage",
   "potenza",
   "rejuran",
   "juvelook",
   "skinvive",
   "exosome",
   "dermal-filler",
   "jaw-botox",
   "thread-lift",
   "double-chin-injection",
   "laser-hair-removal"
  ]
 },
 {
  "slug": "mod-dental",
  "name": "MODE Dental Clinic Gangnam",
  "koName": "모드치과의원 강남",
  "area": "gangnam",
  "areaLine": "Sinnonhyeon · Seocho-gu, Seoul",
  "field": "Cosmetic and general dentistry with a focus on laminate veneers; also whitening, orthodontics, implants, check-ups, cavity treatment and wisdom-tooth extraction.",
  "tagline": "A laminate-focused dental clinic near Sinnonhyeon, opened in October 2026.",
  "lead": "A dental clinic on the fifth floor of a building on Gangnam-daero that opened in October 2026. The clinic says it works by appointment only, shows a wax-up and mock-up of the planned shape before treatment, and goes ahead only once you have agreed.",
  "specialties": [
   "Laminate veneers",
   "Whitening",
   "Orthodontics",
   "Implants",
   "Check-ups",
   "Cavity treatment",
   "Wisdom teeth"
  ],
  "address": "5F, 475 Gangnam-daero, Seocho-gu, Seoul",
  "nearestStation": "Sinnonhyeon Station, exit 2",
  "hours": "Mon, Wed, Fri 10:00–19:00 · Tue, Thu 10:00–21:00 · Sat 10:00–14:00, no lunch break · Weekday lunch 13:00–14:30 · Closed Sun and public holidays",
  "facts": [
   {
    "label": "Lead dentist",
    "value": "Dr Park Jeong-ho"
   },
   {
    "label": "Late hours",
    "value": "Tue and Thu until 21:00"
   },
   {
    "label": "Booking",
    "value": "Appointment only"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/mod-dental-private-room.webp",
   "alt": "Private treatment room at MODE Dental Clinic Gangnam",
   "caption": "Private treatment room · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/mod-dental-treatment-area.webp",
    "alt": "Treatment area at MODE Dental Clinic Gangnam"
   },
   {
    "src": "/img/photo/partners/mod-dental-corridor.webp",
    "alt": "Glass corridor to the treatment rooms at MODE Dental Clinic Gangnam"
   }
  ],
  "doctors": [
   {
    "name": "Park Jeong-ho",
    "koName": "박정호",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Baek Jin-a",
    "koName": "백진아",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   }
  ],
  "treatments": [
   {
    "title": "Laminate veneers",
    "text": "Veneers planned with photo analysis, a wax-up and a mock-up before treatment, including re-treatment of older veneers.",
    "items": "Lithium disilicate · Porcelain · Resin hybrid · Zirconia"
   },
   {
    "title": "Whitening",
    "text": "The cause of discolouration and any existing crowns or fillings are checked first.",
    "items": "Whitening · Non-vital tooth whitening"
   },
   {
    "title": "Orthodontics",
    "text": "Fixed braces and clear aligners.",
    "items": "Metal · Ceramic · Self-ligating · Clear aligners"
   },
   {
    "title": "General dentistry",
    "text": "Routine and restorative care.",
    "items": "Check-ups · Cavity treatment · Implants · Wisdom-tooth extraction"
   }
  ],
  "steps": [
   {
    "title": "Consultation and diagnosis",
    "text": "Photos, examination and an explanation of what treatment is and is not needed."
   },
   {
    "title": "Preview",
    "text": "A wax-up and mock-up show the planned shape before any work starts."
   },
   {
    "title": "Treatment",
    "text": "Goes ahead once you have understood and agreed to the plan."
   },
   {
    "title": "Aftercare",
    "text": "Follow-up under the clinic's warranty programme."
   }
  ],
  "faq": [],
  "photoSource": "https://modedentalclinic.com/facilities/",
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "laminate-veneers",
   "teeth-whitening",
   "dental-implant"
  ],
  "website": "https://modedentalclinic.com/",
  "languages": [
   "Japanese"
  ],
  "category": "dental"
 },
 {
  "slug": "mind-dental-ansan",
  "name": "Mind Dental Clinic",
  "koName": "마인드치과의원",
  "area": "ansan",
  "areaLine": "Gojan-dong · Danwon-gu, Ansan, Gyeonggi",
  "field": "General and cosmetic dentistry: implants, laminate veneers, whitening, crowns, root canal, gum and jaw-joint treatment.",
  "tagline": "A multi-dentist practice in Ansan with implant, prosthodontic and endodontic dentists.",
  "lead": "A dental clinic in Ansan, open since 2018, a short walk from Jungang Station. The clinic lists seven dentists across implant, prosthetic and conservative care, and says the lead dentist plans and places implants himself. Open seven days.",
  "specialties": [
   "Implants",
   "Laminate veneers",
   "Whitening",
   "Crowns and bridges",
   "Root canal",
   "Gum treatment",
   "Jaw joint"
  ],
  "address": "4F, Central Tower, 72 Gojan-ro, Danwon-gu, Ansan, Gyeonggi-do",
  "nearestStation": "Jungang Station, exit 1 (Line 4 / Suin-Bundang Line) · about 500 m",
  "hours": "Mon–Thu 10:00–20:00 · Fri 10:00–18:00 · Sat, Sun and public holidays 10:00–16:00 · Lunch 13:00–14:00",
  "facts": [
   {
    "label": "Dentists",
    "value": "7 listed"
   },
   {
    "label": "Nearest station",
    "value": "Jungang, exit 1 · about 500 m"
   },
   {
    "label": "Weekends",
    "value": "Sat, Sun and holidays 10:00–16:00"
   },
   {
    "label": "Parking",
    "value": "Basement car park in the building"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/mind-dental-ansan-lobby.webp",
   "alt": "Reception and waiting area at Mind Dental Clinic, Ansan",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/mind-dental-ansan-room.webp",
    "alt": "Treatment chairs at Mind Dental Clinic, Ansan"
   },
   {
    "src": "/img/photo/partners/mind-dental-ansan-private-room.webp",
    "alt": "Private treatment room at Mind Dental Clinic, Ansan"
   }
  ],
  "doctors": [
   {
    "name": "Yang Jae-min",
    "koName": "양재민",
    "board": "Advanced general dentistry",
    "boardNote": "The site lists him as a Ministry of Health and Welfare certified specialist in advanced general dentistry (통합치의학)."
   },
   {
    "name": "Lee Dong-won",
    "koName": "이동원",
    "board": "Advanced general dentistry",
    "boardNote": "The site lists him as a Ministry of Health and Welfare certified specialist in advanced general dentistry (통합치의학)."
   },
   {
    "name": "Lee Jeong-hwa",
    "koName": "이정화",
    "board": "Conservative dentistry; advanced general dentistry",
    "boardNote": "The site lists Ministry of Health and Welfare certification in conservative dentistry and in advanced general dentistry."
   },
   {
    "name": "Oh Ju-hyeon",
    "koName": "오주현",
    "board": null
   },
   {
    "name": "Joo Seong-woo",
    "koName": "주성우",
    "board": "Prosthodontics; advanced general dentistry",
    "boardNote": "The site lists Ministry of Health and Welfare certification in prosthodontics and in advanced general dentistry."
   },
   {
    "name": "Lee Jun-seok",
    "koName": "이준석",
    "board": null
   },
   {
    "name": "Lim Sang-mi",
    "koName": "임상미",
    "board": "Advanced general dentistry"
   }
  ],
  "treatments": [
   {
    "title": "Implants",
    "text": "Implant placement, including guided surgery, bone grafting and sedation.",
    "items": "Same-day implant · Navigation implant · Bone graft · Full-arch implant vs denture · Sedation implant"
   },
   {
    "title": "Cosmetic dentistry",
    "text": "Veneers, reshaping, whitening and crowns.",
    "items": "No-prep laminate (Zero Lami) · Tooth reshaping · One-day whitening · Cosmetic crowns"
   },
   {
    "title": "General care",
    "text": "Treatment aimed at keeping natural teeth.",
    "items": "Cavity treatment · Root canal · Gum treatment · Jaw-joint therapy"
   }
  ],
  "steps": [],
  "faq": [],
  "photoSource": "https://minddental.co.kr/about-hospital/facilities/",
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "dental-implant",
   "laminate-veneers",
   "teeth-whitening"
  ],
  "website": "https://minddental.co.kr/",
  "languages": [],
  "category": "dental"
 },
 {
  "slug": "rare-derm",
  "name": "Rare Dermatology Clinic",
  "koName": "레어피부과의원",
  "area": "cheongdam",
  "areaLine": "Cheongdam · Gangnam-gu, Seoul",
  "field": "Non-surgical dermatology: lifting devices, skin boosters, injectables, thread lifts, body contouring and laser work.",
  "tagline": "Single-doctor dermatology with consultations in English.",
  "lead": "A dermatology clinic on the third floor of the Wolfgang Steakhouse building in Cheongdam, about five minutes on foot from Apgujeong Rodeo Station. The clinic says Dr Kim leads every first consultation in English and performs the treatments herself, except HydraFacial and medical facials.",
  "specialties": [
   "Lifting",
   "Skin boosters",
   "Botox",
   "Filler",
   "Thread lift",
   "Body contouring",
   "Laser"
  ],
  "address": "3F, 21 Seolleung-ro 152-gil, Gangnam-gu, Seoul",
  "nearestStation": "Apgujeong Rodeo Station, exit 4 (Suin-Bundang Line) · about 5 minutes on foot",
  "hours": "Mon–Fri 10:00–19:00 (lunch 13:00–14:00) · Sat 10:00–16:00",
  "facts": [
   {
    "label": "Doctor",
    "value": "Dr Dong Young Kim, dermatology board"
   },
   {
    "label": "Nearest station",
    "value": "Apgujeong Rodeo, exit 4 · 5 minutes"
   },
   {
    "label": "Language",
    "value": "Doctor consults in English"
   },
   {
    "label": "International patients",
    "value": "Registered with the Ministry of Health and Welfare to treat international patients"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/rare-derm-reception.webp",
   "alt": "Reception at Rare Dermatology Clinic, Cheongdam",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/rare-derm-room.webp",
    "alt": "Private treatment room at Rare Dermatology Clinic"
   },
   {
    "src": "/img/photo/partners/rare-derm-consultation.webp",
    "alt": "Consultation room at Rare Dermatology Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Dong Young Kim",
    "koName": "김동영",
    "board": "Dermatology",
    "boardNote": "A board-certified dermatologist, which is not a given in Korean aesthetic clinics — any licensed physician may perform these treatments regardless of their board. The site states she trained and holds a PhD in dermatology at Seoul National University."
   }
  ],
  "treatments": [
   {
    "title": "Lifting",
    "text": "Ultrasound and radiofrequency lifting, and thread lifts.",
    "items": "Ultherapy Prime · Thermage FLX · Sofwave · ONDA · Aptos thread lift"
   },
   {
    "title": "Skin boosters and injectables",
    "text": "Boosters, toxin and fillers.",
    "items": "HILO WAVE · Re2O (Elravie) · Juvelook · Rejuran · Anti-wrinkle injections · Dermal filler · Radiesse"
   },
   {
    "title": "Laser and RF",
    "text": "Tone, texture and resurfacing.",
    "items": "Potenza · PicoSure · Clarity II · CO2 laser"
   },
   {
    "title": "Body, skin care and regeneration",
    "text": "Body contouring, facials performed by skin therapists, and an exosome-based programme from your own blood.",
    "items": "ONDA Body · RareFit injection · HydraFacial · Medical facials · MCT MetaCell"
   }
  ],
  "steps": [
   {
    "title": "Consultation",
    "text": "Dr Kim discusses your concerns in English and examines your skin, with skin imaging."
   },
   {
    "title": "Practical details",
    "text": "A clinic coordinator then goes through the practical side of the plan."
   },
   {
    "title": "Treatment",
    "text": "Performed by Dr Kim, except HydraFacial and medical facials."
   },
   {
    "title": "Aftercare",
    "text": "Aftercare instructions by text or messenger; you can message the team after returning home."
   }
  ],
  "faq": [
   {
    "q": "Do I need to speak Korean?",
    "a": "No. The clinic says the dermatologist consults in English herself, and COMEDI arranges interpretation if you need it."
   },
   {
    "q": "Do I need to choose a treatment before the consultation?",
    "a": "No. The clinic says you can come with a concern and the doctor explains which options may suit you, including whether treatment is needed at all."
   }
  ],
  "photoSource": "https://raredermatology.com/",
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "sofwave",
   "onda",
   "thread-lift",
   "juvelook",
   "rejuran",
   "dermal-filler",
   "forehead-botox",
   "crows-feet-botox",
   "potenza",
   "exosome"
  ],
  "website": "https://raredermatology.com/",
  "languages": [
   "English"
  ],
  "category": "skin",
  "arranged": true
 },
 {
  "slug": "classone",
  "name": "Class One Clinic",
  "koName": "클래스원의원",
  "area": "gangnam",
  "areaLine": "Gangnam Station · Gangnam-gu, Seoul",
  "field": "Non-surgical aesthetic clinic: lifting devices, skin boosters, fillers and laser work, planned after a skin scan. No surgery.",
  "tagline": "A doctor-led skin clinic one minute from Gangnam Station exit 1, open seven days.",
  "lead": "An aesthetic clinic on the 10th floor of Mijin Plaza, the Starbucks building at Gangnam Station exit 1. The clinic says it scans the skin first and a doctor confirms every plan, and that its staff speak English, with help in several other languages.",
  "specialties": [
   "Lifting",
   "Skin boosters",
   "Filler",
   "Body lifting",
   "Pigment",
   "Hair removal"
  ],
  "address": "10F Mijin Plaza, 390 Gangnam-daero, Gangnam-gu, Seoul",
  "nearestStation": "Gangnam Station, exit 1 (Line 2) · 1 minute",
  "hours": "Mon–Fri 10:00–20:00 · Sat 10:00–17:00 · Sun 10:00–16:00 · no lunch break",
  "facts": [
   {
    "label": "Doctors",
    "value": "Six doctors, led by Dr Kim Jae-woo; Dr Hong Won-kyu is a board-certified dermatologist"
   },
   {
    "label": "Nearest station",
    "value": "Gangnam, exit 1 · 1 minute"
   },
   {
    "label": "Open",
    "value": "Seven days, no lunch break"
   },
   {
    "label": "International patients",
    "value": "Registered under Korean law to receive international patients"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/classone-reception.webp",
   "alt": "Class One Clinic reception desk",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/classone-lounge.webp",
    "alt": "Patient lounge at Class One Clinic"
   },
   {
    "src": "/img/photo/partners/classone-waiting-room.webp",
    "alt": "Private waiting room at Class One Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Kim Jae-woo",
    "koName": "김재우",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Hong Won-kyu",
    "koName": "홍원규",
    "board": "Dermatology",
    "boardNote": "The clinic's site lists him as a board-certified dermatologist."
   },
   {
    "name": "Son Seon-ryang",
    "koName": "손선량",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Han Ji Young",
    "koName": "한지영",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board. The site says she speaks English and Chinese."
   },
   {
    "name": "Choi Se-eun",
    "koName": "최세은",
    "board": "Family medicine",
    "boardNote": "The clinic's site lists her as a family medicine specialist."
   },
   {
    "name": "Yoon Hyun-jung",
    "koName": "윤현정",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   }
  ],
  "treatments": [
   {
    "title": "Lifting and firmness",
    "text": "Ultrasound, radiofrequency and microwave lifting for the face and body.",
    "items": "Ultherapy Prime · Thermage FLX · Onda · Oligio XM · XERF · Titanium · Shrink Universe · Volnewmer · Alltite"
   },
   {
    "title": "Skin boosters and filler",
    "text": "Boosters placed at different depths, plus filler and collagen stimulators.",
    "items": "Crêpe injection · Rejuran · Juvelook · SkinVive · Radiesse · Synerjet"
   },
   {
    "title": "Laser work",
    "text": "Pigment, texture and hair-removal lasers.",
    "items": "PicoHi · Pico Alex · Pastelle · Re:pot · V laser · Avio CO2 · Potenza · GentleMax Pro Plus"
   }
  ],
  "steps": [
   {
    "title": "Check in",
    "text": "At reception on the 10th floor."
   },
   {
    "title": "Skin scan",
    "text": "About three minutes, no needles."
   },
   {
    "title": "Talk to the doctor",
    "text": "Goals, budget and flight date; the doctor sets the plan from the scan."
   },
   {
    "title": "Treatment",
    "text": "Same day for some treatments, with numbing cream before lifting and injections."
   }
  ],
  "faq": [
   {
    "q": "What languages are spoken?",
    "a": "The clinic says its staff speak English, and that it also helps in Chinese, Japanese, Thai, Indonesian and Vietnamese."
   }
  ],
  "photoSource": "https://classoneclinicseoul.com/your-visit/",
  "treatmentSlugs": [
   "ultherapy",
   "thermage",
   "onda",
   "oligio",
   "xerf",
   "shurink",
   "potenza",
   "laser-hair-removal",
   "rejuran",
   "juvelook",
   "skinvive",
   "dermal-filler"
  ],
  "website": "https://classoneclinic.com",
  "languages": [
   "English",
   "Chinese",
   "Japanese",
   "Thai",
   "Indonesian",
   "Vietnamese"
  ],
  "category": "skin",
  "checked": "2026-12-09",
  "arranged": true
 },
 {
  "slug": "da-myeongdong",
  "name": "DA Clinic Myeongdong",
  "koName": "명동더그랜드롯데호텔디에이의원",
  "area": "myeongdong",
  "areaLine": "Myeongdong · Jung-gu, Seoul",
  "field": "Non-surgical aesthetic clinic: lifting devices, toxin and filler, laser, skin boosters and hair removal.",
  "tagline": "A skin clinic on the 8th floor of THE GRAND LOTTE SEOUL hotel.",
  "lead": "Inside the hotel on Eulji-ro, reached by the lobby lift; you do not need to be a hotel guest. The clinic says it explains what it recommends and why, and that it does not push for same-day payment.",
  "specialties": [
   "Lifting",
   "Botox",
   "Filler",
   "Skin boosters",
   "Pigment",
   "Redness",
   "Acne",
   "Hair removal"
  ],
  "address": "8F, THE GRAND LOTTE SEOUL, 30 Eulji-ro, Jung-gu, Seoul",
  "nearestStation": "Euljiro 1-ga Station, exit 5 or 6 (Line 2), 3 minutes · Myeongdong Station, exit 8 (Line 4), 5 minutes",
  "hours": "Mon–Fri 10:00–21:00 · Sat–Sun 10:00–19:00 · Public holidays 10:00–17:00",
  "facts": [
   {
    "label": "Location",
    "value": "8th floor, THE GRAND LOTTE SEOUL hotel"
   },
   {
    "label": "Nearest station",
    "value": "Euljiro 1-ga, exit 5 or 6 · 3 minutes"
   },
   {
    "label": "Weekends",
    "value": "Sat–Sun 10:00–19:00"
   },
   {
    "label": "Doctors",
    "value": "Five listed, led by Dr Kwon Si-jin"
   }
  ],
  "hero": null,
  "gallery": [],
  "doctors": [
   {
    "name": "Kwon Si-jin",
    "koName": "권시진",
    "photo": "/img/photo/partners/da-myeongdong-dr-kwon.webp",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Moon Ji-eun",
    "koName": "문지은",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Yoon Ju-hyeon",
    "koName": "윤주현",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Kim Beom-seok",
    "koName": "김범석",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   },
   {
    "name": "Kim Seong-min",
    "koName": "김성민",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   }
  ],
  "treatments": [
   {
    "title": "Lifting and firmness",
    "text": "Ultrasound and radiofrequency lifting, and thread lifting.",
    "items": "Ultherapy Prime · Sofwave · Shurink Universe · LinearZ · Thermage FLX · XERF · Density · InMode · Volnewmer · Onda · Titanium"
   },
   {
    "title": "Toxin and filler",
    "text": "Toxin for expression lines and the jaw, filler and collagen stimulators.",
    "items": "Botox · Filler · Juvelook Volume · Radiesse · Sculptra"
   },
   {
    "title": "Skin and laser",
    "text": "Pigment, redness, acne, pores and scars, tattoo and mole removal.",
    "items": "PicoSure Pro · PicoPlus · Clarity II · Derma V · Agnes · Potenza"
   },
   {
    "title": "Boosters and hair removal",
    "text": "Skin boosters, plus laser hair removal for men and women.",
    "items": "Rejuran · Juvelook Skin · Water Glow · Novastem · GentleMax Pro Plus"
   }
  ],
  "steps": [
   {
    "title": "Pre-arrival intake",
    "text": "Send your concerns and travel dates online; the clinic separates what can be done on the day from what is better left for a later visit."
   },
   {
    "title": "Skin check and consultation",
    "text": "The first visit includes about 30–40 minutes of skin analysis and one-to-one consultation."
   },
   {
    "title": "Plan around your departure",
    "text": "Treatments that need recovery are placed early in the trip, lighter ones later."
   },
   {
    "title": "Follow-up",
    "text": "A note the next day, and check-ins at 30 and 90 days."
   }
  ],
  "faq": [],
  "photoSource": "https://daclinicmd.com/en/about",
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "ultherapy",
   "sofwave",
   "shurink",
   "thermage",
   "xerf",
   "density",
   "onda",
   "thread-lift",
   "jaw-botox",
   "dermal-filler",
   "juvelook",
   "sculptra",
   "pico-toning",
   "potenza",
   "mole-removal",
   "rejuran",
   "water-glow-injection",
   "laser-hair-removal"
  ],
  "website": "https://daclinicmd.com/en",
  "languages": [],
  "category": "skin",
  "arranged": true
 },
 {
  "slug": "ceramic-dental",
  "name": "Ceramic Dental Clinic",
  "koName": "세라믹치과의원",
  "area": "gangnam",
  "areaLine": "Nonhyeon · Gangnam-gu, Seoul",
  "field": "Orthodontics (including clear aligners), laminate veneers, implants and gum treatment, general dentistry and jaw-joint care.",
  "tagline": "A dental clinic where each treating dentist is a board-certified specialist.",
  "lead": "A three-dentist clinic 30 m from Hakdong Station exit 9. The clinic says the dentist who examines you also treats you, and that each works in their own specialty: orthodontics, periodontics, and advanced general dentistry.",
  "specialties": [
   "Orthodontics",
   "Invisalign",
   "Lingual braces",
   "Laminate veneers",
   "Implants",
   "Gum treatment",
   "Teeth whitening",
   "Jaw joint"
  ],
  "address": "3F, K-Square Building, 207 Hakdong-ro, Gangnam-gu, Seoul",
  "nearestStation": "Hakdong Station, exit 9 (Line 7) · 30 m",
  "hours": "Mon, Wed, Fri 10:00–19:00 · Tue, Thu 10:00–21:00 · Sat 10:00–14:00 · Lunch 13:00–14:30 (none on Sat) · Closed Sun and public holidays",
  "facts": [
   {
    "label": "Dentists",
    "value": "Three, all board-certified specialists"
   },
   {
    "label": "Nearest station",
    "value": "Hakdong, exit 9 · 30 m"
   },
   {
    "label": "Late hours",
    "value": "Tue and Thu until 21:00"
   },
   {
    "label": "International patients",
    "value": "Registered foreign-patient facility (Ministry of Health and Welfare)"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/ceramic-dental-waiting.webp",
   "alt": "Waiting area at Ceramic Dental Clinic",
   "caption": "Waiting area · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/ceramic-dental-room.webp",
    "alt": "Corridor and treatment chairs at Ceramic Dental Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Sunmin Kim",
    "koName": "김선민",
    "photo": "/img/photo/partners/ceramic-dental-dr-kim.webp",
    "board": "Orthodontics",
    "boardNote": "The clinic's site states that Dr Kim is a board-certified orthodontist (Ministry of Health and Welfare). He trained at Tokyo Medical and Dental University and consults in Japanese."
   },
   {
    "name": "Ilsub Ahn",
    "koName": "안일섭",
    "board": "Periodontics; advanced general dentistry"
   },
   {
    "name": "Jaeyong Lee",
    "koName": "이재용",
    "board": "Advanced general dentistry",
    "boardNote": "The clinic's site states that Dr Lee is board-certified in advanced general dentistry (Ministry of Health and Welfare)."
   }
  ],
  "treatments": [
   {
    "title": "Orthodontics",
    "text": "Braces for adults, teens and children, including re-treatment after relapse.",
    "items": "Invisalign / clear aligners · Lingual and combination braces · Ceramic braces"
   },
   {
    "title": "Front teeth",
    "text": "Laminate veneers with no or minimal tooth reduction, crowns and whitening.",
    "items": "Laminate veneers (Ceranate) · Front-tooth crowns · Teeth whitening · Gummy-smile treatment"
   },
   {
    "title": "Implants and gums",
    "text": "Implants, bone grafting and sinus lift, gum grafting and periodontal treatment.",
    "items": "Implants · Bone graft · Sinus lift · Gum graft · Scaling"
   },
   {
    "title": "General and jaw joint",
    "text": "Cavities, inlays, crowns, root canals, wisdom teeth, TMJ and grinding.",
    "items": "Resin · Inlay · Crown · Root canal · TMJ · Botox for grinding"
   }
  ],
  "steps": [
   {
    "title": "Send photos first",
    "text": "Send photos and what you want to COMEDI by the form or WhatsApp. We get the clinic’s rough direction and timeline for you."
   },
   {
    "title": "Examination",
    "text": "Face and mouth photos, X-rays and an intraoral scan; an orthodontic consultation takes about an hour."
   },
   {
    "title": "Explanation the same day",
    "text": "Cause, method, duration, limits, alternatives and cost are explained on screen."
   },
   {
    "title": "Consultation only is fine",
    "text": "You do not have to start treatment on the first day."
   }
  ],
  "faq": [],
  "photoSource": "https://www.ceramicdental.co.kr/",
  "checked": "2026-12-09",
  "treatmentSlugs": [
   "invisalign",
   "laminate-veneers",
   "teeth-whitening",
   "dental-implant"
  ],
  "website": "https://www.ceramicdental.co.kr/",
  "languages": [
   "English",
   "Japanese"
  ],
  "category": "dental",
  "arranged": true
 },
 {
  "slug": "lineon",
  "name": "LINE ON Clinic",
  "koName": "라인온의원",
  "area": "gangnam",
  "areaLine": "Gangnam Station · Gangnam-gu, Seoul",
  "field": "Body and face contouring: liposuction, fat transfer, Renuvion, plus fillers, thread lifting and skin treatments.",
  "tagline": "Liposuction, fat transfer and contouring, 30 seconds from Gangnam Station exit 3.",
  "lead": "A contouring clinic on the 7th floor of the Krispy Kreme building at Gangnam Station exit 3, opened on 5 October 2026. The clinic says it is registered with Seoul to receive international patients, and that you can send photos before you travel to hear what is possible and plan the schedule.",
  "specialties": [
   "Liposuction",
   "Fat transfer",
   "Renuvion",
   "Filler",
   "Thread lifting",
   "Skin boosters"
  ],
  "address": "7F, 376 Gangnam-daero, Gangnam-gu, Seoul",
  "nearestStation": "Gangnam Station, exit 3 · 30 seconds on foot",
  "hours": "Mon–Wed 10:00–19:00 · Thu–Fri 10:00–21:00 · Sat 10:00–17:00 · Closed Sun",
  "facts": [
   {
    "label": "Doctor",
    "value": "Dr Oh Hae Seok, medical director"
   },
   {
    "label": "Nearest station",
    "value": "Gangnam, exit 3 · 30 seconds"
   },
   {
    "label": "Late opening",
    "value": "Thu–Fri until 21:00"
   },
   {
    "label": "International patients",
    "value": "Registered with Seoul (No. M-2026-01-08-709648)"
   }
  ],
  "hero": {
   "src": "/img/photo/partners/lineon-reception.webp",
   "alt": "LINE ON Clinic reception",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/lineon-lounge.webp",
    "alt": "Lounge at LINE ON Clinic"
   }
  ],
  "doctors": [
   {
    "name": "Oh Hae Seok",
    "koName": "오해석",
    "photo": "/img/photo/partners/lineon-dr-oh.webp",
    "board": null,
    "boardNote": "The clinic's site does not state a specialty board."
   }
  ],
  "treatments": [
   {
    "title": "Liposuction",
    "text": "Arms, abdomen, thighs, flanks and face.",
    "items": "Area liposuction · face liposuction · Heo-line-on"
   },
   {
    "title": "Fat transfer and Renuvion",
    "text": "Fat grafting to breast, hip and face; helium-plasma skin tightening alongside or on its own.",
    "items": "Breast fat graft · hip and hip-dip · face fat graft · Renuvion body · Renuvion face and neck"
   },
   {
    "title": "Face and skin",
    "text": "Filler, threads and skin treatments.",
    "items": "Face filler · LSCO · Radiesse · thread lifting · XERF · PRP · Rejuran · skin botox · Potenza"
   }
  ],
  "steps": [
   {
    "title": "Send photos first",
    "text": "Send photos and what you want to COMEDI by the form or WhatsApp. We get the clinic’s rough direction and timeline for you."
   },
   {
    "title": "Consultation and same-day surgery",
    "text": "Surgery is possible on the day of consultation; discharge is 2–3 hours after."
   },
   {
    "title": "Stitch removal",
    "text": "On day 7 or 14, depending on the procedure."
   },
   {
    "title": "Follow-up",
    "text": "Checks around 1, 2 and 3 months, fitted to your trips to Korea."
   }
  ],
  "faq": [],
  "photoSource": "https://lineonclinic.com",
  "treatmentSlugs": [
   "liposuction",
   "dermal-filler",
   "thread-lift",
   "xerf",
   "rejuran",
   "skin-botox",
   "potenza"
  ],
  "website": "https://lineonclinic.com",
  "languages": [],
  "category": "surgery",
  "checked": "2026-12-09",
  "arranged": true
 },
 {
  "slug": "hwajeopmong",
  "category": "korean",
  "languages": [
   "English"
  ],
  "website": "https://www.mongclinic.com",
  "name": "Hwajubmong Korean Medicine Clinic Incheon",
  "koName": "화접몽한의원 인천점",
  "area": "incheon",
  "areaLine": "Guwol-dong · Incheon",
  "field": "Guwoo-chim, a Korean medicine acupuncture treatment for flat warts on the face, neck and body.",
  "tagline": "Guwoo-chim Flat Wart Package in Incheon, Korea",
  "lead": "Have several small, flat bumps appeared on your face or neck? They may be flat warts. Guwoo-chim, a Korean medicine acupuncture treatment for flat warts, removes them one by one with a needle. The director first examines the bumps with a magnifying device, then decides with you which area to treat.",
  "specialties": [
   "Flat warts",
   "Guwoo-chim"
  ],
  "address": "Room 307, 3F, Link126, 126 Yesul-ro, Namdong-gu, Incheon 21574",
  "nearestStation": "Near Exit 6 of Culture & Arts Center Station, I125 (Incheon Subway Line 1)",
  "hours": "Mon–Wed and Fri 11:00–21:00 (lunch 13:00–14:30) · Sat and public holidays 10:00–17:00 · Closed Thu and Sun",
  "facts": [
   {
    "label": "Visit",
    "value": "About 1 hour, including preparation and numbing cream"
   },
   {
    "label": "English",
    "value": "Consult with the director in English; a translation device for anything difficult"
   },
   {
    "label": "Closed",
    "value": "Usually Thursdays and Sundays"
   },
   {
    "label": "International patients",
    "value": "Registered with Medical Korea"
   }
  ],
  "prices": [
   {
    "label": "Face",
    "price": "KRW 390,000",
    "note": "One visit, no limit on the number of flat warts"
   },
   {
    "label": "Neck",
    "price": "KRW 390,000",
    "note": "One visit, no limit on the number of flat warts"
   },
   {
    "label": "Face and neck together",
    "price": "KRW 780,000",
    "note": "One visit, no limit on the number of flat warts"
   },
   {
    "label": "Other areas, per flat wart under 0.3 cm",
    "price": "KRW 3,900"
   },
   {
    "label": "Other areas, per flat wart 0.3 cm to under 1 cm",
    "price": "KRW 7,800"
   },
   {
    "label": "Other areas, per flat wart 1 cm or larger",
    "price": "KRW 11,700"
   },
   {
    "label": "Consultation only, no treatment",
    "price": "KRW 20,000"
   }
  ],
  "priceNote": "Prices the clinic sent us in writing on 21 December 2026. The face and neck prices include the consultation, cleansing and numbing cream, the treatment, soothing care and a herbal ointment (Jaungo) to take home. For other areas, if the total is KRW 20,000 or more you pay only for the treatment; if it is less, a minimum charge of KRW 20,000 applies. Ask whether VAT applies when you book.",
  "hero": {
   "src": "/img/photo/partners/hwajeopmong-reception.webp",
   "alt": "Reception at Hwajubmong Korean Medicine Clinic Incheon",
   "caption": "Reception · photo from the clinic"
  },
  "gallery": [
   {
    "src": "/img/photo/partners/hwajeopmong-entrance.webp",
    "alt": "Entrance to Hwajubmong Korean Medicine Clinic Incheon"
   },
   {
    "src": "/img/photo/partners/hwajeopmong-consult-room.webp",
    "alt": "Consultation room at Hwajubmong Korean Medicine Clinic Incheon"
   },
   {
    "src": "/img/photo/partners/hwajeopmong-waiting.webp",
    "alt": "Waiting area at Hwajubmong Korean Medicine Clinic Incheon"
   }
  ],
  "doctors": [
   {
    "name": "Kim Tae-sang",
    "koName": "김태상",
    "photo": "/img/photo/partners/hwajeopmong-dr-kim.webp",
    "board": null,
    "boardNote": "A Korean Medicine doctor (한의사) and director of the Incheon clinic. This is a separate national licence from a Western medical doctor in Korea."
   }
  ],
  "treatments": [
   {
    "title": "Face",
    "text": "One visit, with no limit on the number of flat warts treated in that area.",
    "items": "Consultation with the director · Cleansing and numbing cream · Guwoo-chim treatment · Soothing care after treatment · Herbal ointment (Jaungo) to apply at home"
   },
   {
    "title": "Neck",
    "text": "One visit, with no limit on the number of flat warts treated in that area.",
    "items": "Consultation with the director · Cleansing and numbing cream · Guwoo-chim treatment · Soothing care after treatment · Herbal ointment (Jaungo) to apply at home"
   },
   {
    "title": "Other areas of the body",
    "text": "The price is per flat wart, based on its size.",
    "items": "Under 0.3 cm · 0.3 cm to under 1 cm · 1 cm or larger"
   }
  ],
  "steps": [
   {
    "title": "About 1 hour",
    "text": "Allow about 1 hour, including preparation and numbing cream."
   },
   {
    "title": "A private room",
    "text": "You will be treated in a private room."
   },
   {
    "title": "English with the director",
    "text": "You can consult with the director in English. The clinic uses a translation device for anything difficult."
   },
   {
    "title": "Only if it suits you",
    "text": "If the bumps are not flat warts, or the treatment is not suitable for you, the clinic may not treat them. If you have only a consultation and no treatment, a consultation fee applies."
   }
  ],
  "faq": [
   {
    "q": "When can I wash my face or shower after treatment?",
    "a": "You can wash your face and shower from the day of treatment. Wash gently without rubbing."
   },
   {
    "q": "What should I avoid after treatment?",
    "a": "For at least one week, avoid alcohol, oily foods, swimming, saunas, hot baths, heavy makeup and strong sunlight."
   },
   {
    "q": "How long do the scabs take to fall off?",
    "a": "Small scabs form and usually fall off in 1–2 weeks on the face, 2–3 weeks on the neck, and 3–4 weeks on the body, arms and legs. Do not pick them."
   },
   {
    "q": "When does skin colour return, and can it scar?",
    "a": "Skin color usually returns within 3 weeks on the face, 6 weeks on the neck and 20 weeks on the body, but it may take longer. Scars may remain. Marks on the body, arms and legs may last more than a year or may not fade completely."
   },
   {
    "q": "What side effects can happen?",
    "a": "Burning or itching may last up to 3 days. In rare cases, allergy, bleeding, pain, swelling, infection or worse inflammation may occur. If any of these happen, contact the clinic right away. If itching lasts more than 3 days, or you notice redness, inflammation or blisters, do not touch or scratch the area. Contact the clinic with a photo."
   },
   {
    "q": "Can flat warts come back?",
    "a": "Flat warts may come back. Results vary from person to person."
   },
   {
    "q": "How do I book?",
    "a": "The clinic is usually closed on Thursdays and Sundays. Send us your preferred date and the area you would like treated. We will check with the clinic and confirm your appointment."
   }
  ],
  "photoSource": "https://www.mongclinic.com/index.php/br/view/20/srchBr/7",
  "checked": "2026-12-22",
  "treatmentSlugs": []
 }
];

export const partnerBySlug = (slug: string) => PARTNERS.find((p) => p.slug === slug);
export const partnersFor = (treatment: string) => PARTNERS.filter((p) => p.treatmentSlugs.includes(treatment));
// 코메디 사이트에 병원 쪽(/clinics/<slug>)이 있는 곳. 나머지 협력 병원은 kbp+name 으로 코메디 방문 신청을 연다.
const ON_COMEDI = new Set(["aurora", "lunn", "clear-seoul-eye", "boncure", "lewell", "cell365well", "bona", "blanc", "jryn-eye"]);
// 문의는 병원으로 보내지 않고 전부 COMEDI 로 받는다(대표 결정 2026-12-09).
export const comediConsult = (slug: string, treatment?: string) =>
  ON_COMEDI.has(slug)
    ? `https://koreabeautyconsultant.com/connect?lang=en&clinic=${slug}${treatment ? `&treatment=${treatment}` : ""}&utm_source=kbeautyprice`
    : `https://koreabeautyconsultant.com/connect?lang=en&kbp=${slug}&name=${encodeURIComponent(partnerBySlug(slug)?.name ?? slug)}${treatment ? `&treatment=${treatment}` : ""}&utm_source=kbeautyprice`;
