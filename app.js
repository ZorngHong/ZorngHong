(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || {};
  let activeSkillCode = "ALL";
  let activeProjectCategory = "All";
  let activePortraitIndex = 0;
  let lastModalTrigger = null;

  const SVG_NS = "http://www.w3.org/2000/svg";

  const ICON_PATHS = {
    mapPin: [
      { tag: "path", d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" },
      { tag: "circle", cx: "12", cy: "10", r: "3" }
    ],
    shield: [
      { tag: "path", d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" },
      { tag: "path", d: "m9 12 2 2 4-4" }
    ],
    network: [
      { tag: "rect", x: "16", y: "16", width: "6", height: "6", rx: "1" },
      { tag: "rect", x: "2", y: "16", width: "6", height: "6", rx: "1" },
      { tag: "rect", x: "9", y: "2", width: "6", height: "6", rx: "1" },
      { tag: "path", d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" },
      { tag: "path", d: "M12 12V8" }
    ],
    activity: [
      { tag: "path", d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" }
    ],
    graduation: [
      { tag: "path", d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" },
      { tag: "path", d: "M22 10v6" },
      { tag: "path", d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5" }
    ],
    compass: [
      { tag: "circle", cx: "12", cy: "12", r: "10" },
      { tag: "polygon", points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" }
    ],
    target: [
      { tag: "circle", cx: "12", cy: "12", r: "10" },
      { tag: "circle", cx: "12", cy: "12", r: "6" },
      { tag: "circle", cx: "12", cy: "12", r: "2" }
    ],
    heart: [
      { tag: "path", d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" }
    ],
    award: [
      { tag: "path", d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" },
      { tag: "circle", cx: "12", cy: "8", r: "6" }
    ],
    code: [
      { tag: "path", d: "m18 16 4-4-4-4" },
      { tag: "path", d: "m6 8-4 4 4 4" },
      { tag: "path", d: "m14.5 4-5 16" }
    ],
    search: [
      { tag: "circle", cx: "11", cy: "11", r: "8" },
      { tag: "path", d: "m21 21-4.3-4.3" }
    ],
    database: [
      { tag: "ellipse", cx: "12", cy: "5", rx: "9", ry: "3" },
      { tag: "path", d: "M3 5v14a9 3 0 0 0 18 0V5" },
      { tag: "path", d: "M3 12a9 3 0 0 0 18 0" }
    ],
    chart: [
      { tag: "path", d: "M3 3v18h18" },
      { tag: "path", d: "M18 17V9" },
      { tag: "path", d: "M13 17V5" },
      { tag: "path", d: "M8 17v-3" }
    ],
    layout: [
      { tag: "rect", width: "18", height: "18", x: "3", y: "3", rx: "2" },
      { tag: "path", d: "M3 9h18" },
      { tag: "path", d: "M9 21V9" }
    ],
    server: [
      { tag: "rect", width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2" },
      { tag: "rect", width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2" },
      { tag: "line", x1: "6", x2: "6.01", y1: "6", y2: "6" },
      { tag: "line", x1: "6", x2: "6.01", y1: "18", y2: "18" }
    ],
    terminal: [
      { tag: "polyline", points: "4 17 10 11 4 5" },
      { tag: "line", x1: "12", x2: "20", y1: "19", y2: "19" }
    ],
    cloud: [
      { tag: "path", d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" }
    ],
    sparkles: [
      { tag: "path", d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }
    ],
    wrench: [
      { tag: "path", d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" }
    ],
    router: [
      { tag: "rect", width: "20", height: "8", x: "2", y: "14", rx: "2" },
      { tag: "path", d: "M6.01 18H6" },
      { tag: "path", d: "M10.01 18H10" },
      { tag: "path", d: "M15 10v4" },
      { tag: "path", d: "M17.84 7.17a4 4 0 0 0-5.66 0" },
      { tag: "path", d: "M20.66 4.34a8 8 0 0 0-11.31 0" }
    ],
    check: [
      { tag: "circle", cx: "12", cy: "12", r: "10" },
      { tag: "path", d: "m9 12 2 2 4-4" }
    ],
    linkedin: [
      { tag: "path", d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" },
      { tag: "rect", width: "4", height: "12", x: "2", y: "9" },
      { tag: "circle", cx: "4", cy: "4", r: "2" }
    ],
    github: [
      { tag: "path", d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" },
      { tag: "path", d: "M9 18c-4.51 2-5-2-7-2" }
    ]
  };

  function createSvgIcon(name) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const shapes = ICON_PATHS[name] || ICON_PATHS.shield;
    shapes.forEach((shape) => {
      const node = document.createElementNS(SVG_NS, shape.tag);
      Object.entries(shape).forEach(([key, value]) => {
        if (key !== "tag") node.setAttribute(key, value);
      });
      svg.appendChild(node);
    });
    return svg;
  }

  function createEl(tag, className, textContent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof textContent === "string") node.textContent = textContent;
    return node;
  }

  function isSafeUrl(url) {
    if (typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed || trimmed.startsWith("//")) return false;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return true;
    try {
      const parsed = new URL(trimmed);
      return ["http:", "https:", "mailto:"].includes(parsed.protocol);
    } catch {
      return false;
    }
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node && typeof value === "string" && value.length > 0) {
      node.textContent = value;
    }
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function renderAnimatedName(id, nameText) {
    const node = document.getElementById(id);
    if (!node || typeof nameText !== "string") return;

    const cleanName = nameText.trim();
    node.setAttribute("aria-label", cleanName);
    node.replaceChildren();

    const words = cleanName.split(/\s+/).filter(Boolean);
    let idx = 0;
    words.forEach((word, wordIdx) => {
      const wordSpan = createEl("span", "name-word");
      wordSpan.setAttribute("aria-hidden", "true");
      for (const ch of word) {
        const charSpan = createEl("span", "name-char", ch);
        charSpan.style.setProperty("--char-index", String(idx));
        wordSpan.appendChild(charSpan);
        idx += 1;
      }
      node.appendChild(wordSpan);
      if (wordIdx < words.length - 1) {
        node.appendChild(document.createTextNode(" "));
      }
    });
  }

  function renderNavAndHero() {
    const brand = data.brand || {};
    const hero = data.hero || {};

    if (brand.name) {
      document.title = `${brand.name} — ${brand.role || "Portfolio"}`;
    }

    setText("brand-initials", brand.initials || "CZ");
    setText("brand-name", brand.name || "CHHOEURN ZORNGHONG");
    setText("portrait-initials", brand.initials || "CZ");

    setText("hero-location", hero.location || "");
    renderAnimatedName("hero-name", hero.name || "CHHOEURN ZORNGHONG");
    setText("hero-role", hero.title || "");
    setText("hero-intro", hero.intro || "");

    const factsWrap = document.getElementById("hero-quick-facts");
    if (factsWrap) {
      factsWrap.replaceChildren();
      (hero.quickFacts || []).forEach((fact) => {
        const chip = createEl("div", "fact-chip");
        const iconSpan = createEl("span", "fact-icon");
        iconSpan.appendChild(createSvgIcon(fact.icon));

        const copy = createEl("div");
        copy.append(
          createEl("p", "fact-label", fact.label || ""),
          createEl("p", "fact-value", fact.value || "")
        );
        chip.append(iconSpan, copy);
        factsWrap.appendChild(chip);
      });
    }

    if (hero.status) {
      setText("status-badge", hero.status.badge || "ACTIVE STATUS");
      setText("status-headline", hero.status.headline || "");
      setText("status-detail", hero.status.detail || "");
    }

    if (hero.latestProject) {
      setText("latest-project-eyebrow", hero.latestProject.eyebrow || "LATEST PROJECT");
      setText("latest-project-title", hero.latestProject.title || "");
      setText("latest-project-metric", hero.latestProject.metric || "");
      const latestLink = document.getElementById("latest-project-link");
      if (latestLink && hero.latestProject.href) {
        latestLink.href = hero.latestProject.href;
      }
    }

    renderHeroStats();
    updatePortraitUI(false);
  }

  function updatePortraitUI(animate) {
    const portraits = (data.hero && data.hero.portraits) || [];
    const current = portraits[activePortraitIndex] || portraits[0];
    const img = document.getElementById("hero-portrait-img");
    const fallback = document.getElementById("hero-portrait-fallback");
    const switchBtn = document.getElementById("portrait-switch-btn");

    if (switchBtn) {
      switchBtn.hidden = portraits.length <= 1;
    }

    if (!current) return;

    setText("portrait-label", current.label || "Studio");
    setText("portrait-caption", current.caption || "");
    setText("portrait-caption-fallback", current.caption || "Studio Portrait");

    if (!img || !fallback) return;

    const applyImage = () => {
      if (isSafeUrl(current.src)) {
        img.hidden = false;
        fallback.hidden = true;
        img.alt = `${(data.hero && data.hero.name) || "Portrait"} — ${current.caption || ""}`;
        img.onerror = () => {
          img.hidden = true;
          fallback.hidden = false;
          img.classList.remove("is-switching");
        };
        img.onload = () => {
          img.classList.remove("is-switching");
        };
        img.src = current.src;
        if (img.complete && img.naturalWidth > 0) {
          img.classList.remove("is-switching");
        }
      } else {
        img.hidden = true;
        fallback.hidden = false;
      }
    };

    if (animate && !prefersReducedMotion()) {
      img.classList.add("is-switching");
      setTimeout(applyImage, 170);
    } else {
      applyImage();
    }
  }

  function setupPortraitSwitcher() {
    const btn = document.getElementById("portrait-switch-btn");
    const portraits = (data.hero && data.hero.portraits) || [];
    if (!btn || portraits.length <= 1) return;

    btn.addEventListener("click", () => {
      activePortraitIndex = (activePortraitIndex + 1) % portraits.length;
      updatePortraitUI(true);
    });
  }

  function renderHeroStats() {
    const grid = document.getElementById("hero-stats");
    if (!grid) return;
    grid.replaceChildren();

    const categories = (data.skills && data.skills.categories) || [];
    const totalSkills = categories.reduce(
      (sum, cat) => sum + (cat.groups || []).reduce((gSum, g) => gSum + (g.items || []).length, 0),
      0
    );

    const stats = [
      { label: "Projects", value: (data.projects || []).length, suffix: "+" },
      { label: "Skills", value: totalSkills, suffix: "+" },
      { label: "Businesses", value: (data.businesses || []).length, suffix: "" }
    ];

    stats.forEach((item) => {
      const cell = createEl("div", "stat-cell");
      const val = createEl("p", "stat-value", `0${item.suffix}`);
      val.dataset.target = String(item.value);
      val.dataset.suffix = item.suffix;
      cell.append(val, createEl("p", "stat-label", item.label));
      grid.appendChild(cell);
    });
  }

  function setupAnimatedStats() {
    const grid = document.getElementById("hero-stats");
    if (!grid) return;
    const nodes = Array.from(grid.querySelectorAll(".stat-value"));
    if (nodes.length === 0) return;

    const runCountUp = () => {
      if (prefersReducedMotion()) {
        nodes.forEach((node) => {
          node.textContent = `${node.dataset.target || "0"}${node.dataset.suffix || ""}`;
        });
        return;
      }

      const duration = 850;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        nodes.forEach((node) => {
          const target = Number(node.dataset.target || 0);
          const suffix = node.dataset.suffix || "";
          node.textContent = `${Math.round(eased * target)}${suffix}`;
        });
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runCountUp();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      obs.observe(grid);
    } else {
      runCountUp();
    }
  }

  function renderAbout() {
    const about = data.about || {};
    setText("about-eyebrow", about.eyebrow || "01 / ABOUT");
    setText("about-headline", about.headline || "");
    setText("about-quote", `"${about.pullQuote || ""}"`);
    setText("about-intro", about.introduction || "");

    const eduBox = document.getElementById("about-education");
    if (eduBox && about.education) {
      eduBox.replaceChildren();
      const kicker = createEl("div", "card-kicker");
      kicker.append(createSvgIcon("graduation"), createEl("span", "", "Education"));
      eduBox.append(
        kicker,
        createEl("h3", "card-h3", about.education.degree || ""),
        createEl("p", "card-sub", about.education.institution || ""),
        createEl("p", "card-period", about.education.period || ""),
        createEl("p", "card-copy", about.education.details || "")
      );
    }

    const intBox = document.getElementById("about-interests");
    if (intBox) {
      intBox.replaceChildren();
      const kicker = createEl("div", "card-kicker");
      kicker.append(createSvgIcon("compass"), createEl("span", "", "Professional Interests"));
      const ul = createEl("ul", "bullet-list");
      (about.interests || []).forEach((item) => ul.appendChild(createEl("li", "", item)));
      intBox.append(kicker, ul);
    }

    const goalBox = document.getElementById("about-goals");
    if (goalBox) {
      goalBox.replaceChildren();
      const kicker = createEl("div", "card-kicker");
      kicker.append(createSvgIcon("target"), createEl("span", "", "Career Goals"));
      goalBox.append(kicker, createEl("p", "card-copy", about.careerGoals || ""));
    }

    const philBox = document.getElementById("about-philosophy");
    if (philBox) {
      philBox.replaceChildren();
      const kicker = createEl("div", "card-kicker");
      kicker.append(createSvgIcon("heart"), createEl("span", "", "Personal Philosophy"));
      philBox.append(kicker, createEl("p", "card-copy", about.philosophy || ""));
    }
  }

  function renderAchievements() {
    const board = document.getElementById("achievements-list");
    if (!board) return;
    board.replaceChildren();

    (data.achievements || []).forEach((item) => {
      const row = createEl("article", "achievement-row");

      const left = createEl("div");
      left.append(
        createEl("span", "achievement-num", item.index || "01"),
        createEl("span", "achievement-date", item.date || "")
      );

      const mid = createEl("div");
      mid.append(
        createEl("h3", "achievement-title", item.title || ""),
        createEl("p", "achievement-org", item.organization || "")
      );

      const right = createEl("div");
      const badge = createEl("span", "recognition-badge");
      badge.append(createSvgIcon("award"), createEl("span", "", item.recognition || ""));
      right.append(badge, createEl("p", "achievement-desc", item.description || ""));

      row.append(left, mid, right);
      board.appendChild(row);
    });
  }

  function renderSkillFilters() {
    const bar = document.getElementById("skills-filter-bar");
    if (!bar) return;
    bar.replaceChildren();

    const categories = (data.skills && data.skills.categories) || [];
    const options = ["ALL", ...categories.map((c) => c.code)];

    options.forEach((code) => {
      const btn = createEl("button", "filter-pill", code);
      btn.type = "button";
      const active = activeSkillCode === code;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
      btn.addEventListener("click", () => {
        if (activeSkillCode === code) return;
        activeSkillCode = code;
        renderSkillFilters();
        renderSkills(true);
      });
      bar.appendChild(btn);
    });
  }

  function renderSkills(immediate) {
    const skills = data.skills || {};
    setText("skills-eyebrow", skills.eyebrow || "03 / SKILLS & STACK");
    setText("skills-headline", skills.headline || "");

    const wrap = document.getElementById("skills-categories");
    if (!wrap) return;
    wrap.replaceChildren();

    const categories = (skills.categories || []).filter(
      (cat) => activeSkillCode === "ALL" || cat.code === activeSkillCode
    );

    categories.forEach((cat) => {
      const block = createEl("div", immediate ? "skill-block reveal is-visible" : "skill-block reveal");

      const head = createEl("div", "skill-block-head");
      const headLeft = createEl("div");
      headLeft.append(
        createEl("span", "skill-badge", "CATEGORY"),
        createEl("h3", "skill-code", cat.code || "")
      );
      const headRight = createEl("div");
      headRight.append(
        createEl("p", "skill-title", cat.title || ""),
        createEl("p", "skill-desc", cat.description || "")
      );
      head.append(headLeft, headRight);

      const subgrid = createEl("div", "skill-subgrid");
      (cat.groups || []).forEach((group) => {
        const card = createEl("article", "skill-card");
        const cardHead = createEl("div", "skill-card-head");
        const iconBox = createEl("span", "skill-icon-box");
        iconBox.appendChild(createSvgIcon(group.icon));
        cardHead.append(iconBox, createEl("h4", "skill-card-title", group.label || ""));

        const tags = createEl("ul", "tech-tags");
        (group.items || []).forEach((tech) => tags.appendChild(createEl("li", "tech-tag", tech)));

        card.append(cardHead, tags);
        subgrid.appendChild(card);
      });

      block.append(head, subgrid);
      wrap.appendChild(block);
    });
  }

  function renderProjectFilters() {
    const bar = document.getElementById("project-filters");
    if (!bar) return;
    bar.replaceChildren();

    const projects = data.projects || [];
    const categories = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];

    categories.forEach((cat) => {
      const btn = createEl("button", "filter-pill", cat);
      btn.type = "button";
      const active = activeProjectCategory === cat;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
      btn.addEventListener("click", () => {
        if (activeProjectCategory === cat) return;
        activeProjectCategory = cat;
        renderProjectFilters();
        renderProjects(true);
      });
      bar.appendChild(btn);
    });
  }

  function renderProjects(immediate) {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.replaceChildren();

    const filtered = (data.projects || []).filter(
      (p) => activeProjectCategory === "All" || p.category === activeProjectCategory
    );

    filtered.forEach((project) => {
      const card = createEl("article", immediate ? "project-card reveal is-visible" : "project-card reveal");

      const media = createEl("div", "project-media");
      if (isSafeUrl(project.image)) {
        const img = document.createElement("img");
        img.src = project.image;
        img.alt = `${project.title || "Project"} thumbnail`;
        img.loading = "lazy";
        img.addEventListener("error", () => {
          img.remove();
        });
        media.appendChild(img);
      }

      const badges = createEl("div", "project-badges");
      badges.append(
        createEl("span", "cat-badge", project.category || "Project"),
        createEl("span", "year-badge", project.year || "")
      );
      media.appendChild(badges);

      const body = createEl("div", "project-body");
      body.append(
        createEl("h3", "project-title", project.title || ""),
        createEl("p", "project-desc", project.description || "")
      );

      if (Array.isArray(project.tech) && project.tech.length > 0) {
        const tags = createEl("ul", "tech-tags");
        project.tech.forEach((tech) => tags.appendChild(createEl("li", "tech-tag", tech)));
        body.appendChild(tags);
      }

      const actions = createEl("div", "project-actions");
      const viewBtn = createEl("button", "btn btn-dark btn-sm", "View Project ↗");
      viewBtn.type = "button";
      viewBtn.addEventListener("click", () => openProjectModal(project, viewBtn));
      actions.appendChild(viewBtn);

      if (isSafeUrl(project.repoUrl)) {
        const repoLink = createEl("a", "repo-link");
        repoLink.href = project.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.append(createSvgIcon("github"), createEl("span", "", "Repository"));
        const svg = repoLink.querySelector("svg");
        if (svg) {
          svg.style.width = "16px";
          svg.style.height = "16px";
        }
        actions.appendChild(repoLink);
      }

      body.appendChild(actions);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function renderBusiness() {
    const grid = document.getElementById("business-grid");
    if (!grid) return;
    grid.replaceChildren();

    (data.businesses || []).forEach((biz) => {
      const card = createEl("article", "business-card reveal");

      const head = createEl("div", "business-head");
      const logo = createEl("div", "business-logo", biz.monogram || "CZ");
      const titleGroup = createEl("div");
      titleGroup.append(
        createEl("h3", "business-name", biz.name || ""),
        createEl("p", "business-tagline", biz.tagline || "")
      );
      head.append(logo, titleGroup);

      const desc = createEl("p", "business-desc", biz.description || "");
      const serviceKicker = createEl("p", "service-kicker", "Core Services");
      const serviceList = createEl("ul", "service-list");
      (biz.services || []).forEach((svc) => {
        const li = createEl("li");
        const check = createSvgIcon("check");
        check.setAttribute("class", "service-check");
        li.append(check, createEl("span", "", svc));
        serviceList.appendChild(li);
      });

      card.append(head, desc, serviceKicker, serviceList);

      if (isSafeUrl(biz.websiteUrl)) {
        const footer = createEl("div", "business-footer");
        const link = createEl("a", "text-link", "Visit Website ↗");
        link.href = biz.websiteUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        footer.appendChild(link);
        card.appendChild(footer);
      }

      grid.appendChild(card);
    });
  }

  function renderContactAndFooter() {
    const contact = data.contact || {};
    const footer = data.footer || {};

    setText("contact-email", contact.email || "you@example.com");
    setText("contact-location-label", contact.locationLabel || "");

    const socialWrap = document.getElementById("contact-socials");
    if (socialWrap) {
      socialWrap.replaceChildren();
      const entries = [
        { label: "LinkedIn", sub: "Connect ↗", url: contact.linkedin, icon: "linkedin" },
        { label: "GitHub", sub: "Repositories ↗", url: contact.github, icon: "github" }
      ];

      entries.forEach((item) => {
        if (!isSafeUrl(item.url)) return;
        const a = createEl("a", "social-card");
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";

        const iconBox = createEl("span", "social-icon-box");
        iconBox.appendChild(createSvgIcon(item.icon));

        const copy = createEl("div");
        copy.append(
          createEl("p", "social-title", item.label),
          createEl("p", "social-sub", item.sub)
        );
        a.append(iconBox, copy);
        socialWrap.appendChild(a);
      });
    }

    const year = new Date().getFullYear();
    const owner = footer.copyrightName || (data.brand && data.brand.name) || "CHHOEURN ZORNGHONG";
    setText("footer-copy", `© ${year} ${owner}. All rights reserved.`);
  }

  function openProjectModal(project, trigger) {
    const modal = document.getElementById("project-modal");
    const meta = document.getElementById("modal-meta");
    const title = document.getElementById("modal-title");
    const body = document.getElementById("modal-body");
    const footer = document.getElementById("modal-footer");
    const closeBtn = document.getElementById("modal-close-btn");
    if (!modal || !body || !footer) return;

    lastModalTrigger = trigger || document.activeElement;
    if (meta) meta.textContent = `${project.category || ""} · ${project.year || ""}`;
    if (title) title.textContent = project.title || "";

    body.replaceChildren();
    const details = project.details || {};

    if (details.problem) {
      const sec = createEl("div", "modal-section");
      sec.append(createEl("h4", "", "Challenge"), createEl("p", "", details.problem));
      body.appendChild(sec);
    }

    if (details.solution) {
      const sec = createEl("div", "modal-section");
      sec.append(
        createEl("h4", "", "Architecture & Execution"),
        createEl("p", "", details.solution)
      );
      body.appendChild(sec);
    }

    if (Array.isArray(details.outcomes) && details.outcomes.length > 0) {
      const sec = createEl("div", "modal-section");
      sec.appendChild(createEl("h4", "", "Verified Outcomes"));
      const ul = createEl("ul", "bullet-list");
      details.outcomes.forEach((out) => ul.appendChild(createEl("li", "", out)));
      sec.appendChild(ul);
      body.appendChild(sec);
    }

    if (Array.isArray(project.tech) && project.tech.length > 0) {
      const sec = createEl("div", "modal-section");
      sec.appendChild(createEl("h4", "", "Stack Used"));
      const tags = createEl("ul", "tech-tags");
      project.tech.forEach((t) => tags.appendChild(createEl("li", "tech-tag", t)));
      sec.appendChild(tags);
      body.appendChild(sec);
    }

    footer.replaceChildren();
    if (isSafeUrl(project.repoUrl)) {
      const repoBtn = createEl("a", "btn btn-dark btn-sm", "View Repository ↗");
      repoBtn.href = project.repoUrl;
      repoBtn.target = "_blank";
      repoBtn.rel = "noopener noreferrer";
      footer.appendChild(repoBtn);
    }
    if (isSafeUrl(project.liveUrl)) {
      const liveBtn = createEl("a", "btn btn-outline btn-sm", "Live Write-up ↗");
      liveBtn.href = project.liveUrl;
      liveBtn.target = "_blank";
      liveBtn.rel = "noopener noreferrer";
      footer.appendChild(liveBtn);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
      lastModalTrigger.focus();
    }
    lastModalTrigger = null;
  }

  function setupModalEvents() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (!modal) return;

    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeProjectModal();
    });
  }

  function setupHeaderAndMobileNav() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");

    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (!toggle || !menu) return;

    const closeMenu = () => {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
    };

    toggle.addEventListener("click", () => {
      const opening = menu.hidden;
      menu.hidden = !opening;
      toggle.setAttribute("aria-expanded", String(opening));
      toggle.setAttribute("aria-label", opening ? "Close navigation menu" : "Open navigation menu");
    });

    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760 && !menu.hidden) closeMenu();
    });
  }

  function setupCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const emailEl = document.getElementById("contact-email");
    if (!btn || !emailEl) return;

    let timer = null;
    btn.addEventListener("click", async () => {
      const email = emailEl.textContent.trim();
      if (!email) return;

      let copied = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(tmp);
      }

      btn.textContent = copied ? "Copied" : "Failed";
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.textContent = "Copy";
      }, 2000);
    });
  }

  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.classList.remove("is-error", "is-success");

      const name = (document.getElementById("sender-name")?.value || "").trim();
      const email = (document.getElementById("sender-email")?.value || "").trim();
      const message = (document.getElementById("sender-message")?.value || "").trim();

      if (!name || !email || !message) {
        status.textContent = "Please fill out your name, email, and message.";
        status.classList.add("is-error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = "Please enter a valid email address.";
        status.classList.add("is-error");
        return;
      }

      const recipient = (data.contact && data.contact.email) || "you@example.com";
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const a = document.createElement("a");
      a.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      status.textContent = `Opening your email client addressed to ${recipient}.`;
      status.classList.add("is-success");
    });
  }

  function setupParallaxAndScroll() {
    const portraitStage = document.getElementById("hero-portrait-wrap");
    if (portraitStage && !prefersReducedMotion()) {
      let ticking = false;
      const updateParallax = () => {
        const y = Math.min(window.scrollY, 600);
        portraitStage.style.transform = `translate3d(0, ${(y * 0.055).toFixed(1)}px, 0)`;
        ticking = false;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
          }
        },
        { passive: true }
      );
    }

    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if ("IntersectionObserver" in window && !prefersReducedMotion()) {
      document.documentElement.classList.add("js-reveal");
      const revealObs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
      );
      revealEls.forEach((el) => revealObs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && navLinks.length > 0 && sections.length > 0) {
      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => spyObs.observe(sec));
    }
  }

  function setupThemeToggle() {
    const buttons = Array.from(document.querySelectorAll("[data-theme-toggle]"));
    if (buttons.length === 0) return;

    const syncUi = (theme) => {
      const isDark = theme === "dark";
      const labelText = isDark ? "Light Mode" : "Dark Mode";
      const ariaText = isDark ? "Switch to light mode" : "Switch to dark mode";

      buttons.forEach((btn) => {
        const label = btn.querySelector("[data-theme-label]");
        if (label) label.textContent = labelText;
        btn.setAttribute("aria-pressed", String(isDark));
        btn.setAttribute("aria-label", ariaText);
        btn.setAttribute("title", ariaText);
      });
    };

    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncUi(current);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const next = isDark ? "light" : "dark";
        if (next === "dark") {
          document.documentElement.setAttribute("data-theme", "dark");
        } else {
          document.documentElement.removeAttribute("data-theme");
        }
        syncUi(next);
        try {
          localStorage.setItem("portfolio-theme", next);
        } catch {
          // Ignore storage restrictions
        }
      });
    });
  }

  function init() {
    renderNavAndHero();
    renderAbout();
    renderAchievements();
    renderSkillFilters();
    renderSkills(false);
    renderProjectFilters();
    renderProjects(false);
    renderBusiness();
    renderContactAndFooter();

    setupPortraitSwitcher();
    setupAnimatedStats();
    setupThemeToggle();
    setupModalEvents();
    setupHeaderAndMobileNav();
    setupCopyEmail();
    setupContactForm();
    setupParallaxAndScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
