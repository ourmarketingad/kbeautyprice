// 매거진(2026-12-04): 외국인이 「서울에서 ○○ 어디서·얼마」를 찾을 때 읽는 글.
// 가이드(data/guides.ts)와 달리 협력 병원 이름이 나온다 — 광고 표기를 달고 순위는 매기지 않는다.
// 금액은 글에 쓰지 않고 쪽이 data/prices.json 에서 그려 넣는다(병원 이름 옆에 금액을 두지 않는다).
// 병원 정보(역·시간·원장)도 글에 쓰지 않고 data/partners.ts 에서 그린다. 효과·안전 주장은 쓰지 않는다.
import { articles1204 } from "./magazine-1204";

export const MAG_LOCALES = ["ja", "zh-Hant", "zh-Hans"] as const;
export type MagLocale = "en" | (typeof MAG_LOCALES)[number];
export type MagText = {
  title: string;
  answer: string;
  blocks: { h: string; p: string[] }[];
  faq: { q: string; a: string }[];
};
export type Source = { label: string; url: string };
export type Article = {
  slug: string;
  date: string;
  /** 공개 가격 범위를 보여 줄 시술(data/prices.json 에 있으면 표가 나온다) */
  treatments: string[];
  /** 글에 소개할 협력 병원(data/partners.ts) */
  partners: string[];
  /** 공식 명부에서 셀 분야(lib/clinics FIELD_LABEL) */
  field?: string;
  /** 글에 쓴 사실의 원문(법·공공 자료·논문·제조사) */
  sources?: Source[];
  text: Record<MagLocale, MagText>;
};

