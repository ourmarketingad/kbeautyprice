// 매거진 2묶음(2026-12-04): 르웰·메종피브·셀365웰 쪽으로 이어지는 질문 5개.
// 구글 추천어로 확인한 질문만 썼다. 시술 금액은 쓰지 않고 prices.json 에서 그린다.
// 체외충격파 평균은 심평원 비급여 공개(2026-09-03) 보도 2건, 허가번호는 식약처 의료기기안심책방에서 2026-12-04 직접 조회.
import type { Article, Source } from "./magazine";

const MFDS: Source = { label: "Ministry of Food and Drug Safety (Korea): medical device search", url: "https://emedi.mfds.go.kr/search/data/MNU20237" };
const LAW45: Source = { label: "의료법 제45조 (Medical Service Act, Article 45) · law.go.kr", url: "https://www.law.go.kr/법령/의료법/제45조" };
const LAW452: Source = { label: "의료법 제45조의2 (Article 45-2) · law.go.kr", url: "https://www.law.go.kr/법령/의료법/제45조의2" };
const LAW21: Source = { label: "의료법 제21조 (Article 21, access to records) · law.go.kr", url: "https://www.law.go.kr/법령/의료법/제21조" };
const NHI109: Source = { label: "국민건강보험법 제109조 (National Health Insurance Act, Article 109) · law.go.kr", url: "https://www.law.go.kr/법령/국민건강보험법/제109조" };
const HIRA: Source = { label: "Health Insurance Review and Assessment Service: fee information (Korean)", url: "https://www.hira.or.kr/main.do" };
const ASIAE: Source = { label: "Asia Economy, 3 September 2026: 2026 non-covered fee disclosure (Korean)", url: "https://view.asiae.co.kr/article/2026090313103994681" };
const MT: Source = { label: "Money Today, 3 September 2026: 2026 non-covered fee disclosure (Korean)", url: "https://www.mt.co.kr/thebio/2026/09/03/2026090310164244386" };
const SCITON: Source = { label: "Sciton: BBL HEROic and the history of pulsed light (manufacturer)", url: "https://sciton.com/bbl-hero/" };
const FENG: Source = { label: "Feng et al., 2023: picosecond laser for melasma, meta-analysis (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/36897459/" };

