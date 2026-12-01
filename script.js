const PROJECTS = [
  {
    id: "mytask",
    category: "uiux",
    tags: ["Figma"],
    images: ["images/mytask-1.webp", "images/mytask-2.webp", "images/mytask-3.webp"],
    code: "",
    demo: "",
    en: {
      title: "MyTask",
      type: "Mobile UI/UX Design | Figma",
      description: "A task management app that helps users organize their daily tasks, mark completed tasks, and keep track of overdue tasks through reminder notifications.",
      captions: ["Sign in", "Uncompleted tasks", "Completed tasks"],
      note: "One of my first projects, made at the beginning as a beginner."
    },
    ar: {
      title: "MyTask",
      type: "تصميم واجهات تطبيقات | Figma – UI/UX",
      description: "تطبيق لإدارة المهام يساعد المستخدم على تنظيم مهامه اليومية، وتحديد المهام المكتملة، ومتابعة المهام المتأخرة من خلال إشعارات تذكيرية.",
      captions: ["تسجيل الدخول", "المهام غير المكتملة", "المهام المكتملة"],
      note: "من أوائل مشاريعي، عملته في البداية كمبتدئة."
    }
  },
  {
    id: "space",
    category: "web",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "SQLite", "Render"],
    images: ["images/space1.png", "images/space2.png"],
    code: "https://github.com/eng1JURI/SPACE",
    demo: "https://space-b1oe.onrender.com/",
    en: {
      title: "SPACE",
      type: "Web Development",
      description: "A web platform where users can create accounts, write, schedule their posts, and interact with other users’ quotes through likes.",
      captions: ["SPACE Dark mode", "SPACE Light mode"]
    },
    ar: {
      title: "SPACE",
      type: "تطوير مواقع | Web Development",
      description: "منصة تتيح للمستخدمين إنشاء حسابات، وكتابة الاقتباسات، جدولة نشرها، والتفاعل مع اقتباسات الآخرين من خلال الإعجاب.",
      captions: ["الصفحة الرئيسية لموقع SPACE"]
    }
  },
  {
    id: "rukn",
    category: "uiux",
    tags: ["Figma"],
    images: ["images/welcome.png", "images/login.png","images/main.png","images/list.png","images/details.png","images/reservation.png",  "images/check.png"],
    code: "",
    demo: "",
    en: {
      title: "Rukn",
      type: "Mobile UI/UX Design | Figma",
      description: "An app that helps students find quiet study spaces by viewing the quietness level of different locations and reserving a seat.",
      captions: ["Welcome screen","Login", "Choose quiet level and duration","Explore places",  "Place details", "Reserve a place", "Reservation confirmation"]
    },
    ar: {
      title: "ركن",
      type: "تصميم واجهات تطبيقات | Figma – UI/UX",
      description: "تطبيق يساعد الطلاب على العثور على أماكن مناسبة وهادئة للمذاكرة، من خلال الاطلاع على مستوى هدوء المكان وإمكانية حجز مقعد.",
      captions: [ "شاشة الترحيب","تسجيل الدخول", "اختيار مستوى الهدوء والمدة", "استكشاف الأماكن", "تفاصيل المكان", "حجز مكان", "تأكيد الحجز"]
    }
  },
  {
    id: "planner",
    category: "web",
    tags: ["Python", "HTML", "CSS", "JavaScript"],
    images: ["images/planner-1.webp", "images/planner-2.webp"],
    code: "https://github.com/eng1JURI/Study-Planner",
    demo: "https://eng1juri.github.io/Study-Planner/",
    en: {
      title: "Study Planner",
      type: "Web Development",
      description: "A website that helps students organize and track their study tasks, receive task suggestions, and get suggested study sessions to help them complete their work.",
      captions: ["Dark mode", "Light mode"]
    },
    ar: {
      title: "Study Planner",
      type: "تطوير مواقع | Web Development",
      description: "موقع يساعد الطلاب على تنظيم مهامهم الدراسية، ومتابعة إنجازها، والحصول على اقتراحات للمهام وجلسات الدراسة التي تساعدهم على إتمامها.",
      captions: ["الوضع الداكن", "الوضع الفاتح"]
    }
  }
];

