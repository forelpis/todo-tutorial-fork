// LG Electronics 발표 템플릿 공통 모듈: 테마, 레이아웃, 공용 도형 헬퍼
const path = require("path");
const fs = require("fs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const JSZip = require("jszip");

const { applyTheme } = require("./apply_theme.cjs");

// LG 브랜드 컬러 (lg.com/global/our-identity/color)
const HEX = {
  activeRed: "FD312E",
  heritageRed: "A50034",
  warmGrey: "F0ECE4",
  lgGray: "4D4D4D", // 로고타입용 LG Gray (K70)
  black: "000000",
  white: "FFFFFF",
  softPink: "FFD9D8",
  midGrey: "8A8680",
};

// LG스마트체는 굵기마다 별도 패밀리로 등록되어 있다 (PowerPoint는 이 이름으로 찾는다)
const BODY = "LG스마트체 Regular";
const BOLD = "LG스마트체 Bold";

const THEME = {
  name: "LG Electronics",
  headFontFace: BOLD,
  bodyFontFace: BODY,
  colors: {
    dk1: HEX.black,
    lt1: HEX.white,
    dk2: HEX.lgGray,
    lt2: HEX.warmGrey,
    accent1: HEX.activeRed,
    accent2: HEX.heritageRed,
    accent3: HEX.midGrey,
    accent4: HEX.softPink,
    accent5: "2B2B2B",
    accent6: "D9D3C7",
    hlink: HEX.activeRed,
    folHlink: HEX.heritageRed,
  },
};

const W = 13.333;
const H = 7.5;
const M = 0.6; // 좌우 여백

// LG 시그니처 그라디언트 배경 (PNG)
async function gradientPng(from, to, angle) {
  const [x2, y2] = angle === "diag" ? ["100%", "100%"] : ["100%", "0%"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="${x2}" y2="${y2}">
      <stop offset="0%" stop-color="#${from}"/><stop offset="100%" stop-color="#${to}"/>
    </linearGradient></defs>
    <rect width="1920" height="1080" fill="url(#g)"/></svg>`;
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function iconPng(Icon, color = "FFFFFF", size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(Icon, { color: "#" + color, size: String(size) })
  );
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// 레이아웃 정의
async function defineLayouts(pres, footerText) {
  const C = pres.SchemeColor;
  const bgTitle = await gradientPng(HEX.activeRed, HEX.heritageRed, "diag");
  const bgSection = await gradientPng(HEX.heritageRed, HEX.black, "diag");

  const footer = (dark) => [
    {
      text: {
        text: footerText,
        options: {
          x: M, y: 6.95, w: 6, h: 0.3, fontSize: 10, margin: 0,
          color: dark ? C.background1 : C.accent3,
        },
      },
    },
  ];
  const slideNumber = (dark) => ({
    x: W - M - 0.8, y: 6.95, w: 0.8, h: 0.3, fontSize: 10, align: "right",
    color: dark ? "FFFFFF" : HEX.midGrey, margin: 0,
  });
  const wordmark = (color) => ({
    text: {
      text: "LG Electronics",
      options: { x: M, y: 0.5, w: 4, h: 0.4, fontSize: 14, fontFace: BOLD, color, margin: 0 },
    },
  });

  pres.defineSlideMaster({
    title: "LG_TITLE",
    background: { data: bgTitle },
    objects: [
      wordmark(C.background1),
      { placeholder: { options: { name: "title", type: "title", x: M, y: 2.3, w: 10, h: 1.7,
        fontSize: 48, fontFace: BOLD, color: C.background1, align: "left", valign: "bottom", margin: 0 }, text: "발표 제목" } },
      { placeholder: { options: { name: "body", type: "body", x: M, y: 4.15, w: 10, h: 0.9,
        fontSize: 20, color: C.background1, valign: "top", margin: 0 }, text: "부제목" } },
      { placeholder: { options: { name: "meta", type: "body", x: M, y: 6.2, w: 8, h: 0.5,
        fontSize: 14, color: C.background1, valign: "bottom", margin: 0 }, text: "부서명 | 날짜" } },
    ],
  });

  pres.defineSlideMaster({
    title: "LG_SECTION",
    background: { data: bgSection },
    objects: [
      { placeholder: { options: { name: "num", type: "body", x: M, y: 1.9, w: 4, h: 1.3,
        fontSize: 72, fontFace: BOLD, color: C.accent1, valign: "bottom", margin: 0 }, text: "01" } },
      { placeholder: { options: { name: "title", type: "title", x: M, y: 3.3, w: 11, h: 1.1,
        fontSize: 40, fontFace: BOLD, color: C.background1, align: "left", valign: "top", margin: 0 }, text: "섹션 제목" } },
      { placeholder: { options: { name: "body", type: "body", x: M, y: 4.45, w: 11, h: 0.8,
        fontSize: 18, color: C.accent4, valign: "top", margin: 0 }, text: "섹션 설명" } },
      ...footer(true),
    ],
    slideNumber: slideNumber(true),
  });

  const content = (title, bg) =>
    pres.defineSlideMaster({
      title,
      background: { color: bg },
      objects: [
        { ellipse: { x: M, y: 0.68, w: 0.16, h: 0.16, fill: { color: C.accent1 }, line: { type: "none" } } },
        { placeholder: { options: { name: "title", type: "title", x: M + 0.3, y: 0.45, w: W - 2 * M - 0.3, h: 0.65,
          fontSize: 32, fontFace: BOLD, color: C.text1, align: "left", valign: "middle", margin: 0 }, text: "슬라이드 제목" } },
        { placeholder: { options: { name: "body", type: "body", x: M + 0.3, y: 1.15, w: W - 2 * M - 0.3, h: 0.5,
          fontSize: 16, color: C.text2, valign: "top", margin: 0 }, text: "핵심 메시지 한 줄" } },
        ...footer(false),
      ],
      slideNumber: slideNumber(false),
    });
  content("LG_CONTENT", C.background1);
  content("LG_CONTENT_GREY", C.background2);

  pres.defineSlideMaster({
    title: "LG_CLOSING",
    background: { data: bgTitle },
    objects: [
      wordmark(C.background1),
      { placeholder: { options: { name: "title", type: "title", x: M, y: 2.6, w: W - 2 * M, h: 1.3,
        fontSize: 54, fontFace: BOLD, color: C.background1, align: "center", valign: "middle", margin: 0 }, text: "감사합니다" } },
      { placeholder: { options: { name: "body", type: "body", x: M, y: 4.0, w: W - 2 * M, h: 0.8,
        fontSize: 18, color: C.background1, align: "center", valign: "top", margin: 0 }, text: "문의처" } },
    ],
  });
}

// 둥근 카드 (그림자 포함)
function card(slide, pres, { x, y, w, h, fill, name }) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h, rectRadius: 0.15, objectName: name,
    fill: { color: fill || pres.SchemeColor.background1 }, line: { type: "none" },
    shadow: { type: "outer", color: "000000", opacity: 0.12, blur: 8, offset: 2, angle: 90 },
  });
}

// 빨간 원 안의 아이콘
function iconChip(slide, pres, { x, y, d = 0.7, icon, fill, name }) {
  slide.addShape(pres.shapes.OVAL, {
    x, y, w: d, h: d, objectName: name + " 원",
    fill: { color: fill || pres.SchemeColor.accent1 }, line: { type: "none" },
  });
  const p = d * 0.25;
  slide.addImage({ data: icon, x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p, objectName: name + " 아이콘" });
}

// 테마 적용 + 한글(ea) 폰트까지 테마에 기록
async function finalize(pres, file) {
  await pres.writeFile({ fileName: file });
  await applyTheme(file, THEME);
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const themes = Object.keys(zip.files).filter((f) => /^ppt\/theme\/theme\d+\.xml$/.test(f));
  for (const t of themes) {
    let xml = await zip.file(t).async("string");
    // 제목(major)은 Bold, 본문(minor)은 Regular를 한글(ea, Hang) 자리에도 넣는다
    const fix = (block, font) =>
      block
        .replace(/<a:ea typeface="[^"]*"\s*\/>/, `<a:ea typeface="${font}"/>`)
        .replace(/<a:font script="Hang" typeface="[^"]*"\s*\/>/, `<a:font script="Hang" typeface="${font}"/>`);
    xml = xml
      .replace(/<a:majorFont>[\s\S]*?<\/a:majorFont>/, (b) => fix(b, BOLD))
      .replace(/<a:minorFont>[\s\S]*?<\/a:minorFont>/, (b) => fix(b, BODY));
    zip.file(t, xml);
  }
  // 한글을 글자 단위가 아니라 단어(띄어쓰기) 단위로 줄바꿈: 기본 문단 스타일에 eaLnBrk="0"
  const styled = Object.keys(zip.files).filter((f) =>
    /^ppt\/(presentation|slideMasters\/slideMaster\d+|slideLayouts\/slideLayout\d+|slides\/slide\d+)\.xml$/.test(f));
  for (const f of styled) {
    let xml = await zip.file(f).async("string");
    xml = xml
      .replace(/eaLnBrk="1"/g, 'eaLnBrk="0"')
      // 텍스트 언어를 한국어로 지정해야 PowerPoint가 한글 단어 단위 줄바꿈을 적용한다
      .replace(/\blang="en-US"(?![^>]*altLang)/g, 'lang="ko-KR" altLang="en-US"')
      .replace(/<a:(lvl\dpPr|pPr)\b(?![^>]*eaLnBrk)([^>]*?)(\/?)>/g, '<a:$1$2 eaLnBrk="0"$3>');
    zip.file(f, xml);
  }
  // 폴더 항목 없이 파일만 다시 묶는다 (클라우드 공동 편집 호환)
  const clean = new JSZip();
  for (const [n, f] of Object.entries(zip.files)) if (!f.dir) clean.file(n, await f.async("nodebuffer"), { createFolders: false });
  fs.writeFileSync(file, await clean.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
}

module.exports = { HEX, BODY, BOLD, THEME, W, H, M, defineLayouts, card, iconChip, iconPng, finalize };
