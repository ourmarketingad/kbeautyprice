// 코메디(같은 회사) 협력 병원 — 케이뷰티프라이스 「입점 병원」 쪽의 원본.
// 원본은 comedi-care-renewal/data/clinics.ts(isPartner). 사진은 병원 공식 홈페이지 것(photoSource).
// [결정 2026-11-11 대표] 입점 병원 금액은 어디에도 싣지 않는다 — 시술 이름과 「상담 뒤 서면 견적」만.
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
};
export const PARTNERS: Partner[] = [
 {
  "slug": "aurora",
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
    "board": "Obstetrics and Gynecology",
    "boardNote": "In Korea, any licensed physician may perform cosmetic procedures regardless of their specialty board — the licence, not the board, sets the legal scope. Many established aesthetic clinics are run by doctors whose board is in another field. What matters for you is case volume in the specific procedure you want, so ask for that number rather than reading the board alone."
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
    "name": "Lim Tae-hyung",
    "koName": "임태형",
    "board": null,
    "boardNote": "Listed as the clinic’s director. We could not independently confirm the ophthalmology board certification or where the training was done, so we are not printing it as fact. Ask for it — eye surgery is the one field where a foreign patient can and should check the board."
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
    "name": "Song Jung-hyun",
    "koName": "송정현",
    "photo": "/img/photo/partners/boncure-dr-song.webp",
    "board": null,
    "boardNote": "A Korean Medicine doctor (한의사). This is a separate national licence from a Western medical doctor in Korea — six years of training, its own exam, its own scope. It is not a lesser version of an MD and it is not the same thing either. If you are coming for tinnitus or facial palsy, that distinction is the first thing to understand."
   },
   {
    "name": "Lee Jae-cheol",
    "koName": "이재철",
    "photo": "/img/photo/partners/boncure-dr-lee.webp",
    "board": null,
    "boardNote": "A Korean Medicine doctor. The clinic says he studied at Tianjin University of Traditional Chinese Medicine and consults in Korean, Chinese and English."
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
    "value": "Dr Lee Hyun-hee, family medicine board"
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
    "name": "Lee Hyun-hee",
    "koName": "이현희",
    "photo": "/img/photo/partners/lewell-dr-lee.webp",
    "board": "Family Medicine",
    "boardNote": "The clinic states a Family Medicine board from Severance Hospital. In Korea any licensed physician may perform aesthetic treatments regardless of board, so for device and injection work ask how often the doctor does the specific treatment you want."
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
    "name": "Lee Jae-jeong",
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
    "value": "Dr Hong Seo-young · Dr Oh Han-seul (anaesthesiology and pain medicine board)"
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
    "name": "Hong Seo-young",
    "koName": "홍서영",
    "photo": "/img/photo/partners/maison-piv-about-hong.webp",
    "board": null,
    "boardNote": "The profile the clinic published does not state a specialty board, so we have not printed one. The clinic lists conference lectures and hands-on teaching on thread lifting, skin boosters and energy devices, 2023–2026."
   },
   {
    "name": "Oh Han-seul",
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
 }
];

export const partnerBySlug = (slug: string) => PARTNERS.find((p) => p.slug === slug);
export const partnersFor = (treatment: string) => PARTNERS.filter((p) => p.treatmentSlugs.includes(treatment));
// 메종피브·바이탈은 코메디 병원 목록에 아직 없어(listed:false) 병원 외국인 사이트의 접수 쪽으로 보낸다.
export const comediConsult = (slug: string, treatment?: string, lang: "en" | "ja" | "zh-Hant" = "en") =>
  slug === "maison-piv" ? "https://cheongdamlift.com/book/?utm_source=kbeautyprice" :
  // 바이탈은 7개 언어 사이트라 보는 언어의 예약 화면으로 보낸다.
  slug === "vital" ? `https://vitalplasticsurgery.com/${lang === "ja" ? "ja" : lang === "zh-Hant" ? "zh-TW" : "en"}/consultation/booking?utm_source=kbeautyprice` :
  `https://koreabeautyconsultant.com/connect?lang=en&clinic=${slug}${treatment ? `&treatment=${treatment}` : ""}&utm_source=kbeautyprice`;
