// 한 쪽 가격표(/treatments, /<lang>/treatments) 문구. 숫자는 lib/prices.ts 에서 받는다.
export type PriceListText = {
  title: string;
  lead: (rows: number, prices: number, clinics: number, date: string) => string;
  rule: string;
  jump: string;
  colItem: string;
  colAmount: string;
  colListed: string;
  colEvent: string;
  colClinics: string;
  none: string;
  noRangeYet: string;
};

export const PRICELIST_TEXT: Record<string, PriceListText> = {
  en: {
    title: "Seoul clinic price list 2026",
    lead: (r, p, c, d) =>
      `${r} price ranges, built from ${p} prices that ${c} Seoul clinics list on their own websites. Checked ${d}.`,
    rule: "A range appears only when 3 or more clinics list the same treatment at the same amount. Listed prices and event prices are kept apart. First-visit trial prices, bundles and add-on prices are left out. Clinic names are not shown.",
    jump: "Jump to",
    colItem: "Treatment",
    colAmount: "Amount",
    colListed: "Listed price",
    colEvent: "Event price",
    colClinics: "Clinics",
    none: "–",
    noRangeYet: "No range yet",
  },
  ja: {
    title: "ソウルのクリニック料金表 2026",
    lead: (r, p, c, d) =>
      `ソウルのクリニック${c}院が自院サイトに載せている料金${p}件から、${r}件の料金帯をまとめました。確認日 ${d}。`,
    rule: "同じ施術・同じ量の料金を3院以上が載せている場合だけ料金帯を出します。通常価格とイベント価格は分けています。初回限定価格・セット価格・追加料金は除きました。クリニック名は載せていません。",
    jump: "項目へ移動",
    colItem: "施術",
    colAmount: "量",
    colListed: "通常価格",
    colEvent: "イベント価格",
    colClinics: "院数",
    none: "–",
    noRangeYet: "まだ料金帯がない施術",
  },
  "zh-Hant": {
    title: "首爾診所價格表 2026",
    lead: (r, p, c, d) =>
      `整理自首爾 ${c} 家診所在官方網站列出的 ${p} 個價格，共 ${r} 個價格區間。確認日期 ${d}。`,
    rule: "同一療程、同一用量有 3 家以上診所列出價格時才顯示區間。原價與活動價分開列。首次體驗價、套餐價與加購價不納入。不顯示診所名稱。",
    jump: "跳到",
    colItem: "療程",
    colAmount: "用量",
    colListed: "原價",
    colEvent: "活動價",
    colClinics: "診所數",
    none: "–",
    noRangeYet: "尚無價格區間",
  },
  "zh-Hans": {
    title: "首尔诊所价格表 2026",
    lead: (r, p, c, d) =>
      `整理自首尔 ${c} 家诊所在官方网站列出的 ${p} 个价格，共 ${r} 个价格区间。确认日期 ${d}。`,
    rule: "同一项目、同一用量有 3 家以上诊所列出价格时才显示区间。原价与活动价分开列。首次体验价、套餐价与加购价不计入。不显示诊所名称。",
    jump: "跳到",
    colItem: "项目",
    colAmount: "用量",
    colListed: "原价",
    colEvent: "活动价",
    colClinics: "诊所数",
    none: "–",
    noRangeYet: "暂无价格区间",
  },
  es: {
    title: "Lista de precios de clínicas de Seúl 2026",
    lead: (r, p, c, d) =>
      `${r} rangos de precio, a partir de ${p} precios que ${c} clínicas de Seúl muestran en sus propias webs. Revisado el ${d}.`,
    rule: "Solo mostramos un rango cuando 3 o más clínicas indican el mismo tratamiento con la misma cantidad. Los precios de lista y los de promoción van por separado. Se excluyen precios de primera visita, paquetes y suplementos. No mostramos nombres de clínicas.",
    jump: "Ir a",
    colItem: "Tratamiento",
    colAmount: "Cantidad",
    colListed: "Precio de lista",
    colEvent: "Precio de promoción",
    colClinics: "Clínicas",
    none: "–",
    noRangeYet: "Aún sin rango",
  },
  id: {
    title: "Daftar harga klinik Seoul 2026",
    lead: (r, p, c, d) =>
      `${r} rentang harga, disusun dari ${p} harga yang dicantumkan ${c} klinik Seoul di situs resmi mereka. Dicek ${d}.`,
    rule: "Rentang hanya ditampilkan bila 3 klinik atau lebih mencantumkan perawatan yang sama dengan jumlah yang sama. Harga normal dan harga promo dipisah. Harga kunjungan pertama, paket, dan biaya tambahan tidak dihitung. Nama klinik tidak ditampilkan.",
    jump: "Lompat ke",
    colItem: "Perawatan",
    colAmount: "Jumlah",
    colListed: "Harga normal",
    colEvent: "Harga promo",
    colClinics: "Klinik",
    none: "–",
    noRangeYet: "Belum ada rentang harga",
  },
  ko: {
    title: "서울 병원 시술 가격표 2026",
    lead: (r, p, c, d) =>
      `서울 병원·의원 ${c}곳이 자기 홈페이지에 올린 가격 ${p}개로 가격 범위 ${r}줄을 만들었습니다. 확인일 ${d}.`,
    rule: "같은 시술·같은 용량을 3곳 이상이 올렸을 때만 범위를 보여 줍니다. 정가와 이벤트가는 따로 적습니다. 첫 방문 체험가·묶음가·추가 시 가격은 뺐습니다. 병원 이름은 싣지 않습니다.",
    jump: "바로 가기",
    colItem: "시술",
    colAmount: "용량",
    colListed: "정가",
    colEvent: "이벤트가",
    colClinics: "병원 수",
    none: "–",
    noRangeYet: "아직 가격 범위가 없는 시술",
  },
};