export const articles1204: Article[] = [
  // ───────────────────────── 1. BBL·IPL 견적
  {
    slug: "bbl-vs-ipl-korea-price-2026",
    date: "2026-12-04",
    treatments: ["bbl", "ipl"],
    partners: ["lewell"],
    field: "skin",
    sources: [SCITON, LAW45],
    text: {
      en: {
        title: "BBL vs IPL in Korea: how prices work",
        answer:
          "Compare a BBL quote and an IPL quote only when both name the machine, the area and the number of passes. BBL is the pulsed-light brand made by Sciton, while IPL is the general name for pulsed light, so “IPL” alone does not tell you which device you are paying for.",
        blocks: [
          {
            h: "Is BBL the same thing as IPL?",
            p: [
              "Both use pulses of light, not a laser beam. IPL stands for intense pulsed light and many makers sell such devices. BBL stands for BroadBand Light, and Sciton, which makes it, describes it as its own pulsed-light technology.",
              "Search results can confuse you here, because BBL is also short for Brazilian butt lift, which is surgery. Write “BBL light treatment, face” when you message a clinic.",
            ],
          },
          {
            h: "What should the quote say?",
            p: [
              "Ask for six lines: the device name and version, the area (full face, cheeks only, neck, hands), the number of passes or pulses, which filters are planned, the number of sessions, and whether VAT is included.",
              "One quote may cover the cheeks and another the full face and neck. Until the area matches, the lower total is not the lower price.",
            ],
          },
          {
            h: "Why can the price change after the consultation?",
            p: [
              "The doctor looks at the kind of pigment first. Sun spots, freckles, redness and melasma are planned differently, and some skin is not suited to pulsed light that day, for example when it is tanned.",
              "Ask what you would pay if the doctor advises a different treatment or no treatment, and whether the consultation has its own fee.",
            ],
          },
          {
            h: "What does Korean law say about posted prices?",
            p: [
              "Clinics must let patients easily see the fees for treatments that health insurance does not cover, and may not charge more than the amount posted (Medical Service Act, Article 45). Ask to see the posted price for the exact item on your quote.",
            ],
          },
        ],
        faq: [
          { q: "How much is BBL in Korea?", a: "We show a range only when at least three clinics list the same item, and BBL does not meet that yet. Ask for a written quote with the device, area, passes and VAT." },
          { q: "Is IPL cheaper than BBL in Korea?", a: "The names alone do not decide it. The machine, the area and the number of passes do, so compare quotes line by line." },
          { q: "How many BBL sessions will I need?", a: "The doctor decides after seeing your skin. Ask for the price of one session and the total for the plan, both in writing." },
        ],
      },
      ja: {
        title: "韓国のBBLとIPL（2026年）：料金の比べ方",
        answer:
          "BBLとIPLの見積もりは、機器名・範囲・照射回数（パス数）がそろって初めて比べられます。BBLはSciton社のパルス光のブランド名、IPLはパルス光全般の呼び名です。「IPL」とだけ書かれていると、どの機器の料金か分かりません。",
        blocks: [
          {
            h: "BBLとIPLは同じもの？",
            p: [
              "どちらもレーザー光線ではなく、光をパルス状に当てる施術です。IPLはIntense Pulsed Lightの略で、多くのメーカーが機器を出しています。BBLはBroadBand Lightの略で、製造元のScitonは自社のパルス光技術と説明しています。",
              "BBLは「ブラジリアン・バットリフト（お尻の手術）」の略でもあります。問い合わせでは「顔のBBL（光治療）」と書くと間違いがありません。",
            ],
          },
          {
            h: "見積もりに書いてもらうこと",
            p: [
              "機器名とバージョン、範囲（顔全体・頬だけ・首・手）、パス数またはショット数、使うフィルター、回数、VATの有無の6つです。",
              "一方は頬だけ、もう一方は顔全体と首ということもあります。範囲がそろうまで、合計が安いほうが割安とは言えません。",
            ],
          },
          {
            h: "カウンセリングの後に料金が変わる理由",
            p: [
              "医師はまず色素の種類を見ます。日光によるシミ、そばかす、赤み、肝斑では計画が違い、日焼けしているときなど、その日はパルス光が向かない肌もあります。",
              "別の施術をすすめられた場合や、施術をしない場合にいくらかかるか、カウンセリング料があるかも聞いておきましょう。",
            ],
          },
          {
            h: "掲示料金について韓国の法律は？",
            p: ["クリニックは健康保険がきかない施術の料金を患者が見やすいように示し、掲示した金額を超えて請求してはいけません（医療法第45条）。見積もりと同じ項目の掲示料金を見せてもらいましょう。"],
          },
        ],
        faq: [
          { q: "韓国のBBLはいくら？", a: "当サイトは同じ項目を3院以上が公開している場合だけ範囲を載せており、BBLはまだ条件を満たしていません。機器・範囲・パス数・VATを書いた見積もりをもらってください。" },
          { q: "IPLのほうがBBLより安い？", a: "名前だけでは決まりません。機器・範囲・パス数で変わるので、見積もりを1行ずつ比べてください。" },
          { q: "BBLは何回必要？", a: "肌を見てから医師が判断します。1回の料金と計画全体の合計を書面でもらいましょう。" },
        ],
      },
      "zh-Hant": {
        title: "韓國BBL與IPL（2026）：價格怎麼比",
        answer:
          "BBL與IPL的報價，要在儀器名稱、部位與照射次數（pass）都寫明時才能比較。BBL是Sciton公司的脈衝光品牌，IPL則是脈衝光的通稱，只寫「IPL」並不知道您付費的是哪一台儀器。",
        blocks: [
          {
            h: "BBL和IPL是同一種嗎？",
            p: [
              "兩者都使用脈衝光，而不是雷射光束。IPL是Intense Pulsed Light的縮寫，許多廠商都有這類儀器。BBL是BroadBand Light的縮寫，製造商Sciton稱它為自家的脈衝光技術。",
              "BBL也是「巴西提臀手術」的縮寫。傳訊息給診所時，請寫明「臉部BBL光療」。",
            ],
          },
          {
            h: "報價單要寫什麼？",
            p: [
              "請對方寫明六項：儀器名稱與版本、部位（全臉、僅雙頰、頸部、手部）、pass數或發數、預計使用的濾片、次數，以及是否含增值稅。",
              "有的報價只含雙頰，有的含全臉與頸部。部位不一致時，總額較低不代表比較便宜。",
            ],
          },
          {
            h: "為什麼諮詢後價格會變？",
            p: [
              "醫師會先看斑的種類。曬斑、雀斑、泛紅與肝斑的規劃不同，有些膚況當天不適合脈衝光，例如剛曬黑時。",
              "請先問清楚：若醫師建議改做其他療程或不做，費用是多少？諮詢是否另外收費？",
            ],
          },
          {
            h: "韓國法律對公告價格的規定",
            p: ["診所必須讓患者容易看到健保不給付項目的費用，且不得收取高於公告的金額（醫療法第45條）。請對方出示與報價相同項目的公告價格。"],
          },
        ],
        faq: [
          { q: "韓國BBL多少錢？", a: "本站只在至少3家診所公開同一項目時才列出範圍，BBL目前還不符合。請索取寫明儀器、部位、pass數與增值稅的書面報價。" },
          { q: "IPL比BBL便宜嗎？", a: "不能只看名稱。儀器、部位與pass數才是關鍵，請逐行比較報價。" },
          { q: "BBL需要做幾次？", a: "由醫師看過皮膚後判斷。請以書面取得單次價格與整體療程總額。" },
        ],
      },
      "zh-Hans": {
        title: "韩国BBL与IPL（2026）：价格怎么比",
        answer:
          "BBL和IPL的报价，要在仪器名称、部位和照射遍数（pass）都写明时才能比较。BBL是Sciton公司的脉冲光品牌，IPL是脉冲光的统称，只写“IPL”并不知道您付费的是哪台仪器。",
        blocks: [
          {
            h: "BBL和IPL是同一种吗？",
            p: [
              "两者都使用脉冲光，而不是激光束。IPL是Intense Pulsed Light的缩写，很多厂家都有这类仪器。BBL是BroadBand Light的缩写，制造商Sciton称它为自家的脉冲光技术。",
              "BBL也是“巴西提臀手术”的缩写。给诊所发消息时，请写明“面部BBL光疗”。",
            ],
          },
          {
            h: "报价单要写什么？",
            p: [
              "请对方写明六项：仪器名称与版本、部位（全脸、仅双颊、颈部、手部）、pass数或发数、计划使用的滤光片、次数，以及是否含增值税。",
              "有的报价只含双颊，有的含全脸和颈部。部位不一致时，总额较低不代表更便宜。",
            ],
          },
          {
            h: "为什么面诊后价格会变？",
            p: [
              "医生会先看色斑的种类。晒斑、雀斑、泛红和黄褐斑的方案不同，有些皮肤状态当天不适合脉冲光，例如刚晒黑时。",
              "请先问清楚：如果医生建议改做其他项目或不做，费用是多少？面诊是否另外收费？",
            ],
          },
          {
            h: "韩国法律对公示价格的规定",
            p: ["诊所必须让患者容易看到医保不报销项目的费用，且不得收取高于公示的金额（医疗法第45条）。请对方出示与报价相同项目的公示价格。"],
          },
        ],
        faq: [
          { q: "韩国BBL多少钱？", a: "本站只在至少3家诊所公开同一项目时才列出范围，BBL目前还不符合。请索取写明仪器、部位、pass数和增值税的书面报价。" },
          { q: "IPL比BBL便宜吗？", a: "不能只看名称。仪器、部位和pass数才是关键，请逐行比较报价。" },
          { q: "BBL需要做几次？", a: "由医生看过皮肤后判断。请以书面获取单次价格和整体疗程总额。" },
        ],
      },
    },
  },
  // ───────────────────────── 2. 레이저 토닝·피코 토닝
  {
    slug: "pico-laser-vs-laser-toning-korea-price-2026",
    date: "2026-12-04",
    treatments: ["pico-toning", "laser-toning"],
    partners: ["lewell", "lunn"],
    field: "skin",
    sources: [FENG, LAW45],
    text: {
      en: {
        title: "Pico laser vs laser toning: Korea prices",
        answer:
          "Pico toning and laser toning are priced per session, so compare the same machine, the same area and the same number of sessions. The published range for one pico toning session is shown below. “Pico laser” can also mean spot removal or a fractional mode, which clinics price separately.",
        blocks: [
          {
            h: "What is the difference on a price list?",
            p: [
              "Laser toning usually means a nanosecond Nd:YAG laser passed over the face at low energy. Pico toning uses a laser with much shorter pulses, measured in picoseconds. Clinics list them as two items even when the visit looks similar.",
              "Ask for the machine’s name. “Pico” is a type of laser, not one product.",
            ],
          },
          {
            h: "Which “pico laser” are you being quoted?",
            p: [
              "Korean menus use the word for at least three things: toning over the whole face, a spot treatment on single marks, and a fractional mode for texture. The recovery and the price basis differ, so ask which one the quote covers.",
              "For a spot treatment, ask whether the price is per spot, per size or per area.",
            ],
          },
          {
            h: "Single session or package?",
            p: [
              "Toning is often sold in packages. If you are in Korea for a week, ask how many sessions can really be done in that time and what happens to the sessions you do not use.",
              "Get the refund rule and the expiry date of the package in writing before you pay.",
            ],
          },
          {
            h: "Does pico cost more because it works better?",
            p: [
              "A higher price does not prove that. For melasma, a 2023 meta-analysis of six randomised trials found that results of picosecond laser varied widely between trials and depended on the wavelength used. Ask the doctor what your pigment is before you choose by name or by price.",
            ],
          },
        ],
        faq: [
          { q: "How much is pico laser in Korea?", a: "The published range for one session of pico toning is at the top of this page, with the number of clinics and the date we checked. Spot and fractional pico treatments are separate items." },
          { q: "Can I do several toning sessions in one trip?", a: "The doctor decides how far apart they should be. Ask before you buy a package, because unused sessions may not be refunded." },
          { q: "Is numbing cream included?", a: "It varies by clinic and by treatment. Ask for it as a line on the quote, with VAT." },
        ],
      },
      ja: {
        title: "韓国のピコレーザーとレーザートーニング（2026年）：料金の見方",
        answer:
          "ピコトーニングもレーザートーニングも1回ごとの料金なので、同じ機器・同じ範囲・同じ回数で比べます。ピコトーニング1回の公開料金の範囲は下にあります。「ピコレーザー」はシミ取りやフラクショナルを指すこともあり、その料金は別です。",
        blocks: [
          {
            h: "料金表での違いは？",
            p: [
              "レーザートーニングは、ふつうナノ秒のNd:YAGレーザーを低い出力で顔全体に当てる施術を指します。ピコトーニングは、ピコ秒というずっと短いパルスのレーザーを使います。似た施術に見えても、料金表では別の項目です。",
              "機器の名前を聞きましょう。「ピコ」はレーザーの種類で、1つの製品名ではありません。",
            ],
          },
          {
            h: "見積もりはどの「ピコレーザー」？",
            p: [
              "韓国のメニューでは、顔全体のトーニング、1点ずつのシミ取り（スポット）、肌質向けのフラクショナルの少なくとも3つに同じ言葉が使われます。経過も料金の単位も違うので、どれの見積もりか確認しましょう。",
              "スポットの場合は、1個いくらか、大きさ別か、範囲別かを聞きます。",
            ],
          },
          {
            h: "1回かパッケージか",
            p: [
              "トーニングは回数パックで売られることがよくあります。滞在が1週間なら、その間に実際に何回できるか、使わなかった分はどうなるかを聞きましょう。",
              "返金条件と有効期限は、支払う前に書面でもらいます。",
            ],
          },
          {
            h: "ピコが高いのは、よく効くから？",
            p: ["料金が高いことは証拠になりません。肝斑では、6つのランダム化試験をまとめた2023年のメタ分析で、ピコ秒レーザーの結果は試験ごとのばらつきが大きく、波長によっても違いました。名前や料金で選ぶ前に、自分の色素が何なのかを医師に聞きましょう。"],
          },
        ],
        faq: [
          { q: "韓国のピコレーザーはいくら？", a: "ピコトーニング1回の公開範囲は、このページの上に院数と確認日を付けて載せています。スポットやフラクショナルは別の項目です。" },
          { q: "1回の旅行で何回も受けられる？", a: "間隔は医師が決めます。使わなかった分が返金されないこともあるので、パックを買う前に聞きましょう。" },
          { q: "麻酔クリームは含まれる？", a: "クリニックと施術によります。VATとあわせて見積もりに書いてもらってください。" },
        ],
      },
      "zh-Hant": {
        title: "韓國皮秒雷射與雷射淨膚（2026）：價格怎麼看",
        answer:
          "皮秒淨膚與雷射淨膚都以單次計價，請以相同儀器、相同部位、相同次數比較。皮秒淨膚單次的公開價格範圍見下方。「皮秒雷射」也可能指點斑或點陣模式，診所會分開計價。",
        blocks: [
          {
            h: "價目表上有什麼不同？",
            p: [
              "雷射淨膚通常指以低能量、奈秒級的Nd:YAG雷射掃過全臉。皮秒淨膚則使用脈衝更短、以皮秒計算的雷射。即使過程看起來相似，價目表上仍是兩個項目。",
              "請問清楚儀器名稱。「皮秒」是雷射的類型，不是單一產品。",
            ],
          },
          {
            h: "報價的是哪一種「皮秒雷射」？",
            p: [
              "韓國診所的菜單至少把三種項目都叫皮秒：全臉淨膚、單點除斑，以及改善膚質的點陣模式。恢復情況與計價單位都不同，請確認報價是哪一種。",
              "若是單點除斑，請問是按顆數、按大小，還是按範圍計價。",
            ],
          },
          {
            h: "單次還是套組？",
            p: [
              "淨膚常以套組販售。若您只在韓國停留一週，請問這段時間實際能做幾次，沒用完的次數怎麼處理。",
              "付款前，請以書面取得退款規定與有效期限。",
            ],
          },
          {
            h: "皮秒比較貴，是因為效果比較好嗎？",
            p: ["價格高並不能證明這一點。以肝斑來說，2023年一篇統合六項隨機試驗的分析發現，皮秒雷射的結果在各試驗間差異很大，也會因波長而不同。在依名稱或價格選擇之前，請先問醫師您的斑是哪一種。"],
          },
        ],
        faq: [
          { q: "韓國皮秒雷射多少錢？", a: "皮秒淨膚單次的公開範圍在本頁上方，附家數與確認日期。點斑與點陣皮秒是另外的項目。" },
          { q: "一趟行程可以做好幾次嗎？", a: "間隔由醫師決定。沒用完的次數可能無法退款，購買套組前請先問清楚。" },
          { q: "含麻醉藥膏嗎？", a: "依診所與療程而異。請連同增值稅一起寫在報價上。" },
        ],
      },
      "zh-Hans": {
        title: "韩国皮秒激光与激光嫩肤（2026）：价格怎么看",
        answer:
          "皮秒嫩肤和激光嫩肤都按单次计价，请用相同仪器、相同部位、相同次数比较。皮秒嫩肤单次的公开价格范围见下方。“皮秒激光”也可能指点斑或点阵模式，诊所会分开计价。",
        blocks: [
          {
            h: "价目表上有什么不同？",
            p: [
              "激光嫩肤通常指以低能量、纳秒级的Nd:YAG激光扫过全脸。皮秒嫩肤则使用脉冲更短、以皮秒计算的激光。即使过程看起来相似，价目表上仍是两个项目。",
              "请问清楚仪器名称。“皮秒”是激光的类型，不是单一产品。",
            ],
          },
          {
            h: "报价的是哪一种“皮秒激光”？",
            p: [
              "韩国诊所的项目单至少把三种项目都叫皮秒：全脸嫩肤、单点祛斑，以及改善肤质的点阵模式。恢复情况和计价单位都不同，请确认报价是哪一种。",
              "如果是单点祛斑，请问是按颗数、按大小，还是按范围计价。",
            ],
          },
          {
            h: "单次还是套餐？",
            p: [
              "嫩肤常以套餐出售。如果您只在韩国停留一周，请问这段时间实际能做几次，没用完的次数怎么处理。",
              "付款前，请以书面获取退款规定和有效期限。",
            ],
          },
          {
            h: "皮秒更贵，是因为效果更好吗？",
            p: ["价格高并不能证明这一点。以黄褐斑为例，2023年一篇汇总六项随机试验的分析发现，皮秒激光的结果在各试验间差异很大，也会因波长而不同。在按名称或价格选择之前，请先问医生您的色斑是哪一种。"],
          },
        ],
        faq: [
          { q: "韩国皮秒激光多少钱？", a: "皮秒嫩肤单次的公开范围在本页上方，附家数和确认日期。点斑和点阵皮秒是另外的项目。" },
          { q: "一趟行程可以做好几次吗？", a: "间隔由医生决定。没用完的次数可能无法退款，购买套餐前请先问清楚。" },
          { q: "含麻醉膏吗？", a: "因诊所和项目而异。请连同增值税一起写在报价上。" },
        ],
      },
    },
  },
  // ───────────────────────── 3. 스컬트라·래디어스·엘란쎄
  {
    slug: "sculptra-radiesse-ellanse-korea-price-2026",
    date: "2026-12-04",
    treatments: ["sculptra", "juvelook"],
    partners: ["maison-piv"],
    field: "skin",
    sources: [MFDS, LAW45],
    text: {
      en: {
        title: "Sculptra, Radiesse, Ellansé: Korea prices",
        answer:
          "Collagen boosters are priced by the vial or syringe, so a quote needs the product name, the number of vials or syringes and the number of sessions. Sculptra, Radiesse and Ellansé are all licensed as medical devices in Korea, and you can look up each licence yourself.",
        blocks: [
          {
            h: "What unit is each product priced in?",
            p: [
              "Sculptra comes as a powder in a vial and is mixed with liquid before injection. Ellansé and Radiesse come ready in syringes. A price per vial and a price per syringe cannot be compared directly, and neither can a price per session when the amount is not written.",
              "With powders, ask how many vials are opened for you and how much liquid is added. A larger volume after mixing does not mean more product.",
            ],
          },
          {
            h: "Are they licensed in Korea?",
            p: [
              "Yes. We searched the Ministry of Food and Drug Safety’s device database on 4 December 2026 and these were active: Sculptra, licence 수허10-1161 (Galderma Korea); Ellansé, 수허12-1371 and 수허12-1372 (Sinclair Korea); Radiesse, 수허17-91 and 수허10-1238 (Merz Asia Pacific). Searching the English product names worked; Korean spellings often returned nothing.",
              "Korean-made products have their own licences, for example Juvelook 제허17-972 (Vaim). It is a different product, so do not accept its price as the price of Sculptra.",
            ],
          },
          {
            h: "How do you check the product on the day?",
            p: [
              "Ask to see the sealed box, read the product name and expiry date, and ask for the licence number and lot number to be written in your record.",
              "Keep a photo of the label. A doctor at home will ask what was injected if you have a question months later.",
            ],
          },
          {
            h: "What else belongs on the quote?",
            p: [
              "Numbing, an ultrasound check if the clinic uses one, the follow-up visit, and VAT. Ask also whether a second session is part of the plan and whether its price is fixed now.",
              "These products cannot be dissolved the way hyaluronic acid filler can, so ask who sees you if a lump appears after you fly home.",
            ],
          },
        ],
        faq: [
          { q: "How much is Sculptra in Korea?", a: "We show a range only when at least three clinics list the same item, and Sculptra does not meet that yet. Ask for the price per vial, the number of vials and VAT in writing." },
          { q: "Is Juvelook the Korean version of Sculptra?", a: "No. It is a separate Korean product with its own licence. Prices and session plans for one do not apply to the other." },
          { q: "Can I check a Korean licence number myself?", a: "Yes. Enter the English product name in the Ministry of Food and Drug Safety device search linked below. The page is in Korean; 정상 means the licence is active." },
        ],
      },
      ja: {
        title: "韓国のスカルプトラ・レディエッセ・エランセ（2026年）：料金の比べ方",
        answer:
          "コラーゲンブースターはバイアル（瓶）またはシリンジ単位の料金です。見積もりには製品名、本数、回数が必要です。スカルプトラ・レディエッセ・エランセはいずれも韓国で医療機器として許可されており、許可番号は自分で調べられます。",
        blocks: [
          {
            h: "製品ごとの料金の単位",
            p: [
              "スカルプトラは瓶入りの粉末で、注入前に液体と混ぜます。エランセとレディエッセはシリンジに入った状態で届きます。瓶1本の料金とシリンジ1本の料金はそのまま比べられず、量が書かれていない「1回いくら」も比べられません。",
              "粉末の製品では、自分のために何本開けるか、液体をどれだけ加えるかを聞きましょう。混ぜた後の量が多くても、製品が多いとは限りません。",
            ],
          },
          {
            h: "韓国で許可されている？",
            p: [
              "はい。2026年12月4日に食品医薬品安全処の医療機器検索で調べ、次の許可が有効でした。スカルプトラ 수허10-1161（ガルデルマコリア）、エランセ 수허12-1371・수허12-1372（シンクレアコリア）、レディエッセ 수허17-91・수허10-1238（メルツ）。検索は英語の製品名が確実で、韓国語表記では出ないことがありました。",
              "韓国製の製品には別の許可があります。例えばジュベルックは 제허17-972（VAIM）です。別の製品なので、その料金をスカルプトラの料金として受け取らないでください。",
            ],
          },
          {
            h: "当日に製品を確認するには",
            p: [
              "未開封の箱を見せてもらい、製品名と使用期限を読み、許可番号とロット番号を記録に残してもらいます。",
              "ラベルの写真を保存しましょう。数か月後に気になることが出たとき、日本の医師は何を注入したかを聞きます。",
            ],
          },
          {
            h: "ほかに見積もりに入れること",
            p: [
              "麻酔、超音波の確認（行う場合）、再診、VATです。2回目が計画に入っているか、その料金が今決まるかも聞きましょう。",
              "これらの製品はヒアルロン酸のように溶かせません。帰国後にしこりが出たら誰が診るのかを聞いておきます。",
            ],
          },
        ],
        faq: [
          { q: "韓国のスカルプトラはいくら？", a: "当サイトは同じ項目を3院以上が公開している場合だけ範囲を載せており、スカルプトラはまだ条件を満たしていません。1本の料金、本数、VATを書面でもらってください。" },
          { q: "ジュベルックは韓国版スカルプトラ？", a: "違います。別の許可を持つ韓国の製品です。料金も回数の計画もそのまま当てはまりません。" },
          { q: "許可番号は自分で調べられる？", a: "はい。下のリンクの医療機器検索に英語の製品名を入れます。画面は韓国語で、「정상」は有効という意味です。" },
        ],
      },
      "zh-Hant": {
        title: "韓國Sculptra、Radiesse、Ellansé（2026）：價格怎麼比",
        answer:
          "膠原增生劑以瓶或支計價，報價必須寫明產品名稱、瓶數或支數，以及次數。Sculptra、Radiesse與Ellansé在韓國都有醫療器材許可，您可以自行查詢許可證號。",
        blocks: [
          {
            h: "各產品以什麼單位計價？",
            p: [
              "Sculptra是瓶裝粉末，注射前要與液體混合。Ellansé與Radiesse則是預充填的針劑。每瓶價格與每支價格不能直接比較，沒有寫明用量的「單次價格」也不能比較。",
              "若是粉末產品，請問會為您開幾瓶、加多少液體。混合後的容量較大，不代表產品用得較多。",
            ],
          },
          {
            h: "在韓國有許可嗎？",
            p: [
              "有。我們於2026年12月4日查詢韓國食品醫藥品安全處的醫療器材資料庫，以下許可為有效：Sculptra 수허10-1161（Galderma Korea）、Ellansé 수허12-1371與수허12-1372（Sinclair Korea）、Radiesse 수허17-91與수허10-1238（Merz Asia Pacific）。用英文產品名查詢較準，韓文拼法常查不到。",
              "韓國製產品有各自的許可，例如Juvelook為제허17-972（Vaim）。它是不同的產品，請不要把它的價格當成Sculptra的價格。",
            ],
          },
          {
            h: "當天如何確認產品？",
            p: [
              "請對方出示未拆封的盒子，確認產品名稱與有效期限，並要求把許可證號與批號寫入病歷。",
              "請保留標籤照片。幾個月後若有疑問，您當地的醫師會問當時注射了什麼。",
            ],
          },
          {
            h: "報價還要包含什麼？",
            p: [
              "麻醉、超音波檢查（若診所有使用）、回診與增值稅。也請問計畫是否包含第二次，以及第二次的價格是否現在就能確定。",
              "這些產品不像玻尿酸可以溶解，請先問清楚：回國後若出現硬塊，由誰看診？",
            ],
          },
        ],
        faq: [
          { q: "韓國Sculptra多少錢？", a: "本站只在至少3家診所公開同一項目時才列出範圍，Sculptra目前還不符合。請以書面取得每瓶價格、瓶數與增值稅。" },
          { q: "Juvelook是韓國版Sculptra嗎？", a: "不是。它是另有許可的韓國產品，價格與療程次數不能互相套用。" },
          { q: "可以自己查韓國許可證號嗎？", a: "可以。在下方連結的醫療器材查詢輸入英文產品名。頁面為韓文，「정상」表示許可有效。" },
        ],
      },
      "zh-Hans": {
        title: "韩国Sculptra、Radiesse、Ellansé（2026）：价格怎么比",
        answer:
          "胶原刺激剂按瓶或支计价，报价必须写明产品名称、瓶数或支数，以及次数。Sculptra、Radiesse和Ellansé在韩国都有医疗器械许可，您可以自行查询许可证号。",
        blocks: [
          {
            h: "各产品以什么单位计价？",
            p: [
              "Sculptra是瓶装粉末，注射前要与液体混合。Ellansé和Radiesse则是预充式针剂。每瓶价格和每支价格不能直接比较，没有写明用量的“单次价格”也不能比较。",
              "如果是粉末产品，请问会为您开几瓶、加多少液体。混合后的容量更大，不代表产品用得更多。",
            ],
          },
          {
            h: "在韩国有许可吗？",
            p: [
              "有。我们于2026年12月4日查询韩国食品药品安全处的医疗器械数据库，以下许可为有效：Sculptra 수허10-1161（Galderma Korea）、Ellansé 수허12-1371和수허12-1372（Sinclair Korea）、Radiesse 수허17-91和수허10-1238（Merz Asia Pacific）。用英文产品名查询更准，韩文拼法常查不到。",
              "韩国制产品有各自的许可，例如Juvelook为제허17-972（Vaim）。它是不同的产品，请不要把它的价格当成Sculptra的价格。",
            ],
          },
          {
            h: "当天如何确认产品？",
            p: [
              "请对方出示未拆封的盒子，确认产品名称和有效期，并要求把许可证号和批号写入病历。",
              "请保留标签照片。几个月后如有疑问，您当地的医生会问当时注射了什么。",
            ],
          },
          {
            h: "报价还要包含什么？",
            p: [
              "麻醉、超声检查（如诊所使用）、复诊和增值税。也请问方案是否包含第二次，以及第二次的价格是否现在就能确定。",
              "这些产品不像玻尿酸可以溶解，请先问清楚：回国后如果出现硬块，由谁看诊？",
            ],
          },
        ],
        faq: [
          { q: "韩国Sculptra多少钱？", a: "本站只在至少3家诊所公开同一项目时才列出范围，Sculptra目前还不符合。请以书面获取每瓶价格、瓶数和增值税。" },
          { q: "Juvelook是韩国版Sculptra吗？", a: "不是。它是另有许可的韩国产品，价格和疗程次数不能互相套用。" },
          { q: "可以自己查韩国许可证号吗？", a: "可以。在下方链接的医疗器械查询中输入英文产品名。页面为韩文，“정상”表示许可有效。" },
        ],
      },
    },
  },
  // ───────────────────────── 4. 보험 없이 MRI·엑스레이
  {
    slug: "mri-x-ray-cost-korea-without-insurance-2026",
    date: "2026-12-04",
    treatments: [],
    partners: ["cell365well"],
    sources: [NHI109, LAW45, LAW452, LAW21, HIRA],
    text: {
      en: {
        title: "MRI cost in Korea without insurance (2026)",
        answer:
          "Without Korean National Health Insurance you pay the hospital’s own price for a scan, and it differs from place to place. Ask for the total in writing for one body part, with or without contrast, including the doctor’s visit, the reading and a copy of the images. Here is what to put in the request.",
        blocks: [
          {
            h: "Who pays the insured price?",
            p: [
              "People enrolled in Korea’s National Health Insurance, including many foreign residents, pay part of the bill for covered tests. The law sets out which foreign residents are enrolled (National Health Insurance Act, Article 109). A visitor on a short trip is normally not enrolled, so prices you hear from Korean patients are often not the price you will be given.",
              "Say it in your first message: “I am a visitor and I have no Korean health insurance. Please quote the full price.”",
            ],
          },
          {
            h: "What changes the price of an MRI?",
            p: [
              "The body part and how many parts (one knee or both, the neck or the whole spine), whether contrast dye is used, and whether the reading by a radiologist is included. Sedation for people who cannot stay still in the scanner is extra where it is offered.",
              "An X-ray is simpler, but ask how many views are planned and whether both sides are taken for comparison.",
            ],
          },
          {
            h: "Do you need the scan at all?",
            p: [
              "Often the examination comes first. Many joint and back problems are assessed by history, a physical examination and an X-ray before anyone decides on an MRI. Booking a scan on your own can mean paying for the wrong body part.",
              "If you already have images, bring the files as well as the report. The clinic listed below examines joints and spine; ask whether it scans on site or refers you elsewhere.",
            ],
          },
          {
            h: "Can you look up a hospital’s price first?",
            p: [
              "Korean clinics and hospitals must make the fees for services not covered by insurance easy to see, and may not charge more than they post (Medical Service Act, Article 45). They also report such fees to the Ministry of Health and Welfare, which discloses them (Article 45-2). The public search is on the Health Insurance Review and Assessment Service site, in Korean.",
              "Those posted fees are for non-covered items. For a test that insurance covers, a visitor’s price may not appear there, so a written quote matters more.",
            ],
          },
          {
            h: "What should you take home?",
            p: [
              "Ask for the image files, the written reading and the itemised receipt. You have the right to ask for copies of your own records (Medical Service Act, Article 21). Ask about the copy fee, and whether the reading can be issued in English, before the scan.",
            ],
          },
        ],
        faq: [
          { q: "How much is an MRI in Korea without insurance?", a: "We have not confirmed a reliable public range for visitors, so we do not print one. Ask two or three hospitals for the same body part, with or without contrast, reading and image copy included." },
          { q: "Can a tourist get an MRI in Korea?", a: "Yes, if a doctor orders it and the hospital accepts you. Bring your passport and your symptoms in writing, and ask about the waiting time for the scan and for the reading." },
          { q: "Will my travel insurance pay?", a: "Check with your insurer before the scan. Many ask for an itemised receipt and a doctor’s note, so request both while you are still at the hospital." },
        ],
      },
      ja: {
        title: "韓国でMRI・レントゲン（2026年）：保険なしの費用の聞き方",
        answer:
          "韓国の国民健康保険に入っていない場合、検査は病院が決めた料金を全額払い、病院によって金額が違います。体の部位1か所、造影剤の有無、診察、読影、画像のコピーまで含めた合計を書面でもらいましょう。依頼に書くことを下にまとめました。",
        blocks: [
          {
            h: "保険の料金で受けられるのは誰？",
            p: [
              "韓国の国民健康保険に加入している人（多くの在留外国人を含む）は、対象の検査費用の一部だけを払います。どの在留外国人が加入するかは法律で決まっています（国民健康保険法第109条）。短期の旅行者はふつう加入していないので、韓国の患者が話す金額はあなたの料金とは違うことが多いです。",
              "最初の連絡で「旅行者で、韓国の健康保険はありません。全額の料金を教えてください」と伝えましょう。",
            ],
          },
          {
            h: "MRIの料金は何で変わる？",
            p: [
              "部位と数（片膝か両膝か、首だけか脊椎全体か）、造影剤を使うか、放射線科医の読影が含まれるかで変わります。検査中じっとしているのが難しい人の鎮静は、行っている病院でも別料金です。",
              "レントゲンはもっと単純ですが、何方向撮るか、比較のため左右とも撮るかを聞きましょう。",
            ],
          },
          {
            h: "そもそも検査は必要？",
            p: [
              "多くの場合、診察が先です。関節や腰の悩みは、問診・触診・レントゲンで確認してからMRIを決めることがよくあります。自分で検査だけ予約すると、違う部位に払うことになりかねません。",
              "すでに画像があれば、報告書だけでなく画像ファイルも持って行きましょう。下のクリニックは関節と脊椎を診察します。院内で撮るのか、ほかの施設に紹介するのかを聞いてください。",
            ],
          },
          {
            h: "病院の料金を先に調べられる？",
            p: [
              "韓国の医療機関は、保険がきかない項目の料金を見やすく示し、掲示額を超えて請求してはいけません（医療法第45条）。料金は保健福祉部に報告され、公開されます（第45条の2）。検索は健康保険審査評価院のサイト（韓国語）でできます。",
              "公開されるのは保険対象外の項目です。保険対象の検査では旅行者の料金が載っていないことがあるため、書面の見積もりがより大切です。",
            ],
          },
          {
            h: "持ち帰るもの",
            p: ["画像ファイル、読影報告書、明細付きの領収書をもらいましょう。自分の診療記録のコピーを求める権利があります（医療法第21条）。コピー代と、英語の報告書が出せるかは、検査の前に確認します。"],
          },
        ],
        faq: [
          { q: "保険なしだと韓国のMRIはいくら？", a: "旅行者向けの確かな公開範囲を確認できていないため、金額は載せていません。同じ部位・造影剤の有無・読影・画像コピーをそろえて、2～3か所に見積もりを頼みましょう。" },
          { q: "観光客でもMRIを受けられる？", a: "医師が必要と判断し、病院が受け入れれば受けられます。パスポートと症状を書いたメモを持ち、撮影と読影の待ち時間を聞きましょう。" },
          { q: "海外旅行保険は使える？", a: "検査の前に保険会社に確認してください。明細付きの領収書と医師の書類を求められることが多いので、病院にいる間にもらいましょう。" },
        ],
      },
      "zh-Hant": {
        title: "在韓國做MRI與X光（2026）：沒有保險怎麼問價格",
        answer:
          "沒有韓國國民健康保險時，檢查費用由您全額支付，價格由各醫院自訂，各家不同。請以書面索取單一部位的總額，寫明是否使用顯影劑，並包含看診、判讀與影像拷貝。以下是詢價時該寫的內容。",
        blocks: [
          {
            h: "誰能以保險價格檢查？",
            p: [
              "加入韓國國民健康保險的人（包括許多在韓居留的外國人），對給付的檢查只需負擔部分費用。哪些居留外國人要加入由法律規定（國民健康保險法第109條）。短期旅客通常未加入，因此韓國患者說的價格往往不是您會拿到的價格。",
              "第一則訊息就寫清楚：「我是旅客，沒有韓國健康保險，請提供全額價格。」",
            ],
          },
          {
            h: "MRI的價格受什麼影響？",
            p: [
              "部位與數量（單膝或雙膝、頸椎或整段脊椎）、是否使用顯影劑、是否包含放射科醫師判讀。無法在機器內保持不動的人若需要鎮靜，提供此服務的醫院也會另外收費。",
              "X光較單純，但請問會拍幾個角度，是否兩側都拍以便比較。",
            ],
          },
          {
            h: "真的需要做檢查嗎？",
            p: [
              "通常先看診。許多關節與腰背問題，會先以問診、理學檢查與X光評估，再決定是否需要MRI。自行預約檢查，可能會為錯誤的部位付費。",
              "若已有影像，請同時攜帶影像檔與報告。下方列出的診所看關節與脊椎；請詢問是在院內拍攝還是轉介到其他機構。",
            ],
          },
          {
            h: "可以先查醫院的價格嗎？",
            p: [
              "韓國醫療機構必須讓患者容易看到保險不給付項目的費用，且不得收取高於公告的金額（醫療法第45條）。這些費用也要向保健福祉部申報並公開（第45條之2）。可在健康保險審查評價院網站查詢（韓文）。",
              "公開的是保險不給付的項目。保險給付的檢查，旅客價格可能查不到，因此書面報價更重要。",
            ],
          },
          {
            h: "該帶什麼回國？",
            p: ["請索取影像檔、書面判讀報告與明細收據。您有權要求自己病歷的複本（醫療法第21條）。拷貝費用與能否開立英文報告，請在檢查前問清楚。"],
          },
        ],
        faq: [
          { q: "沒有保險，韓國MRI多少錢？", a: "我們尚未確認到可靠的旅客公開價格範圍，因此不刊登金額。請以相同部位、是否顯影、含判讀與影像拷貝為條件，向兩三家醫院詢價。" },
          { q: "觀光客可以在韓國做MRI嗎？", a: "可以，前提是醫師認為需要且醫院願意受理。請攜帶護照與寫下的症狀，並詢問拍攝與判讀的等待時間。" },
          { q: "旅遊保險會理賠嗎？", a: "請在檢查前向保險公司確認。許多公司會要求明細收據與醫師文件，請在離開醫院前索取。" },
        ],
      },
      "zh-Hans": {
        title: "在韩国做MRI和X光（2026）：没有保险怎么问价格",
        answer:
          "没有韩国国民健康保险时，检查费用由您全额支付，价格由各医院自定，各家不同。请以书面索取单一部位的总额，写明是否使用造影剂，并包含看诊、判读和影像拷贝。以下是询价时该写的内容。",
        blocks: [
          {
            h: "谁能以保险价格检查？",
            p: [
              "加入韩国国民健康保险的人（包括许多在韩居留的外国人），对报销范围内的检查只需负担部分费用。哪些居留外国人要加入由法律规定（国民健康保险法第109条）。短期旅客通常未加入，因此韩国患者说的价格往往不是您会拿到的价格。",
              "第一条消息就写清楚：“我是旅客，没有韩国健康保险，请提供全额价格。”",
            ],
          },
          {
            h: "MRI的价格受什么影响？",
            p: [
              "部位和数量（单膝或双膝、颈椎或整段脊柱）、是否使用造影剂、是否包含放射科医生判读。无法在机器内保持不动的人如需镇静，提供此服务的医院也会另外收费。",
              "X光较简单，但请问会拍几个角度，是否两侧都拍以便比较。",
            ],
          },
          {
            h: "真的需要做检查吗？",
            p: [
              "通常先看诊。许多关节和腰背问题，会先以问诊、体格检查和X光评估，再决定是否需要MRI。自行预约检查，可能会为错误的部位付费。",
              "如果已有影像，请同时携带影像文件和报告。下方列出的诊所看关节和脊柱；请询问是在院内拍摄还是转介到其他机构。",
            ],
          },
          {
            h: "可以先查医院的价格吗？",
            p: [
              "韩国医疗机构必须让患者容易看到保险不报销项目的费用，且不得收取高于公示的金额（医疗法第45条）。这些费用也要向保健福祉部申报并公开（第45条之2）。可在健康保险审查评价院网站查询（韩文）。",
              "公开的是保险不报销的项目。保险报销的检查，旅客价格可能查不到，因此书面报价更重要。",
            ],
          },
          {
            h: "该带什么回国？",
            p: ["请索取影像文件、书面判读报告和明细收据。您有权要求自己病历的复印件（医疗法第21条）。拷贝费用和能否开具英文报告，请在检查前问清楚。"],
          },
        ],
        faq: [
          { q: "没有保险，韩国MRI多少钱？", a: "我们尚未确认到可靠的旅客公开价格范围，因此不刊登金额。请以相同部位、是否造影、含判读和影像拷贝为条件，向两三家医院询价。" },
          { q: "游客可以在韩国做MRI吗？", a: "可以，前提是医生认为需要且医院愿意受理。请携带护照和写下的症状，并询问拍摄和判读的等待时间。" },
          { q: "旅行保险会理赔吗？", a: "请在检查前向保险公司确认。许多公司会要求明细收据和医生文件，请在离开医院前索取。" },
        ],
      },
    },
  },
  // ───────────────────────── 5. 체외충격파·물리치료
  {
    slug: "shockwave-physical-therapy-cost-seoul-2026",
    date: "2026-12-04",
    treatments: [],
    partners: ["cell365well"],
    sources: [ASIAE, MT, HIRA, LAW45],
    text: {
      en: {
        title: "Shockwave therapy cost in Korea (2026)",
        answer:
          "The average posted price of one shockwave therapy session in Korea was ₩77,900 in the government’s 2026 fee disclosure, reported on 3 September 2026. At neighbourhood clinics the average was ₩76,100 and the middle price ₩70,000, with a highest price of ₩175,000. A visitor’s bill also includes the doctor’s examination.",
        blocks: [
          {
            h: "Where do these numbers come from?",
            p: [
              "Korean clinics and hospitals report the fees for services that health insurance does not cover. The Ministry of Health and Welfare and the Health Insurance Review and Assessment Service (HIRA) released the 2026 list for 753 items at 74,449 institutions. The shockwave average rose from ₩76,500 the year before, about 1.9%.",
              "These are national figures for one session of extracorporeal shockwave therapy, not the prices of any clinic on this page.",
            ],
          },
          {
            h: "Why can one session cost more than double another?",
            p: [
              "Ask what one session means: the number of shocks, the area, one side or both, and whether the machine is focused or radial. Ask also whether the doctor or a physical therapist gives it, because that can change the price too.",
              "A lower price with fewer shocks is not the same item. Put the number of shocks and the area on the quote.",
            ],
          },
          {
            h: "Can you book physical therapy without seeing a doctor?",
            p: [
              "Plan on seeing a doctor first. At a Korean clinic, the doctor examines you and orders the therapy, so the first visit has a consultation fee and sometimes an X-ray. Ask for the first-visit total, not only the session price.",
              "If you were treated at home, bring the diagnosis, the images and a list of what was done and when.",
            ],
          },
          {
            h: "Is it worth starting on a short trip?",
            p: [
              "Shockwave and manual therapy are usually planned as several visits. Tell the clinic how many days you have, and ask what one visit can reasonably do and what you should continue at home.",
              "Tell the doctor about blood thinners, pregnancy, a pacemaker, cancer treatment or a recent steroid injection before any shockwave session.",
            ],
          },
        ],
        faq: [
          { q: "How much is shockwave therapy in Korea?", a: "The 2026 national average of posted fees was ₩77,900 per session, and ₩76,100 at neighbourhood clinics. The examination and any imaging are separate." },
          { q: "Do foreigners pay the same price?", a: "Clinics may not charge more than their posted fee for a non-covered item (Medical Service Act, Article 45). Ask to see the posted fee and have the total written down." },
          { q: "Can I claim it on travel insurance?", a: "It depends on your policy. Ask for an itemised receipt and a note with the diagnosis before you leave the clinic." },
        ],
      },
      ja: {
        title: "ソウルの体外衝撃波・理学療法（2026年）：費用の目安",
        answer:
          "韓国政府の2026年の料金公開（9月3日報道）では、体外衝撃波1回の掲示料金の全国平均は77,900ウォンでした。医院（クリニック）の平均は76,100ウォン、中央値は70,000ウォン、最高は175,000ウォンです。旅行者の支払いには医師の診察料も加わります。",
        blocks: [
          {
            h: "この数字の出どころは？",
            p: [
              "韓国の医療機関は、健康保険がきかない項目の料金を報告します。保健福祉部と健康保険審査評価院（HIRA）は2026年、74,449か所の753項目を公開しました。体外衝撃波の平均は前年の76,500ウォンから約1.9%上がりました。",
              "体外衝撃波1回の全国の数字で、このページに載せたクリニックの料金ではありません。",
            ],
          },
          {
            h: "1回の料金が倍以上違う理由",
            p: [
              "「1回」の中身を聞きましょう。打つ回数（ショット数）、範囲、片側か両側か、機器が集束型か拡散型か。医師と理学療法士のどちらが行うかでも変わることがあります。",
              "ショット数が少なくて安いものは、同じ項目ではありません。見積もりにショット数と範囲を書いてもらいましょう。",
            ],
          },
          {
            h: "医師の診察なしで理学療法を予約できる？",
            p: [
              "まず診察を受けるつもりで予定を立てましょう。韓国のクリニックでは医師が診察して治療を指示するため、初回は診察料がかかり、レントゲンを撮ることもあります。1回の料金だけでなく、初診の合計を聞いてください。",
              "日本で治療を受けていたら、診断名、画像、いつ何をしたかの一覧を持って行きます。",
            ],
          },
          {
            h: "短い旅行で始める意味はある？",
            p: [
              "体外衝撃波や徒手療法は、ふつう数回の通院で計画します。滞在日数を伝え、1回でどこまでできるか、帰国後に何を続けるかを聞きましょう。",
              "血液をさらさらにする薬、妊娠、ペースメーカー、がんの治療、最近のステロイド注射がある場合は、施術の前に必ず医師に伝えてください。",
            ],
          },
        ],
        faq: [
          { q: "韓国の体外衝撃波はいくら？", a: "2026年の掲示料金の全国平均は1回77,900ウォン、クリニックの平均は76,100ウォンです。診察と画像検査は別です。" },
          { q: "外国人も同じ料金？", a: "保険がきかない項目は、掲示した料金を超えて請求できません（医療法第45条）。掲示料金を見せてもらい、合計を書いてもらいましょう。" },
          { q: "旅行保険で請求できる？", a: "契約によります。明細付きの領収書と診断名を書いた書類を、クリニックを出る前にもらってください。" },
        ],
      },
      "zh-Hant": {
        title: "首爾體外震波與物理治療（2026）：費用參考",
        answer:
          "依韓國政府2026年的收費公開資料（9月3日報導），體外震波單次公告價格的全國平均為77,900韓元。診所的平均為76,100韓元，中位數70,000韓元，最高175,000韓元。旅客的帳單還會加上醫師診察費。",
        blocks: [
          {
            h: "這些數字從哪裡來？",
            p: [
              "韓國醫療機構須申報健康保險不給付項目的費用。保健福祉部與健康保險審查評價院（HIRA）於2026年公開了74,449家機構的753個項目。體外震波平均較前一年的76,500韓元上升約1.9%。",
              "這是體外震波單次的全國數字，不是本頁任何診所的價格。",
            ],
          },
          {
            h: "為什麼單次價格可能差一倍以上？",
            p: [
              "請問「單次」包含什麼：發數、範圍、單側或雙側，以及儀器是聚焦式還是擴散式。由醫師或物理治療師操作，也可能影響價格。",
              "發數較少而較便宜的，並不是相同項目。請把發數與範圍寫在報價上。",
            ],
          },
          {
            h: "不看醫師可以直接預約物理治療嗎？",
            p: [
              "請預期要先看診。在韓國診所，由醫師診察後開立治療，因此首次就診有診察費，有時還會拍X光。請詢問首次就診的總額，而不只是單次治療價格。",
              "若在本國接受過治療，請帶上診斷、影像，以及何時做過什麼的清單。",
            ],
          },
          {
            h: "短期行程值得開始嗎？",
            p: [
              "體外震波與徒手治療通常規劃為多次就診。請告訴診所您停留幾天，並問一次能做到什麼、回國後該繼續做什麼。",
              "若您服用抗凝血藥、懷孕、裝有心律調節器、正在接受癌症治療或最近注射過類固醇，請在震波治療前告訴醫師。",
            ],
          },
        ],
        faq: [
          { q: "韓國體外震波多少錢？", a: "2026年公告價格的全國平均為單次77,900韓元，診所平均為76,100韓元。診察與影像檢查另計。" },
          { q: "外國人價格一樣嗎？", a: "保險不給付項目不得收取高於公告的費用（醫療法第45條）。請對方出示公告價格，並把總額寫下來。" },
          { q: "可以申請旅遊保險嗎？", a: "視您的保單而定。離開診所前，請索取明細收據與載明診斷的文件。" },
        ],
      },
      "zh-Hans": {
        title: "首尔体外冲击波与物理治疗（2026）：费用参考",
        answer:
          "根据韩国政府2026年的收费公开资料（9月3日报道），体外冲击波单次公示价格的全国平均为77,900韩元。诊所的平均为76,100韩元，中位数70,000韩元，最高175,000韩元。旅客的账单还会加上医生诊察费。",
        blocks: [
          {
            h: "这些数字从哪里来？",
            p: [
              "韩国医疗机构须申报健康保险不报销项目的费用。保健福祉部和健康保险审查评价院（HIRA）于2026年公开了74,449家机构的753个项目。体外冲击波平均较前一年的76,500韩元上升约1.9%。",
              "这是体外冲击波单次的全国数字，不是本页任何诊所的价格。",
            ],
          },
          {
            h: "为什么单次价格可能差一倍以上？",
            p: [
              "请问“单次”包含什么：发数、范围、单侧或双侧，以及仪器是聚焦式还是发散式。由医生或物理治疗师操作，也可能影响价格。",
              "发数较少而较便宜的，并不是相同项目。请把发数和范围写在报价上。",
            ],
          },
          {
            h: "不看医生可以直接预约物理治疗吗？",
            p: [
              "请预期要先看诊。在韩国诊所，由医生诊察后开出治疗，因此首次就诊有诊察费，有时还会拍X光。请询问首次就诊的总额，而不只是单次治疗价格。",
              "如果在本国接受过治疗，请带上诊断、影像，以及何时做过什么的清单。",
            ],
          },
          {
            h: "短期行程值得开始吗？",
            p: [
              "体外冲击波和手法治疗通常规划为多次就诊。请告诉诊所您停留几天，并问一次能做到什么、回国后该继续做什么。",
              "如果您服用抗凝药、怀孕、装有心脏起搏器、正在接受癌症治疗或最近注射过类固醇，请在冲击波治疗前告诉医生。",
            ],
          },
        ],
        faq: [
          { q: "韩国体外冲击波多少钱？", a: "2026年公示价格的全国平均为单次77,900韩元，诊所平均为76,100韩元。诊察和影像检查另计。" },
          { q: "外国人价格一样吗？", a: "保险不报销项目不得收取高于公示的费用（医疗法第45条）。请对方出示公示价格，并把总额写下来。" },
          { q: "可以申请旅行保险吗？", a: "视您的保单而定。离开诊所前，请索取明细收据和载明诊断的文件。" },
        ],
      },
    },
  },
];