const EXPERIENCE = [
  {
    id: "uqu",
    kind: "edu",
    from: "",
    to: "",
    current: true,
    en: { title: "Software Engineering", org: "Umm Al-Qura University", text: "", tags: [] },
    ar: { title: "هندسة البرمجيات", org: "جامعة أم القرى", text: "", tags: [] }
  },
  {
    id: "graduation",
    kind: "project",
    from: "",
    to: "",
    current: true,
    en: { title: "Graduation Project", org: "Path Up", text: "An app that helps people with Down syndrome gain independence.", tags: [] },
    ar: { title: "مشروع التخرج", org: "Path Up", text: "تطبيق يساعد الأشخاص ذوي متلازمة داون على الاستقلال بذاتهم.", tags: [] }
  },
  {
    id: "committee",
    kind: "club",
    from: "",
    to: "",
    current: false,
    en: { title: "Reviewer and Proofreader", org: "Scientific Committee, Computer Club", text: "Reviewing and proofreading everything in the camps: the slides, the presentation, the content to be said, and the deliverables.", tags: [] },
    ar: { title: "مراجِعة ومدقّقة", org: "اللجنة العلمية، نادي الحاسبات", text: "مراجعة وتدقيق كل ما يخص المعسكرات: الشرائح، والعرض، والكلام الذي سيُقال، والتسليمات.", tags: [] }
  },
  {
    id: "control-a",
    kind: "camp",
    from: "",
    to: "",
    current: false,
    en: { title: "Ctrl+A Camp", org: "Computer Club", text: "", tags: ["UI Design track", "From Scratch to Portfolio track"] },
    ar: { title: "معسكر Ctrl+A", org: "نادي الحاسبات", text: "", tags: ["مسار تصميم الواجهات", "مسار من الصفر إلى البورتفوليو"] }
  },
  {
    id: "exploitation",
    kind: "camp",
    from: "",
    to: "",
    current: false,
    en: { title: "Software Exploitation Camp", org: "Computer Club and Tuwaiq Club", text: "", tags: [] },
    ar: { title: "معسكر استغلال البرمجيات", org: "نادي الحاسبات ونادي طويق", text: "", tags: [] }
  },
  {
    id: "summit",
    kind: "camp",
    from: "",
    to: "",
    current: false,
    en: { title: "Summit Path Camp", org: "Tuwaiq Club", text: "", tags: ["Drones track", "Programming & Development track"] },
    ar: { title: "معسكر مسار القمة", org: "نادي طويق", text: "", tags: ["مسار درونز", "مسار برمجة وتطوير"] }
  }
];

