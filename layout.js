/* =========================================================
   공통 헤더 · 메뉴 · 푸터 · 언어 전환(KO/EN) · 수정하지 않아도 돼요
   서비스 메뉴는 config.js 의 services 에서 바꿔요. (한 줄 추가하면 상단 메뉴에 바로 나타나요)
   영어 문구는 각 페이지 HTML 의 data-en="..." 안에 있어요.
   ========================================================= */
(function () {
  const CFG = window.MATSPACE_CONFIG || {};
  const body = document.body;
  const ROOT = body.dataset.root || "";
  const PREVIEW = !!window.__PREVIEW__;
  const link = p => (PREVIEW ? "#/" + p : ROOT + (p || "./"));
  const img = f => (window.__ASSETS__ && window.__ASSETS__[f]) || ROOT + "images/" + f;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const services = CFG.services || [];
  // 놀이터(가볍게 즐기는 기능) 목록 — 새 기능이 생기면 여기에 한 줄 추가해요
  const play = [
    { ko: "오늘 내 컨디션", en: "My Condition Today", dKo: "오늘의 기운을 1분 만에 확인해요", dEn: "Check today's energy in a minute", path: "today/index.html" },
    { ko: "아바타 포토", en: "Avatar Photo", dKo: "내 일주 아바타에 내 사진을 넣어요", dEn: "Put your photo into your avatar", path: "photo/" },
    { ko: "업보 청산", en: "Let It Go", dKo: "마음속 이야기를 태워 내려놓아요", dEn: "Burn what's on your mind and let it go", path: "karma/" }
  ];
  const PLAY_PAGES = ["today", "photo", "karma"];
  const esc = s => String(s).replace(/"/g, "&quot;");
  // 한국어/영어 두 가지를 가진 텍스트 조각
  const t = (ko, en, tag = "span", attrs = "") => `<${tag} ${attrs} data-en="${esc(en)}">${ko}</${tag}>`;

  const logo = `
    <span class="logo-mark"><img src="${img("logo-symbol.svg")}" alt="" /></span>
    <img class="logo-word" src="${img("logo-wordmark.svg")}" alt="Mat Space" />`;
  const langBtn = `<button class="lang-btn" data-lang-toggle aria-label="Language / 언어"><span data-l="ko">KO</span><span data-l="en">EN</span></button>`;

  /* ---------- 헤더 ---------- */
  $("#site-header").outerHTML = `
  <header class="header" id="header">
    <div class="container header-inner">
      <a data-link="" class="logo" aria-label="Mat Space">${logo}</a>
      <nav class="nav" aria-label="Menu">
        ${services.map(sv => t(sv.name, sv.nameEn || sv.name, "a", `data-link="${sv.path}" data-nav="service"`)).join("")}
        <div class="nav-drop">
          <button class="nav-drop-btn" aria-haspopup="true" data-nav="play">${t("놀이터", "Playground")} <span class="arrow" aria-hidden="true">▾</span></button>
          <div class="nav-drop-menu wide">
            ${play.map(p => t(`<b>${p.ko}</b><small>${p.dKo}</small>`, `<b>${p.en}</b><small>${p.dEn}</small>`, "a", `data-link="${p.path}"`)).join("")}
          </div>
        </div>
      </nav>
      <div class="header-right">
        ${langBtn}
        <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
      </div>
    </div>
  </header>
  <div class="mobile-menu" id="mobileMenu" hidden>
    <nav class="container">
      ${services.map(sv => t(sv.name, sv.nameEn || sv.name, "a", `data-link="${sv.path}"`)).join("")}
      ${t("놀이터", "Playground", "p", 'class="mm-group"')}
      ${play.map(p => t("└ " + p.ko, "└ " + p.en, "a", `class="mm-sub" data-link="${p.path}"`)).join("")}
    </nav>
  </div>`;

  /* ---------- 사업자 정보 · 약관 링크 (바꾸려면 이 부분만 고치세요) ---------- */
  const COMPANY = {
    name: "맛스페이스 주식회사",
    ceo: "김도희",
    bizNo: "260-88-03892",
    mailOrderNo: "제2026-서울영등포-2451호",
    address: "서울특별시 영등포구 선유서로21길 14 2층 201-640호",
    phone: "1588-3008 (고객번호 1493-4472)",
    hosting: "Google LLC (Firebase Hosting)",
    en: {
      name: "Mat Space Co., Ltd.",
      ceo: "Dohee Kim",
      mailOrderNo: "2026-Seoul Yeongdeungpo-2451",
      address: "#201-640, 2F, 14, Seonyu-seo-ro 21-gil, Yeongdeungpo-gu, Seoul, Republic of Korea",
      phone: "1588-3008 (Customer No. 1493-4472)"
    }
  };
  const LEGAL = { terms: "legal/terms/", privacy: "legal/privacy/", refund: "" };

  /* ---------- 푸터 ---------- */
  const C = Object.assign({}, COMPANY, CFG.company || {}), E = C.en || {};
  const LG = Object.assign({}, LEGAL, CFG.legal || {});
  $("#site-footer").outerHTML = `
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <a data-link="" class="logo">${logo}</a>
        ${t("나를 이해하는 웰니스, 맛스페이스", "Wellness for understanding yourself — Mat Space", "p", 'class="footer-desc"')}
      </div>
      <div class="footer-cols">
        <div>
          ${t("서비스", "Services", "p", 'class="footer-key"')}
          ${services.map(s => t(s.name, s.nameEn || s.name, "a", `data-link="${s.path}"`)).join("")}
        </div>
        <div>
          ${t("놀이터", "Playground", "p", 'class="footer-key"')}
          ${play.map(p => t(p.ko, p.en, "a", `data-link="${p.path}"`)).join("")}
        </div>
        <div>
          ${t("회사", "Company", "p", 'class="footer-key"')}
          ${t("회사소개", "About", "a", 'data-link="#about"')}
          ${t("공고", "Notice", "a", 'data-link="notice/"')}
        </div>
        <div>
          <p class="footer-key">Contact us</p>
          <a href="mailto:${CFG.email}">${CFG.email}</a>
          <a class="insta-link" target="_blank" rel="noopener">Instagram @matspace.official</a>
        </div>
      </div>
    </div>
    <div class="container footer-legal">${[
      [LG.terms, "이용약관", "Terms of Service", ""],
      [LG.privacy, "개인정보처리방침", "Privacy Policy", ""],
      [LG.refund, "환불정책", "Refund Policy", ""]
    ].filter(x => x[0]).map(x => t(x[1], x[2], "a", `${/^https?:/.test(x[0]) ? `href="${x[0]}" target="_blank" rel="noopener"` : `data-link="${x[0]}"`}${x[3] ? ' class="strong"' : ""}`)).join("")}</div>
    <div class="container footer-biz">
      <p>${[
        ["상호", "Company", C.name, E.name],
        ["대표이사", "CEO", C.ceo, E.ceo],
        ["사업자등록번호", "Business Reg. No.", C.bizNo, C.bizNo],
        ["통신판매업 신고번호", "E-commerce Reg. No.", C.mailOrderNo, E.mailOrderNo],
        ["주소", "Address", C.address, E.address],
        ["전화", "Tel", C.phone, E.phone],
        ["이메일", "Email", CFG.email, CFG.email],
        ["호스팅 서비스 제공", "Hosting", C.hosting, C.hosting]
      ].filter(x => x[2]).map(x => `<span>${t(x[0], x[1])} ${t(x[2], x[3] || x[2])}</span>`).join("")}</p>
    </div>
    <div class="container footer-ip">${t("짝꿍사주의 기획과 점수 산출 로직은 영업비밀로 관리되며, 한국특허정보원 영업비밀 원본증명서비스를 통해 원본 시점을 증명받았습니다(2026.12.03). 화면과 캐릭터는 저작권 등으로 보호됩니다. 무단 복제·모방·유사 서비스 출시 시 부정경쟁방지법, 저작권법 등에 따라 민·형사상 책임을 묻습니다.", "Jjakgung Saju's planning and score calculation logic are managed as trade secrets, and their original timestamp was certified through the Korea Institute of Patent Information's trade-secret original-certification service (2026.12.03). Screens and characters are protected by copyright and related laws. Unauthorized copying, imitation, or launching a similar service will result in civil and criminal liability under the Unfair Competition Prevention and Trade Secret Protection Act, the Copyright Act, and other laws.", "p")}</div>
    <div class="container footer-bottom">
      <p>© <span class="year"></span> Mat Space. All rights reserved.<br />
        ${t("이 사이트의 모든 콘텐츠에 대한 권리는 맛스페이스(Mat Space)에 있습니다.", "All rights to the content of this site belong to Mat Space.")}</p>
      ${t("관리자", "Admin", "a", 'class="admin-link" id="btnAdmin" data-link="notice/#admin"')}
    </div>
  </footer>`;

  /* ---------- 링크 채우기 ---------- */
  $$("[data-link]").forEach(a => {
    const v = a.dataset.link;
    if (v.startsWith("#")) a.href = link("") + v;
    else { const [p, hash] = v.split("#"); a.href = link(p) + (hash ? "#" + hash : ""); }
  });
  $$(".app-link").forEach(a => (a.href = CFG.appStoreUrl));
  $$(".insta-link").forEach(a => (a.href = CFG.instagramUrl));
  $$(".year").forEach(el => (el.textContent = new Date().getFullYear()));

  /* ---------- 언어 전환 ---------- */
  const store = {
    get() { try { return localStorage.getItem("matspace-lang"); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem("matspace-lang", v); } catch (e) {} }
  };
  const titleKo = document.title;
  function applyLang(lang) {
    document.documentElement.lang = lang;
    $$("[data-en]").forEach(el => {
      if (el.dataset.ko === undefined) el.dataset.ko = el.innerHTML;
      el.innerHTML = lang === "en" ? el.dataset.en : el.dataset.ko;
    });
    $$("[data-en-placeholder]").forEach(el => {
      if (el.dataset.koPlaceholder === undefined) el.dataset.koPlaceholder = el.placeholder;
      el.placeholder = lang === "en" ? el.dataset.enPlaceholder : el.dataset.koPlaceholder;
    });
    document.title = lang === "en" && body.dataset.titleEn ? body.dataset.titleEn : titleKo;
    $$("[data-lang-toggle] span").forEach(s => s.classList.toggle("on", s.dataset.l === lang));
    window.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }
  window.MATSPACE_LANG = () => document.documentElement.lang === "en" ? "en" : "ko";
  window.MATSPACE_APPLY_LANG = () => applyLang(window.MATSPACE_LANG());
  const urlLang = new URLSearchParams(location.search).get("lang");
  const browserEn = !/^ko/i.test(navigator.language || "ko");
  applyLang(urlLang || store.get() || (browserEn ? "en" : "ko"));
  document.addEventListener("click", e => {
    if (!e.target.closest("[data-lang-toggle]")) return;
    const next = window.MATSPACE_LANG() === "en" ? "ko" : "en";
    store.set(next);
    applyLang(next);
  });

  /* ---------- 헤더 스크롤 / 모바일 메뉴 ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menu = $("#mobileMenu");
  const menuBtn = $("#menuBtn");
  const setMenu = open => {
    menu.hidden = !open;
    menuBtn.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    body.classList.toggle("no-scroll", open);
  };
  menuBtn.addEventListener("click", () => setMenu(menu.hidden));
  const drop = $(".nav-drop");
  if (drop) {
    $(".nav-drop-btn").addEventListener("click", e => { e.stopPropagation(); drop.classList.toggle("open"); });
    document.addEventListener("click", () => drop.classList.remove("open"));
  }
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });


  /* ---------- 스크롤 등장 효과 ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 })
    : null;
  const reveal = () => $$(".reveal:not(.in)").forEach(el => (io ? io.observe(el) : el.classList.add("in")));

  const markNav = () => {
    const page = body.dataset.page;
    $$("[data-nav]").forEach(a => a.classList.toggle("active",
      (a.dataset.nav === "service" && (a.dataset.link||"").replace(/\/$/,"").replace(/\//g,"-") === page) ||
      (a.dataset.nav === "play" && PLAY_PAGES.includes(page)) || a.dataset.nav === page));
  };

  /* ---------- 미리보기 전용: 페이지 전환 ---------- */
  if (PREVIEW) {
    const route = () => {
      const h = decodeURIComponent(location.hash.slice(2));
      const [path, anchor] = h.split("#");
      let found = false;
      $$(".pv-page").forEach(p => { const on = p.dataset.path === path; p.hidden = !on; if (on) { found = true; body.dataset.page = p.dataset.page; } });
      if (!found) { $$(".pv-page").forEach(p => (p.hidden = p.dataset.path !== "")); body.dataset.page = "home"; }
      markNav(); reveal(); onScroll();
      if (anchor === "admin") { window.scrollTo(0, 0); window.openAdminLogin && window.openAdminLogin(); }
      else if (anchor && $("#" + anchor)) setTimeout(() => $("#" + anchor).scrollIntoView(), 30);
      else window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", route);
    route();
  } else {
    markNav(); reveal();
  }
})();
