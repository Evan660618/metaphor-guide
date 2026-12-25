(function () {
  var DATA = window.METAPHOR_DATA;
  var STORE = window.METAPHOR_STATE;

  var ROUTES = {
    overview: { title: "总览与开荒", roman: "I" },
    walkthrough: { title: "流程与高难 Boss", roman: "II" },
    calendar: { title: "逐日日程攻略", roman: "III" },
    archetypes: { title: "46 阿基态与王家", roman: "IV" },
    followers: { title: "14 位支持者 COOP", roman: "V" },
    compendium: { title: "速查与全收集", roman: "VI" },
    platinum: { title: "真结局与白金路线", roman: "VII" }
  };

  var ROMAN_NUMS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];

  var ui = {
    route: "overview",
    highlightId: null,
    selectedRoyalId: "royal-plan-mc",
    bountyWeakFilter: "全部",
    calMonthFilter: "全部",
    calTagFilter: "全部",
    calOnlyUndone: false,
    calQuery: "",
    archRoleFilter: "全部",
    archQuery: "",
    followerFilter: "全部",
    followerQuery: "",
    expandedFollowers: { "fol-maria": true, "fol-alonzo": true },
    compendiumTab: "debates",
    beetleRegionFilter: "全部",
    platinumFilter: "全部",
    searchActiveIdx: 0
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Dual-Ring Counter-Rotating Akademeia Astrolabe SVG */
  function astrolabeSvg() {
    return (
      '<svg class="hero-astrolabe" viewBox="0 0 240 240" fill="none" aria-hidden="true">' +
        '<g class="astrolabe-outer">' +
          '<circle cx="120" cy="120" r="112" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4" />' +
          '<circle cx="120" cy="120" r="96" stroke="currentColor" stroke-width="1.4" />' +
          '<path d="M120 8V28M120 212V232M8 120H28M212 120H232M41 41L55 55M185 185L199 199M199 41L185 55M55 185L41 199" stroke="currentColor" stroke-width="1.4" />' +
          '<polygon points="120,22 205,168 35,168" stroke="currentColor" stroke-width="1.2" fill="none" opacity="0.8" />' +
        '</g>' +
        '<g class="astrolabe-inner">' +
          '<circle cx="120" cy="120" r="68" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 4" />' +
          '<polygon points="120,218 205,72 35,72" stroke="var(--crimson-bright)" stroke-width="1.2" fill="none" opacity="0.85" />' +
          '<polygon points="120,42 138,102 198,120 138,138 120,198 102,138 42,120 102,102" stroke="currentColor" stroke-width="1.3" fill="none" />' +
        '</g>' +
        '<circle cx="120" cy="120" r="18" stroke="currentColor" stroke-width="1.6" />' +
        '<circle cx="120" cy="120" r="5.5" fill="var(--crimson-bright)" stroke="currentColor" stroke-width="1.2" />' +
      '</svg>'
    );
  }

  /* Custom Hand-Crafted SVG Crest per Archetype Lineage */
  function lineageIconSvg(id) {
    var paths = {
      seeker: '<circle cx="12" cy="12" r="9"/><polygon points="12,5 14.5,12 12,19 9.5,12"/>',
      mage: '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/>',
      warrior: '<path d="M14.5 3.5L20.5 9.5L9 21H3V15L14.5 3.5z"/><path d="M12 6l6 6"/>',
      knight: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z"/><path d="M12 7v9M8 11h8"/>',
      brawler: '<path d="M7 12V7a2 2 0 0 1 4 0v2m0-3a2 2 0 0 1 4 0v3m0-1a2 2 0 0 1 4 0v5a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6v-3a2 2 0 0 1 2-2z"/>',
      healer: '<path d="M12 4v16M4 12h16"/><circle cx="12" cy="12" r="9"/>',
      gunner: '<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="2"/>',
      thief: '<path d="M4 20L19 5M14 5h5v5M7 13l4 4"/>',
      faker: '<path d="M3 16l4-10 5 6 5-6 4 10z"/><circle cx="7" cy="5" r="1.2"/><circle cx="17" cy="5" r="1.2"/>',
      commander: '<path d="M5 3v18M5 4h12l-3 4.5L17 13H5"/>',
      merchant: '<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>',
      masked_dancer: '<path d="M4 7c3-2 13-2 16 0v5c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V7z"/><circle cx="9" cy="11" r="1.3"/><circle cx="15" cy="11" r="1.3"/>',
      summoner: '<path d="M12 3c4 4 6 7 6 11a6 6 0 1 1-12 0c0-4 2-7 6-11z"/><circle cx="12" cy="14" r="2"/>',
      berserker: '<path d="M6 20L18 8M11 4c4 0 7 3 7 7l-4 1-4-4 1-4z"/>',
      royal: '<path d="M3 18h18l-2-10-4.5 4L12 5l-2.5 7L5 8l-2 10z"/><path d="M5 21h14"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (paths[id] || paths.seeker) + '</svg>';
  }

  /* 5-Axis Royal Virtues Illuminated Pentagon Crest SVG */
  function virtuesRadarSvg() {
    return (
      '<svg class="virtue-radar-svg" viewBox="-12 0 284 260" role="img" aria-label="王者资质五维优先度星图">' +
        '<defs>' +
          '<linearGradient id="virtueFill" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="var(--crimson-bright)" stop-opacity="0.48" />' +
            '<stop offset="100%" stop-color="var(--gold-bright)" stop-opacity="0.32" />' +
          '</linearGradient>' +
        '</defs>' +
        '<circle cx="130" cy="130" r="88" fill="none" stroke="var(--gold-border)" stroke-width="1" stroke-dasharray="3 3" />' +
        '<polygon points="130,44 212,103 181,199 79,199 48,103" fill="none" stroke="var(--gold-border)" stroke-width="1.4" />' +
        '<polygon points="130,72 185,112 164,177 96,177 75,112" fill="none" stroke="var(--ink-rule)" stroke-width="1" />' +
        '<polygon points="130,100 158,121 148,154 112,154 102,121" fill="none" stroke="var(--ink-rule)" stroke-width="1" />' +
        '<line x1="130" y1="130" x2="130" y2="44" stroke="var(--ink-rule)" stroke-width="1" />' +
        '<line x1="130" y1="130" x2="212" y2="103" stroke="var(--ink-rule)" stroke-width="1" />' +
        '<line x1="130" y1="130" x2="181" y2="199" stroke="var(--ink-rule)" stroke-width="1" />' +
        '<line x1="130" y1="130" x2="79" y2="199" stroke="var(--ink-rule)" stroke-width="1" />' +
        '<line x1="130" y1="130" x2="48" y2="103" stroke="var(--ink-rule)" stroke-width="1" />' +
        /* Priority shape: Tolerance(top 95%), Eloquence(TR 88%), Wisdom(BR 78%), Imagination(BL 68%), Courage(TL 56%) */
        '<polygon points="130,48 202,106 169,184 95,177 84,115" fill="url(#virtueFill)" stroke="var(--gold-bright)" stroke-width="2" />' +
        '<circle cx="130" cy="48" r="4" fill="var(--crimson-bright)" stroke="var(--gold-bright)" stroke-width="1.5" />' +
        '<circle cx="202" cy="106" r="4" fill="var(--gold-bright)" />' +
        '<circle cx="169" cy="184" r="3.8" fill="var(--gold-bright)" />' +
        '<circle cx="95" cy="177" r="3.5" fill="var(--gold)" />' +
        '<circle cx="84" cy="115" r="3.5" fill="var(--gold)" />' +
        '<text x="130" y="28" text-anchor="middle" fill="var(--crimson-bright)" font-size="12" font-weight="800" font-family="var(--font-display)">宽容 · 气量 ★</text>' +
        '<text x="228" y="102" text-anchor="middle" fill="var(--gold-bright)" font-size="12" font-weight="700" font-family="var(--font-display)">口才</text>' +
        '<text x="196" y="220" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700" font-family="var(--font-display)">见识</text>' +
        '<text x="64" y="220" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700" font-family="var(--font-display)">创思</text>' +
        '<text x="32" y="102" text-anchor="middle" fill="var(--text-muted)" font-size="12" font-weight="700" font-family="var(--font-display)">勇气</text>' +
      '</svg>'
    );
  }

  function beetleEmblemSvg() {
    return (
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-bright)" stroke-width="1.7" aria-hidden="true">' +
        '<ellipse cx="12" cy="13" rx="5.5" ry="7" fill="var(--gold-dim)" />' +
        '<path d="M12 6V20M9 6L7 3M15 6L17 3M6.5 11H3M21 11H17.5M6.5 15L3.5 17M17.5 15L20.5 17" />' +
      '</svg>'
    );
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2200);
  }

  function parseRouteFromHash() {
    var raw = (window.location.hash || "#overview").replace(/^#/, "");
    var parts = raw.split("/");
    var route = ROUTES[parts[0]] ? parts[0] : "overview";
    return { route: route, targetId: parts[1] || null };
  }

  function navigateTo(route, targetId) {
    if (!ROUTES[route]) route = "overview";
    ui.route = route;
    ui.highlightId = targetId || null;
    var nextHash = "#" + route + (targetId ? "/" + targetId : "");
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      render();
    }
    closeMobileSidebar();
  }

  function updateSidebarProgress() {
    var summary = STORE.computeSummary(DATA);
    var pctEl = document.getElementById("sidebar-progress-pct");
    var fillEl = document.getElementById("sidebar-progress-fill");
    var barEl = document.getElementById("sidebar-progress-bar");
    var metaEl = document.getElementById("sidebar-progress-meta");
    var gemsBox = document.getElementById("sidebar-press-turns");

    if (pctEl) pctEl.textContent = summary.percent + "%";
    if (fillEl) fillEl.style.width = summary.percent + "%";
    if (barEl) barEl.setAttribute("aria-valuenow", String(summary.percent));
    if (metaEl) metaEl.textContent = "已记录 " + summary.done + " / " + summary.total + " 项白金要素";

    if (gemsBox && gemsBox.querySelectorAll) {
      var litCount = Math.round((summary.percent / 100) * 8);
      var gems = gemsBox.querySelectorAll(".pt-gem");
      gems.forEach(function (g, i) {
        g.classList.toggle("is-lit", i < litCount);
      });
    }
  }

  function updateNavHighlight() {
    var links = document.querySelectorAll("#main-nav .nav-link, #mobile-bottom-nav .mbn-item[data-route]");
    links.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-route") === ui.route);
    });
    var titleEl = document.getElementById("topbar-current-title");
    var romanEl = document.getElementById("topbar-current-roman");
    if (ROUTES[ui.route]) {
      if (titleEl) titleEl.textContent = ROUTES[ui.route].title;
      if (romanEl) romanEl.textContent = ROUTES[ui.route].roman;
    }
  }

  /* ========================================================================
     VIEW 1: OVERVIEW
     ======================================================================== */
  function renderOverview() {
    var ov = DATA.overview;
    var summary = STORE.computeSummary(DATA);
    var b = summary.breakdown;

    var kpis = [
      { roman: "I", label: "全阿基态精通", value: b.archetypes.done + " / " + b.archetypes.total, sub: "14 系谱 + 7 王家专属", route: "archetypes" },
      { roman: "II", label: "支持者 Rank 8", value: b.followers.done + " / " + b.followers.total, sub: "14 位支持者八星满级", route: "followers" },
      { roman: "III", label: "高难龙 Boss 击破", value: b.endgameBosses.done + " / " + b.endgameBosses.total, sub: "三龙试炼 + 默示录红龙", route: "walkthrough" },
      { roman: "IV", label: "辩论 / 藏书收集", value: (b.debates.done + b.books.done) + " / " + (b.debates.total + b.books.total), sub: "8 场辩论 · 7 本藏书", route: "compendium" },
      { roman: "V", label: "黄金虫兑换阶段", value: b.beetles.done + " / " + b.beetles.total, sub: "全图 50 只 · 换 46 只跳杯", route: "compendium" },
      { roman: "VI", label: "双周目白金清单", value: b.platinum.done + " / " + b.platinum.total, sub: "总完成度 " + summary.percent + "%", route: "platinum" }
    ];

    return (
      '<section class="hero-banner">' +
        astrolabeSvg() +
        '<div class="hero-content">' +
          '<div class="ribbon-tag"><span>' + esc(ov.hero.eyebrow) + '</span></div>' +
          '<h1 class="hero-title">' + esc(ov.hero.title) + '</h1>' +
          '<p class="hero-desc">' + esc(ov.hero.desc) + '</p>' +
          '<div class="hero-actions">' +
            '<button type="button" class="btn-primary" data-jump="calendar">✦ 查看逐日日程攻略（6–10月）</button>' +
            '<button type="button" class="btn-secondary" data-jump="archetypes">王家阿基态规划器</button>' +
            '<button type="button" class="btn-ghost" data-jump="followers">14 支持者逐级奖励</button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="kpi-grid">' +
        kpis.map(function (k) {
          return (
            '<div class="kpi-card" data-roman="' + esc(k.roman) + '" data-jump="' + esc(k.route) + '">' +
              '<div class="kpi-label">' + esc(k.label) + '</div>' +
              '<div class="kpi-value">' + esc(k.value) + '</div>' +
              '<div class="kpi-sub">' + esc(k.sub) + '</div>' +
            '</div>'
          );
        }).join("") +
      '</div>' +

      '<div class="section-head"><h2>开荒避坑 8 条铁律</h2><span class="section-sub">一周目不漏绝版、高效规划王家职业与双周目防踩坑</span></div>' +
      '<div class="card-grid-2">' +
        ov.goldenRules.map(function (r, idx) {
          var cls = r.severity === "danger" ? "callout callout-danger" : r.severity === "info" ? "callout callout-info" : "callout";
          return (
            '<article class="panel-card" id="' + esc(r.id) + '">' +
              '<span class="card-watermark" aria-hidden="true">' + esc(ROMAN_NUMS[idx] || String(idx + 1)) + '</span>' +
              '<h3 class="card-title">' + esc(r.title) + '</h3>' +
              '<div class="' + cls + '">' + esc(r.detail) + '</div>' +
            '</article>'
          );
        }).join("") +
      '</div>' +

      '<div class="section-head"><h2>五维「王者资质」星图与培养优先级</h2><span class="section-sub">优先补足宽容与口才，后期剧院观影收益最高</span></div>' +
      '<div class="virtues-showcase">' +
        '<div class="virtue-radar-card">' +
          '<span class="eyebrow">ROYAL VIRTUES CREST</span>' +
          virtuesRadarSvg() +
          '<p class="muted-text" style="font-size:0.8rem;margin-top:6px">星芒面积示意前期推荐倾斜度：优先【宽容/气量】解锁玛丽亚快速烹饪与经验加成。</p>' +
        '</div>' +
        '<div class="card-grid-2">' +
          ov.royalVirtues.map(function (v) {
            var badgeCls = v.priority.indexOf("极高") >= 0 ? "badge-crimson" : v.priority.indexOf("高") >= 0 ? "badge-gold" : "badge-cobalt";
            return (
              '<article class="panel-card" id="' + esc(v.id) + '">' +
                '<div class="card-head">' +
                  '<div><h3 class="card-title">' + esc(v.name) + '</h3><div class="card-subtitle">' + esc(v.en) + '</div></div>' +
                  '<span class="badge ' + badgeCls + '"><span>' + esc(v.priority) + '</span></span>' +
                '</div>' +
                '<p class="muted-text">' + esc(v.desc) + '</p>' +
                '<div class="callout"><strong>高效途径：</strong>' + esc(v.bestSources) + '</div>' +
              '</article>'
            );
          }).join("") +
        '</div>' +
      '</div>' +

      '<div class="section-head"><h2>战斗与探索四大核心机制</h2><span class="section-sub">驾驭追击回合制（Press Turn）与迷宫零消耗续航</span></div>' +
      '<div class="card-grid-2">' +
        ov.coreMechanics.map(function (m, idx) {
          return (
            '<article class="panel-card" id="' + esc(m.id) + '">' +
              '<span class="card-watermark" aria-hidden="true">' + esc(ROMAN_NUMS[idx]) + '</span>' +
              '<div class="card-head">' +
                '<h3 class="card-title">' + esc(m.title) + '</h3>' +
                '<span class="badge badge-gold"><span>' + esc(m.tag) + '</span></span>' +
              '</div>' +
              '<p class="muted-text">' + esc(m.summary) + '</p>' +
              '<ul class="detail-list">' +
                m.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") +
              '</ul>' +
            '</article>'
          );
        }).join("") +
      '</div>' +

      '<div class="panel-card" style="margin-top:18px">' +
        '<span class="eyebrow">GAUNTLET RUNNER SECRETS</span>' +
        '<h3 class="card-title">铁甲战车日常隐藏福利</h3>' +
        '<ul class="detail-list">' +
          ov.dailyTips.map(function (tip) { return '<li>' + esc(tip) + '</li>'; }).join("") +
        '</ul>' +
      '</div>'
    );
  }

  /* ========================================================================
     VIEW 2: WALKTHROUGH & ENDGAME BOSSES
     ======================================================================== */
  function renderWalkthrough() {
    var wt = DATA.walkthrough;
    return (
      '<section class="hero-banner">' +
        astrolabeSvg() +
        '<div class="hero-content">' +
          '<div class="ribbon-tag"><span>ROYAL TOURNAMENT CHRONICLE · 期限与强敌志</span></div>' +
          '<h1 class="hero-title">全主线期限、迷宫要点与高难龙 Boss 弱点图鉴</h1>' +
          '<p class="hero-desc">按王国历法梳理 7 大主线阶段严格截止期限、绝版收集预警与关底 Boss 破局机制，并设终盘「三龙试炼」与二周目隐藏 Boss「默示录红龙」专攻。</p>' +
        '</div>' +
      '</section>' +

      '<div class="section-head"><h2>主线流程时间线与关底 Boss（共 ' + wt.mainArcs.length + ' 阶段）</h2><span class="section-sub">绯红标签为严格截止期限，逾期将直接触发结局失败</span></div>' +
      '<div class="timeline-list">' +
        wt.mainArcs.map(function (arc, idx) {
          var badgeCls = arc.deadlineLevel === "danger" ? "badge-crimson" : arc.deadlineLevel === "gold" ? "badge-gold" : "badge-cobalt";
          return (
            '<div class="timeline-item">' +
            '<article class="panel-card timeline-card" id="' + esc(arc.id) + '">' +
              '<span class="card-watermark" aria-hidden="true">' + esc(ROMAN_NUMS[idx] || "") + '</span>' +
              '<div class="card-head">' +
                '<div>' +
                  '<span class="eyebrow">' + esc(arc.chapter) + '</span>' +
                  '<h3 class="card-title">' + esc(arc.region) + '</h3>' +
                '</div>' +
                '<span class="badge ' + badgeCls + '"><span>期限：' + esc(arc.deadline) + '</span></span>' +
              '</div>' +
              '<p class="muted-text">' + esc(arc.summary) + '</p>' +
              (arc.missables && arc.missables.length ? (
                '<div class="callout callout-danger"><strong>关键节点与防错过：</strong><ul class="detail-list">' +
                  arc.missables.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join("") +
                '</ul></div>'
              ) : "") +
              (arc.dungeonTips && arc.dungeonTips.length ? (
                '<div class="callout callout-info"><strong>迷宫探索要点：</strong>' + esc(arc.dungeonTips.join(" ")) + '</div>'
              ) : "") +
              arc.bosses.map(function (boss) {
                return (
                  '<div class="boss-box" id="' + esc(boss.id) + '">' +
                    '<div class="boss-box-head">' +
                      '<strong class="boss-name">⚔ Boss：' + esc(boss.name) + '</strong>' +
                      '<div class="badge-row" style="margin-top:0">' +
                        boss.weaknesses.map(function (w) { return '<span class="affinity-tag affinity-weak">弱 · ' + esc(w) + '</span>'; }).join("") +
                        boss.resistances.map(function (r) { return '<span class="affinity-tag affinity-resist">抗 · ' + esc(r) + '</span>'; }).join("") +
                      '</div>' +
                    '</div>' +
                    '<p class="muted-text"><strong>机制：</strong>' + esc(boss.mechanics) + '</p>' +
                    '<p class="muted-text" style="margin-top:4px"><strong>破局打法：</strong>' + esc(boss.strategy) + '</p>' +
                    '<p class="muted-text" style="margin-top:4px"><strong>推荐阵容：</strong><span style="color:var(--gold-bright);font-weight:700">' + esc(boss.team) + '</span></p>' +
                  '</div>'
                );
              }).join("") +
            '</article>' +
            '</div>'
          );
        }).join("") +
      '</div>' +

      '<div class="section-head"><h2>终盘高难挑战：三龙试炼 &amp; 二周目默示录红龙</h2><span class="section-sub">击破后可盖章记录，联动侧边栏白金总进度</span></div>' +
      '<div class="card-grid-2">' +
        wt.endgameBosses.map(function (boss) {
          var done = STORE.isChecked("endgameBosses", boss.id);
          return (
            '<article class="panel-card" id="' + esc(boss.id) + '">' +
              '<div class="card-head">' +
                '<div>' +
                  '<span class="eyebrow">' + esc(boss.location) + '</span>' +
                  '<h3 class="card-title">' + esc(boss.name) + '</h3>' +
                '</div>' +
                (done
                  ? '<span class="wax-seal">已讨伐</span>'
                  : '<span class="badge ' + (boss.id === "endgame-red-dragon" ? "badge-crimson" : "badge-gold") + '"><span>' + esc(boss.difficulty) + '</span></span>') +
              '</div>' +
              '<div class="badge-row"><span class="affinity-tag affinity-resist">抗性 · ' + esc(boss.affinity) + '</span></div>' +
              '<div class="callout callout-danger">' + esc(boss.dangerRule) + '</div>' +
              '<ul class="detail-list">' +
                boss.mechanics.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join("") +
              '</ul>' +
              '<div class="boss-box">' +
                '<strong style="color:var(--gold-bright)">推荐对策：</strong>' +
                '<ul class="detail-list">' +
                  boss.strategy.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") +
                '</ul>' +
                '<p class="muted-text" style="margin-top:8px"><strong>建议编队：</strong>' + esc(boss.recommendedTeam) + '</p>' +
              '</div>' +
              '<label class="check-item ' + (done ? "is-done" : "") + '" style="margin-top:12px">' +
                '<input type="checkbox" data-check-bucket="endgameBosses" data-check-id="' + esc(boss.id) + '" ' + (done ? "checked" : "") + ' />' +
                '<span class="check-copy"><strong>' + (done ? "已盖章：此巨龙已讨伐" : "标记为已讨伐") + '</strong><small>同步计入白金综合收集进度</small></span>' +
              '</label>' +
            '</article>'
          );
        }).join("") +
      '</div>' +

      (function () {
        var bounties = wt.bountyBosses || [];
        var weakTabs = ["全部", "冰", "火", "风", "光", "暗", "突击"];
        var shown = bounties.filter(function (b) {
          if (ui.bountyWeakFilter === "全部") return true;
          return b.weaknesses.join(" ").indexOf(ui.bountyWeakFilter) >= 0;
        });
        return (
          '<div class="section-head"><h2>热门支线与悬赏强敌弱点速查（' + shown.length + ' / ' + bounties.length + '）</h2><span class="section-sub">按弱点属性快速筛选，附可偷取武器与防翻车要点</span></div>' +
          '<div class="filter-bar">' +
            weakTabs.map(function (w) {
              var lbl = w === "全部" ? "全部弱点" : "弱 · " + w;
              return '<button type="button" class="filter-chip ' + (ui.bountyWeakFilter === w ? "is-active" : "") + '" data-bounty-weak="' + esc(w) + '"><span>' + esc(lbl) + '</span></button>';
            }).join("") +
          '</div>' +
          '<div class="card-grid-2">' +
            shown.map(function (b) {
              return (
                '<article class="panel-card" id="' + esc(b.id) + '">' +
                  '<div class="card-head">' +
                    '<div><span class="eyebrow">' + esc(b.quest) + '</span><h3 class="card-title">⚔ ' + esc(b.name) + '</h3></div>' +
                  '</div>' +
                  '<div class="badge-row" style="margin-top:0;margin-bottom:8px">' +
                    b.weaknesses.map(function (w) { return '<span class="affinity-tag affinity-weak">弱 · ' + esc(w) + '</span>'; }).join("") +
                    b.immunities.map(function (r) { return '<span class="affinity-tag affinity-resist">抗 · ' + esc(r) + '</span>'; }).join("") +
                  '</div>' +
                  '<p class="muted-text"><strong>战利品 / 偷窃：</strong><span style="color:var(--gold-bright)">' + esc(b.loot) + '</span></p>' +
                  '<div class="callout">' + esc(b.tips) + '</div>' +
                '</article>'
              );
            }).join("") +
          '</div>'
        );
      })()
    );
  }

  /* ========================================================================
     VIEW 2B: DAY-BY-DAY CALENDAR WALKTHROUGH (6月 – 10月)
     ======================================================================== */
  function renderCalendar() {
    var cal = DATA.calendar;
    var q = ui.calQuery.trim().toLowerCase();
    var tagList = ["全部", "限时", "绝版", "辩论", "优惠日", "迷宫", "COOP", "高难"];

    var doneCount = cal.days.filter(function (d) { return STORE.isChecked("calendarDays", d.id); }).length;
    var calPct = Math.round((doneCount / cal.days.length) * 100);
    var nextUndone = cal.days.find(function (d) { return !STORE.isChecked("calendarDays", d.id); });

    var filtered = cal.days.filter(function (d) {
      var monthOk = ui.calMonthFilter === "全部" || d.month === ui.calMonthFilter;
      var tagOk = ui.calTagFilter === "全部" || (d.tags && d.tags.indexOf(ui.calTagFilter) >= 0);
      var undoneOk = !ui.calOnlyUndone || !STORE.isChecked("calendarDays", d.id);
      var qOk = !q || (d.date + " " + d.region + " " + (d.prep || "") + " " + d.daytime + " " + d.nighttime + " " + (d.alert || "") + " " + (d.rewards || []).join(" ") + " " + (d.tags || []).join(" ")).toLowerCase().indexOf(q) >= 0;
      return monthOk && tagOk && undoneOk && qOk;
    });

    function tagBadgeClass(tag) {
      if (tag === "绝版" || tag === "限时" || tag === "期限") return "badge-crimson";
      if (tag === "辩论" || tag === "高难" || tag === "优惠日") return "badge-gold";
      if (tag === "COOP" || tag === "收集") return "badge-emerald";
      return "badge-cobalt";
    }

    return (
      '<section class="hero-banner">' +
        astrolabeSvg() +
        '<div class="hero-content">' +
          '<div class="ribbon-tag"><span>KINGDOM CALENDAR · 6月2日 – 10月26日 逐日指南</span></div>' +
          '<h1 class="hero-title">全流程逐日日程攻略（白天 / 夜晚安排）</h1>' +
          '<p class="hero-desc">按 6 月至 10 月精确日期拆解每日白天与夜晚推荐行动，标红全部限时支线截止日、8 场辩论确切日期、唯一绝版书、9/6 篝火金武与 9/24 结局存档点。支持每日打卡本地保存。</p>' +
        '</div>' +
      '</section>' +

      '<div class="panel-card" style="margin-bottom:18px">' +
        '<div class="card-head" style="margin-bottom:8px">' +
          '<h3 class="card-title">每日固定顺手事项（省日程秘诀）</h3>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
            '<span class="badge badge-gold"><span>已打卡：' + doneCount + ' / ' + cal.days.length + '（' + calPct + '%）</span></span>' +
            (nextUndone ? '<button type="button" class="btn-primary" id="btn-jump-next-day" style="padding:5px 12px;font-size:0.78rem">定位至下一未打卡日（' + esc(nextUndone.date) + '）</button>' : '<span class="wax-seal">全流程已通关</span>') +
          '</div>' +
        '</div>' +
        '<div class="progress-track" style="margin-bottom:10px"><div class="progress-fill" style="width:' + calPct + '%"></div></div>' +
        '<ul class="detail-list">' +
          cal.dailyTips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") +
        '</ul>' +
      '</div>' +

      '<div class="filter-bar">' +
        '<button type="button" class="filter-chip ' + (ui.calMonthFilter === "全部" ? "is-active" : "") + '" data-cal-month="全部"><span>全部月份</span></button>' +
        cal.months.map(function (m) {
          return '<button type="button" class="filter-chip ' + (ui.calMonthFilter === m.id ? "is-active" : "") + '" data-cal-month="' + esc(m.id) + '"><span>' + esc(m.label) + '</span></button>';
        }).join("") +
        '<button type="button" class="filter-chip ' + (ui.calOnlyUndone ? "is-active" : "") + '" id="btn-cal-only-undone"><span>' + (ui.calOnlyUndone ? "✓ 仅看未打卡" : "仅看未打卡") + '</span></button>' +
      '</div>' +

      '<div class="filter-bar">' +
        '<input type="search" class="inline-search" id="cal-search-input" placeholder="搜索日期、优惠日、麻痹箭、女王蜂蜜瓶、逆鳞大剑…" value="' + esc(ui.calQuery) + '" />' +
        tagList.map(function (tg) {
          var lbl = tg === "全部" ? "全部标签" : tg === "优惠日" ? "🏷️ 大优惠日" : tg;
          return '<button type="button" class="filter-chip ' + (ui.calTagFilter === tg ? "is-active" : "") + '" data-cal-tag="' + esc(tg) + '"><span>' + esc(lbl) + '</span></button>';
        }).join("") +
        '<span class="badge badge-cobalt"><span>当前显示：' + filtered.length + ' / ' + cal.days.length + ' 日</span></span>' +
      '</div>' +

      '<div class="calendar-list">' +
        (filtered.length ? filtered.map(function (d) {
          var done = STORE.isChecked("calendarDays", d.id);
          var isDanger = d.alert && (d.alert.indexOf("🚨") >= 0 || d.alert.indexOf("⚠️") >= 0);
          return (
            '<article class="panel-card cal-day-card ' + (done ? "is-done" : "") + '" id="' + esc(d.id) + '">' +
              '<div class="cal-day-head">' +
                '<div class="cal-date-group">' +
                  '<span class="cal-date-plate"><span>' + esc(d.date) + '</span></span>' +
                  '<div>' +
                    '<strong style="font-family:var(--font-display);font-size:1.02rem">' + esc(d.region) + '</strong>' +
                    '<div class="badge-row" style="margin-top:4px">' +
                      (d.tags || []).map(function (t) { return '<span class="badge ' + tagBadgeClass(t) + '"><span>' + esc(t) + '</span></span>'; }).join("") +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<label style="display:inline-flex;align-items:center;gap:7px;cursor:pointer;font-size:0.82rem;color:var(--text-muted)">' +
                  '<input type="checkbox" data-check-bucket="calendarDays" data-check-id="' + esc(d.id) + '" ' + (done ? "checked" : "") + ' style="accent-color:var(--crimson-bright);width:17px;height:17px" />' +
                  (done ? '<span class="wax-seal">已打卡</span>' : '完成本日') +
                '</label>' +
              '</div>' +
              (d.prep ? '<div class="cal-prep-bar"><strong>🧭 不耗时准备 / 促销：</strong>' + esc(d.prep) + '</div>' : "") +
              '<div class="cal-slots">' +
                '<div class="cal-slot cal-slot-day">' +
                  '<span class="cal-slot-label">☀ 白天推荐行动</span>' +
                  '<p>' + esc(d.daytime) + '</p>' +
                '</div>' +
                '<div class="cal-slot cal-slot-night">' +
                  '<span class="cal-slot-label">☾ 夜晚推荐行动</span>' +
                  '<p>' + esc(d.nighttime) + '</p>' +
                '</div>' +
              '</div>' +
              (d.rewards && d.rewards.length ? (
                '<div class="cal-rewards-row">' +
                  '<span class="cal-rewards-label">当日收获：</span>' +
                  d.rewards.map(function (rw) { return '<span class="badge badge-gold"><span>' + esc(rw) + '</span></span>'; }).join("") +
                '</div>'
              ) : "") +
              (d.alert ? '<div class="callout ' + (isDanger ? "callout-danger" : "") + '">' + esc(d.alert) + '</div>' : "") +
            '</article>'
          );
        }).join("") : '<div class="panel-card" style="text-align:center;color:var(--text-muted)">当前筛选条件下暂无匹配日程</div>') +
      '</div>'
    );
  }

  /* ========================================================================
     VIEW 3: ARCHETYPES & ROYAL PLANNER
     ======================================================================== */
  function renderArchetypes() {
    var archData = DATA.archetypes;
    var activePlan = archData.royalPlans.find(function (p) { return p.id === ui.selectedRoyalId; }) || archData.royalPlans[0];
    var reqDoneCount = activePlan.prerequisites.filter(function (r) { return STORE.isChecked("royalReqs", r.id); }).length;
    var reqPct = Math.round((reqDoneCount / activePlan.prerequisites.length) * 100);

    var roles = ["全部", "物理输出", "魔法输出", "坦克守护", "治疗辅助", "回避战术", "团队增益", "弱点改造", "万能爆发", "终极专属"];
    var q = ui.archQuery.trim().toLowerCase();

    var filteredLineages = archData.lineages.map(function (lin) {
      var matches = lin.archetypes.filter(function (a) {
        var roleOk = ui.archRoleFilter === "全部" || lin.role === ui.archRoleFilter || a.role.indexOf(ui.archRoleFilter.slice(0, 2)) >= 0;
        var qOk = !q ||
          lin.name.toLowerCase().indexOf(q) >= 0 ||
          lin.follower.toLowerCase().indexOf(q) >= 0 ||
          a.name.toLowerCase().indexOf(q) >= 0 ||
          a.en.toLowerCase().indexOf(q) >= 0 ||
          a.note.toLowerCase().indexOf(q) >= 0;
        return roleOk && qOk;
      });
      return Object.assign({}, lin, { archetypes: matches });
    }).filter(function (lin) { return lin.archetypes.length > 0; });

    var totalShown = filteredLineages.reduce(function (acc, l) { return acc + l.archetypes.length; }, 0);
    var summary = STORE.computeSummary(DATA);

    var totalRoyalReqs = archData.royalPlans.reduce(function (acc, p) { return acc + p.prerequisites.length; }, 0);
    var doneRoyalReqs = archData.royalPlans.reduce(function (acc, p) {
      return acc + p.prerequisites.filter(function (r) { return STORE.isChecked("royalReqs", r.id); }).length;
    }, 0);
    var remainingMag = archData.royalPlans.reduce(function (acc, p) {
      if (p.magCost <= 0) return acc;
      return acc + (STORE.isChecked("archetypes", p.archetypeId) ? 0 : p.magCost);
    }, 0);
    var masteredRoyals = archData.royalPlans.filter(function (p) { return STORE.isChecked("archetypes", p.archetypeId); }).length;

    return (
      '<section class="hero-banner">' +
        astrolabeSvg() +
        '<div class="hero-content">' +
          '<div class="ribbon-tag"><span>AKADEMEIA STUDY · XLVI ARCHETYPES</span></div>' +
          '<h1 class="hero-title">全 46 个阿基态研习录 &amp; 王家阿基态前置规划器</h1>' +
          '<p class="hero-desc">完整收录 14 大常规系谱（39 个职业）与 7 个专属王家阿基态（合计精确 46 个）。通过下方王家规划器与动态 MAG 计算器提前筹备跨系职业与研习点数。</p>' +
        '</div>' +
      '</section>' +

      '<section class="royal-planner" id="royal-planner-section">' +
        '<div class="card-head">' +
          '<div>' +
            '<span class="eyebrow">ROYAL ARCHETYPE STUDY · 王家原型研习树</span>' +
            '<h2 style="font-size:1.3rem">7 位王家阿基态前置路线规划器</h2>' +
          '</div>' +
          '<span class="badge badge-gold"><span>9月24日觉醒君主后开启</span></span>' +
        '</div>' +
        '<div class="mag-summary-bar">' +
          '<div class="mag-stat-box"><small>全队王家前置总完成度</small><strong>' + doneRoyalReqs + ' / ' + totalRoyalReqs + ' 项</strong></div>' +
          '<div class="mag-stat-box"><small>已精通王家阿基态</small><strong>' + masteredRoyals + ' / 7 位</strong></div>' +
          '<div class="mag-stat-box"><small>剩余待筹备研习 MAG</small><strong style="color:' + (remainingMag === 0 ? "var(--emerald)" : "var(--crimson-bright)") + '">' + remainingMag.toLocaleString() + ' MAG</strong></div>' +
        '</div>' +
        '<div class="royal-tabs">' +
          archData.royalPlans.map(function (p) {
            var pDone = p.prerequisites.filter(function (r) { return STORE.isChecked("royalReqs", r.id); }).length;
            var active = p.id === activePlan.id;
            return (
              '<button type="button" class="royal-tab ' + (active ? "is-active" : "") + '" data-royal-id="' + esc(p.id) + '"><span>' +
                esc(p.character) + ' · ' + pDone + '/' + p.prerequisites.length +
              '</span></button>'
            );
          }).join("") +
        '</div>' +
        '<div class="royal-detail-grid" id="' + esc(activePlan.id) + '">' +
          '<div>' +
            '<div class="card-head">' +
              '<div>' +
                '<h3 class="card-title">♛ ' + esc(activePlan.character) + ' 专属：' + esc(activePlan.archetypeName) + '</h3>' +
                '<div class="card-subtitle">' + esc(activePlan.characterEn) + ' · ' + esc(activePlan.unlockTiming) + '</div>' +
              '</div>' +
              (reqPct === 100
                ? '<span class="wax-seal">前置完备</span>'
                : '<span class="badge badge-gold"><span>' + (activePlan.magCost > 0 ? activePlan.magCost.toLocaleString() + ' MAG' : '主线免费觉醒') + '</span></span>') +
            '</div>' +
            '<div class="callout">' + esc(activePlan.highlight) + '</div>' +
            '<div style="margin-top:14px">' +
              '<div class="progress-card-head"><span class="progress-label">当前角色王家前置筹备度</span><strong class="progress-pct">' + reqPct + '%</strong></div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + reqPct + '%"></div></div>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<strong style="font-size:0.88rem;color:var(--gold-bright)">逐项勾选前置条件（本地自动保存）：</strong>' +
            '<div class="prereq-list">' +
              activePlan.prerequisites.map(function (req) {
                var checked = STORE.isChecked("royalReqs", req.id);
                return (
                  '<label class="check-item ' + (checked ? "is-done" : "") + '">' +
                    '<input type="checkbox" data-check-bucket="royalReqs" data-check-id="' + esc(req.id) + '" ' + (checked ? "checked" : "") + ' />' +
                    '<span class="check-copy"><strong>' + esc(req.label) + '</strong><small>' + esc(req.detail) + '</small></span>' +
                  '</label>'
                );
              }).join("") +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="section-head">' +
        '<h2>全 46 阿基态系谱图鉴（已精通 ' + summary.breakdown.archetypes.done + ' / 46）</h2>' +
        '<span class="section-sub">当前筛选显示 ' + totalShown + ' 个职业 · 勾选可盖章记录 Lv.20 精通</span>' +
      '</div>' +

      '<div class="filter-bar">' +
        '<input type="search" class="inline-search" id="arch-search-input" placeholder="筛选职业名、英文、支持者或技能特点…" value="' + esc(ui.archQuery) + '" />' +
        roles.map(function (role) {
          return '<button type="button" class="filter-chip ' + (ui.archRoleFilter === role ? "is-active" : "") + '" data-arch-role="' + esc(role) + '"><span>' + esc(role) + '</span></button>';
        }).join("") +
      '</div>' +

      '<div class="card-grid-2">' +
        filteredLineages.map(function (lin, idx) {
          return (
            '<article class="panel-card" id="lineage-' + esc(lin.id) + '">' +
              '<span class="card-watermark" aria-hidden="true">' + esc(ROMAN_NUMS[idx] || "") + '</span>' +
              '<div class="card-head">' +
                '<div style="display:flex;align-items:center;gap:10px">' +
                  '<span class="lineage-crest ' + (lin.isRoyalGroup ? "is-royal-crest" : "") + '" aria-hidden="true">' + lineageIconSvg(lin.id) + '</span>' +
                  '<div>' +
                    '<h3 class="card-title">' + esc(lin.name) + '</h3>' +
                    '<div class="card-subtitle">' + esc(lin.en) + ' · 支持者：' + esc(lin.follower) + '</div>' +
                  '</div>' +
                '</div>' +
                '<span class="badge ' + (lin.isRoyalGroup ? "badge-gold" : "badge-cobalt") + '"><span>' + esc(lin.role) + '</span></span>' +
              '</div>' +
              '<div class="lineage-chain">' +
                lin.archetypes.map(function (a) {
                  var done = STORE.isChecked("archetypes", a.id);
                  return (
                    '<div class="arch-node ' + (done ? "is-done" : "") + (lin.isRoyalGroup ? " is-royal" : "") + '" id="' + esc(a.id) + '">' +
                      '<div style="flex:1;min-width:0">' +
                        '<div class="arch-tier">' + esc(a.tier) + ' · ' + esc(a.role) + '</div>' +
                        '<div><span class="arch-name">' + (lin.isRoyalGroup ? "♛ " : "") + esc(a.name) + '</span><span class="arch-en">' + esc(a.en) + '</span></div>' +
                        '<div class="arch-note">' + esc(a.note) + '</div>' +
                      '</div>' +
                      '<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:0.78rem;color:var(--text-muted);flex-shrink:0">' +
                        '<input type="checkbox" data-check-bucket="archetypes" data-check-id="' + esc(a.id) + '" ' + (done ? "checked" : "") + ' style="accent-color:var(--crimson-bright)" />' +
                        (done ? '<span class="wax-seal">精通</span>' : '精通') +
                      '</label>' +
                    '</div>'
                  );
                }).join("") +
              '</div>' +
            '</article>'
          );
        }).join("") +
      '</div>'
    );
  }

  /* ========================================================================
     VIEW 4: FOLLOWERS (COOP)
     ======================================================================== */
  function renderFollowers() {
    var q = ui.followerQuery.trim().toLowerCase();
    var keyUtilityIds = { "fol-maria": 1, "fol-alonzo": 1, "fol-brigitta": 1, "fol-bardon": 1, "fol-junah": 1, "fol-catherina": 1 };
    var folFilters = ["全部", "未满级", "已满级", "车厢预警", "核心神技"];
    var list = DATA.followers.filter(function (f) {
      var rank = STORE.getFollowerRank(f.id);
      if (ui.followerFilter === "未满级" && rank >= 8) return false;
      if (ui.followerFilter === "已满级" && rank < 8) return false;
      if (ui.followerFilter === "车厢预警" && f.warning.indexOf("车厢") < 0 && f.warning.indexOf("战车") < 0) return false;
      if (ui.followerFilter === "核心神技" && !keyUtilityIds[f.id]) return false;
      if (!q) return true;
      var rankText = (f.ranks || []).map(function (rk) {
        return rk.unlockNote + " " + rk.rewards.map(function (rw) { return rw.name + " " + rw.effect; }).join(" ");
      }).join(" ");
      return (
        f.name.toLowerCase().indexOf(q) >= 0 ||
        f.en.toLowerCase().indexOf(q) >= 0 ||
        f.lineage.toLowerCase().indexOf(q) >= 0 ||
        f.unlock.toLowerCase().indexOf(q) >= 0 ||
        f.warning.toLowerCase().indexOf(q) >= 0 ||
        f.perks.join(" ").toLowerCase().indexOf(q) >= 0 ||
        rankText.toLowerCase().indexOf(q) >= 0
      );
    });

    var maxCount = DATA.followers.filter(function (f) { return STORE.getFollowerRank(f.id) >= 8; }).length;
    var allExpanded = DATA.followers.every(function (f) { return !!ui.expandedFollowers[f.id]; });

    return (
      '<section class="hero-banner">' +
        astrolabeSvg() +
        '<div class="hero-content">' +
          '<div class="ribbon-tag"><span>BONDS OF EUCHRONIA · XIV FOLLOWERS · RANK 1–8</span></div>' +
          '<h1 class="hero-title">全 14 位支持者（COOP）逐级奖励明细与八星追踪</h1>' +
          '<p class="hero-desc">完整列出全部 14 位支持者 Rank 1 至 Rank 8 共 112 级精确技能、解锁职业、继承栏位扩展、商店折扣与升级门槛。点击八星菱形进度后，下方已达成的等级奖励将自动高亮显示。</p>' +
        '</div>' +
      '</section>' +

      '<div class="filter-bar">' +
        '<input type="search" class="inline-search" id="follower-search-input" placeholder="搜索支持者、技能名（如快速烹饪、寻宝、快速换人术）…" value="' + esc(ui.followerQuery) + '" />' +
        folFilters.map(function (ff) {
          return '<button type="button" class="filter-chip ' + (ui.followerFilter === ff ? "is-active" : "") + '" data-fol-filter="' + esc(ff) + '"><span>' + esc(ff) + '</span></button>';
        }).join("") +
        '<button type="button" class="btn-ghost" id="btn-toggle-all-ranks">' + (allExpanded ? "▲ 收起全部明细" : "▼ 展开全部 14 位明细") + '</button>' +
        '<span class="badge badge-gold"><span>满级：' + maxCount + ' / ' + DATA.followers.length + '</span></span>' +
      '</div>' +

      '<div class="card-grid-2">' +
        list.map(function (f, idx) {
          var rank = STORE.getFollowerRank(f.id);
          var isExpanded = !!ui.expandedFollowers[f.id] || !!q;
          var isDanger = f.warning.indexOf("🚨") >= 0 || f.warning.indexOf("⚠️") >= 0;
          var pips = "";
          for (var r = 1; r <= 8; r++) {
            pips += '<button type="button" class="rank-pip ' + (r <= rank ? "is-filled" : "") + '" data-follower-id="' + esc(f.id) + '" data-rank="' + r + '" title="设为 Rank ' + r + '"><span>' + r + '</span></button>';
          }

          var rankRowsHtml = "";
          if (isExpanded && f.ranks && f.ranks.length) {
            rankRowsHtml = (
              '<div class="rank-matrix">' +
                f.ranks.map(function (rk) {
                  var unlocked = rk.rank <= rank;
                  return (
                    '<div class="rank-row ' + (unlocked ? "is-unlocked" : "") + '" id="' + esc(f.id + "-r" + rk.rank) + '">' +
                      '<div class="rank-num-badge">' +
                        '<span>Rank ' + rk.rank + '</span>' +
                        '<span style="font-size:0.64rem;font-weight:700;opacity:0.85">' + (unlocked ? "已解锁" : "未解锁") + '</span>' +
                      '</div>' +
                      '<div style="min-width:0">' +
                        '<div class="rank-unlock-note">触发条件：' + esc(rk.unlockNote) + '</div>' +
                        '<div class="rank-reward-list">' +
                          rk.rewards.map(function (rw) {
                            return (
                              '<div class="rank-reward-item ' + (rw.highlight ? "is-highlight" : "") + '">' +
                                '<span class="rank-reward-name">' + (rw.highlight ? "★ " : "• ") + esc(rw.name) + '：</span>' +
                                '<span>' + esc(rw.effect) + '</span>' +
                              '</div>'
                            );
                          }).join("") +
                        '</div>' +
                      '</div>' +
                    '</div>'
                  );
                }).join("") +
              '</div>'
            );
          }

          return (
            '<article class="panel-card" id="' + esc(f.id) + '">' +
              '<span class="card-watermark" aria-hidden="true">' + esc(ROMAN_NUMS[idx] || "") + '</span>' +
              '<div class="card-head">' +
                '<div>' +
                  '<h3 class="card-title">' + esc(f.name) + ' <span class="arch-en">' + esc(f.en) + '</span></h3>' +
                  '<div class="card-subtitle">' + esc(f.identity) + '</div>' +
                '</div>' +
                (rank >= 8
                  ? '<span class="wax-seal">RANK MAX</span>'
                  : '<span class="badge badge-gold"><span>' + esc(f.lineage) + '</span></span>') +
              '</div>' +
              '<p class="muted-text"><strong>阿基态系谱：</strong>' + esc(f.lineage) + '</p>' +
              '<p class="muted-text" style="margin-top:3px"><strong>解锁条件：</strong>' + esc(f.unlock) + '</p>' +
              '<p class="muted-text" style="margin-top:3px"><strong>五维门槛：</strong>' + esc(f.virtueGate) + '</p>' +
              '<div class="callout ' + (isDanger ? "callout-danger" : "") + '">' + esc(f.warning) + '</div>' +
              '<ul class="detail-list">' +
                f.perks.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") +
              '</ul>' +
              '<div class="rank-control">' +
                '<span style="font-family:var(--font-display);font-size:0.86rem;font-weight:800;color:' + (rank >= 8 ? "var(--emerald)" : "var(--gold-bright)") + '">RANK ' + rank + ' / 8</span>' +
                '<div class="rank-pips">' + pips + '</div>' +
              '</div>' +
              '<button type="button" class="rank-toggle-btn" data-toggle-ranks="' + esc(f.id) + '">' +
                '<span>' + (isExpanded ? "收起 Rank 1–8 全级奖励明细" : "展开查看 Rank 1–8 每级详细奖励与技能") + '</span>' +
                '<span>' + (isExpanded ? "▲" : "▼") + '</span>' +
              '</button>' +
              rankRowsHtml +
            '</article>'
          );
        }).join("") +
      '</div>'
    );
  }

  /* ========================================================================
     VIEW 5: COMPENDIUM (DEBATES, BOOKS, GOLD BEETLES, COOKING)
     ======================================================================== */
  function renderCompendium() {
    var comp = DATA.compendium;
    var tabs = [
      { id: "debates", label: "演讲台辩论 (" + comp.debates.length + ")" },
      { id: "books", label: "铁战驹藏书 (" + comp.books.length + ")" },
      { id: "beetles", label: "全 50 只黄金虫" },
      { id: "cooking", label: "料理与至高一匙" },
      { id: "builds", label: "毕业配队与暗市构筑 (" + (comp.builds ? comp.builds.length : 0) + ")" }
    ];

    var bodyHtml = "";

    if (ui.compendiumTab === "debates") {
      bodyHtml = (
        '<div class="callout callout-info" style="margin-bottom:16px"><strong>「最强辩手」成就提示：</strong>在古城马尔蒂拉（3场）、海洋都市布莱港（4场）与山岳都市阿尔塔维利（1场）演讲台击败全部 8 位候选人即可跳杯，且答对能大幅提升【口才】！</div>' +
        '<div class="card-grid-2">' +
          comp.debates.map(function (d, idx) {
            var done = STORE.isChecked("debates", d.id);
            return (
              '<article class="panel-card" id="' + esc(d.id) + '">' +
                '<span class="card-watermark" aria-hidden="true">' + esc(ROMAN_NUMS[idx] || "") + '</span>' +
                '<div class="card-head">' +
                  '<div>' +
                    '<h3 class="card-title">辩论对手：' + esc(d.opponent) + '</h3>' +
                    '<div class="card-subtitle">' + esc(d.city) + ' · ' + esc(d.location) + '</div>' +
                  '</div>' +
                  (done ? '<span class="wax-seal">已获胜</span>' : '<span class="badge badge-gold"><span>演讲台</span></span>') +
                '</div>' +
                '<p class="muted-text">' + esc(d.prompt) + '</p>' +
                '<div class="debate-answer">✦ 最佳反驳：' + esc(d.answer) + '</div>' +
                '<label class="check-item ' + (done ? "is-done" : "") + '" style="margin-top:10px">' +
                  '<input type="checkbox" data-check-bucket="debates" data-check-id="' + esc(d.id) + '" ' + (done ? "checked" : "") + ' />' +
                  '<span class="check-copy"><strong>标记已赢得本场辩论</strong></span>' +
                '</label>' +
              '</article>'
            );
          }).join("") +
        '</div>'
      );
    } else if (ui.compendiumTab === "books") {
      bodyHtml = (
        '<div class="callout callout-danger" style="margin-bottom:16px"><strong>🚨 唯一绝版书警告：</strong>全部 7 本书中，《如魔法般的未来》必须在 <strong>7月23日后于海都布莱港·渔夫旅店广场西侧（莫尔附近）找白衣带翼 NPC 朱利安对话</strong> 获取！其余 6 本均随主线或队友加入自动入手。每本书在铁甲战车书架读 3 次读完，全部读完解锁《书虫》。</div>' +
        '<div class="card-grid-2">' +
          comp.books.map(function (bk, idx) {
            var done = STORE.isChecked("books", bk.id);
            return (
              '<article class="panel-card book-card ' + (bk.missable ? "is-missable" : "") + '" id="' + esc(bk.id) + '">' +
                '<span class="card-watermark" aria-hidden="true">' + esc(ROMAN_NUMS[idx] || "") + '</span>' +
                '<div class="card-head">' +
                  '<div>' +
                    '<h3 class="card-title">' + esc(bk.title) + '</h3>' +
                    '<div class="card-subtitle">提升王者资质：' + esc(bk.virtue) + '</div>' +
                  '</div>' +
                  (done
                    ? '<span class="wax-seal">已读完</span>'
                    : (bk.missable ? '<span class="badge badge-crimson"><span>唯一绝版</span></span>' : '<span class="badge badge-cobalt"><span>自动获取</span></span>')) +
                '</div>' +
                '<p class="muted-text"><strong>获取方式：</strong>' + esc(bk.source) + '</p>' +
                '<div class="callout ' + (bk.missable ? "callout-danger" : "") + '">' + esc(bk.note) + '</div>' +
                '<label class="check-item ' + (done ? "is-done" : "") + '" style="margin-top:10px">' +
                  '<input type="checkbox" data-check-bucket="books" data-check-id="' + esc(bk.id) + '" ' + (done ? "checked" : "") + ' />' +
                  '<span class="check-copy"><strong>已读完本书（3/3）</strong></span>' +
                '</label>' +
              '</article>'
            );
          }).join("") +
        '</div>'
      );
    } else if (ui.compendiumTab === "beetles") {
      var gb = comp.goldBeetles;
      var allSpots = (gb.regions || []).reduce(function (acc, r) { return acc.concat(r.spots); }, []);
      var collectedSpots = allSpots.filter(function (sp) { return STORE.isChecked("beetleSpots", sp.id); }).length;
      var leftForTrophy = Math.max(0, gb.requiredForTrophy - collectedSpots);
      var visibleRegions = (gb.regions || []).filter(function (r) {
        return ui.beetleRegionFilter === "全部" || r.id === ui.beetleRegionFilter;
      });
      bodyHtml = (
        '<div class="panel-card" id="gold-beetles-overview">' +
          '<div class="card-head">' +
            '<div style="display:flex;align-items:center;gap:10px">' +
              beetleEmblemSvg() +
              '<div><h3 class="card-title">黄金虫全 50 只分区图鉴与兑换指南（换满 ' + gb.requiredForTrophy + ' 只跳杯）</h3><div class="card-subtitle">兑换 NPC：' + esc(gb.exchangeNpc) + '</div></div>' +
            '</div>' +
            (leftForTrophy === 0
              ? '<span class="wax-seal">已够跳杯</span>'
              : '<span class="badge badge-gold"><span>已收 ' + collectedSpots + ' / 50 · 距 46 只差 ' + leftForTrophy + ' 只</span></span>') +
          '</div>' +
          '<div class="callout"><strong>白金继承避坑：</strong>' + esc(gb.carryOverNote) + '</div>' +
          '<div class="section-head" style="margin-top:20px"><h2 style="font-size:1.1rem">5 个核心兑换阶梯</h2></div>' +
          '<div class="beetle-stepper">' +
            gb.milestones.map(function (m) {
              var done = STORE.isChecked("beetles", m.id);
              return (
                '<label class="beetle-card ' + (done ? "is-done" : "") + '" id="' + esc(m.id) + '" style="cursor:pointer">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center">' +
                    '<span class="beetle-count">' + m.count + ' 只</span>' +
                    '<input type="checkbox" data-check-bucket="beetles" data-check-id="' + esc(m.id) + '" ' + (done ? "checked" : "") + ' style="accent-color:var(--crimson-bright);width:17px;height:17px" />' +
                  '</div>' +
                  '<strong style="font-family:var(--font-display);font-size:0.98rem">' + esc(m.reward) + '</strong>' +
                  '<small style="color:var(--text-muted);font-size:0.78rem">' + esc(m.desc) + '</small>' +
                '</label>'
              );
            }).join("") +
          '</div>' +
          '<div class="section-head" style="margin-top:24px"><h2 style="font-size:1.1rem">全 50 只分区域逐只点位清单（可逐只勾选）</h2></div>' +
          '<div class="filter-bar">' +
            '<button type="button" class="filter-chip ' + (ui.beetleRegionFilter === "全部" ? "is-active" : "") + '" data-beetle-reg="全部"><span>全部区域 (50)</span></button>' +
            (gb.regions || []).map(function (r) {
              return '<button type="button" class="filter-chip ' + (ui.beetleRegionFilter === r.id ? "is-active" : "") + '" data-beetle-reg="' + esc(r.id) + '"><span>' + esc(r.name) + ' (' + r.spots.length + ')</span></button>';
            }).join("") +
          '</div>' +
          visibleRegions.map(function (reg) {
            var regDone = reg.spots.filter(function (s) { return STORE.isChecked("beetleSpots", s.id); }).length;
            return (
              '<div style="margin-top:16px">' +
                '<div style="display:flex;justify-content:space-between;align-items:center">' +
                  '<strong style="font-family:var(--font-display);font-size:1rem;color:var(--gold-bright)">◆ ' + esc(reg.name) + '</strong>' +
                  '<span class="badge badge-cobalt"><span>' + regDone + ' / ' + reg.spots.length + '</span></span>' +
                '</div>' +
                '<div class="beetle-spot-grid">' +
                  reg.spots.map(function (sp) {
                    var got = STORE.isChecked("beetleSpots", sp.id);
                    return (
                      '<label class="beetle-spot-item ' + (got ? "is-done" : "") + (sp.missable ? " is-missable" : "") + '" id="' + esc(sp.id) + '">' +
                        '<input type="checkbox" data-check-bucket="beetleSpots" data-check-id="' + esc(sp.id) + '" ' + (got ? "checked" : "") + ' />' +
                        '<span style="min-width:0">' +
                          '<strong style="display:block">' + esc(sp.place) + (sp.missable ? ' <span style="color:var(--crimson-bright);font-size:0.74rem">[绝版高危]</span>' : '') + '</strong>' +
                          '<small style="color:var(--text-muted)">' + esc(sp.note) + '</small>' +
                        '</span>' +
                      '</label>'
                    );
                  }).join("") +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>'
      );
    } else if (ui.compendiumTab === "builds") {
      var builds = comp.builds || [];
      bodyHtml = (
        '<div class="callout callout-info" style="margin-bottom:16px"><strong>🌙 夜间暗市魔法店提示：</strong>王都日荫巷等城镇的部分魔法店仅在【夜晚】营业；将阿朗佐升至 Rank 4 享全城镇魔法店折扣，Rank 7 解锁顶级合题减费饰品，配合元素大师「魔法连接」可实现高难战合题永动！</div>' +
        '<div class="card-grid-2">' +
          builds.map(function (bd, idx) {
            return (
              '<article class="panel-card" id="' + esc(bd.id) + '">' +
                '<span class="card-watermark" aria-hidden="true">' + esc(ROMAN_NUMS[idx] || "") + '</span>' +
                '<span class="eyebrow">' + esc(bd.stage) + '</span>' +
                '<h3 class="card-title">' + esc(bd.title) + '</h3>' +
                '<div class="boss-box" style="margin-top:10px">' +
                  '<p class="muted-text"><strong>推荐编队：</strong><span style="color:var(--gold-bright);font-weight:700">' + esc(bd.party) + '</span></p>' +
                  '<p class="muted-text" style="margin-top:5px"><strong>核心装备 / 被动：</strong>' + esc(bd.coreItems) + '</p>' +
                '</div>' +
                '<div class="callout ' + (bd.id === "build-red-dragon" ? "callout-danger" : "") + '"><strong>实战循环：</strong>' + esc(bd.rotation) + '</div>' +
              '</article>'
            );
          }).join("") +
        '</div>'
      );
    } else {
      var ck = comp.cooking;
      bodyHtml = (
        '<div class="card-grid-2" id="cooking-section">' +
          '<article class="panel-card">' +
            '<span class="eyebrow">GAUNTLET RUNNER KITCHEN</span>' +
            '<h3 class="card-title">铁甲战车烹饪系统与快速烹饪</h3>' +
            '<div class="callout"><strong>解锁时机：</strong>' + esc(ck.unlockDate) + '</div>' +
            '<div class="callout callout-info"><strong>必拿神技：</strong>' + esc(ck.fastCookPerk) + '</div>' +
            '<ul class="detail-list">' +
              ck.starterExamples.map(function (ex) { return '<li>' + esc(ex) + '</li>'; }).join("") +
            '</ul>' +
          '</article>' +
          '<article class="panel-card">' +
            '<span class="eyebrow">ULTIMATE RECIPE · 终极秘膳</span>' +
            '<h3 class="card-title">' + esc(ck.ultimateDish.name) + '</h3>' +
            '<div class="callout callout-danger"><strong>逆天效果：</strong>' + esc(ck.ultimateDish.effect) + '</div>' +
            '<p class="muted-text" style="margin-top:12px"><strong>解锁与素材要点：</strong>' + esc(ck.ultimateDish.howToUnlock) + '</p>' +
          '</article>' +
        '</div>'
      );
    }

    return (
      '<section class="hero-banner">' +
        astrolabeSvg() +
        '<div class="hero-content">' +
          '<div class="ribbon-tag"><span>TRAVELLER&#39;S CODEX · 辩论·藏书·黄金虫·秘膳</span></div>' +
          '<h1 class="hero-title">全收集速查宝典（辩论 · 藏书 · 黄金虫 · 料理）</h1>' +
          '<p class="hero-desc">所有容易卡白金的演讲台问答、绝版书、黄金虫兑换阶梯与终极料理「至高一匙」一网打尽，支持随时勾选自动保存。</p>' +
        '</div>' +
      '</section>' +
      '<div class="filter-bar">' +
        tabs.map(function (t) {
          return '<button type="button" class="filter-chip ' + (ui.compendiumTab === t.id ? "is-active" : "") + '" data-comp-tab="' + esc(t.id) + '"><span>' + esc(t.label) + '</span></button>';
        }).join("") +
      '</div>' +
      bodyHtml
    );
  }

  /* ========================================================================
     VIEW 6: PLATINUM & TRUE ENDING
     ======================================================================== */
  function renderPlatinum() {
    var plat = DATA.compendium.platinum;
    var phases = ["全部", "一周目", "二周目"];
    var items = plat.checklist.filter(function (item) {
      return ui.platinumFilter === "全部" || item.phase === ui.platinumFilter;
    });

    return (
      '<section class="hero-banner">' +
        astrolabeSvg() +
        '<div class="hero-content">' +
          '<div class="ribbon-tag"><span>CORONATION CHRONICLE · 抵达之人</span></div>' +
          '<h1 class="hero-title">真结局达成条件 &amp; 双周目白金《抵达之人》路线</h1>' +
          '<p class="hero-desc">本作白金必须至少进行两周目（二周目限定隐藏 Boss 默示录红龙）。按照下方一周目全体验 + 二周目速通收尾拆分，无需极限压榨日程即可从容加冕。</p>' +
        '</div>' +
      '</section>' +

      '<div class="card-grid-2">' +
        '<article class="panel-card" id="true-ending-box">' +
          '<span class="eyebrow">TRUE ENDING · 新王加冕</span>' +
          '<h3 class="card-title">真结局达成关键条件</h3>' +
          '<ul class="detail-list">' +
            plat.trueEndingSteps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") +
          '</ul>' +
        '</article>' +
        '<article class="panel-card" id="crystal-sl-box">' +
          '<span class="eyebrow">TYRANT STAR SAVE STRATEGY</span>' +
          '<h3 class="card-title">' + esc(plat.crystalStrategy.title) + '</h3>' +
          '<div class="callout callout-danger">' +
            plat.crystalStrategy.steps.map(function (st) { return '<div style="margin-bottom:4px">' + esc(st) + '</div>'; }).join("") +
          '</div>' +
        '</article>' +
      '</div>' +

      '<div class="section-head"><h2>双周目白金执行清单</h2><span class="section-sub">勾选后同步点亮侧边栏追击棱晶进度条</span></div>' +
      '<div class="filter-bar">' +
        phases.map(function (ph) {
          return '<button type="button" class="filter-chip ' + (ui.platinumFilter === ph ? "is-active" : "") + '" data-plat-filter="' + esc(ph) + '"><span>' + esc(ph) + '</span></button>';
        }).join("") +
      '</div>' +
      '<div class="prereq-list">' +
        items.map(function (item) {
          var done = STORE.isChecked("platinum", item.id);
          return (
            '<label class="check-item ' + (done ? "is-done" : "") + '" id="' + esc(item.id) + '">' +
              '<input type="checkbox" data-check-bucket="platinum" data-check-id="' + esc(item.id) + '" ' + (done ? "checked" : "") + ' />' +
              '<span class="check-copy">' +
                '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:3px">' +
                  '<span class="badge ' + (item.phase === "二周目" ? "badge-crimson" : "badge-gold") + '"><span>' + esc(item.phase) + '</span></span>' +
                  '<strong>' + esc(item.title) + '</strong>' +
                  (done ? '<span class="wax-seal">已达成</span>' : '<span class="badge badge-cobalt"><span>奖杯：' + esc(item.trophy) + '</span></span>') +
                '</div>' +
                '<small>' + esc(item.detail) + '</small>' +
              '</span>' +
            '</label>'
          );
        }).join("") +
      '</div>'
    );
  }

  /* ========================================================================
     GLOBAL SEARCH INDEX
     ======================================================================== */
  function buildSearchIndex() {
    var docs = [];

    DATA.archetypes.lineages.forEach(function (lin) {
      lin.archetypes.forEach(function (a) {
        docs.push({
          category: lin.isRoyalGroup ? "王家阿基态" : "阿基态",
          title: a.name + " (" + a.en + ")",
          desc: lin.name + " · " + a.tier + " · " + a.note,
          route: "archetypes",
          targetId: a.id
        });
      });
    });

    DATA.followers.forEach(function (f) {
      docs.push({
        category: "支持者",
        title: f.name + " (" + f.en + ") — " + f.lineage,
        desc: f.unlock + " | " + f.warning,
        route: "followers",
        targetId: f.id
      });
      (f.ranks || []).forEach(function (rk) {
        rk.rewards.forEach(function (rw) {
          docs.push({
            category: "COOP 奖励",
            title: f.name + " Rank " + rk.rank + " · " + rw.name,
            desc: rw.effect + "（" + rk.unlockNote + "）",
            route: "followers",
            expandFollower: f.id,
            targetId: f.id + "-r" + rk.rank
          });
        });
      });
    });

    if (DATA.calendar && DATA.calendar.days) {
      DATA.calendar.days.forEach(function (d) {
        docs.push({
          category: "逐日日程",
          title: d.date + " · " + d.region,
          desc: (d.prep ? d.prep + " | " : "") + "白天：" + d.daytime + " | 夜晚：" + d.nighttime + (d.rewards ? " | 收获：" + d.rewards.join("、") : ""),
          route: "calendar",
          targetId: d.id
        });
      });
    }

    DATA.walkthrough.mainArcs.forEach(function (arc) {
      docs.push({
        category: "主线流程",
        title: arc.chapter + " · " + arc.region,
        desc: "期限：" + arc.deadline + " · " + arc.summary,
        route: "walkthrough",
        targetId: arc.id
      });
      arc.bosses.forEach(function (b) {
        docs.push({
          category: "主线 Boss",
          title: b.name,
          desc: "弱点：" + b.weaknesses.join("/") + " · " + b.strategy,
          route: "walkthrough",
          targetId: b.id
        });
      });
    });

    DATA.walkthrough.endgameBosses.forEach(function (b) {
      docs.push({
        category: "高难 Boss",
        title: b.name + "（" + b.location + "）",
        desc: b.dangerRule + " " + b.affinity,
        route: "walkthrough",
        targetId: b.id
      });
    });

    (DATA.walkthrough.bountyBosses || []).forEach(function (b) {
      docs.push({
        category: "赏金强敌",
        title: b.name + "（弱点：" + b.weaknesses.join("/") + "）",
        desc: b.quest + " · " + b.loot + " · " + b.tips,
        route: "walkthrough",
        targetId: b.id
      });
    });

    DATA.compendium.debates.forEach(function (d) {
      docs.push({
        category: "辩论赛",
        title: d.opponent + " → " + d.answer,
        desc: d.city + " · " + d.location,
        route: "compendium",
        compTab: "debates",
        targetId: d.id
      });
    });

    DATA.compendium.books.forEach(function (bk) {
      docs.push({
        category: "藏书",
        title: bk.title + "（" + bk.virtue + "）",
        desc: bk.source + " " + bk.note,
        route: "compendium",
        compTab: "books",
        targetId: bk.id
      });
    });

    DATA.compendium.goldBeetles.milestones.forEach(function (m) {
      docs.push({
        category: "黄金虫",
        title: m.count + " 只黄金虫 → " + m.reward,
        desc: m.desc,
        route: "compendium",
        compTab: "beetles",
        targetId: m.id
      });
    });

    (DATA.compendium.goldBeetles.regions || []).forEach(function (reg) {
      reg.spots.forEach(function (sp) {
        docs.push({
          category: "黄金虫点位",
          title: sp.place + "（" + reg.name + "）",
          desc: sp.note,
          route: "compendium",
          compTab: "beetles",
          targetId: sp.id
        });
      });
    });

    (DATA.compendium.builds || []).forEach(function (bd) {
      docs.push({
        category: "毕业构筑",
        title: bd.title + "（" + bd.stage + "）",
        desc: bd.party + " · " + bd.coreItems,
        route: "compendium",
        compTab: "builds",
        targetId: bd.id
      });
    });

    DATA.compendium.platinum.checklist.forEach(function (p) {
      docs.push({
        category: "白金清单",
        title: "[" + p.phase + "] " + p.title,
        desc: "奖杯：" + p.trophy + " · " + p.detail,
        route: "platinum",
        targetId: p.id
      });
    });

    return docs;
  }

  var SEARCH_INDEX = buildSearchIndex();

  function renderSearchResults(query) {
    var box = document.getElementById("global-search-results");
    if (!box) return;
    var q = (query || "").trim().toLowerCase();
    var hits = q
      ? SEARCH_INDEX.filter(function (doc) {
          return (doc.title + " " + doc.desc + " " + doc.category).toLowerCase().indexOf(q) >= 0;
        }).slice(0, 24)
      : SEARCH_INDEX.slice(0, 10);

    if (!hits.length) {
      box.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-muted)">未找到与「' + esc(query) + '」相关的攻略条目</div>';
      return;
    }

    ui.searchActiveIdx = 0;
    box.innerHTML = hits.map(function (h, idx) {
      return (
        '<button type="button" class="search-result-item ' + (idx === 0 ? "is-selected" : "") + '" data-search-idx="' + idx + '">' +
          '<div style="min-width:0">' +
            '<div class="search-result-title">' + esc(h.title) + '</div>' +
            '<div class="search-result-desc">' + esc(h.desc) + '</div>' +
          '</div>' +
          '<span class="badge badge-gold" style="flex-shrink:0"><span>' + esc(h.category) + '</span></span>' +
        '</button>'
      );
    }).join("");

    box._currentHits = hits;
  }

  function selectSearchHit(idx) {
    var box = document.getElementById("global-search-results");
    var hit = box && box._currentHits && box._currentHits[idx];
    if (!hit) return;
    if (hit.compTab) ui.compendiumTab = hit.compTab;
    if (hit.expandFollower) ui.expandedFollowers[hit.expandFollower] = true;
    if (hit.route === "calendar") { ui.calMonthFilter = "全部"; ui.calTagFilter = "全部"; ui.calOnlyUndone = false; ui.calQuery = ""; }
    if (hit.route === "walkthrough") { ui.bountyWeakFilter = "全部"; }
    if (hit.compTab === "beetles") { ui.beetleRegionFilter = "全部"; }
    closeSearchModal();
    navigateTo(hit.route, hit.targetId);
  }

  /* ========================================================================
     MAIN RENDER & EVENT WIRING
     ======================================================================== */
  var lastRenderedRoute = null;
  function render() {
    var root = document.getElementById("app-content");
    if (!root) return;

    var routeChanged = lastRenderedRoute !== ui.route;
    lastRenderedRoute = ui.route;

    var html = "";
    if (ui.route === "overview") html = renderOverview();
    else if (ui.route === "walkthrough") html = renderWalkthrough();
    else if (ui.route === "calendar") html = renderCalendar();
    else if (ui.route === "archetypes") html = renderArchetypes();
    else if (ui.route === "followers") html = renderFollowers();
    else if (ui.route === "compendium") html = renderCompendium();
    else if (ui.route === "platinum") html = renderPlatinum();

    root.innerHTML = html;
    if (routeChanged && root.classList) {
      root.classList.remove("is-animating");
      void root.offsetWidth;
      root.classList.add("is-animating");
    }
    updateNavHighlight();
    updateSidebarProgress();

    if (ui.highlightId) {
      var target = document.getElementById(ui.highlightId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.classList.add("is-highlighted");
        setTimeout(function () {
          target.classList.remove("is-highlighted");
        }, 1800);
      }
      ui.highlightId = null;
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("is-open");
    document.getElementById("sidebar-backdrop").classList.add("is-open");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("is-open");
    document.getElementById("sidebar-backdrop").classList.remove("is-open");
  }

  function openSearchModal() {
    var modal = document.getElementById("search-modal");
    var input = document.getElementById("global-search-input");
    modal.hidden = false;
    input.value = "";
    renderSearchResults("");
    setTimeout(function () { input.focus(); }, 20);
  }

  function closeSearchModal() {
    document.getElementById("search-modal").hidden = true;
  }

  function openBackupModal() {
    document.getElementById("backup-status").textContent = "";
    document.getElementById("backup-modal").hidden = false;
  }

  function closeBackupModal() {
    document.getElementById("backup-modal").hidden = true;
  }

  function syncThemeIcons(theme) {
    var label = document.getElementById("theme-label-text");
    var dot = document.getElementById("theme-icon-dot");
    var map = {
      obsidian: { nextLabel: "切：绯红手稿", icon: "❖" },
      crimson: { nextLabel: "切：羊皮卷", icon: "☀" },
      parchment: { nextLabel: "切：阿卡德梅暗金", icon: "☾" }
    };
    var cfg = map[theme] || map.obsidian;
    if (label) label.textContent = cfg.nextLabel;
    if (dot) dot.textContent = cfg.icon;
  }

  function init() {
    var initialTheme = STORE.setTheme(STORE.getTheme());
    syncThemeIcons(initialTheme);

    var parsed = parseRouteFromHash();
    ui.route = parsed.route;
    ui.highlightId = parsed.targetId;
    render();

    window.addEventListener("hashchange", function () {
      var next = parseRouteFromHash();
      ui.route = next.route;
      ui.highlightId = next.targetId;
      render();
    });

    var content = document.getElementById("app-content");
    content.addEventListener("click", function (e) {
      var jumpBtn = e.target.closest("[data-jump]");
      if (jumpBtn) {
        navigateTo(jumpBtn.getAttribute("data-jump"));
        return;
      }

      var royalBtn = e.target.closest("[data-royal-id]");
      if (royalBtn) {
        ui.selectedRoyalId = royalBtn.getAttribute("data-royal-id");
        render();
        return;
      }

      var roleBtn = e.target.closest("[data-arch-role]");
      if (roleBtn) {
        ui.archRoleFilter = roleBtn.getAttribute("data-arch-role");
        render();
        return;
      }

      var compBtn = e.target.closest("[data-comp-tab]");
      if (compBtn) {
        ui.compendiumTab = compBtn.getAttribute("data-comp-tab");
        render();
        return;
      }

      var platBtn = e.target.closest("[data-plat-filter]");
      if (platBtn) {
        ui.platinumFilter = platBtn.getAttribute("data-plat-filter");
        render();
        return;
      }

      var calMonthBtn = e.target.closest("[data-cal-month]");
      if (calMonthBtn) {
        ui.calMonthFilter = calMonthBtn.getAttribute("data-cal-month");
        render();
        return;
      }

      var calTagBtn = e.target.closest("[data-cal-tag]");
      if (calTagBtn) {
        ui.calTagFilter = calTagBtn.getAttribute("data-cal-tag");
        render();
        return;
      }

      if (e.target.closest("#btn-cal-only-undone")) {
        ui.calOnlyUndone = !ui.calOnlyUndone;
        render();
        return;
      }

      if (e.target.closest("#btn-jump-next-day")) {
        var nextDay = DATA.calendar.days.find(function (d) { return !STORE.isChecked("calendarDays", d.id); });
        if (nextDay) {
          ui.calMonthFilter = "全部";
          ui.calTagFilter = "全部";
          ui.calQuery = "";
          ui.highlightId = nextDay.id;
          render();
        }
        return;
      }

      var bountyWeakBtn = e.target.closest("[data-bounty-weak]");
      if (bountyWeakBtn) {
        ui.bountyWeakFilter = bountyWeakBtn.getAttribute("data-bounty-weak");
        render();
        return;
      }

      var folFilterBtn = e.target.closest("[data-fol-filter]");
      if (folFilterBtn) {
        ui.followerFilter = folFilterBtn.getAttribute("data-fol-filter");
        render();
        return;
      }

      var beetleRegBtn = e.target.closest("[data-beetle-reg]");
      if (beetleRegBtn) {
        ui.beetleRegionFilter = beetleRegBtn.getAttribute("data-beetle-reg");
        render();
        return;
      }

      var toggleRankBtn = e.target.closest("[data-toggle-ranks]");
      if (toggleRankBtn) {
        var fid = toggleRankBtn.getAttribute("data-toggle-ranks");
        ui.expandedFollowers[fid] = !ui.expandedFollowers[fid];
        render();
        return;
      }

      if (e.target.closest("#btn-toggle-all-ranks")) {
        var allOpen = DATA.followers.every(function (f) { return !!ui.expandedFollowers[f.id]; });
        DATA.followers.forEach(function (f) { ui.expandedFollowers[f.id] = !allOpen; });
        render();
        return;
      }

      var pipBtn = e.target.closest(".rank-pip");
      if (pipBtn) {
        var fId = pipBtn.getAttribute("data-follower-id");
        var clickedRank = Number(pipBtn.getAttribute("data-rank"));
        var currentRank = STORE.getFollowerRank(fId);
        var nextRank = currentRank === clickedRank ? clickedRank - 1 : clickedRank;
        STORE.setFollowerRank(fId, nextRank);
        render();
        showToast("已更新支持者羁绊至 RANK " + nextRank);
      }
    });

    content.addEventListener("change", function (e) {
      var cb = e.target.closest("[data-check-bucket]");
      if (!cb) return;
      var bucket = cb.getAttribute("data-check-bucket");
      var id = cb.getAttribute("data-check-id");
      STORE.toggleFlag(bucket, id);
      render();
    });

    content.addEventListener("input", function (e) {
      if (e.target.id === "arch-search-input") {
        ui.archQuery = e.target.value;
        var pos = e.target.selectionStart;
        render();
        var reInput = document.getElementById("arch-search-input");
        if (reInput) { reInput.focus(); reInput.setSelectionRange(pos, pos); }
      } else if (e.target.id === "follower-search-input") {
        ui.followerQuery = e.target.value;
        var fPos = e.target.selectionStart;
        render();
        var reFol = document.getElementById("follower-search-input");
        if (reFol) { reFol.focus(); reFol.setSelectionRange(fPos, fPos); }
      } else if (e.target.id === "cal-search-input") {
        ui.calQuery = e.target.value;
        var cPos = e.target.selectionStart;
        render();
        var reCal = document.getElementById("cal-search-input");
        if (reCal) { reCal.focus(); reCal.setSelectionRange(cPos, cPos); }
      }
    });

    document.getElementById("btn-menu-toggle").addEventListener("click", openMobileSidebar);
    var mbnMore = document.getElementById("btn-mbn-more");
    if (mbnMore) mbnMore.addEventListener("click", openMobileSidebar);
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);
    document.getElementById("main-nav").addEventListener("click", function () {
      closeMobileSidebar();
    });

    document.getElementById("btn-theme-toggle").addEventListener("click", function () {
      var next = STORE.cycleTheme();
      syncThemeIcons(next);
      var names = {
        obsidian: "阿卡德梅暗金（深墨鎏金）",
        crimson: "王都绯红手稿（游戏菜单撞色）",
        parchment: "幻想小说羊皮卷（手抄纸本）"
      };
      showToast("已切换画风：" + (names[next] || next));
    });

    document.getElementById("btn-open-search").addEventListener("click", openSearchModal);
    document.getElementById("btn-close-search").addEventListener("click", closeSearchModal);
    document.getElementById("search-modal").addEventListener("click", function (e) {
      if (e.target.id === "search-modal") closeSearchModal();
    });
    document.getElementById("global-search-input").addEventListener("input", function (e) {
      renderSearchResults(e.target.value);
    });
    document.getElementById("global-search-results").addEventListener("click", function (e) {
      var item = e.target.closest("[data-search-idx]");
      if (!item) return;
      selectSearchHit(Number(item.getAttribute("data-search-idx")));
    });

    document.getElementById("global-search-input").addEventListener("keydown", function (e) {
      var box = document.getElementById("global-search-results");
      var count = box && box._currentHits ? box._currentHits.length : 0;
      if (!count) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        ui.searchActiveIdx = (ui.searchActiveIdx + (e.key === "ArrowDown" ? 1 : -1) + count) % count;
        var items = box.querySelectorAll(".search-result-item");
        items.forEach(function (el, idx) {
          el.classList.toggle("is-selected", idx === ui.searchActiveIdx);
          if (idx === ui.searchActiveIdx && el.scrollIntoView) {
            el.scrollIntoView({ block: "nearest" });
          }
        });
      } else if (e.key === "Enter") {
        e.preventDefault();
        selectSearchHit(ui.searchActiveIdx);
      }
    });

    // Floating Back-to-Top Button
    var scrollBtn = document.getElementById("btn-scroll-top");
    if (scrollBtn) {
      window.addEventListener("scroll", function () {
        scrollBtn.hidden = (window.scrollY || 0) < 360;
      });
      scrollBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === "Escape") {
        closeSearchModal();
        closeBackupModal();
        closeMobileSidebar();
      }
    });

    document.getElementById("btn-open-backup").addEventListener("click", openBackupModal);
    document.getElementById("btn-close-backup").addEventListener("click", closeBackupModal);
    document.getElementById("backup-modal").addEventListener("click", function (e) {
      if (e.target.id === "backup-modal") closeBackupModal();
    });

    document.getElementById("btn-export-json").addEventListener("click", function () {
      var blob = new Blob([STORE.exportJson()], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "metaphor-guide-progress.json";
      a.click();
      URL.revokeObjectURL(url);
      document.getElementById("backup-status").textContent = "已导出手稿存档 metaphor-guide-progress.json";
    });

    document.getElementById("input-import-json").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          STORE.importJson(String(reader.result || ""));
          render();
          document.getElementById("backup-status").textContent = "导入成功！手稿进度已恢复。";
          showToast("已恢复本地进度存档");
        } catch (err) {
          document.getElementById("backup-status").textContent = "导入失败：" + err.message;
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btn-reset-progress").addEventListener("click", function () {
      if (!window.confirm("确定要清空全部本地勾选的攻略与白金进度吗？此操作不可撤销。")) return;
      STORE.resetAll();
      render();
      document.getElementById("backup-status").textContent = "已重置全部勾选记录。";
      showToast("已清空全部进度");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