const I18N = {
  en: {
    docTitle: "Juri Al-Beshri | Portfolio",
    brand: "Juri Al-Beshri",
    nav_about: "About", nav_experience: "Experience", nav_skills: "Skills", nav_projects: "Projects", nav_contact: "Contact",
    langBtn: "العربية", themeDark: "\u263E Dark", themeLight: "\u2600 Light",
    greet: ["Good night", "Good morning", "Good afternoon", "Good evening"],
    hero_name: "Juri Al\u2011Beshri",
    hero_role: "Software Engineering Student",
    hero_text: "I enjoy learning and exploring technology, and I strive to turn problems into digital solutions by building websites and applications that combine usability, clarity, and functionality.",
    hero_cta: "Explore My Projects",
   
    about_h: "About Me",
    about_text: "A Software Engineering student in Umm Al-Qura University, passionate about learning, programming, and exploring new technologies\u060C Member in Tuwaiq Club and member of the Scientific Committee at the Computer Club, where I seek to develop my skills, exchange knowledge, and explore technical fields and ideas that spark my curiosity.",
    uni_h: "University & Major",
    uni_text: "Umm Al-Qura University - Software Engineering",
    learning_h: "Currently Learning",
    learning: ["Application UI development.", "Web development.", "Requirements analysis.", "UML diagram design."],
    interests_h: "Interests",
    interests: ["Web and application development.", "Artificial Intelligence.", "Digital solution design."],
    exp_h: "Experience", present: "Present",
    type_education: "Education", type_project: "Project", type_club: "Club", type_camp: "Camp",
    kind_edu: "Education", kind_club: "Club", kind_work: "Work", kind_camp: "Camp", kind_project: "Project", st_camps: "Camps", st_projects: "Projects", st_skills: "Skills",
    skills_h: "Skills",
    skillGroups: [
      ["Programming Languages", ["Java", "Python", "JavaScript", "PHP", "Dart"]],
      ["Web Development", ["HTML", "CSS", "JavaScript", "Laravel"]],
      ["Mobile Development", ["Flutter", "Dart"]],
      ["Databases", ["SQLite", "MySQL"]],
      ["Tools & Design", ["Figma", "Git", "GitHub"]]
    ],
    projects_h: "Projects",
    filterAll: "All", cat_web: "Web Development", cat_uiux: "UI/UX Design",
    details: "View details", tech: "Technologies", closeDetails: "Close details",
    contact_h: "Let\u2019s Connect!",
    contact_text: "Your always welcomed to connecting and exchanging ideas about technology, programming, and projects.",
    l_email: "Email", l_github: "GitHub", l_linkedin: "LinkedIn", l_x: "X",
    copy: "Copy email", copied: "Copied!", code: "Code on GitHub", demo: "Project preview", email_btn: "Send an email", menu: "Menu",
    open: "Click to open", openPill: "OPEN", close: "Close",
    footer: "Juri Al-Beshri \u00B7 Umm Al-Qura University", up: "Back to top"
  },
  ar: {
    docTitle: "جوري البشري | البورتفوليو",
    brand: "جوري البشري",
    nav_about: "عني", nav_experience: "الخبرات", nav_skills: "المهارات", nav_projects: "المشاريع", nav_contact: "التواصل",
    langBtn: "English", themeDark: "\u263E داكن", themeLight: "\u2600 فاتح",
    greet: ["مساء الخير", "صباح الخير", "مساء الخير", "مساء الخير"],
    hero_name: "جوري البشري",
    hero_role: "طالبة هندسة برمجيات",
    hero_text: "أستمتع بالتعلم واستكشاف التقنية، وأسعى إلى تحويل المشكلات إلى حلول رقمية من خلال بناء مواقع وتطبيقات تجمع بين سهولة الاستخدام والوضوح والوظائف العملية.",
    hero_cta: "شاهد مشاريعي",
   
    about_h: "عني",
    about_text: "طالبة هندسة برمجيات في جامعة أم القرى, شغوفة بالتعلم والبرمجة واستكشاف التقنيات الجديدة, عضوة في نادي طويق و عضوة في اللجنة العلمية بنادي الحاسبات، وأسعى من مشاركاتي إلى تطوير مهاراتي، وتبادل المعرفة، والتعرف على مجالات وأفكار تقنية تثير فضولي.",
    uni_h: "الجامعة والتخصص",
    uni_text: "جامعة أم القرى - هندسة البرمجيات",
    learning_h: "أتعلم حاليًا",
    learning: ["تطوير واجهات التطبيقات.", "تطوير المواقع الإلكترونية.", "تحليل المتطلبات.", "تصميم مخططات UML."],
    interests_h: "اهتماماتي",
    interests: ["تطوير المواقع والتطبيقات.", "الذكاء الاصطناعي.", "تصميم الحلول الرقمية."],
    exp_h: "الخبرات", present: "حتى الآن",
    type_education: "تعليم", type_project: "مشروع", type_club: "نادي", type_camp: "معسكر",
    kind_edu: "التعليم", kind_club: "نادي", kind_work: "عمل", kind_camp: "معسكر", kind_project: "مشروع", st_camps: "معسكرات", st_projects: "مشاريع", st_skills: "مهارات",
    skills_h: "المهارات",
    skillGroups: [
      ["لغات البرمجة", ["Java", "Python", "JavaScript", "PHP", "Dart"]],
      ["تطوير المواقع", ["HTML", "CSS", "JavaScript", "Laravel"]],
      ["تطوير التطبيقات", ["Flutter", "Dart"]],
      ["قواعد البيانات", ["SQLite", "MySQL"]],
      ["الأدوات والتصميم", ["Figma", "Git", "GitHub"]]
    ],
    projects_h: "المشاريع",
    filterAll: "الكل", cat_web: "تطوير مواقع", cat_uiux: "تصميم واجهات",
    details: "عرض التفاصيل", tech: "التقنيات", closeDetails: "إغلاق التفاصيل",
    contact_h: "خلينا نتواصل!",
    contact_text: "أرحب بالتواصل وتبادل الأفكار حول التقنية والبرمجة والمشاريع.",
    l_email: "البريد الإلكتروني", l_github: "GitHub", l_linkedin: "LinkedIn", l_x: "X",
    copy: "نسخ البريد", copied: "تم النسخ!", code: "الكود على GitHub", demo: "معاينة المشروع", email_btn: "أرسل بريدًا", menu: "القائمة",
    open: "اضغط للفتح", openPill: "افتح", close: "إغلاق",
    footer: "جوري البشري \u00B7 جامعة أم القرى", up: "العودة للأعلى"
  }
};

