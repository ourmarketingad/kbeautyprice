// 칼럼(가이드). 비용·견적을 다룬다. 의학적 효과·적합성 주장은 쓰지 않는다.
// 병원 이름, 환자 경험담, 지어낸 사례를 쓰지 않는다. 금액은 data/prices.json 에서만 가져온다.
export type GuideBlock = { h: string; p?: string[]; items?: string[] };
export type Guide = {
  slug: string;
  group: "Reading prices" | "Quotes" | "Published prices";
  title: string;
  /** 제목이 60자를 넘을 때 검색 결과에 쓰는 짧은 제목 */
  seoTitle?: string;
  answer: string;
  date: string;
  updated?: string;
  priceSlug?: string;
  blocks: GuideBlock[];
  faq: { q: string; a: string }[];
};

export const guides: Guide[] = [
  {
    slug: "why-same-treatment-different-price",
    group: "Reading prices",
    title: "Why does the same treatment cost so differently between Seoul clinics?",
    seoTitle: "Why one Seoul clinic costs more for the same treatment",
    answer:
      "Because a treatment name is not one fixed product. Device version, dose, who performs it and what the price includes all change the number, and clinics set non-insured prices themselves.",
    date: "2026-11-06",
    updated: "2026-12-04",
    blocks: [
      {
        h: "Same name, different thing",
        p: [
          "Two prices for a lifting device can cover different shot counts, different tips or an add-on such as anaesthetic cream. Compare the line items, not the name.",
          "Cosmetic treatments are generally not covered by Korean national health insurance, so each clinic sets its own price.",
        ],
      },
      {
        h: "What to compare",
        p: [
          "Ask for the product or device, the dose or shots, the number of sessions, and whether VAT, anaesthesia and follow-up are included. Two quotes can only be compared once these match.",
        ],
      },
      {
        h: "Where the gaps come from",
        items: [
          "Device or product generation: a newer device or a different brand of product is often priced separately.",
          "Dose: shots, cc or units. A lower price can simply mean a smaller amount.",
          "Who performs it: some clinics price differently when the doctor performs every step.",
          "What is bundled: anaesthetic cream, a skin booster or a follow-up visit may be included in one price and charged in another.",
          "Tax: some clinics show prices before 10% VAT, some after, and some do not say.",
          "Promotions: event prices run on their own calendar and can sit above or below the listed price.",
        ],
      },
      {
        h: "How to use a published range",
        p: [
          "A range tells you what is normal to see, not what you will pay. If a quote is far below the range, ask what is different: dose, device or conditions. If it is far above, ask what is added.",
          "Ranges on this site only appear when three or more clinics show the same item under the same conditions, so one unusual clinic does not set the range.",
        ],
      },
    ],
    faq: [
      {
        q: "Does a higher price mean a better result?",
        a: "Price alone does not tell you that. It reflects what is included and how the clinic sets its prices. A doctor can explain what is planned for you.",
      },
      {
        q: "Are prices in Korea set by the government?",
        a: "Not for most cosmetic treatments. They are non-insured, and each clinic sets its own price.",
      },
      {
        q: "Why do some clinics not show prices at all?",
        a: "Showing prices is each clinic's choice. Our ranges only use prices clinics show on their own websites, so they leave out clinics that quote only on request.",
      },
    ],
  },
  {
    slug: "is-the-lowest-price-the-final-price",
    group: "Reading prices",
    title: "Is the lowest price you see online the price you will pay?",
    answer:
      "Often not. A low advertised price may be a first-visit offer, a smaller dose or exclude VAT. Treat it as a starting point and ask for the total in writing.",
    date: "2026-11-06",
    updated: "2026-12-04",
    blocks: [
      {
        h: "Common reasons the number changes",
        p: [
          "First-visit or limited-time conditions, a smaller dose than you assumed, add-ons such as anaesthesia or sedation, and VAT shown separately.",
          "On this site, event prices are kept apart from listed prices, and first-visit trial prices are left out.",
        ],
      },
      {
        h: "One question that helps",
        p: [
          "Ask: what is the total I pay on the day, including VAT, for exactly this product and dose? Ask for the answer in writing before you book.",
        ],
      },
      {
        h: "Read the small print on the price line",
        items: [
          "\"From\" or \"starting at\": the lowest dose or smallest area.",
          "First visit only: the offer may not apply to a second session.",
          "Dates: event prices often end at the end of a month.",
          "Per session vs package: a package price divided by sessions is not the same as one session.",
          "VAT: a figure without 10% VAT will be higher at the desk.",
        ],
      },
      {
        h: "Compare like with like",
        p: [
          "Put two offers side by side only when product, dose and sessions match. If they do not match, ask each clinic to quote the same thing.",
          "Exchange rates also move. Prices here are in Korean won, with a rough US dollar figure; check the rate on the day you pay.",
        ],
      },
    ],
    faq: [
      {
        q: "Are event prices bad?",
        a: "Not in themselves. Check the dates, who qualifies and what is included, then compare them with the listed price.",
      },
      {
        q: "Can I ask a clinic to match another clinic's price?",
        a: "You can ask, but clinics set their own prices and do not have to. Asking what exactly the other price includes is often more useful.",
      },
      {
        q: "Is the price for foreign patients different?",
        a: "Some clinics show one price for everyone and some quote foreign patients separately. Ask for a written quote in Korean won.",
      },
    ],
  },
  {
    slug: "what-a-written-quote-should-include",
    group: "Quotes",
    title: "What should a written quote from a Korean clinic include?",
    answer:
      "At least the product or device, dose, sessions, who performs it, what is included, the total with VAT, how long the quote is valid and how refunds work.",
    date: "2026-11-06",
    updated: "2026-12-04",
    blocks: [
      {
        h: "A simple checklist",
        items: [
          "Treatment and product name",
          "Dose, shots or area",
          "Number of sessions",
          "Doctor or staff role",
          "Anaesthesia, medication and follow-up visits",
          "VAT",
          "Total amount and currency",
          "Valid until",
          "Refund and cancellation terms",
        ],
      },
      {
        h: "Why in writing",
        p: [
          "Messages and verbal explanations are easy to misread across languages. A written list lets you compare clinics and check what you are charged on the day.",
        ],
      },
      {
        h: "Red flags in a quote",
        items: [
          "Only a total, with no product name or dose.",
          "\"VAT separate\" without the VAT amount shown.",
          "No date the price is valid until.",
          "A package with no breakdown per session.",
          "No written refund or cancellation terms.",
        ],
      },
      {
        h: "How to ask for one",
        p: [
          "Tell the clinic the exact treatment, the dose you were told and your travel dates, and ask for the itemised total with VAT. Many clinics answer by message or email.",
          "Keep the quote and bring it on the day. If the plan changes at consultation, ask for a new written total before you pay.",
        ],
      },
    ],
    faq: [
      {
        q: "Will the price change after the consultation?",
        a: "It can. The doctor may suggest a different plan, so ask for the quote to be updated before you agree.",
      },
      {
        q: "Does a quote by message count as written?",
        a: "It is better than a verbal price. Save the message, and make sure it names the product, dose and total.",
      },
      {
        q: "Should the quote be in my language?",
        a: "If you can get one, yes. Otherwise ask for the key lines (product, dose, total, VAT) to be confirmed in English.",
      },
    ],
  },
  {
    slug: "questions-before-you-pay",
    group: "Quotes",
    title: "Six questions to ask before you pay at a clinic in Korea",
    answer:
      "Ask who performs the treatment, what exactly is used, what the total is, what is not included, what happens if you need a follow-up after you fly home, and how refunds work.",
    date: "2026-11-06",
    updated: "2026-12-04",
    blocks: [
      {
        h: "The six questions",
        items: [
          "Who performs it?",
          "Which product or device, and how much?",
          "What is the total including VAT?",
          "What costs extra?",
          "What happens if I need follow-up after I leave Korea?",
          "What is the refund policy if I cancel?",
        ],
      },
      {
        h: "If you do not get clear answers",
        p: [
          "You do not have to decide on the day. Ask for the details in writing and take the time you need.",
        ],
      },
      {
        h: "Why each question matters",
        p: [
          "Who performs it and which product is used are the main reasons prices differ. The total with VAT tells you what you will actually be charged. Extra costs (anaesthesia, medication, follow-up) are where final bills most often grow.",
          "Follow-up after you fly home matters because a second visit may not be possible. Ask what the clinic does by message and what would need an in-person visit.",
          "Refund terms protect you if your plans change. Ask before you pay a deposit, not after.",
        ],
      },
      {
        h: "Keep a record",
        items: [
          "Save the written quote and any messages.",
          "Ask for a receipt that lists each item.",
          "Note the date and the name of the person who explained the plan.",
        ],
      },
    ],
    faq: [
      {
        q: "Should I pay on the day of consultation?",
        a: "Only if you are ready. You can ask for a written quote and decide later.",
      },
      {
        q: "Is a deposit normal?",
        a: "Some clinics ask for one to hold a booking. Ask how much it is and whether it is refundable before you pay.",
      },
      {
        q: "Can I get a receipt in English?",
        a: "Ask the clinic. At minimum, the receipt should list each item and the total paid.",
      },
    ],
  },
  {
    slug: "ultherapy-vs-thermage-vs-shurink-cost",
    group: "Published prices",
    title: "Ultherapy vs Thermage vs Shurink: what each costs in Seoul, shot for shot",
    seoTitle: "Ultherapy vs Thermage vs Shurink cost in Seoul",
    answer:
      "At the same shot count, the Shurink prices Seoul clinics publish sit far below Ultherapy and Thermage, and Ultherapy and Thermage ranges overlap. A shot is a different unit on each device, so the table compares packages, not value per shot. Which device suits you is for a doctor to decide.",
    date: "2026-12-09",
    blocks: [
      {
        h: "Three devices, three different products",
        p: [
          "Ultherapy Prime (Merz) is a focused-ultrasound device with real-time imaging. Thermage FLX (Solta Medical) is a monopolar radiofrequency device. Shurink Universe (Classys, Korea) is a focused-ultrasound (HIFU) device. The prices below are for these named versions only; older versions and other brands are priced differently.",
          "A shot is not the same unit across devices: 300 Thermage shots and 300 Ultherapy shots deliver different energy to different depths. Compare like with like, and do not divide by shots to find the better deal.",
        ],
      },
      {
        h: "Why the price gap is not a quality ranking",
        p: [
          "Cosmetic treatments are not covered by Korean national health insurance, so each clinic sets its own price. We do not know each clinic's costs, and a lower price does not tell you how a treatment will go for you.",
          "What the data does show is that the gap between clinics is large for all three, so a written quote matters more than the device name.",
        ],
      },
      {
        h: "What to get in writing, whichever you choose",
        items: [
          "The exact device and version (for example, Ultherapy Prime rather than \"Ulthera\").",
          "Shots per area: face, under the chin, neck or around the eyes.",
          "Who performs it: ask whether a doctor performs the procedure.",
          "Anaesthetic cream or sedation, and whether it costs extra.",
          "Whether the total includes 10% VAT.",
          "If you are offered two devices in one session, the price of each one separately.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Thermage or Ultherapy cheaper in Seoul?",
        a: "At 300 and 600 shots, the ranges Seoul clinics publish for the two overlap, so one clinic's Thermage can cost less than another clinic's Ultherapy. See the table on this page for the current ranges and clinic counts.",
      },
      {
        q: "Can I compare the price per shot between devices?",
        a: "No. A shot is a different unit on each device, so a lower price per shot does not mean a better deal.",
      },
      {
        q: "Which one should I get?",
        a: "We publish prices, not treatment advice. Whether any of these suits you, and how many shots, is for a doctor to decide at consultation.",
      },
      {
        q: "Are event prices lower?",
        a: "Sometimes. We show event ranges separately on each treatment page, and only when at least three clinics show one for the same item.",
      },
    ],
  },
  {
    slug: "thermage-vs-oligio-vs-xerf-cost",
    group: "Published prices",
    title: "Thermage vs Oligio vs XERF: what each costs in Seoul, shot for shot",
    seoTitle: "Thermage vs Oligio vs XERF cost in Seoul",
    answer:
      "At 300 and 600 shots, Oligio has the lowest published range of the three in Seoul, and Thermage FLX has the widest range and the highest top price. A shot is a different unit on each device, so the table compares packages, not value per shot. Which device suits you is for a doctor to decide.",
    date: "2026-12-09",
    blocks: [
      {
        h: "What you are comparing",
        p: [
          "Thermage FLX (Solta Medical) is a monopolar radiofrequency device. Oligio (Wontech, Korea) is a Korean-made monopolar radiofrequency device. XERF is another lifting device Seoul clinics list next to them; ask the clinic which version and tip it uses.",
          "Prices here are for these names only. A newer or older version of the same device, or a different tip, is priced differently.",
        ],
      },
      {
        h: "Why a lower price is not a ranking",
        p: [
          "Cosmetic treatments are not covered by Korean national health insurance, so each clinic sets its own price. A lower published price tells you about the clinic's pricing, not about how a treatment will go for you.",
        ],
      },
      {
        h: "What to get in writing",
        items: [
          "The exact device name, version and tip.",
          "Shots per area: face, under the chin, neck or around the eyes.",
          "Who performs it: ask whether a doctor performs the procedure.",
          "Anaesthetic cream or other steps, and whether they cost extra.",
          "Whether the total includes 10% VAT.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Oligio cheaper than Thermage in Seoul?",
        a: "In the ranges Seoul clinics publish, yes at both 300 and 600 shots. Check the table on this page for the current numbers and how many clinics they come from.",
      },
      {
        q: "Can I compare the price per shot between these devices?",
        a: "No. A shot is a different unit on each device, so a lower price per shot does not mean a better deal.",
      },
      {
        q: "Which one should I get?",
        a: "We publish prices, not treatment advice. Whether any of these suits you, and how many shots, is for a doctor to decide at consultation.",
      },
    ],
  },
  {
    slug: "rejuran-vs-juvelook-vs-skinvive-cost",
    group: "Published prices",
    title: "Rejuran vs Juvelook vs Skinvive: what each costs in Seoul, cc for cc",
    seoTitle: "Rejuran vs Juvelook vs Skinvive cost in Seoul",
    answer:
      "At 2cc, the published Skinvive range in Seoul starts above Rejuran Healer and Juvelook Skin, but the ranges overlap, so one clinic's Skinvive can cost less than another clinic's Rejuran. They are different products, so the table compares price for the same amount, not value. Which one suits you is for a doctor to decide.",
    date: "2026-12-09",
    blocks: [
      {
        h: "Three different products",
        p: [
          "Rejuran Healer and Rejuran HB (PharmaResearch, Korea) are polynucleotide (PN) products. Juvelook (VAIM Global, Korea) combines PDLLA with hyaluronic acid. Skinvive (Allergan Aesthetics) is a hyaluronic acid product. They are injected for different purposes, so the same amount is not the same treatment.",
          "Prices are for the named product and amount only. Juvelook also comes as Juvelook Volume, which is priced separately on its treatment page.",
        ],
      },
      {
        h: "What can change the number",
        items: [
          "Amount: 1cc, 2cc or 4cc, and whether one or several syringes are used.",
          "Sessions: some plans are sold as a course of several sessions.",
          "How it is injected: by hand or with a device, which some clinics price differently.",
          "Anaesthetic cream, and whether it costs extra.",
          "VAT: some clinics include it and some do not say.",
        ],
      },
      {
        h: "What to get in writing",
        p: [
          "Ask for the product name, the amount in cc, the number of sessions and the total with VAT for each session.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Rejuran or Skinvive cheaper in Seoul?",
        a: "At 2cc, the Skinvive range Seoul clinics publish starts higher than Rejuran Healer, but the two ranges overlap. See the table on this page for current numbers and clinic counts.",
      },
      {
        q: "Is Rejuran HB the same as Rejuran Healer?",
        a: "No. They are different products in the Rejuran line and are priced separately. Ask the clinic which one is in your plan.",
      },
      {
        q: "Which one should I get?",
        a: "We publish prices, not treatment advice. Which product suits you, and how much, is for a doctor to decide at consultation.",
      },
    ],
  },
  {
    slug: "dermal-filler-korean-vs-imported-cost",
    group: "Published prices",
    title: "Korean-made vs imported hyaluronic filler: what 1cc costs in Seoul",
    seoTitle: "Korean vs imported filler price per cc in Seoul",
    answer:
      "In the prices Seoul clinics publish, the whole imported hyaluronic filler range for 1cc sits above the Korean-made range. Clinics usually name the brand in the quote, so ask which product and how many cc before comparing.",
    date: "2026-12-09",
    blocks: [
      {
        h: "What \"imported\" and \"Korean-made\" mean here",
        p: [
          "Seoul clinics often list filler in two groups: imported brands and Korean-made brands. We keep the two groups apart and do not split them further by brand, because too few clinics publish each brand on its own.",
          "Both groups are hyaluronic acid fillers. Other products, such as Sculptra or Juvelook Volume, work differently and have their own pages.",
        ],
      },
      {
        h: "What can change the number",
        items: [
          "Brand and product line: each brand has several products for different areas.",
          "Amount: the price here is per 1cc; a plan often uses more.",
          "Area: nose, lips, chin or under the eyes are often priced separately.",
          "Who injects it: ask whether a doctor performs the procedure.",
          "VAT and anaesthesia: check whether they are in the total.",
        ],
      },
      {
        h: "What to get in writing",
        p: [
          "Ask for the brand and product name, the cc for each area and the total with VAT. If a dissolving injection might be needed later, ask its price too.",
        ],
      },
    ],
    faq: [
      {
        q: "Why is imported filler more expensive in Korea?",
        a: "We can only show what clinics publish: in our data the imported 1cc range sits above the Korean-made one. Clinics set non-insured prices themselves, so ask each clinic for the brand and price in writing.",
      },
      {
        q: "Is the price per syringe or per cc?",
        a: "Our ranges are per 1cc. Some clinics sell by syringe, and syringe sizes differ, so check which one a quote uses.",
      },
      {
        q: "Which filler should I get?",
        a: "We publish prices, not treatment advice. The product and amount are for a doctor to decide at consultation.",
      },
    ],
  },
  {
    slug: "ultherapy-300-shots-published-prices",
    group: "Published prices",
    title: "Ultherapy Prime 300 shots: what Seoul clinics publish",
    answer:
      "See the range below, taken from prices clinics show on their own websites. Your price depends on the clinic and plan, so ask for a written quote.",
    date: "2026-11-06",
    updated: "2026-12-04",
    priceSlug: "ultherapy",
    blocks: [
      {
        h: "How to read this range",
        p: [
          "It uses each clinic's regular or pre-discount price for 300 shots. Some clinics state VAT separately and some do not say, so check this when you ask.",
          "Whether this treatment suits you is for a doctor to decide at consultation.",
        ],
      },
      {
        h: "What can change the number",
        items: [
          "Shot count: 300 shots is a common package, but clinics also sell other counts.",
          "Areas: face only, or face and neck, changes the plan.",
          "Who performs it: ask whether a doctor performs the procedure.",
          "Add-ons: anaesthetic cream or other steps may be priced separately.",
          "VAT: check whether the quote includes 10% VAT.",
        ],
      },
      {
        h: "Questions for the clinic",
        p: [
          "Ask how many shots are planned for which areas, which device is used, and the total with VAT. Ask for the answer in writing.",
        ],
      },
    ],
    faq: [
      {
        q: "Why show a range instead of one average?",
        a: "We checked a small number of clinics. A range is honest about that; an average would suggest more precision than we have.",
      },
      {
        q: "Is there an event price?",
        a: "We only show an event range when at least three clinics show one for the same item, so check the treatment page for the latest ranges.",
      },
    ],
  },
  {
    slug: "rejuran-healer-2cc-published-prices",
    group: "Published prices",
    title: "Rejuran Healer 2cc: what Seoul clinics publish",
    answer:
      "See the ranges below, taken from prices clinics show on their own websites, with listed and event prices kept apart. Your price depends on the clinic and plan.",
    date: "2026-11-06",
    updated: "2026-12-04",
    priceSlug: "rejuran",
    blocks: [
      {
        h: "How to read these ranges",
        p: [
          "Compare 2cc with 2cc. Some clinics also sell other doses or bundles, which we leave out here. Check VAT and whether anaesthetic cream or other steps are included.",
          "Whether this treatment suits you is for a doctor to decide at consultation.",
        ],
      },
      {
        h: "What can change the number",
        items: [
          "Dose: 2cc is compared here; other doses are priced differently.",
          "Bundles: some clinics sell it with another treatment in one price.",
          "Anaesthetic cream and other steps may be included or charged extra.",
          "VAT: some clinics include it and some do not say.",
        ],
      },
      {
        h: "Questions for the clinic",
        p: [
          "Ask the dose, how many sessions are planned and the total for each session with VAT. If an event price is offered, ask the dates and who qualifies.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the event price available to everyone?",
        a: "Not always. Events can be limited by date or by who qualifies, so ask the clinic.",
      },
      {
        q: "Why is the event range not always lower than the listed range?",
        a: "Event and listed prices can come from different clinics, and one clinic's event price can still be above another clinic's listed price. Compare the same clinic's two prices when you can.",
      },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
