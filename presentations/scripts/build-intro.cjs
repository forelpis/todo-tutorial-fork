// LG 템플릿(lg-theme.js) 레이아웃으로 Todo App 소개서를 만든다
const pptxgen = require("pptxgenjs");
const L = require("react-icons/lu");
const T = require("./lg-theme.cjs");

(async () => {
  const out = process.argv[2];
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: T.THEME.headFontFace, bodyFontFace: T.THEME.bodyFontFace };
  pres.title = "Todo App 소개";
  pres.company = "LG Electronics";
  const C = pres.SchemeColor;
  await T.defineLayouts(pres, "LG Electronics | Todo App 소개");
  const ic = async (I, c) => T.iconPng(I, c);
  const tb = (s, text, o) => s.addText(text, { margin: 0, isTextBox: true, valign: "top", color: C.text1, fontSize: 16, ...o });

  // 1. 표지
  pres.addSection({ title: "표지" });
  let s = pres.addSlide({ masterName: "LG_TITLE", sectionTitle: "표지" });
  s.addText("Todo App 소개", { placeholder: "title" });
  s.addText("설치 없이 브라우저에서 바로 쓰는 할 일 관리", { placeholder: "body" });
  s.addText("Claude Code 실습 프로젝트 | 2026.12", { placeholder: "meta" });
  s.addNotes("Todo App이 무엇이고, 어떻게 만들어졌고, 어떻게 품질을 지키는지 소개합니다.");

  // 2. 한눈에 보기
  pres.addSection({ title: "개요" });
  s = pres.addSlide({ masterName: "LG_CONTENT_GREY", sectionTitle: "개요" });
  s.addText("한눈에 보기", { placeholder: "title" });
  s.addText("꼭 필요한 기능만 담고, 사용자 시나리오 테스트로 동작을 보장합니다", { placeholder: "body" });
  const stats = [
    ["4", "핵심 동작", "추가 · 완료 · 수정 · 삭제"],
    ["3", "필터 탭", "전체 · 진행중 · 완료"],
    ["10", "자동화 테스트", "사용자 시나리오 기준으로 작성"],
  ];
  stats.forEach(([n, label, desc], i) => {
    const x = T.M + 0.3 + i * 4.1;
    T.card(s, pres, { x, y: 2.2, w: 3.8, h: 3.8, name: `지표 ${label}` });
    tb(s, n, { x: x + 0.4, y: 2.55, w: 3.0, h: 1.4, fontSize: 72, fontFace: T.BOLD, color: C.accent1, valign: "middle" });
    tb(s, label, { x: x + 0.4, y: 4.15, w: 3.0, h: 0.5, fontSize: 22, fontFace: T.BOLD });
    tb(s, desc, { x: x + 0.4, y: 4.75, w: 3.0, h: 0.9, color: C.text2 });
  });
  s.addNotes("숫자 세 개로 앱의 범위를 먼저 보여 줍니다. 테스트 10개는 __tests__ 폴더의 두 파일에 있습니다.");

  // 3. 섹션: 주요 기능
  pres.addSection({ title: "주요 기능" });
  s = pres.addSlide({ masterName: "LG_SECTION", sectionTitle: "주요 기능" });
  s.addText("01", { placeholder: "num" });
  s.addText("주요 기능", { placeholder: "title" });
  s.addText("적고, 끝내고, 고치고, 지운다", { placeholder: "body" });

  // 4. 네 가지 동작
  s = pres.addSlide({ masterName: "LG_CONTENT", sectionTitle: "주요 기능" });
  s.addText("네 가지 동작", { placeholder: "title" });
  s.addText("모든 조작은 목록 안에서 바로 끝납니다", { placeholder: "body" });
  const feats = [
    [L.LuPlus, "추가", "입력 후 Enter를 누르면 목록 맨 위에 추가됩니다. 한글 조합 중 Enter는 무시해 중복 추가를 막습니다."],
    [L.LuCircleCheck, "완료", "체크박스를 누르면 완료로 바뀌고 취소선이 그어집니다. 다시 누르면 진행중으로 돌아갑니다."],
    [L.LuPencil, "수정", "항목을 더블클릭해 그 자리에서 고칩니다. Enter는 저장, Esc는 취소, 빈 값이면 원래 내용을 유지합니다."],
    [L.LuTrash2, "삭제", "휴지통 버튼을 누르면 그 항목만 지워집니다. 나머지 목록은 그대로 남습니다."],
  ];
  for (let i = 0; i < feats.length; i++) {
    const [I, h, d] = feats[i];
    const x = T.M + 0.3 + (i % 2) * 6.1, y = 2.0 + Math.floor(i / 2) * 2.4;
    T.card(s, pres, { x, y, w: 5.8, h: 2.1, fill: C.background2, name: `기능 ${h}` });
    T.iconChip(s, pres, { x: x + 0.35, y: y + 0.35, d: 0.8, icon: await ic(I), name: `기능 ${h}` });
    tb(s, h, { x: x + 1.45, y: y + 0.35, w: 4.0, h: 0.45, fontSize: 20, fontFace: T.BOLD });
    tb(s, d, { x: x + 1.45, y: y + 0.85, w: 4.1, h: 1.1, fontSize: 14, color: C.text2 });
  }

  // 5. 필터 탭 + 화면 예시
  s = pres.addSlide({ masterName: "LG_CONTENT_GREY", sectionTitle: "주요 기능" });
  s.addText("필터 탭", { placeholder: "title" });
  s.addText("보고 싶은 할 일만 골라 봅니다", { placeholder: "body" });
  const tabs = [
    ["전체", "모든 할 일을 보여 줍니다"],
    ["진행중", "아직 끝내지 않은 할 일만 보여 줍니다"],
    ["완료", "끝낸 할 일만 보여 줍니다"],
  ];
  tabs.forEach(([t, d], i) => {
    const y = 2.1 + i * 0.95;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: T.M + 0.3, y, w: 1.3, h: 0.6, rectRadius: 0.3,
      fill: { color: i === 1 ? C.accent1 : C.background1 }, line: { type: "none" }, objectName: `탭 ${t}` });
    tb(s, t, { x: T.M + 0.3, y, w: 1.3, h: 0.6, fontSize: 16, fontFace: T.BOLD, align: "center", valign: "middle",
      color: i === 1 ? C.background1 : C.text1 });
    tb(s, d, { x: T.M + 1.85, y, w: 4.4, h: 0.6, valign: "middle" });
  });
  T.card(s, pres, { x: T.M + 0.3, y: 5.05, w: 5.95, h: 1.4, name: "필터 팁" });
  T.iconChip(s, pres, { x: T.M + 0.55, y: 5.35, d: 0.7, icon: await ic(L.LuSparkles), name: "필터 팁" });
  tb(s, "새 할 일을 추가하면 자동으로 '전체' 탭으로 돌아가, 방금 넣은 항목이 필터에 가려지지 않습니다.",
    { x: T.M + 1.5, y: 5.25, w: 4.55, h: 1.0, fontSize: 14, valign: "middle" });

  // 오른쪽: 앱 화면 예시 (도형으로 그림)
  const ax = 7.4, ay = 1.95, aw = 5.1;
  T.card(s, pres, { x: ax, y: ay, w: aw, h: 4.5, name: "앱 화면 예시" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ax + 0.35, y: ay + 0.35, w: aw - 0.7, h: 0.55, rectRadius: 0.1,
    fill: { color: C.background1 }, line: { color: "D9D3C7", width: 1 }, objectName: "입력창" });
  tb(s, "할 일을 입력하고 Enter", { x: ax + 0.55, y: ay + 0.35, w: aw - 1.1, h: 0.55, fontSize: 14, color: C.accent3, valign: "middle" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ax + 0.35, y: ay + 1.1, w: aw - 0.7, h: 0.55, rectRadius: 0.12,
    fill: { color: C.background2 }, line: { type: "none" }, objectName: "탭 목록" });
  const tw = (aw - 0.7 - 0.1) / 3;
  ["전체", "진행중", "완료"].forEach((t, i) => {
    const x = ax + 0.4 + i * tw;
    if (i === 1) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: ay + 1.15, w: tw, h: 0.45, rectRadius: 0.1,
      fill: { color: C.background1 }, line: { type: "none" }, objectName: "선택된 탭" });
    tb(s, t, { x, y: ay + 1.15, w: tw, h: 0.45, fontSize: 14, align: "center", valign: "middle",
      fontFace: i === 1 ? T.BOLD : T.BODY, color: i === 1 ? C.text1 : C.accent3 });
  });
  const trash = await ic(L.LuTrash2, T.HEX.midGrey);
  ["장보기", "보고서 초안 작성", "운동 30분"].forEach((t, i) => {
    const y = ay + 1.95 + i * 0.75;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ax + 0.5, y: y + 0.14, w: 0.32, h: 0.32, rectRadius: 0.06,
      fill: { color: C.background1 }, line: { color: C.text2, width: 1.25 }, objectName: `체크박스 ${i + 1}` });
    tb(s, t, { x: ax + 1.05, y, w: aw - 2.0, h: 0.6, fontSize: 16, valign: "middle" });
    s.addImage({ data: trash, x: ax + aw - 0.8, y: y + 0.15, w: 0.3, h: 0.3, objectName: `삭제 버튼 ${i + 1}` });
  });
  s.addNotes("오른쪽 화면은 '진행중' 탭을 고른 상태입니다. 완료 필터에서 체크를 풀면 그 항목은 목록에서 바로 사라집니다.");

  // 6. 섹션: 기술 구성
  pres.addSection({ title: "기술 구성" });
  s = pres.addSlide({ masterName: "LG_SECTION", sectionTitle: "기술 구성" });
  s.addText("02", { placeholder: "num" });
  s.addText("기술 구성", { placeholder: "title" });
  s.addText("가벼운 스택, 서버 없는 구조", { placeholder: "body" });

  // 7. 기술 스택
  s = pres.addSlide({ masterName: "LG_CONTENT", sectionTitle: "기술 구성" });
  s.addText("기술 스택", { placeholder: "title" });
  s.addText("검증된 최신 웹 기술로 빠르게 만들고 쉽게 고칩니다", { placeholder: "body" });
  const stack = [
    [L.LuLayers, "Next.js 16", "App Router, Turbopack 개발 서버"],
    [L.LuAtom, "React 19", "useSyncExternalStore로 상태 구독"],
    [L.LuCode, "TypeScript", "Todo 타입으로 데이터 구조 고정"],
    [L.LuPaintbrush, "Tailwind CSS v4", "유틸리티 클래스로 화면 스타일링"],
    [L.LuComponent, "shadcn/ui", "Input, Checkbox, Tabs, Button 컴포넌트"],
    [L.LuFlaskConical, "Vitest", "Testing Library로 사용자 동작 검증"],
  ];
  for (let i = 0; i < stack.length; i++) {
    const [I, h, d] = stack[i];
    const x = T.M + 0.3 + (i % 3) * 4.1, y = 2.0 + Math.floor(i / 3) * 2.4;
    T.card(s, pres, { x, y, w: 3.8, h: 2.1, fill: C.background2, name: `스택 ${h}` });
    T.iconChip(s, pres, { x: x + 0.35, y: y + 0.35, d: 0.7, icon: await ic(I), name: `스택 ${h}` });
    tb(s, h, { x: x + 1.25, y: y + 0.35, w: 2.4, h: 0.7, fontSize: 20, fontFace: T.BOLD, valign: "middle" });
    tb(s, d, { x: x + 0.35, y: y + 1.25, w: 3.1, h: 0.7, fontSize: 14, color: C.text2 });
  }

  // 8. 데이터 흐름
  s = pres.addSlide({ masterName: "LG_CONTENT_GREY", sectionTitle: "기술 구성" });
  s.addText("데이터 흐름", { placeholder: "title" });
  s.addText("서버와 DB 없이 브라우저 저장소 하나로 동작합니다", { placeholder: "body" });
  const flow = [
    [L.LuKeyboard, "사용자 입력", "TodoApp 컴포넌트에서 추가·체크·수정·삭제"],
    [L.LuWorkflow, "useTodos 훅", "목록을 바꾸는 네 가지 함수를 한곳에 모음"],
    [L.LuDatabase, "localStorage", "'todos' 키에 JSON으로 저장"],
    [L.LuMonitor, "화면 갱신", "useSyncExternalStore가 변경을 구독해 다시 그림"],
  ];
  const fw = 2.65, fg = 0.42;
  for (let i = 0; i < flow.length; i++) {
    const [I, h, d] = flow[i];
    const x = T.M + 0.3 + i * (fw + fg);
    T.card(s, pres, { x, y: 2.0, w: fw, h: 2.9, name: `흐름 ${i + 1}` });
    tb(s, `0${i + 1}`, { x: x + 0.3, y: 2.25, w: 1.0, h: 0.4, fontSize: 14, fontFace: T.BOLD, color: C.accent1 });
    T.iconChip(s, pres, { x: x + 0.3, y: 2.7, d: 0.7, icon: await ic(I), name: `흐름 ${h}` });
    tb(s, h, { x: x + 0.3, y: 3.55, w: fw - 0.5, h: 0.45, fontSize: 18, fontFace: T.BOLD });
    tb(s, d, { x: x + 0.3, y: 4.0, w: fw - 0.5, h: 0.8, fontSize: 14, color: C.text2 });
    if (i < flow.length - 1)
      s.addImage({ data: await ic(L.LuChevronRight, T.HEX.activeRed), x: x + fw + 0.06, y: 3.3, w: 0.3, h: 0.3, objectName: `화살표 ${i + 1}` });
  }
  const notes = [
    [L.LuRefreshCw, "새로고침해도 목록과 완료 표시가 그대로 남습니다"],
    [L.LuAppWindow, "다른 탭에서 바꾼 내용도 storage 이벤트로 바로 반영됩니다"],
  ];
  for (let i = 0; i < notes.length; i++) {
    const [I, t] = notes[i];
    const x = T.M + 0.3 + i * 6.1;
    T.card(s, pres, { x, y: 5.3, w: 5.8, h: 1.1, name: `특징 ${i + 1}` });
    s.addImage({ data: await ic(I, T.HEX.activeRed), x: x + 0.35, y: 5.6, w: 0.5, h: 0.5, objectName: `특징 아이콘 ${i + 1}` });
    tb(s, t, { x: x + 1.1, y: 5.3, w: 4.5, h: 1.1, valign: "middle" });
  }

  // 9. 품질 관리
  pres.addSection({ title: "품질" });
  s = pres.addSlide({ masterName: "LG_CONTENT", sectionTitle: "품질" });
  s.addText("품질 관리", { placeholder: "title" });
  s.addText("사용자가 실제로 하는 동작 그대로 테스트합니다", { placeholder: "body" });
  T.card(s, pres, { x: T.M + 0.3, y: 2.0, w: 3.6, h: 4.4, fill: C.accent1, name: "테스트 수" });
  tb(s, "10", { x: T.M + 0.7, y: 2.4, w: 2.8, h: 1.6, fontSize: 88, fontFace: T.BOLD, color: C.background1, valign: "middle" });
  tb(s, "사용자 시나리오 테스트", { x: T.M + 0.7, y: 4.1, w: 2.8, h: 0.5, fontSize: 20, fontFace: T.BOLD, color: C.background1 });
  tb(s, "Vitest + Testing Library\nbun run test로 실행", { x: T.M + 0.7, y: 4.7, w: 2.8, h: 1.2, color: C.background1 });
  const groups = [
    ["기본 동작 · 5개", ["입력 후 Enter로 맨 위에 추가", "체크하면 완료 표시와 취소선", "삭제하면 그 항목만 사라짐", "더블클릭으로 그 자리에서 수정", "새로고침 후에도 목록 유지"]],
    ["필터 · 5개", ["전체 탭은 모든 항목 표시", "진행중 탭은 미완료만 표시", "완료 탭은 완료만 표시", "완료 탭에서 체크 해제 시 사라짐", "새 항목 추가 시 전체 탭으로 전환"]],
  ];
  groups.forEach(([h, items], i) => {
    const x = T.M + 4.2 + i * 4.1;
    T.card(s, pres, { x, y: 2.0, w: 3.8, h: 4.4, fill: C.background2, name: `테스트 그룹 ${i + 1}` });
    tb(s, h, { x: x + 0.35, y: 2.3, w: 3.1, h: 0.5, fontSize: 20, fontFace: T.BOLD });
    s.addText(items.map((t, j) => ({ text: t, options: { bullet: true, breakLine: j < items.length - 1 } })),
      { x: x + 0.35, y: 2.95, w: 3.2, h: 3.2, fontSize: 14, color: C.text2, paraSpaceAfter: 8, margin: 0, valign: "top", isTextBox: true });
  });
  s.addNotes("PR을 열면 GitHub Actions에서 Claude Code 자동 리뷰도 함께 돌아갑니다.");

  // 10. 다음 단계
  pres.addSection({ title: "다음 단계" });
  s = pres.addSlide({ masterName: "LG_CONTENT_GREY", sectionTitle: "다음 단계" });
  s.addText("다음 단계", { placeholder: "title" });
  s.addText("한 번 구현해 본 확장 기능을 다시 다듬어 차례로 넣습니다", { placeholder: "body" });
  const next = [
    [L.LuCalendar, "마감일", "할 일마다 날짜를 붙이고 지난 항목을 구분"],
    [L.LuArrowUpDown, "정렬", "추가순, 마감일순 등 원하는 순서로 보기"],
    [L.LuSearch, "검색", "키워드로 할 일을 바로 찾기"],
    [L.LuTag, "카테고리", "업무·개인 등 분류로 묶어 보기"],
  ];
  for (let i = 0; i < next.length; i++) {
    const [I, h, d] = next[i];
    const x = T.M + 0.3 + i * 3.07;
    T.card(s, pres, { x, y: 2.1, w: 2.8, h: 3.0, name: `다음 ${h}` });
    T.iconChip(s, pres, { x: x + 0.35, y: 2.45, d: 0.8, icon: await ic(I), name: `다음 ${h}` });
    tb(s, h, { x: x + 0.35, y: 3.55, w: 2.1, h: 0.5, fontSize: 22, fontFace: T.BOLD });
    tb(s, d, { x: x + 0.35, y: 4.15, w: 2.1, h: 1.5, fontSize: 14, color: C.text2 });
  }
  s.addNotes("네 기능은 한 번 구현했다가 되돌린 상태입니다(커밋 bf2ffb4 → 3bf4a62). 테스트를 먼저 쓰고 하나씩 다시 넣는 것을 제안합니다.");

  // 11. 마무리
  pres.addSection({ title: "마무리" });
  s = pres.addSlide({ masterName: "LG_CLOSING", sectionTitle: "마무리" });
  s.addText("감사합니다", { placeholder: "title" });
  s.addText("Todo App | Claude Code 실습 프로젝트", { placeholder: "body" });

  await T.finalize(pres, out);
  console.log("wrote", out);
})();
