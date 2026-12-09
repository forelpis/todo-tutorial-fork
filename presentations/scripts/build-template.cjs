const pptxgen = require("pptxgenjs");
const { LuPalette, LuType, LuLayoutTemplate } = require("react-icons/lu");
const T = require("./lg-theme.cjs");

(async () => {
  const out = process.argv[2];
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: T.THEME.headFontFace, bodyFontFace: T.THEME.bodyFontFace };
  pres.title = "LG Electronics 발표 템플릿";
  pres.company = "LG Electronics";
  const C = pres.SchemeColor;
  await T.defineLayouts(pres, "LG Electronics | 발표 템플릿");

  pres.addSection({ title: "표지" });
  let s = pres.addSlide({ masterName: "LG_TITLE", sectionTitle: "표지" });
  s.addText("LG Electronics 발표 템플릿", { placeholder: "title" });
  s.addText("Active Red와 Heritage Red 기반 표준 레이아웃", { placeholder: "body" });
  s.addText("부서명 | 2026.12", { placeholder: "meta" });
  s.addNotes("표지 레이아웃(LG_TITLE). 제목, 부제목, 부서·날짜 세 개의 자리 표시자를 채웁니다.");

  pres.addSection({ title: "가이드" });
  // 컬러 가이드
  s = pres.addSlide({ masterName: "LG_CONTENT", sectionTitle: "가이드" });
  s.addText("브랜드 컬러", { placeholder: "title" });
  s.addText("Active Red로 시선을 모으고, 뉴트럴 톤으로 균형을 잡습니다", { placeholder: "body" });
  const colors = [
    ["Active Red", "#FD312E", "강조, 핵심 수치", C.accent1, C.background1],
    ["Heritage Red", "#A50034", "섹션 배경, 보조 강조", C.accent2, C.background1],
    ["Warm Grey", "#F0ECE4", "카드·배경 톤", C.background2, C.text1],
    ["LG Gray", "#4D4D4D", "본문 보조 텍스트", C.text2, C.background1],
    ["Black", "#000000", "제목, 본문", C.text1, C.background1],
  ];
  const cw = 2.2, gap = 0.3, x0 = T.M + 0.3;
  colors.forEach(([n, hex, use, fill, fg], i) => {
    const x = x0 + i * (cw + gap);
    T.card(s, pres, { x, y: 2.1, w: cw, h: 4.3, name: `${n} 카드` });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.2, y: 2.3, w: cw - 0.4, h: 2.0, rectRadius: 0.1,
      fill: { color: fill }, line: { color: "D9D3C7", width: 0.75 }, objectName: `${n} 견본` });
    s.addText(n, { x: x + 0.2, y: 4.5, w: cw - 0.4, h: 0.45, fontSize: 18, fontFace: T.BOLD, color: C.text1, margin: 0, isTextBox: true });
    s.addText(hex, { x: x + 0.2, y: 4.95, w: cw - 0.4, h: 0.35, fontSize: 14, color: C.text2, margin: 0, isTextBox: true });
    s.addText(use, { x: x + 0.2, y: 5.4, w: cw - 0.4, h: 0.8, fontSize: 14, color: C.text2, margin: 0, valign: "top", isTextBox: true });
  });
  s.addNotes("출처: lg.com/global/our-identity/color. 로고타입은 LG Gray, Black, White만 사용합니다.");

  // 타이포그래피 가이드
  s = pres.addSlide({ masterName: "LG_CONTENT_GREY", sectionTitle: "가이드" });
  s.addText("타이포그래피", { placeholder: "title" });
  s.addText("LG스마트체 한 가지 서체로 크기와 굵기만 바꿔 위계를 만듭니다", { placeholder: "body" });
  const typo = [
    ["표지 제목", "48pt Bold", 40],
    ["슬라이드 제목", "32pt Bold", 32],
    ["소제목", "20pt Bold", 20],
    ["본문", "16pt Regular", 16],
    ["캡션", "12pt Regular", 12],
  ];
  T.card(s, pres, { x: T.M + 0.3, y: 2.0, w: 12.0, h: 4.6, name: "타이포 카드" });
  typo.forEach(([label, spec, size], i) => {
    const y = 2.25 + i * 0.85;
    s.addText(spec, { x: T.M + 0.7, y, w: 2.4, h: 0.7, fontSize: 14, color: C.accent1, fontFace: T.BOLD, valign: "middle", margin: 0, isTextBox: true });
    s.addText(`${label} — 좋은 삶을 위한 기술`, { x: T.M + 3.2, y, w: 8.8, h: 0.7, fontSize: size, fontFace: size >= 20 ? T.BOLD : T.BODY,
      color: C.text1, valign: "middle", margin: 0, isTextBox: true });
  });

  // 레이아웃 안내
  s = pres.addSlide({ masterName: "LG_CONTENT", sectionTitle: "가이드" });
  s.addText("레이아웃 구성", { placeholder: "title" });
  s.addText("슬라이드 > 새 슬라이드에서 아래 레이아웃을 골라 씁니다", { placeholder: "body" });
  const icons = [await T.iconPng(LuLayoutTemplate), await T.iconPng(LuPalette), await T.iconPng(LuType)];
  const lay = [
    ["LG_TITLE / LG_CLOSING", "Active Red 그라디언트 배경. 표지와 마무리에 씁니다."],
    ["LG_SECTION", "Heritage Red→Black 그라디언트. 큰 번호로 장을 나눕니다."],
    ["LG_CONTENT / _GREY", "흰색·Warm Grey 본문. 빨간 점 + 제목 + 핵심 메시지 한 줄."],
  ];
  lay.forEach(([n, d], i) => {
    const x = T.M + 0.3 + i * 4.1;
    T.card(s, pres, { x, y: 2.1, w: 3.8, h: 3.3, fill: C.background2, name: `${n} 카드` });
    T.iconChip(s, pres, { x: x + 0.35, y: 2.45, d: 0.8, icon: icons[i], name: n });
    s.addText(n, { x: x + 0.35, y: 3.5, w: 3.2, h: 0.5, fontSize: 18, fontFace: T.BOLD, color: C.text1, margin: 0, isTextBox: true });
    s.addText(d, { x: x + 0.35, y: 4.1, w: 3.1, h: 1.6, fontSize: 16, color: C.text2, valign: "top", margin: 0, isTextBox: true });
  });

  pres.addSection({ title: "레이아웃 예시" });
  s = pres.addSlide({ masterName: "LG_SECTION", sectionTitle: "레이아웃 예시" });
  s.addText("01", { placeholder: "num" });
  s.addText("섹션 제목", { placeholder: "title" });
  s.addText("이 장에서 다룰 내용을 한 줄로 적습니다", { placeholder: "body" });

  s = pres.addSlide({ masterName: "LG_CONTENT_GREY", sectionTitle: "레이아웃 예시" });
  s.addText("핵심 수치 강조 예시", { placeholder: "title" });
  s.addText("큰 숫자와 짧은 설명으로 한 장에 하나의 메시지를 전합니다", { placeholder: "body" });
  [["00", "지표 설명 A"], ["00%", "지표 설명 B"], ["0.0x", "지표 설명 C"]].forEach(([n, l], i) => {
    const x = T.M + 0.3 + i * 4.1;
    T.card(s, pres, { x, y: 2.3, w: 3.8, h: 3.4, name: `수치 ${i + 1}` });
    s.addText(n, { x: x + 0.35, y: 2.7, w: 3.1, h: 1.4, fontSize: 66, fontFace: T.BOLD, color: C.accent1, margin: 0, isTextBox: true });
    s.addText(l, { x: x + 0.35, y: 4.3, w: 3.1, h: 1.0, fontSize: 16, color: C.text2, valign: "top", margin: 0, isTextBox: true });
  });

  pres.addSection({ title: "마무리" });
  s = pres.addSlide({ masterName: "LG_CLOSING", sectionTitle: "마무리" });
  s.addText("감사합니다", { placeholder: "title" });
  s.addText("발표자 이름 | 부서 | 연락처", { placeholder: "body" });

  await T.finalize(pres, out);
  console.log("wrote", out);
})();
