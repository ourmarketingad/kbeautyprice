// 언어판 시술 쪽에 영어 쪽과 같은 「견적서에서 확인할 것」 칸과 의료법 제45조 질문을 붙인다(2026-12-04, 영어판보다 본문이 짧았음).
// 비용·견적 이야기만. 효과·적합성 주장은 쓰지 않는다.
import type { Locale } from "./i18n";

export const LAW_ART45 =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%9D%98%EB%A3%8C%EB%B2%95/%EC%A0%9C45%EC%A1%B0";

type Extra = {
  quoteTitle: string;
  quoteItems: string[];
  doctorNote: string;
  lawLink: string;
  changeTitle: string;
  changeItems: string[];
  art45Q: string;
  art45A: string;
};

export const EXTRA: Record<Locale, Extra> = {
  ja: {
    quoteTitle: "書面の見積もりで確認すること",
    quoteItems: [
      "製品・機器の名前、量（ショット数・cc など）、回数",
      "麻酔・薬・再診が含まれているか",
      "付加価値税（VAT）が含まれているか、返金の条件",
      "誰が施術するか、見積もりの有効期限",
    ],
    doctorNote: "施術が合うかどうかは、診察で医師が判断します。韓国のクリニックは掲示した料金を超えて請求できません。",
    lawLink: "医療法第45条（韓国語）",
    changeTitle: "金額が変わる主な理由",
    changeItems: [
      "製品・機器の種類や世代",
      "量（ショット数・cc・単位）",
      "セットに含まれるもの（麻酔クリーム・追加の施術・再診）",
      "VAT 10% を含むかどうか",
      "期間や対象が限られたイベント価格かどうか",
    ],
    art45Q: "韓国のクリニックは掲示価格より高く請求できますか。",
    art45A:
      "できません。韓国の医療法第45条により、クリニックは健康保険が適用されない費用を患者が分かるように掲示し、掲示した金額を超えて受け取ってはいけません。施術の前に、掲示価格か書面の見積もりを確認してください。",
  },
  "zh-Hant": {
    quoteTitle: "書面報價要確認的項目",
    quoteItems: [
      "產品或儀器名稱、劑量（發數、cc 等）與次數",
      "是否包含麻醉、藥物與回診",
      "是否含 10% 附加價值稅（VAT），以及退款條件",
      "由誰操作，以及報價有效期限",
    ],
    doctorNote: "療程是否適合您，由醫師在診察時判斷。韓國診所不得收取超過公告的費用。",
    lawLink: "醫療法第45條（韓文）",
    changeTitle: "金額會變動的主要原因",
    changeItems: [
      "產品或儀器的種類與世代",
      "劑量（發數、cc、單位）",
      "是否包含其他項目（麻醉藥膏、加做療程、回診）",
      "是否含 10% 附加價值稅",
      "是否為限定期間或對象的活動價",
    ],
    art45Q: "韓國診所可以收取高於公告價格的費用嗎？",
    art45A:
      "不可以。依韓國《醫療法》第45條，診所必須讓患者容易看到健保不給付的費用，且不得收取超過公告金額的費用。療程前請先確認公告價格或書面報價。",
  },
  "zh-Hans": {
    quoteTitle: "书面报价要确认的项目",
    quoteItems: [
      "产品或仪器名称、剂量（发数、cc 等）与次数",
      "是否包含麻醉、药物与复诊",
      "是否含 10% 增值税（VAT），以及退款条件",
      "由谁操作，以及报价有效期限",
    ],
    doctorNote: "项目是否适合您，由医生在面诊时判断。韩国诊所不得收取超过公示的费用。",
    lawLink: "医疗法第45条（韩文）",
    changeTitle: "金额会变动的主要原因",
    changeItems: [
      "产品或仪器的种类与代数",
      "剂量（发数、cc、单位）",
      "是否包含其他项目（麻醉膏、加做项目、复诊）",
      "是否含 10% 增值税",
      "是否为限定期间或对象的活动价",
    ],
    art45Q: "韩国诊所可以收取高于公示价格的费用吗？",
    art45A:
      "不可以。根据韩国《医疗法》第45条，诊所必须让患者容易看到医保不报销的费用，且不得收取超过公示金额的费用。治疗前请先确认公示价格或书面报价。",
  },
  es: {
    quoteTitle: "Qué revisar en un presupuesto por escrito",
    quoteItems: [
      "Producto o equipo, dosis (disparos, cc, etc.) y número de sesiones",
      "Si incluye anestesia, medicación y visitas de control",
      "Si incluye el IVA del 10 % y cómo funcionan los reembolsos",
      "Quién realiza el tratamiento y hasta cuándo es válido el presupuesto",
    ],
    doctorNote:
      "Si un tratamiento es adecuado para ti lo decide un médico en la consulta. En Corea, las clínicas no pueden cobrar más de la tarifa que publican.",
    lawLink: "Ley de Servicios Médicos, artículo 45 (en coreano)",
    changeTitle: "Por qué cambia el precio",
    changeItems: [
      "El producto o la versión del equipo",
      "La dosis: disparos, cc o unidades",
      "Lo que viene incluido: crema anestésica, otro tratamiento o una visita de control",
      "Si el precio incluye o no el IVA del 10 %",
      "Si es un precio de promoción limitado por fechas o por quién puede acceder",
    ],
    art45Q: "¿Puede una clínica coreana cobrar más que su precio publicado?",
    art45A:
      "No. Según el artículo 45 de la Ley de Servicios Médicos de Corea, las clínicas deben mostrar de forma visible las tarifas que no cubre el seguro nacional de salud y no pueden cobrar más de lo que han publicado. Pide el precio publicado o un presupuesto por escrito antes del tratamiento.",
  },
  id: {
    quoteTitle: "Yang perlu dicek di penawaran tertulis",
    quoteItems: [
      "Nama produk atau alat, dosis (jumlah shot, cc, dan sebagainya), dan jumlah sesi",
      "Apakah bius, obat, dan kunjungan kontrol sudah termasuk",
      "Apakah PPN 10% sudah termasuk, dan bagaimana syarat pengembalian uang",
      "Siapa yang melakukan tindakan, dan sampai kapan penawaran berlaku",
    ],
    doctorNote:
      "Cocok atau tidaknya suatu perawatan ditentukan dokter saat pemeriksaan. Di Korea, klinik tidak boleh menagih lebih dari tarif yang dipajang.",
    lawLink: "Undang-Undang Pelayanan Medis Korea, pasal 45 (bahasa Korea)",
    changeTitle: "Mengapa harganya bisa berubah",
    changeItems: [
      "Jenis produk atau generasi alatnya",
      "Dosis: jumlah shot, cc, atau unit",
      "Yang termasuk dalam paket: krim bius, perawatan tambahan, atau kunjungan kontrol",
      "Apakah PPN 10% sudah dihitung",
      "Apakah itu harga promo dengan batas waktu atau syarat tertentu",
    ],
    art45Q: "Bolehkah klinik Korea menagih lebih dari harga yang dipajang?",
    art45A:
      "Tidak. Menurut pasal 45 Undang-Undang Pelayanan Medis Korea, klinik wajib memajang biaya yang tidak ditanggung asuransi kesehatan nasional agar mudah dilihat pasien, dan tidak boleh menagih lebih dari yang dipajang. Mintalah harga yang dipajang atau penawaran tertulis sebelum perawatan.",
  },
  ko: {
    quoteTitle: "서면 견적에서 확인할 것",
    quoteItems: [
      "제품·장비 이름, 용량(샷 수·cc 등), 회차",
      "마취·약·재진료가 포함됐는지",
      "부가세 10% 포함 여부와 환불 조건",
      "누가 시술하는지, 견적 유효 기간",
    ],
    doctorNote: "시술이 맞는지는 진료 때 의사가 판단합니다. 한국 병원은 게시한 금액보다 더 받을 수 없습니다.",
    lawLink: "의료법 제45조",
    changeTitle: "금액이 달라지는 주된 이유",
    changeItems: [
      "제품·장비의 종류와 세대",
      "용량(샷 수·cc·단위)",
      "함께 들어간 것(마취 크림·추가 시술·재진)",
      "부가세 10% 포함 여부",
      "기간·대상이 정해진 이벤트가인지",
    ],
    art45Q: "병원이 게시한 가격보다 더 받을 수 있나요?",
    art45A:
      "안 됩니다. 의료법 제45조에 따라 병원은 건강보험이 적용되지 않는 비용을 환자가 쉽게 볼 수 있게 게시해야 하고, 게시한 금액을 넘겨 받을 수 없습니다. 시술 전에 게시 가격이나 서면 견적을 확인하세요.",
  },
};