(function () {
  var $ = function (i) { return document.getElementById(i); };
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "en", filter = "all";
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function T() { return I18N[lang]; }

  var tb = $("theme");
  function setTheme(t, save) {
    root.setAttribute("data-theme", t);
    tb.textContent = t === "dark" ? T().themeLight : T().themeDark;
    tb.setAttribute("aria-pressed", t === "dark");
    if (save) store("theme", t);
  }
  tb.addEventListener("click", function () { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true); });

  function renderStatic() {
    var t = T();
    document.title = t.docTitle;
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t[el.dataset.t]; });
    document.querySelectorAll("[data-aria]").forEach(function (el) { el.setAttribute("aria-label", t[el.dataset.aria]); });
    $("lang").textContent = t.langBtn;
    $("copy").textContent = t.copy;
    var h = new Date().getHours();
    $("greet").textContent = t.greet[h < 5 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3];
    $("year").textContent = new Date().getFullYear();
    $("learning").innerHTML = t.learning.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    $("interests").innerHTML = t.interests.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    $("skillGrid").innerHTML = t.skillGroups.map(function (g) {
      return '<div class="sk rv in"><h3>' + esc(g[0]) + '</h3><div class="tagrow">' + g[1].map(function (s) { return '<span class="tag">' + esc(s) + "</span>"; }).join("") + "</div></div>";
    }).join("");
  
    setTheme(root.getAttribute("data-theme"), false);
  }
  function setLang(l, save) {
    lang = l;
    root.setAttribute("lang", l);
    root.setAttribute("dir", l === "ar" ? "rtl" : "ltr");
    if (save) store("lang", l);
    renderStatic(); renderFilters(); renderCards(); renderTimeline(); renderStats();
    if (dlg.open) dlg.close();
  }
  $("lang").addEventListener("click", function () { setLang(lang === "en" ? "ar" : "en", true); });

  function toggle(name) {
    var panel = $("panel-" + name);
    var closing = !panel.classList.contains("closed");
    var file = panel.querySelector(".file"), winc = panel.querySelector(".winc");
    panel.classList.toggle("closed", closing);
    file.setAttribute("aria-expanded", String(!closing));
    file.tabIndex = closing ? 0 : -1;
    if (closing) { winc.setAttribute("inert", ""); if (!reduce) setTimeout(function () { file.focus({ preventScroll: true }); }, 50); }
    else { winc.removeAttribute("inert"); }
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-toggle]");
    if (t) toggle(t.dataset.toggle);
  });
  $("cta").addEventListener("click", function () {
    if ($("panel-projects").classList.contains("closed")) toggle("projects");
  });
  document.querySelectorAll("nav a, .brand").forEach(function (a) {
    a.addEventListener("click", function () {
      var id = (a.getAttribute("href") || "").slice(1), p = $("panel-" + id);
      if (p && p.classList.contains("closed")) toggle(id);
    });
  });

  function cats() {
    var c = [];
    PROJECTS.forEach(function (p) { if (c.indexOf(p.category) < 0) c.push(p.category); });
    return c;
  }
  function renderFilters() {
    var f = $("filters"), t = T();
    f.setAttribute("aria-label", t.projects_h);
    f.innerHTML = "";
    ["all"].concat(cats()).forEach(function (c) {
      var b = document.createElement("button");
      b.className = "chip"; b.type = "button";
      b.textContent = c === "all" ? t.filterAll : (t["cat_" + c] || c);
      b.setAttribute("aria-pressed", c === filter);
      b.addEventListener("click", function () { filter = c; renderFilters(); renderCards(); });
      f.appendChild(b);
    });
  }
  function renderCards() {
    var t = T();
    var list = PROJECTS.filter(function (p) { return filter === "all" || p.category === filter; });
    $("cards").innerHTML = list.map(function (p) {
      var x = p[lang], imgs = p.images.slice(0, 3);
      return '<article class="pcard"><button class="thumb' + (imgs.length > 1 ? " multi" : "") + '" data-p="' + p.id + '" type="button" aria-label="' + esc(t.details + ": " + x.title) + '">' +
        imgs.map(function (src, i) { return '<img src="' + src + '" alt="' + esc(x.captions[i] || x.title) + '" loading="lazy">'; }).join("") + "</button>" +
        '<div class="pinfo"><p class="eyebrow">' + esc(x.type) + "</p><h3>" + esc(x.title) + '</h3><p class="d">' + esc(x.description) + "</p>" +
        '<div class="tagrow">' + p.tags.map(function (g) { return '<span class="tag">' + esc(g) + "</span>"; }).join("") + "</div>" +
        '<div class="plk"><button class="more" data-p="' + p.id + '" type="button">' + esc(t.details) + " " + (lang === "ar" ? "\u2190" : "\u2192") + "</button>" +
        (p.code ? '<a class="lk" href="' + p.code + '" target="_blank" rel="noopener">' + esc(t.code) + "</a>" : "") +
        (p.demo ? '<a class="lk" href="' + p.demo + '" target="_blank" rel="noopener">' + esc(t.demo) + "</a>" : "") + "</div></div></article>";
    }).join("");
  }
  var dlg = $("pd");
  $("cards").addEventListener("click", function (e) {
    var b = e.target.closest("[data-p]");
    if (!b) return;
    var p = PROJECTS.filter(function (x) { return x.id === b.dataset.p; })[0], x = p[lang], t = T();
    $("pdtype").textContent = x.type;
    $("pdt").textContent = x.title;
    $("pdd").textContent = x.description;
    var n = $("pdn"); if (x.note) { n.textContent = x.note; n.hidden = false; } else { n.hidden = true; }
    $("pdtags").innerHTML = p.tags.map(function (g) { return '<span class="tag">' + esc(g) + "</span>"; }).join("");
    $("pdg").innerHTML = p.images.map(function (src, i) {
      return "<figure><img src=\"" + src + "\" alt=\"" + esc(x.captions[i] || x.title) + "\"><figcaption>" + esc(x.captions[i] || "") + "</figcaption></figure>";
    }).join("");
    var lk = $("pdl"), lk2 = $("pdl2");
    if (p.code) { lk.href = p.code; lk.textContent = t.code; lk.hidden = false; } else { lk.hidden = true; }
    if (p.demo) { lk2.href = p.demo; lk2.textContent = t.demo; lk2.hidden = false; } else { lk2.hidden = true; }
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-x]")) dlg.close(); });

  $("copy").addEventListener("click", function () {
    var mail = "Jurirore@gmail.com", cb = $("copy");
    function done() { cb.textContent = T().copied; setTimeout(function () { cb.textContent = T().copy; }, 1600); }
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = mail; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (er) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(mail).then(done, fallback); else fallback();
  });

  var burger = $("burger"), nav = $("nav");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(o));
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) {
          nav.querySelectorAll("a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["about", "experience", "skills", "projects", "contact"].forEach(function (id) { spy.observe($(id)); });
  }

  var prog = $("prog"), up = $("up");
  function onScroll() {
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  var brand = document.querySelector(".brand"), heroName = document.querySelector(".hname");
  if ("IntersectionObserver" in window && heroName) {
    new IntersectionObserver(function (es) {
      brand.classList.toggle("off", es[0].isIntersecting);
    }, { rootMargin: "-70px 0px 0px 0px" }).observe(heroName);
  } else { brand.classList.remove("off"); }
  up.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  var rv = [].slice.call(document.querySelectorAll(".panel"));
  if ("IntersectionObserver" in window && !reduce) {
    rv.forEach(function (el) { el.classList.add("rv"); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }); }, { threshold: .08 });
    rv.forEach(function (el) { io.observe(el); });
  }
  var ICONS = {
    edu: '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5"/></svg>',
    club: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2 5 5"/></svg>',
    camp: '<svg viewBox="0 0 24 24"><path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/></svg>',
    project: '<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    work: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/></svg>'
  };

  function renderTimeline() {
    var t = T();
    $("tl").innerHTML = '<span class="tl-line"><i id="tlfill"></i></span>' + EXPERIENCE.map(function (e) {
      var x = e[lang], when = "";
      if (e.from || e.to || e.current) {
        when = '<span class="ty">' + esc((e.from ? e.from + " - " : "") + (e.current ? t.present : e.to)) + "</span>";
      }
      return '<article class="ti"><span class="td">' + (ICONS[e.kind] || ICONS.work) + '</span><div class="tc"><div class="tm"><span class="tk">' + esc(t["kind_" + e.kind] || "") + "</span>" + when + "</div><h3>" + esc(x.title) + '</h3><p class="to">' + esc(x.org) + "</p>" + (x.text ? "<p>" + esc(x.text) + "</p>" : "") +
        (x.tags && x.tags.length ? '<div class="tagrow">' + x.tags.map(function (g) { return '<span class="tag">' + esc(g) + "</span>"; }).join("") + "</div>" : "") + "</div></article>";
    }).join("");
    tlScroll();
  }
  function tlScroll() {
    var tl = $("tl"), fill = $("tlfill");
    if (!tl || !fill || !tl.offsetHeight) return;
    var r = tl.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * 0.7 - r.top) / r.height));
    fill.style.height = (p * 100) + "%";
    tl.querySelectorAll(".ti").forEach(function (it) {
      it.classList.toggle("on", reduce || it.getBoundingClientRect().top < innerHeight * 0.78);
    });
  }
  window.addEventListener("scroll", tlScroll, { passive: true });
  window.addEventListener("resize", tlScroll);
  document.addEventListener("click", function (e) { if (e.target.closest("[data-toggle]")) setTimeout(tlScroll, 700); });

  function skillCount() {
    var u = {};
    I18N.en.skillGroups.forEach(function (g) { g[1].forEach(function (k) { u[k] = 1; }); });
    return Object.keys(u).length;
  }
  var statsDone = false;
  function statVals() {
    return { camps: EXPERIENCE.filter(function (e) { return e.kind === "camp"; }).length, projects: PROJECTS.length, skills: skillCount() };
  }
  function renderStats() {
    var v = statVals();
    document.querySelectorAll("#stats [data-k]").forEach(function (el) { el.textContent = statsDone ? v[el.dataset.k] : 0; });
  }
  function countUp() {
    if (statsDone) return;
    statsDone = true;
    var v = statVals();
    document.querySelectorAll("#stats [data-k]").forEach(function (el) {
      var n = v[el.dataset.k], i = 0;
      if (reduce || !n) { el.textContent = n; return; }
      var iv = setInterval(function () { i++; el.textContent = i; if (i >= n) clearInterval(iv); }, 240);
    });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { countUp(); o.disconnect(); } }, { threshold: 0.4 }).observe($("stats"));
  } else { countUp(); }
  var savedT = read("theme"), savedL = read("lang");
  root.setAttribute("data-theme", savedT || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  setLang(savedL || ((navigator.language || "").slice(0, 2) === "ar" ? "ar" : "en"), false);
  onScroll();
})();
