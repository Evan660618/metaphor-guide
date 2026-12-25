(function () {
  var STORAGE_KEY = "metaphor_akademeia_progress_v1";
  var THEME_KEY = "metaphor_akademeia_theme_v1";

  function createDefaultState() {
    return {
      archetypes: {},     // { [archId]: true }
      royalReqs: {},      // { [reqId]: true }
      followerRanks: {},  // { [followerId]: 0..8 }
      calendarDays: {},   // { [dayId]: true }
      debates: {},        // { [debateId]: true }
      books: {},          // { [bookId]: true }
      beetles: {},        // { [milestoneId]: true }
      beetleSpots: {},    // { [gb-01..gb-50]: true }
      endgameBosses: {},  // { [bossId]: true }
      platinum: {}        // { [platId]: true }
    };
  }

  function loadState() {
    var fallback = createDefaultState();
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return fallback;
      return Object.assign(fallback, parsed);
    } catch (e) {
      return fallback;
    }
  }

  var state = loadState();
  var listeners = [];

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota or private mode issues gracefully
    }
    listeners.forEach(function (fn) {
      try { fn(state); } catch (err) { /* noop */ }
    });
  }

  function toggleFlag(bucket, id) {
    if (!state[bucket]) state[bucket] = {};
    state[bucket][id] = !state[bucket][id];
    if (!state[bucket][id]) delete state[bucket][id];
    saveState();
    return !!state[bucket][id];
  }

  function setFollowerRank(followerId, rank) {
    var clamped = Math.max(0, Math.min(8, Number(rank) || 0));
    state.followerRanks[followerId] = clamped;
    saveState();
    return clamped;
  }

  function getFollowerRank(followerId) {
    return Number(state.followerRanks[followerId]) || 0;
  }

  function isChecked(bucket, id) {
    return !!(state[bucket] && state[bucket][id]);
  }

  function computeSummary(data) {
    var allArchetypes = [];
    data.archetypes.lineages.forEach(function (lin) {
      lin.archetypes.forEach(function (a) { allArchetypes.push(a); });
    });

    var archTotal = allArchetypes.length;
    var archDone = allArchetypes.filter(function (a) { return isChecked("archetypes", a.id); }).length;

    var folTotal = data.followers.length;
    var folDone = data.followers.filter(function (f) { return getFollowerRank(f.id) >= 8; }).length;

    var debTotal = data.compendium.debates.length;
    var debDone = data.compendium.debates.filter(function (d) { return isChecked("debates", d.id); }).length;

    var bookTotal = data.compendium.books.length;
    var bookDone = data.compendium.books.filter(function (b) { return isChecked("books", b.id); }).length;

    var beetleTotal = data.compendium.goldBeetles.milestones.length;
    var beetleDone = data.compendium.goldBeetles.milestones.filter(function (m) { return isChecked("beetles", m.id); }).length;

    var bossTotal = data.walkthrough.endgameBosses.length;
    var bossDone = data.walkthrough.endgameBosses.filter(function (b) { return isChecked("endgameBosses", b.id); }).length;

    var platTotal = data.compendium.platinum.checklist.length;
    var platDone = data.compendium.platinum.checklist.filter(function (p) { return isChecked("platinum", p.id); }).length;

    var total = archTotal + folTotal + debTotal + bookTotal + beetleTotal + bossTotal + platTotal;
    var done = archDone + folDone + debDone + bookDone + beetleDone + bossDone + platDone;
    var percent = total > 0 ? Math.round((done / total) * 100) : 0;

    return {
      total: total,
      done: done,
      percent: percent,
      breakdown: {
        archetypes: { done: archDone, total: archTotal },
        followers: { done: folDone, total: folTotal },
        debates: { done: debDone, total: debTotal },
        books: { done: bookDone, total: bookTotal },
        beetles: { done: beetleDone, total: beetleTotal },
        endgameBosses: { done: bossDone, total: bossTotal },
        platinum: { done: platDone, total: platTotal }
      }
    };
  }

  function exportJson() {
    return JSON.stringify({
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: state
    }, null, 2);
  }

  function importJson(text) {
    var parsed = JSON.parse(text);
    var incoming = parsed && parsed.progress ? parsed.progress : parsed;
    if (!incoming || typeof incoming !== "object") {
      throw new Error("无效的进度 JSON 格式");
    }
    var clean = createDefaultState();
    Object.keys(clean).forEach(function (key) {
      if (incoming[key] && typeof incoming[key] === "object") {
        clean[key] = incoming[key];
      }
    });
    state = clean;
    saveState();
  }

  function resetAll() {
    state = createDefaultState();
    saveState();
  }

  var VALID_THEMES = ["obsidian", "crimson", "parchment"];

  function getTheme() {
    try {
      var saved = window.localStorage.getItem(THEME_KEY);
      if (VALID_THEMES.indexOf(saved) >= 0) return saved;
    } catch (e) { /* noop */ }
    return "obsidian";
  }

  function setTheme(theme) {
    var next = VALID_THEMES.indexOf(theme) >= 0 ? theme : "obsidian";
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch (e) { /* noop */ }
    return next;
  }

  function cycleTheme() {
    var cur = getTheme();
    var idx = VALID_THEMES.indexOf(cur);
    return setTheme(VALID_THEMES[(idx + 1) % VALID_THEMES.length]);
  }

  function subscribe(fn) {
    listeners.push(fn);
  }

  window.METAPHOR_STATE = {
    getState: function () { return state; },
    toggleFlag: toggleFlag,
    setFollowerRank: setFollowerRank,
    getFollowerRank: getFollowerRank,
    isChecked: isChecked,
    computeSummary: computeSummary,
    exportJson: exportJson,
    importJson: importJson,
    resetAll: resetAll,
    getTheme: getTheme,
    setTheme: setTheme,
    cycleTheme: cycleTheme,
    subscribe: subscribe
  };
})();