export const articles: Article[] = [
  {
    slug: "lasik-smile-korea-foreigners-2026",
    date: "2026-12-04",
    treatments: ["smile-lasik", "lasik", "lasek", "icl", "cataract-surgery"],
    partners: ["clear-seoul-eye", "jryn-eye"],
    field: "eye",
    text: {
      en: {
        title: "LASIK and SMILE in Korea as a visitor (2026): clinics, timing and quotes",
        answer:
          "Eye clinics in Seoul and Busan offer SMILE, LASIK, LASEK and implantable lenses (ICL) to visitors. Which one fits your eyes is decided at a pre-surgery examination, so plan your trip around the exam, the surgery and the check-ups the clinic schedules afterwards, and ask for the price in writing after the exam.",
        blocks: [
          {
            h: "Plan the trip around the examination",
            p: [
              "Clinics examine your eyes before they recommend a method. Ask before you book how long the exam takes, whether surgery can be on the same day, and how many check-ups follow and on which days.",
              "Ask which check-ups must happen in Korea before you fly home, and whether follow-up can continue with an eye doctor in your own country.",
            ],
          },
          {
            h: "Why prices are not compared here",
            p: [
              "Fewer than three clinics we checked publish the same vision-correction item, so this page shows no price range. The quote depends on the method, the equipment and what the exam finds.",
              "Ask the clinic to list on the written quote the method, both eyes or one, the exam fee, medicines, check-up visits and whether VAT is included.",
            ],
          },
          {
            h: "Seoul or Busan",
            p: [
              "Seoul clinics are close to most hotels in Gangnam. Busan is an option if you are visiting the south; the same questions about exams and check-ups apply.",
            ],
          },
        ],
        faq: [
          {
            q: "Can I have SMILE or LASIK on a short trip to Korea?",
            a: "Ask the clinic before booking: it depends on the exam result and on how many post-surgery check-ups the clinic wants before you fly. Clinics give this schedule at consultation.",
          },
          {
            q: "How much does SMILE or LASIK cost in Korea?",
            a: "We do not show a range because fewer than three clinics publish the same item. Ask for a written quote after the examination that states the method, the exam fee and check-ups, and VAT.",
          },
          {
            q: "Is the clinic allowed to treat foreign patients?",
            a: "Korea keeps an official registry of institutions permitted to attract foreign patients (Medical Korea). Both clinics on this page are on it.",
          },
        ],
      },
      ja: {
        title: "韓国でレーシック・スマイル（2026年）：旅行者向けクリニックと見積もり",
        answer:
          "ソウルと釜山の眼科では、SMILE・レーシック・ラゼック・ICL（眼内コンタクトレンズ）を旅行者も受けられます。どの方法が合うかは術前検査で決まるため、検査・手術・術後検診の日程に合わせて旅程を組み、料金は検査後に書面で確認してください。",
        blocks: [
          {
            h: "旅程は「検査」を中心に",
            p: [
              "クリニックは検査の結果を見て方法を提案します。予約前に、検査にかかる時間、同日手術ができるか、術後検診が何回・いつあるかを確認しましょう。",
              "帰国前に韓国で受ける必要がある検診はどれか、帰国後に自国の眼科で経過を見てもらえるかも聞いておくと安心です。",
            ],
          },
          {
            h: "ここで料金を比べない理由",
            p: [
              "同じ視力矯正の項目を公開しているクリニックが3院未満のため、このページでは料金の範囲を出していません。方法・機器・検査結果で金額が変わります。",
              "書面の見積もりには、方法、両眼か片眼か、検査料、薬、検診、VATの有無を書いてもらいましょう。",
            ],
          },
          {
            h: "ソウルか釜山か",
            p: ["ソウルの眼科は江南のホテルから近く、釜山は南部を旅行する場合の選択肢です。検査と検診についての確認事項は同じです。"],
          },
        ],
        faq: [
          {
            q: "短い韓国旅行でもレーシックやスマイルは受けられますか？",
            a: "検査結果と、帰国前にクリニックが必要とする術後検診の回数によります。予約前にクリニックへ日程を確認してください。",
          },
          {
            q: "韓国のレーシック・スマイルの料金は？",
            a: "同じ項目を公開しているクリニックが3院未満のため範囲は出していません。検査後に、方法・検査料・検診・VATを書いた見積もりをもらってください。",
          },
          {
            q: "外国人患者を受け入れてよいクリニックですか？",
            a: "韓国には外国人患者誘致医療機関の公式登録（Medical Korea）があります。このページの2院は登録されています。",
          },
        ],
      },
      "zh-Hant": {
        title: "在韓國做LASIK、SMILE全飛秒（2026）：給旅客的診所與報價須知",
        answer:
          "首爾與釜山的眼科為旅客提供SMILE、LASIK、LASEK與ICL植入式隱形眼鏡。哪種方式適合由術前檢查決定，請依檢查、手術和術後回診的日程安排行程，並在檢查後索取書面報價。",
        blocks: [
          {
            h: "行程以「術前檢查」為中心",
            p: [
              "診所會依檢查結果建議方式。預約前先問清楚：檢查需要多久、能否當天手術、術後回診幾次、在哪幾天。",
              "也請確認哪些回診必須在韓國完成，回國後能否由當地眼科追蹤。",
            ],
          },
          {
            h: "為何這裡不比較價格",
            p: [
              "公開同一視力矯正項目的診所不到3家，所以本頁不列價格範圍。金額會因方式、設備與檢查結果而不同。",
              "請診所在書面報價寫明：方式、雙眼或單眼、檢查費、藥物、回診，以及是否含增值稅。",
            ],
          },
          {
            h: "首爾或釜山",
            p: ["首爾的眼科離江南多數飯店近；若到韓國南部旅遊，釜山也是選擇。檢查與回診要問的問題相同。"],
          },
        ],
        faq: [
          {
            q: "短期來韓國可以做LASIK或SMILE嗎？",
            a: "取決於檢查結果，以及診所要求回國前完成幾次回診。請在預約前向診所確認日程。",
          },
          {
            q: "在韓國做LASIK、SMILE要多少錢？",
            a: "公開同一項目的診所不到3家，因此不列範圍。請在檢查後索取寫明方式、檢查費、回診與增值稅的書面報價。",
          },
          {
            q: "這些診所可以接待外國患者嗎？",
            a: "韓國設有外國患者招攬醫療機構的官方登錄（Medical Korea），本頁兩家診所都在登錄名單中。",
          },
        ],
      },
      "zh-Hans": {
        title: "在韩国做LASIK、SMILE全飞秒（2026）：给游客的诊所与报价须知",
        answer:
          "首尔和釜山的眼科为游客提供SMILE、LASIK、LASEK和ICL晶体植入。哪种方式合适由术前检查决定，请按检查、手术和术后复查的日程安排行程，并在检查后索取书面报价。",
        blocks: [
          {
            h: "行程以“术前检查”为中心",
            p: [
              "诊所会根据检查结果建议方式。预约前先问清：检查需要多久、能否当天手术、术后复查几次、在哪几天。",
              "也请确认哪些复查必须在韩国完成，回国后能否由当地眼科跟进。",
            ],
          },
          {
            h: "为什么这里不比较价格",
            p: [
              "公开同一视力矫正项目的诊所不到3家，所以本页不列价格范围。金额因方式、设备和检查结果而不同。",
              "请诊所在书面报价中写明：方式、双眼或单眼、检查费、药物、复查以及是否含增值税。",
            ],
          },
          {
            h: "首尔还是釜山",
            p: ["首尔的眼科离江南多数酒店较近；若去韩国南部旅行，釜山也是选择。检查与复查要问的问题相同。"],
          },
        ],
        faq: [
          {
            q: "短期来韩国能做LASIK或SMILE吗？",
            a: "取决于检查结果，以及诊所要求回国前完成几次复查。请在预约前向诊所确认日程。",
          },
          {
            q: "在韩国做LASIK、SMILE要多少钱？",
            a: "公开同一项目的诊所不到3家，因此不列范围。请在检查后索取写明方式、检查费、复查和增值税的书面报价。",
          },
          {
            q: "这些诊所可以接待外国患者吗？",
            a: "韩国设有外国患者招揽医疗机构的官方登记（Medical Korea），本页两家诊所都在名单中。",
          },
        ],
      },
    },
  },
  {
    slug: "thermage-ultherapy-seoul-prices-clinics-2026",
    date: "2026-12-04",
    treatments: ["ultherapy", "thermage"],
    partners: ["lunn", "lewell", "cell365well"],
    field: "skin",
    text: {
      en: {
        title: "Thermage and Ultherapy in Seoul (2026): published prices and where to ask",
        answer:
          "Seoul clinics publish Ultherapy and Thermage prices by shot count, so compare the same shot count and check whether VAT is included. The ranges below come from clinic websites; the clinics listed after them give a written quote after consultation.",
        blocks: [
          {
            h: "Compare by shots, not by name",
            p: [
              "A lifting price means little without the shot count and the device version (for example Ultherapy Prime, Thermage FLX). Clinics may also quote the face, eyes and neck separately.",
              "Event prices are limited by date or by who qualifies, so we show them apart from listed prices.",
            ],
          },
          {
            h: "What changes the final number",
            p: [
              "Shot count, tip type, anaesthetic cream, whether the doctor performs it, and VAT. Ask for each on the written quote so two quotes can be compared line by line.",
            ],
          },
        ],
        faq: [
          {
            q: "How much is Thermage FLX 600 shots in Seoul?",
            a: "See the range above: it is taken from clinics that publish the same 600-shot item on their own websites, with the number of clinics and the date we checked.",
          },
          {
            q: "Is VAT included in Seoul lifting prices?",
            a: "It differs by clinic. Ask the clinic to state VAT on your written quote.",
          },
          {
            q: "Can I do Ultherapy and Thermage on the same visit?",
            a: "That is for the doctor to decide at consultation. If both are planned, ask for each item and the total on one written quote.",
          },
        ],
      },
      ja: {
        title: "ソウルのサーマクール・ウルセラ（2026年）：公開料金と相談先",
        answer:
          "ソウルのクリニックはウルセラとサーマクールの料金をショット数で公開しています。同じショット数で比べ、VAT込みかどうかを確認してください。下の範囲はクリニックのサイトから集めたもので、その下のクリニックはカウンセリング後に書面で見積もりを出します。",
        blocks: [
          {
            h: "名前ではなくショット数で比べる",
            p: [
              "リフティングの料金は、ショット数と機器のバージョン（ウルセラプライム、サーマクールFLXなど）がなければ比べられません。顔・目元・首を別料金にするクリニックもあります。",
              "イベント価格は期間や対象が限られるため、通常料金とは分けて表示しています。",
            ],
          },
          {
            h: "最終金額を変えるもの",
            p: ["ショット数、チップの種類、麻酔クリーム、医師が施術するか、VAT。書面の見積もりに一つずつ書いてもらうと、行ごとに比べられます。"],
          },
        ],
        faq: [
          {
            q: "ソウルのサーマクールFLX 600ショットはいくら？",
            a: "上の範囲をご覧ください。同じ600ショットを自院サイトで公開しているクリニックから集め、院数と確認日を付けています。",
          },
          { q: "料金にVATは含まれていますか？", a: "クリニックによって違います。書面の見積もりにVATを明記してもらってください。" },
          {
            q: "ウルセラとサーマクールを同じ日に受けられますか？",
            a: "カウンセリングで医師が判断します。両方受ける場合は、項目ごとの金額と合計を一枚の見積もりにしてもらいましょう。",
          },
        ],
      },
      "zh-Hant": {
        title: "首爾鳳凰電波與音波拉提（2026）：公開價格與諮詢診所",
        answer:
          "首爾診所以發數公開Ultherapy音波拉提與Thermage鳳凰電波的價格。請用相同發數比較，並確認是否含增值稅。以下範圍取自診所官網；其後列出的診所會在諮詢後提供書面報價。",
        blocks: [
          {
            h: "比發數，不比名稱",
            p: [
              "拉提價格若沒寫發數與機型版本（如Ultherapy Prime、Thermage FLX）就無法比較。有些診所的臉、眼周、頸部分開計價。",
              "活動價有期間或對象限制，因此與常規價分開列出。",
            ],
          },
          {
            h: "影響最終金額的項目",
            p: ["發數、探頭種類、麻醉藥膏、是否由醫師操作，以及增值稅。請在書面報價逐項寫明，才能逐行比較。"],
          },
        ],
        faq: [
          {
            q: "首爾鳳凰電波FLX 600發多少錢？",
            a: "請看上方範圍：取自在官網公開同一600發項目的診所，並附上家數與確認日期。",
          },
          { q: "價格含增值稅嗎？", a: "各診所不同。請在書面報價寫明是否含稅。" },
          { q: "音波拉提和鳳凰電波可以同一天做嗎？", a: "由醫師在諮詢時判斷。若兩者都做，請在同一份報價列出各項與總額。" },
        ],
      },
      "zh-Hans": {
        title: "首尔热玛吉与超声刀（2026）：公开价格与咨询诊所",
        answer:
          "首尔诊所按发数公开超声刀（Ultherapy）和热玛吉（Thermage）的价格。请用相同发数比较，并确认是否含增值税。下方范围取自诊所官网；其后列出的诊所会在咨询后提供书面报价。",
        blocks: [
          {
            h: "比发数，不比名称",
            p: [
              "提升项目的价格若没写发数和机型版本（如Ultherapy Prime、Thermage FLX）就无法比较。有些诊所的脸、眼周、颈部分开计价。",
              "活动价有期限或对象限制，因此与常规价分开列出。",
            ],
          },
          {
            h: "影响最终金额的项目",
            p: ["发数、探头类型、麻醉膏、是否由医生操作以及增值税。请在书面报价中逐项写明，才能逐行比较。"],
          },
        ],
        faq: [
          { q: "首尔热玛吉FLX 600发多少钱？", a: "请看上方范围：取自在官网公开同一600发项目的诊所，并附家数和确认日期。" },
          { q: "价格含增值税吗？", a: "各诊所不同。请在书面报价中写明是否含税。" },
          { q: "超声刀和热玛吉能同一天做吗？", a: "由医生在咨询时判断。若两者都做，请在同一份报价中列出各项和总额。" },
        ],
      },
    },
  },
  {
    slug: "rejuran-juvelook-skin-booster-seoul-2026",
    date: "2026-12-04",
    treatments: ["rejuran", "juvelook"],
    partners: ["lunn", "lewell", "cell365well"],
    field: "skin",
    text: {
      en: {
        title: "Rejuran and Juvelook in Seoul (2026): prices by cc and where to ask",
        answer:
          "Skin boosters are priced by product and volume: Rejuran Healer by cc, Juvelook by cc or vial. Compare the same product and volume, check whether numbing and VAT are included, and ask for a written quote. Published ranges are below.",
        blocks: [
          {
            h: "Product and volume first",
            p: [
              "Rejuran Healer, Rejuran HB and Rejuran Eye are different products; Juvelook Skin and Juvelook Volume are too. A price is only comparable with the same product and the same volume.",
              "Clinics often recommend several sessions. Ask for the price per session and for the full plan on the quote.",
            ],
          },
          {
            h: "Add-ons to ask about",
            p: ["Numbing cream, injection method (by hand or device), and VAT can each change the total."],
          },
        ],
        faq: [
          { q: "How much is Rejuran Healer 2cc in Seoul?", a: "See the published range above, with the number of clinics and the date checked." },
          { q: "How many sessions are needed?", a: "The doctor decides at consultation. Ask for the per-session price and the total for the planned sessions in writing." },
          { q: "Is numbing included?", a: "It varies. Ask whether numbing cream is included on the written quote." },
        ],
      },
      ja: {
        title: "ソウルのリジュラン・ジュベルック（2026年）：cc別の料金と相談先",
        answer:
          "スキンブースターは製品と量で料金が決まります。リジュランヒーラーはcc、ジュベルックはccまたはバイアル単位です。同じ製品・同じ量で比べ、麻酔とVATの有無を確認し、書面の見積もりをもらいましょう。公開料金の範囲は下にあります。",
        blocks: [
          {
            h: "まず製品と量",
            p: [
              "リジュランヒーラー・リジュランHB・リジュランアイは別の製品で、ジュベルックスキンとジュベルックボリュームも別です。同じ製品・同じ量でなければ比べられません。",
              "複数回をすすめられることが多いので、1回の料金と全体の計画を見積もりに書いてもらいましょう。",
            ],
          },
          { h: "確認したい追加項目", p: ["麻酔クリーム、注入方法（手打ちか機器か）、VATで合計が変わります。"] },
        ],
        faq: [
          { q: "ソウルのリジュランヒーラー2ccはいくら？", a: "上の公開範囲をご覧ください。院数と確認日を付けています。" },
          { q: "何回必要ですか？", a: "カウンセリングで医師が判断します。1回の料金と計画全体の合計を書面でもらってください。" },
          { q: "麻酔は含まれますか？", a: "クリニックによります。見積もりに麻酔クリームの有無を書いてもらってください。" },
        ],
      },
      "zh-Hant": {
        title: "首爾麗珠蘭與Juvelook（2026）：依cc計價與諮詢診所",
        answer:
          "皮膚補水針依產品與劑量計價：麗珠蘭Healer以cc計，Juvelook以cc或瓶計。請以相同產品、相同劑量比較，確認是否含麻醉與增值稅，並索取書面報價。公開價格範圍見下方。",
        blocks: [
          {
            h: "先看產品與劑量",
            p: [
              "麗珠蘭Healer、HB、Eye是不同產品；Juvelook Skin與Volume也不同。只有相同產品、相同劑量的價格才能比較。",
              "診所常建議多次療程，請在報價寫明單次價格與整體計畫。",
            ],
          },
          { h: "要問的附加項目", p: ["麻醉藥膏、注射方式（手打或儀器）與增值稅都會影響總額。"] },
        ],
        faq: [
          { q: "首爾麗珠蘭Healer 2cc多少錢？", a: "請看上方公開範圍，附家數與確認日期。" },
          { q: "需要做幾次？", a: "由醫師在諮詢時判斷。請以書面取得單次價格與整體療程總額。" },
          { q: "含麻醉嗎？", a: "各診所不同，請在報價寫明是否含麻醉藥膏。" },
        ],
      },
      "zh-Hans": {
        title: "首尔丽珠兰与Juvelook（2026）：按cc计价与咨询诊所",
        answer:
          "皮肤水光类项目按产品和剂量计价：丽珠兰Healer按cc，Juvelook按cc或瓶。请用相同产品、相同剂量比较，确认是否含麻醉和增值税，并索取书面报价。公开价格范围见下方。",
        blocks: [
          {
            h: "先看产品与剂量",
            p: [
              "丽珠兰Healer、HB、Eye是不同产品；Juvelook Skin与Volume也不同。只有相同产品、相同剂量的价格才能比较。",
              "诊所常建议多次疗程，请在报价中写明单次价格和整体计划。",
            ],
          },
          { h: "要问的附加项目", p: ["麻醉膏、注射方式（手打或仪器）和增值税都会影响总额。"] },
        ],
        faq: [
          { q: "首尔丽珠兰Healer 2cc多少钱？", a: "请看上方公开范围，附家数和确认日期。" },
          { q: "需要做几次？", a: "由医生在咨询时判断。请以书面获取单次价格和整体疗程总额。" },
          { q: "含麻醉吗？", a: "各诊所不同，请在报价中写明是否含麻醉膏。" },
        ],
      },
    },
  },
  {
    slug: "dermatology-clinics-seoul-foreigners-2026",
    date: "2026-12-04",
    treatments: ["pico-toning", "potenza", "jaw-botox", "dermal-filler"],
    partners: ["lunn", "lewell", "cell365well"],
    field: "skin",
    text: {
      en: {
        title: "Skin clinics in Seoul for visitors (2026): Cheongdam, Banpo and Sinsa",
        answer:
          "Most skin treatments visitors look for in Seoul (laser toning, Potenza, toxin, filler) are done at clinics without surgery. Choose by what the clinic lists and how easy it is to reach from where you stay, compare published ranges for the same item, and get the total in writing before treatment.",
        blocks: [
          {
            h: "Check who does the treatment",
            p: [
              "In Korea any licensed physician may open an aesthetic clinic, so ask which doctor will see you and what their specialty is. The clinic pages linked below list the doctors.",
            ],
          },
          {
            h: "Location matters for short trips",
            p: [
              "Some treatments need a check-up a few days later. A clinic near your hotel or a subway line you use makes that easier.",
            ],
          },
          {
            h: "Comparing prices",
            p: [
              "Toxin is priced by area and by product (Korean-made or imported); filler by cc and product. Compare like with like using the published ranges below.",
            ],
          },
        ],
        faq: [
          { q: "Do I need to book a consultation in advance?", a: "Most clinics prefer an appointment. Message them with your dates and the treatment you are considering." },
          { q: "Are Korean clinic prices the same for foreigners?", a: "Clinics must post their non-insured fees and may not charge more than the posted fee (Medical Service Act, Article 45). Ask for the written price before treatment." },
          { q: "Which clinic is best?", a: "We do not rank clinics. Compare doctors, the items each clinic lists and written quotes." },
        ],
      },
      ja: {
        title: "旅行者向けソウルの皮膚科（2026年）：清潭・盤浦・新沙",
        answer:
          "旅行者がソウルで探す肌の施術（レーザートーニング、ポテンツァ、ボトックス、ヒアルロン酸）の多くは手術をしないクリニックで受けられます。掲載している施術と宿からの行きやすさで選び、同じ項目の公開範囲で比べ、施術前に合計を書面でもらいましょう。",
        blocks: [
          {
            h: "誰が施術するかを確認",
            p: ["韓国では医師免許があれば美容クリニックを開けるため、担当医と専門を確認しましょう。下のクリニックのページに医師を載せています。"],
          },
          { h: "短い旅行では場所が大事", p: ["数日後の再診が必要な施術もあります。ホテルや使う地下鉄の近くだと通いやすくなります。"] },
          { h: "料金の比べ方", p: ["ボトックスは部位と製品（韓国製か輸入品か）、ヒアルロン酸はccと製品で料金が決まります。下の公開範囲で同じ条件同士を比べてください。"] },
        ],
        faq: [
          { q: "カウンセリングは予約が必要ですか？", a: "多くのクリニックは予約制です。日程と希望の施術を伝えて問い合わせてください。" },
          { q: "外国人も同じ料金ですか？", a: "クリニックは保険外の料金を掲示し、掲示額を超えて請求できません（医療法第45条）。施術前に書面で料金を確認してください。" },
          { q: "どのクリニックが一番いいですか？", a: "当サイトは順位を付けません。医師、掲載施術、書面の見積もりで比べてください。" },
        ],
      },
      "zh-Hant": {
        title: "給旅客的首爾皮膚科（2026）：清潭、盤浦、新沙",
        answer:
          "旅客在首爾常找的皮膚療程（雷射淨膚、Potenza、肉毒、玻尿酸）多在不做手術的診所進行。依診所列出的項目和離住處的距離選擇，用公開範圍比較相同項目，療程前以書面取得總額。",
        blocks: [
          { h: "確認由誰操作", p: ["在韓國有醫師執照即可開設醫美診所，請確認主治醫師與專科。下方診所頁列有醫師資料。"] },
          { h: "短期旅行，地點很重要", p: ["部分療程數天後需回診。診所靠近飯店或常用地鐵線會比較方便。"] },
          { h: "如何比較價格", p: ["肉毒依部位與產品（韓國製或進口）計價；玻尿酸依cc與產品計價。請用下方公開範圍比較相同條件。"] },
        ],
        faq: [
          { q: "需要先預約諮詢嗎？", a: "多數診所採預約制。請告知日期與想做的療程。" },
          { q: "外國人價格一樣嗎？", a: "診所須公告非健保費用，且不得收取高於公告的金額（醫療法第45條）。療程前請以書面確認價格。" },
          { q: "哪家診所最好？", a: "本站不排名。請比較醫師、診所列出的項目與書面報價。" },
        ],
      },
      "zh-Hans": {
        title: "给游客的首尔皮肤科（2026）：清潭、盘浦、新沙",
        answer:
          "游客在首尔常找的皮肤项目（激光嫩肤、Potenza、肉毒素、玻尿酸）多在不做手术的诊所进行。按诊所列出的项目和离住处的距离选择，用公开范围比较相同项目，治疗前以书面获取总额。",
        blocks: [
          { h: "确认由谁操作", p: ["在韩国有医师执照即可开设医美诊所，请确认主治医生和专科。下方诊所页列有医生资料。"] },
          { h: "短期旅行，地点很重要", p: ["部分项目几天后需要复诊。诊所靠近酒店或常用地铁线会更方便。"] },
          { h: "如何比较价格", p: ["肉毒素按部位和产品（韩国产或进口）计价；玻尿酸按cc和产品计价。请用下方公开范围比较相同条件。"] },
        ],
        faq: [
          { q: "需要提前预约咨询吗？", a: "多数诊所采用预约制。请告知日期和想做的项目。" },
          { q: "外国人价格一样吗？", a: "诊所须公示非医保费用，且不得收取高于公示的金额（医疗法第45条）。治疗前请以书面确认价格。" },
          { q: "哪家诊所最好？", a: "本站不做排名。请比较医生、诊所列出的项目和书面报价。" },
        ],
      },
    },
  },
  {
    slug: "korean-medicine-acupuncture-seoul-foreigners-2026",
    date: "2026-12-04",
    treatments: ["acupuncture", "pharmacopuncture"],
    partners: ["boncure", "bona"],
    field: "korean",
    text: {
      en: {
        title: "Korean medicine in Seoul for visitors (2026): acupuncture and quotes",
        answer:
          "Korean medicine clinics (hanuiwon) are run by doctors of Korean medicine, a separate licence from Western medicine. Visitors can book acupuncture and pharmacopuncture; ask what a session includes, how many sessions are planned and the price per session in writing.",
        blocks: [
          {
            h: "What a first visit looks like",
            p: [
              "A first visit usually starts with a consultation and examination before any treatment. Bring a list of your medicines and any recent test results.",
            ],
          },
          {
            h: "Pricing is per session",
            p: [
              "Acupuncture and pharmacopuncture are charged per session, and the substance used in pharmacopuncture can change the price. Ask whether a consultation fee is separate.",
            ],
          },
          {
            h: "Evening and weekend hours",
            p: ["Some clinics are open in the evening or at weekends, which helps on a short trip. Hours are listed on each clinic page."],
          },
        ],
        faq: [
          { q: "Is a doctor of Korean medicine a medical doctor?", a: "It is a separate national licence in Korea. Ask the clinic about the doctor’s training if it matters to you." },
          { q: "How much is acupuncture in Seoul?", a: "We do not show a range because fewer than three clinics publish the same item. Ask for the per-session price in writing." },
          { q: "Can they explain in English or Chinese?", a: "It depends on the clinic and the doctor. Ask when you book; COMEDI can arrange the conversation." },
        ],
      },
      ja: {
        title: "旅行者向けソウルの韓医院（2026年）：鍼治療と見積もり",
        answer:
          "韓医院は韓医師が診療する医療機関で、西洋医学とは別の国家資格です。旅行者も鍼や薬鍼を受けられます。1回に何が含まれるか、何回の計画か、1回の料金を書面で確認しましょう。",
        blocks: [
          { h: "初診の流れ", p: ["初診は施術の前に問診と診察から始まるのが一般的です。服用中の薬や最近の検査結果を持って行きましょう。"] },
          { h: "料金は1回ごと", p: ["鍼・薬鍼は1回ごとの料金で、薬鍼は使う薬剤で金額が変わることがあります。診察料が別かどうかも確認してください。"] },
          { h: "夜間・週末の診療", p: ["夜や週末も開いている韓医院があり、短い旅行でも通いやすくなります。診療時間は各クリニックのページにあります。"] },
        ],
        faq: [
          { q: "韓医師は医師ですか？", a: "韓国では別の国家資格です。気になる場合は医師の経歴をクリニックに確認してください。" },
          { q: "ソウルの鍼治療はいくら？", a: "同じ項目を公開しているクリニックが3院未満のため範囲は出していません。1回の料金を書面で確認してください。" },
          { q: "英語や中国語で説明してもらえますか？", a: "クリニックと医師によります。予約時に確認してください。COMEDIが通訳の手配を手伝えます。" },
        ],
      },
      "zh-Hant": {
        title: "給旅客的首爾韓醫院（2026）：針灸與報價",
        answer:
          "韓醫院由韓醫師看診，與西醫是不同的國家執照。旅客也可做針灸與藥針。請以書面確認單次包含什麼、計畫做幾次、單次價格。",
        blocks: [
          { h: "初診流程", p: ["初診通常先問診與檢查再治療。請帶上正在服用的藥物清單與近期檢查結果。"] },
          { h: "按次計價", p: ["針灸與藥針按次收費，藥針會因使用的藥劑而價格不同。也請確認診察費是否另計。"] },
          { h: "晚間與週末看診", p: ["有些韓醫院晚上或週末也看診，短期旅行較方便。各診所頁列有看診時間。"] },
        ],
        faq: [
          { q: "韓醫師算醫師嗎？", a: "在韓國是另一種國家執照。若在意，請向診所確認醫師的學經歷。" },
          { q: "首爾針灸多少錢？", a: "公開同一項目的診所不到3家，因此不列範圍。請以書面確認單次價格。" },
          { q: "可以用中文或英文說明嗎？", a: "依診所與醫師而定，預約時請確認；COMEDI可協助安排溝通。" },
        ],
      },
      "zh-Hans": {
        title: "给游客的首尔韩医院（2026）：针灸与报价",
        answer:
          "韩医院由韩医师看诊，与西医是不同的国家执照。游客也可以做针灸和药针。请以书面确认单次包含什么、计划做几次以及单次价格。",
        blocks: [
          { h: "初诊流程", p: ["初诊通常先问诊和检查再治疗。请带上正在服用的药物清单和近期检查结果。"] },
          { h: "按次计价", p: ["针灸和药针按次收费，药针会因使用的药剂而价格不同。也请确认诊察费是否另计。"] },
          { h: "晚间和周末门诊", p: ["有些韩医院晚上或周末也看诊，短期旅行更方便。各诊所页列有门诊时间。"] },
        ],
        faq: [
          { q: "韩医师算医生吗？", a: "在韩国是另一种国家执照。若在意，请向诊所确认医师的学历和经历。" },
          { q: "首尔针灸多少钱？", a: "公开同一项目的诊所不到3家，因此不列范围。请以书面确认单次价格。" },
          { q: "可以用中文或英文说明吗？", a: "取决于诊所和医生，预约时请确认；COMEDI可协助安排沟通。" },
        ],
      },
    },
  },
  {
    slug: "womens-health-check-seoul-foreigners-2026",
    date: "2026-12-04",
    treatments: ["womens-health-check"],
    partners: ["blanc"],
    field: "women",
    text: {
      en: {
        title: "Women’s health check in Seoul (2026): what to ask before booking",
        answer:
          "Gynaecology clinics in Seoul offer health checks such as cervical screening, HPV tests and ultrasound to visitors. Ask which tests are included, when results are ready (before or after you fly) and for the price of each test in writing.",
        blocks: [
          {
            h: "Results and your flight",
            p: ["Some results take days. Ask how results are delivered, in which language, and whether they can be sent to you abroad."],
          },
          {
            h: "Only the tests you need",
            p: ["Packages differ in what they include. Ask for each test and its price on the quote so you can choose."],
          },
        ],
        faq: [
          { q: "Can a visitor book a gynaecology check in Seoul?", a: "Yes, clinics accept appointments from visitors. Send your dates and what you want checked." },
          { q: "Will I see a female doctor?", a: "Ask the clinic when booking. The clinic page below lists its doctors." },
          { q: "How much does it cost?", a: "It depends on the tests. We do not show a range; ask for an itemised written quote." },
        ],
      },
      ja: {
        title: "旅行中にソウルで婦人科検診（2026年）：予約前に聞くこと",
        answer:
          "ソウルの婦人科では、子宮頸がん検診、HPV検査、超音波などの検診を旅行者も受けられます。含まれる検査、結果が出る時期（帰国前か後か）、検査ごとの料金を書面で確認しましょう。",
        blocks: [
          { h: "結果と帰国日", p: ["結果に数日かかる検査もあります。結果の受け取り方、言語、海外へ送ってもらえるかを確認してください。"] },
          { h: "必要な検査だけ", p: ["パッケージによって内容が違います。検査ごとの料金を見積もりに書いてもらうと選びやすくなります。"] },
        ],
        faq: [
          { q: "旅行者でもソウルで婦人科検診を予約できますか？", a: "できます。日程と受けたい検査を伝えてください。" },
          { q: "女性医師に診てもらえますか？", a: "予約時にクリニックへ確認してください。下のページに医師を載せています。" },
          { q: "料金はいくら？", a: "検査内容によります。範囲は出していないので、項目別の見積もりを書面でもらってください。" },
        ],
      },
      "zh-Hant": {
        title: "旅途中在首爾做婦科檢查（2026）：預約前要問的事",
        answer:
          "首爾婦產科診所為旅客提供子宮頸抹片、HPV檢測、超音波等檢查。請以書面確認包含哪些檢查、報告何時出來（回國前或後）以及各項價格。",
        blocks: [
          { h: "報告與回國日期", p: ["部分報告需數天。請確認報告取得方式、語言，以及能否寄到國外。"] },
          { h: "只做需要的檢查", p: ["套餐內容各不相同。請在報價列出各項檢查與價格，方便選擇。"] },
        ],
        faq: [
          { q: "旅客可以在首爾預約婦科檢查嗎？", a: "可以。請告知日期與想做的檢查。" },
          { q: "會由女醫師看診嗎？", a: "預約時請向診所確認。下方診所頁列有醫師。" },
          { q: "費用多少？", a: "依檢查項目而定。本站不列範圍，請索取逐項書面報價。" },
        ],
      },
      "zh-Hans": {
        title: "旅途中在首尔做妇科检查（2026）：预约前要问的事",
        answer:
          "首尔妇产科诊所为游客提供宫颈筛查、HPV检测、超声等检查。请以书面确认包含哪些检查、报告何时出来（回国前或后）以及各项价格。",
        blocks: [
          { h: "报告与回国日期", p: ["部分报告需要几天。请确认报告领取方式、语言以及能否寄到国外。"] },
          { h: "只做需要的检查", p: ["套餐内容各不相同。请在报价中列出各项检查和价格，方便选择。"] },
        ],
        faq: [
          { q: "游客可以在首尔预约妇科检查吗？", a: "可以。请告知日期和想做的检查。" },
          { q: "会由女医生看诊吗？", a: "预约时请向诊所确认。下方诊所页列有医生。" },
          { q: "费用多少？", a: "取决于检查项目。本站不列范围，请索取逐项书面报价。" },
        ],
      },
    },
  },
  {
    slug: "hair-transplant-seoul-foreigners-2026",
    date: "2026-12-04",
    treatments: ["hair-transplant"],
    partners: ["aurora"],
    field: "surgery",
    text: {
      en: {
        title: "Hair transplant in Seoul as a visitor (2026): how quotes are built",
        answer:
          "Hair transplant quotes in Korea are usually based on the number of grafts and the method, and are given after the doctor examines your scalp. Ask for the graft count, method, anaesthesia, medicines and follow-up visits on one written quote.",
        blocks: [
          {
            h: "Graft count drives the price",
            p: ["Two quotes are only comparable at the same graft count and method. Ask how the count was decided and whether the price changes if the count changes on the day."],
          },
          {
            h: "Recovery and your trip",
            p: ["Ask how many days after the procedure the clinic wants to see you, and when you can wash your hair and fly."],
          },
        ],
        faq: [
          { q: "How much is a hair transplant in Seoul?", a: "We do not show a range because fewer than three clinics publish the same item. Ask for a quote with the graft count after the examination." },
          { q: "Do I need a consultation first?", a: "Yes. The plan and the graft count are set after the doctor examines your scalp." },
          { q: "Can I send photos before travelling?", a: "Ask the clinic whether it gives a first opinion from photos. The final plan follows the in-person examination." },
        ],
      },
      ja: {
        title: "旅行中にソウルで植毛（2026年）：見積もりの決まり方",
        answer:
          "韓国の植毛の見積もりは、ふつう株数（グラフト数）と方法で決まり、医師が頭皮を診てから出ます。株数、方法、麻酔、薬、再診を一枚の見積もりに書いてもらいましょう。",
        blocks: [
          { h: "料金は株数で決まる", p: ["同じ株数・同じ方法でなければ比べられません。株数をどう決めたか、当日に株数が変わったら料金も変わるかを確認してください。"] },
          { h: "回復と旅程", p: ["術後何日目に再診があるか、洗髪や飛行機に乗れるのはいつかを聞いておきましょう。"] },
        ],
        faq: [
          { q: "ソウルの植毛はいくら？", a: "同じ項目を公開しているクリニックが3院未満のため範囲は出していません。診察後に株数入りの見積もりをもらってください。" },
          { q: "先にカウンセリングが必要ですか？", a: "はい。計画と株数は医師が頭皮を診てから決まります。" },
          { q: "渡航前に写真を送れますか？", a: "写真で一次意見を出せるかクリニックに確認してください。最終的な計画は対面の診察の後に決まります。" },
        ],
      },
      "zh-Hant": {
        title: "旅途中在首爾植髮（2026）：報價怎麼算",
        answer:
          "韓國植髮報價通常依株數與方式計算，並在醫師檢查頭皮後提供。請在同一份書面報價列出株數、方式、麻醉、藥物與回診。",
        blocks: [
          { h: "株數決定價格", p: ["只有相同株數、相同方式的報價才能比較。請問清株數如何決定，以及當天株數改變時價格是否跟著變。"] },
          { h: "恢復與行程", p: ["請問術後第幾天需回診、何時可洗頭與搭機。"] },
        ],
        faq: [
          { q: "首爾植髮多少錢？", a: "公開同一項目的診所不到3家，因此不列範圍。請在檢查後索取寫明株數的報價。" },
          { q: "需要先諮詢嗎？", a: "需要。計畫與株數在醫師檢查頭皮後決定。" },
          { q: "出發前可以先傳照片嗎？", a: "請向診所確認能否依照片給初步意見；最終計畫以面診為準。" },
        ],
      },
      "zh-Hans": {
        title: "旅途中在首尔植发（2026）：报价怎么算",
        answer:
          "韩国植发报价通常按单位数（毛囊数）和方式计算，并在医生检查头皮后提供。请在同一份书面报价中列出单位数、方式、麻醉、药物和复诊。",
        blocks: [
          { h: "单位数决定价格", p: ["只有相同单位数、相同方式的报价才能比较。请问清单位数如何确定，以及当天单位数变化时价格是否随之变化。"] },
          { h: "恢复与行程", p: ["请问术后第几天需要复诊、何时可以洗头和乘飞机。"] },
        ],
        faq: [
          { q: "首尔植发多少钱？", a: "公开同一项目的诊所不到3家，因此不列范围。请在检查后索取写明单位数的报价。" },
          { q: "需要先咨询吗？", a: "需要。计划和单位数在医生检查头皮后确定。" },
          { q: "出发前可以先发照片吗？", a: "请向诊所确认能否根据照片给初步意见；最终计划以面诊为准。" },
        ],
      },
    },
  },
  {
    slug: "how-to-book-clinic-korea-foreigner-2026",
    date: "2026-12-04",
    treatments: ["ultherapy", "rejuran", "jaw-botox"],
    partners: ["lunn", "clear-seoul-eye", "blanc", "boncure"],
    text: {
      en: {
        title: "How to book a clinic in Korea as a foreigner (2026): five steps",
        answer:
          "Check that the clinic is on Korea’s official registry for foreign patients, send your dates and the treatment you want, ask for an itemised written quote, confirm the doctor and the follow-up schedule, then book. Each step is below.",
        blocks: [
          {
            h: "1. Check the registry",
            p: ["Korea registers institutions permitted to attract foreign patients (Medical Korea). Our registered-clinics list is taken from it."],
          },
          { h: "2. Send your dates and goal", p: ["Message the clinic or COMEDI with your travel dates, the treatment and any photos or records the clinic asks for."] },
          {
            h: "3. Get an itemised written quote",
            p: ["Product or device, dose or shots, number of sessions, anaesthesia, medicines, follow-up and VAT. Clinics may not charge more than the fee they post (Medical Service Act, Article 45)."],
          },
          { h: "4. Confirm the doctor and the follow-up", p: ["Ask who performs the treatment and when you need to come back before you fly."] },
          { h: "5. Book and keep everything in writing", p: ["Keep the quote, the booking confirmation and the refund terms in one message thread."] },
        ],
        faq: [
          { q: "Do I need a Korean phone number?", a: "No. COMEDI uses WhatsApp, LINE and email; ask each clinic how it prefers to be contacted." },
          { q: "Is an interpreter available?", a: "Some clinics have coordinators; ask when booking. COMEDI can help arrange it." },
          { q: "Does COMEDI charge me?", a: "Clinics may pay COMEDI a referral fee. Any fee to you is explained in writing before you book." },
        ],
      },
      ja: {
        title: "外国人が韓国のクリニックを予約する方法（2026年）：5つのステップ",
        answer:
          "外国人患者向けの公式登録にあるか確認し、日程と希望の施術を送り、項目別の書面見積もりをもらい、担当医と再診日程を確認してから予約します。各ステップは下のとおりです。",
        blocks: [
          { h: "1. 公式登録を確認", p: ["韓国は外国人患者を誘致できる医療機関を登録しています（Medical Korea）。当サイトの登録クリニック一覧はこの登録から作っています。"] },
          { h: "2. 日程と目的を送る", p: ["旅行日程、希望の施術、クリニックが求める写真や資料をクリニックかCOMEDIに送ります。"] },
          { h: "3. 項目別の見積もりをもらう", p: ["製品や機器、量やショット数、回数、麻酔、薬、再診、VAT。クリニックは掲示した料金を超えて請求できません（医療法第45条）。"] },
          { h: "4. 医師と再診を確認", p: ["誰が施術するか、帰国前にいつ再診が必要かを聞きます。"] },
          { h: "5. 予約し、すべて書面で残す", p: ["見積もり、予約確認、返金条件を一つのやり取りにまとめて保存しましょう。"] },
        ],
        faq: [
          { q: "韓国の電話番号は必要ですか？", a: "不要です。COMEDIはLINE・WhatsApp・メールで対応します。クリニックの連絡方法は各院に確認してください。" },
          { q: "通訳はいますか？", a: "コーディネーターがいるクリニックもあります。予約時に確認してください。COMEDIも手配を手伝えます。" },
          { q: "COMEDIに費用はかかりますか？", a: "クリニックがCOMEDIに紹介料を払うことがあります。お客様の負担がある場合は予約前に書面で説明します。" },
        ],
      },
      "zh-Hant": {
        title: "外國人如何預約韓國診所（2026）：五個步驟",
        answer:
          "先確認診所在韓國外國患者官方登錄中，傳送日期與想做的療程，索取逐項書面報價，確認主治醫師與回診日程，再預約。各步驟如下。",
        blocks: [
          { h: "1. 確認官方登錄", p: ["韓國登錄可招攬外國患者的醫療機構（Medical Korea）。本站的登錄診所名單即取自此。"] },
          { h: "2. 傳送日期與目的", p: ["把旅行日期、想做的療程，以及診所要求的照片或資料傳給診所或COMEDI。"] },
          { h: "3. 索取逐項書面報價", p: ["產品或儀器、劑量或發數、次數、麻醉、藥物、回診與增值稅。診所不得收取高於公告的費用（醫療法第45條）。"] },
          { h: "4. 確認醫師與回診", p: ["問清由誰操作，以及回國前何時需要回診。"] },
          { h: "5. 預約並全部留下書面紀錄", p: ["把報價、預約確認與退款條件保存在同一個對話中。"] },
        ],
        faq: [
          { q: "需要韓國電話號碼嗎？", a: "不需要。COMEDI以LINE、WhatsApp與電子郵件聯絡；各診所的聯絡方式請個別確認。" },
          { q: "有翻譯嗎？", a: "部分診所有協調員，預約時請確認；COMEDI也可協助安排。" },
          { q: "COMEDI會向我收費嗎？", a: "診所可能付給COMEDI介紹費。若您需負擔費用，會在預約前以書面說明。" },
        ],
      },
      "zh-Hans": {
        title: "外国人如何预约韩国诊所（2026）：五个步骤",
        answer:
          "先确认诊所在韩国外国患者官方登记中，发送日期和想做的项目，索取逐项书面报价，确认主治医生和复诊日程，再预约。各步骤如下。",
        blocks: [
          { h: "1. 确认官方登记", p: ["韩国登记可招揽外国患者的医疗机构（Medical Korea）。本站的登记诊所名单即取自此。"] },
          { h: "2. 发送日期和目的", p: ["把旅行日期、想做的项目以及诊所要求的照片或资料发给诊所或COMEDI。"] },
          { h: "3. 索取逐项书面报价", p: ["产品或仪器、剂量或发数、次数、麻醉、药物、复诊和增值税。诊所不得收取高于公示的费用（医疗法第45条）。"] },
          { h: "4. 确认医生和复诊", p: ["问清由谁操作，以及回国前何时需要复诊。"] },
          { h: "5. 预约并全部保留书面记录", p: ["把报价、预约确认和退款条件保存在同一个对话中。"] },
        ],
        faq: [
          { q: "需要韩国电话号码吗？", a: "不需要。COMEDI通过WhatsApp、LINE和电子邮件联系；各诊所的联系方式请分别确认。" },
          { q: "有翻译吗？", a: "部分诊所有协调员，预约时请确认；COMEDI也可协助安排。" },
          { q: "COMEDI会向我收费吗？", a: "诊所可能向COMEDI支付介绍费。若您需承担费用，会在预约前以书面说明。" },
        ],
      },
    },
  },
  ...articles1204,
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
