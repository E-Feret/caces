/* Révision CACES R489 — app 100 % front, données sauvegardées dans le navigateur (localStorage) */
(() => {
  "use strict";

  const STORE_KEY = "caces_r489_v1";
  const LETTERS = "ABCDEFGH";
  const app = document.getElementById("app");
  const hdr = document.getElementById("hdr");
  const dock = document.getElementById("dock");

  // ---------- Icônes & illustrations ----------
  const I = {
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13.5 2 4 14h7l-1.5 8L19 10h-7z"/></svg>',
    tune: '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M10 7h9M10 12h9M10 17h9"/><path d="M4 7l1.3 1.3L7.5 6M4 12l1.3 1.3 2.2-2.3M4 17l1.3 1.3 2.2-2.3"/></svg>',
    target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="4" height="9" rx="1.5"/><rect x="10" y="5" width="4" height="15" rx="1.5"/><rect x="16" y="8" width="4" height="12" rx="1.5"/></svg>',
  };
  const AVATAR = `<svg viewBox="0 0 40 40" aria-hidden="true">
    <path d="M7.5 27c0-8 5.4-14 12.5-14s12.5 6 12.5 14z" fill="#F9A26C" stroke="#232428" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M20 13v8M15 14.6l1.4 6M25 14.6l-1.4 6" stroke="#232428" stroke-width="2" stroke-linecap="round"/>
    <rect x="4" y="26" width="32" height="5.5" rx="2.75" fill="#F8D15A" stroke="#232428" stroke-width="2.2"/></svg>`;
  const sparkle = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10z" fill="${fill}" stroke="#232428" stroke-width="${1.6 / s}" stroke-linejoin="round"/>`;
  const HERO_ILL = `<svg class="hero-ill" viewBox="0 0 200 210" aria-hidden="true">
    <circle cx="112" cy="104" r="78" fill="rgba(255,255,255,.12)"/>
    <path d="M150 26l6.5 13.2 14.5 2.1-10.5 10.2 2.5 14.5-13-6.8-13 6.8 2.5-14.5-10.5-10.2 14.5-2.1z" fill="#F8D15A" stroke="#232428" stroke-width="3" stroke-linejoin="round"/>
    ${sparkle(34, 56, 0.9, "#fff")}${sparkle(184, 118, 0.7, "#fff")}${sparkle(26, 132, 0.6, "#F8D15A")}
    <rect x="66" y="48" width="76" height="46" rx="9" fill="#fff" stroke="#232428" stroke-width="3"/>
    <path d="M80 64h30M80 76h18" stroke="#8C89E4" stroke-width="4" stroke-linecap="round"/>
    <rect x="42" y="92" width="124" height="70" rx="11" fill="#F9A26C" stroke="#232428" stroke-width="3"/>
    <rect x="91" y="92" width="26" height="70" fill="#FCE4D3" stroke="#232428" stroke-width="3"/>
    <rect x="32" y="161" width="144" height="11" rx="4" fill="#F8D15A" stroke="#232428" stroke-width="3"/>
    <rect x="40" y="171" width="18" height="13" rx="2" fill="#E9B94A" stroke="#232428" stroke-width="3"/>
    <rect x="95" y="171" width="18" height="13" rx="2" fill="#E9B94A" stroke="#232428" stroke-width="3"/>
    <rect x="150" y="171" width="18" height="13" rx="2" fill="#E9B94A" stroke="#232428" stroke-width="3"/>
  </svg>`;

  // ---------- Banque de questions ----------
  // Identifiant : champ « id » fixe s'il existe, sinon position (questions historiques de questions.js)
  const QBY = {};
  QUESTIONS.forEach((q, i) => { q.id = q.id ?? i; q.multi = Array.isArray(q.a); q.ans = q.multi ? q.a : [q.a]; QBY[q.id] = q; });
  const Q = (id) => QBY[id];
  const cacesById = (id) => CACES.find((c) => c.id === id) || CACES.find((c) => c.id === "r489-tc");
  // Questions d'un CACES : tronc commun (sans « c ») + questions spécifiques à sa catégorie
  const poolFor = (cid) => { const c = cacesById(cid); return QUESTIONS.filter((q) => !q.c || (c.cat && q.c.includes(c.cat))); };
  const shortCaces = (c) => (c.cat ? "Cat. " + c.cat : "Tronc commun");

  // ---------- Stockage ----------
  const defaults = () => ({ sessions: [], qstats: {}, settings: { size: 100, threshold: 80, mode: "smart", themes: Object.keys(THEMES), caces: "r489-3", v: 2 } });
  let db;
  function load() {
    try { db = Object.assign(defaults(), JSON.parse(localStorage.getItem(STORE_KEY)) || {}); }
    catch { db = defaults(); }
    const oldVersion = db.settings.v;
    db.settings = Object.assign(defaults().settings, db.settings);
    if (oldVersion !== 2) { // migration : nouveau thème + choix du CACES
      if (!db.settings.themes.includes("physique")) db.settings.themes.push("physique");
      db.settings.caces = "r489-3"; db.settings.v = 2;
    }
    if (!cacesById(db.settings.caces).ready) db.settings.caces = "r489-3";
    // si des questions ont été retirées de la banque, on les ignore dans les anciennes sessions
    db.sessions.forEach((x) => { x.items = x.items.filter((it) => QBY[it.id]); if (x.pos >= x.items.length) x.pos = Math.max(0, x.items.length - 1); });
    db.sessions = db.sessions.filter((x) => x.items.length);
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); }
    catch { toast("Impossible de sauvegarder (stockage plein ?)"); }
  }
  load();

  // ---------- Utilitaires ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmtDate = (ts) => new Date(ts).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" });
  const fmtDay = (ts) => new Date(ts).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" });
  const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  function toast(msg) {
    document.querySelectorAll(".toast").forEach((t) => t.remove());
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }
  const current = () => db.sessions.find((s) => !s.finished);
  const getSession = (id) => db.sessions.find((s) => s.id === id);
  const sessCaces = (s) => s.caces || "r489-tc";
  const colorFor = (r) => (r === null ? "var(--line)" : r >= 80 ? "var(--ok)" : r >= 60 ? "var(--orange)" : "var(--ko)");
  const modeLabel = { smart: "Mode intelligent", random: "Mode aléatoire", errors: "Mes erreurs" };

  function stats() {
    const cc = cacesById(db.settings.caces);
    const pool = poolFor(cc.id);
    const done = db.sessions.filter((s) => s.finished && sessCaces(s) === cc.id);
    const seen = pool.filter((q) => (db.qstats[q.id] || {}).seen > 0).length;
    const errors = pool.filter((q) => (db.qstats[q.id] || {}).wrong > 0).length;
    const avg = done.length ? Math.round(done.reduce((a, s) => a + s.score, 0) / done.length) : null;
    return { cc, pool, done, seen, errors, avg, progress: pct(seen, pool.length) };
  }

  // ---------- En-tête & navigation ----------
  function setHeader({ title, sub, left = "avatar", right = "caces", scoreHtml }) {
    const { cc, progress } = stats();
    const leftHtml = left === "back"
      ? `<button class="round-btn" id="hBack" aria-label="Retour à l'accueil">${I.back}</button>`
      : `<button class="avatar" id="hHome" aria-label="Accueil">${AVATAR}</button>`;
    const subHtml = sub ?? `${I.bolt} Progression : ${progress} %`;
    let rightHtml = "";
    if (right === "caces") rightHtml = `<button class="pick-pill" id="hCaces"><span class="pp-ico">${cc.cat || "TC"}</span>${esc(shortCaces(cc))}<span class="caret">▾</span></button>`;
    else if (right === "score") rightHtml = `<span class="score-pill">${scoreHtml}</span>`;
    hdr.innerHTML = `${leftHtml}<div class="hdr-txt"><b>${title}</b><span>${subHtml}</span></div>${rightHtml}`;
    hdr.querySelector("#hBack")?.addEventListener("click", goHome);
    hdr.querySelector("#hHome")?.addEventListener("click", goHome);
    hdr.querySelector("#hCaces")?.addEventListener("click", openCacesSheet);
  }
  function showDock(route) {
    dock.classList.toggle("hidden", route === null);
    dock.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.route === route));
  }
  function goHome() {
    removeBar();
    if (location.hash) history.pushState("", "", location.pathname + location.search);
    renderHome();
  }
  const route = () => {
    removeBar();
    if (location.hash === "#apprendre") renderLearn();
    else if (location.hash === "#progres") renderProgress();
    else renderHome();
  };
  window.addEventListener("hashchange", route);
  dock.querySelectorAll("button").forEach((b) => b.onclick = () => {
    const h = b.dataset.route;
    if ((location.hash || "") === h) { route(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    else if (h) location.hash = h;
    else goHome();
  });

  // ---------- Création de session ----------
  function pickQuestions(caces, themes, size, mode) {
    let pool = poolFor(caces).filter((q) => themes.includes(q.t));
    const st = (q) => db.qstats[q.id] || { seen: 0, wrong: 0 };
    if (mode === "errors") {
      pool = pool.filter((q) => st(q).wrong > 0);
      pool = shuffle(pool).sort((a, b) => (st(b).wrong / st(b).seen) - (st(a).wrong / st(a).seen));
    } else if (mode === "smart") {
      // priorité : jamais vues, puis taux d'erreur élevé, puis le reste (aléatoire à égalité)
      pool = shuffle(pool).map((q) => {
        const s = st(q);
        const w = s.seen === 0 ? 2 : s.wrong / s.seen;
        return { q, w: w + Math.random() * 0.35 };
      }).sort((a, b) => b.w - a.w).map((x) => x.q);
    } else {
      pool = shuffle(pool);
    }
    const chosen = size === "all" ? pool : pool.slice(0, size);
    return shuffle(chosen); // l'ordre final reste aléatoire
  }

  function startSession(opts) {
    const qs = pickQuestions(opts.caces, opts.themes, opts.size, opts.mode);
    if (!qs.length) { toast(opts.mode === "errors" ? "Aucune erreur enregistrée 👍" : "Aucune question pour ces thèmes"); return; }
    const r = current();
    if (r) {
      if (!confirm("Une session est en cours. L'abandonner et en démarrer une nouvelle ?")) return;
      db.sessions = db.sessions.filter((s) => s !== r);
    }
    const s = {
      id: Date.now().toString(36),
      created: Date.now(),
      mode: opts.mode,
      caces: opts.caces,
      themes: opts.themes,
      items: qs.map((q) => ({ id: q.id, order: shuffle(q.o.map((_, i) => i)), sel: null, ok: null })),
      pos: 0,
      finished: false,
    };
    db.sessions.push(s);
    save();
    renderQuiz(s.id);
  }
  const allThemes = () => Object.keys(THEMES);
  const savedOpts = () => ({ ...db.settings, caces: db.settings.caces });

  // ---------- Accueil ----------
  function renderHome() {
    window.scrollTo(0, 0);
    showDock("");
    setHeader({ title: "Bonjour 👋" });
    const run = current();
    const { cc, pool, done, seen, errors, avg } = stats();
    const st = db.settings;
    const sizeTxt = st.size === "all" ? "Toutes les" : st.size;
    const last3 = db.sessions.filter((s) => s.finished && sessCaces(s) === cc.id).slice(-3);

    const runCard = run ? (() => {
      const answered = run.items.filter((i) => i.sel).length;
      const p = pct(answered, run.items.length);
      return `<div class="dark-card">
        <div class="kicker">Session en cours · ${esc(shortCaces(cacesById(sessCaces(run))))}</div>
        <h3>Question ${Math.min(run.pos + 1, run.items.length)} sur ${run.items.length}</h3>
        <div class="muted small" style="color:rgba(255,255,255,.65)">${answered} répondues · ${run.items.filter((i) => i.ok).length} bonnes réponses</div>
        <div class="dc-foot">
          <div style="display:flex;align-items:center;gap:14px"><div class="ring" style="--p:${p}"><span>${p}%</span></div>
          <button class="link-light" id="abandon">Abandonner</button></div>
          <button class="arrow-btn light" id="resume" aria-label="Reprendre">${I.arrow}</button>
        </div>
      </div>`;
    })() : "";

    app.innerHTML = `
      ${runCard}
      <section class="hero">
        ${HERO_ILL}
        <h2>${run ? "Nouvelle session" : "Lance ta session"}</h2>
        <p><b>${sizeTxt} questions</b> · ${modeLabel[st.mode]}<br>${pool.length} questions ${esc(shortCaces(cc))} disponibles</p>
        <div class="hero-foot">
          <button class="arrow-btn" id="start" aria-label="Démarrer la session">${I.arrow}</button>
          <button class="hero-tune" id="tune">${I.tune} Réglages</button>
        </div>
      </section>

      <div class="tiles">
        <div class="tile"><span class="t-ico">${I.list}</span><span class="t-lbl">Vues</span><span class="t-val">${seen}<small>/${pool.length}</small></span></div>
        <div class="tile lav"><span class="t-ico">${I.target}</span><span class="t-lbl">Moyenne</span><span class="t-val">${avg === null ? "–" : avg + "<small>%</small>"}</span></div>
      </div>

      <div class="sec-title"><h2>Départ rapide</h2></div>
      <div class="chips">
        <button class="chip" data-quick="express"><span class="ci">⚡</span>Express <small>20 q.</small></button>
        <button class="chip" data-quick="errors"><span class="ci">🎯</span>Mes erreurs <small>${errors}</small></button>
        <button class="chip" data-quick="exam"><span class="ci">📝</span>Examen blanc <small>100 q.</small></button>
      </div>

      <div class="perf" style="margin-top:16px">
        <div class="perf-head"><h2>Dernières sessions</h2><button class="more-btn" id="seeAll" aria-label="Voir les progrès">•••</button></div>
        ${last3.length ? `<div class="perf-cols">${last3.map((s) => `
          <button class="perf-col" data-session="${s.id}" style="border-top:0;border-right:0;border-bottom:0;background:none;font:inherit">
            <div class="perf-cap" style="height:${Math.max(14, Math.round(s.score * 0.6))}px"></div><div class="pc-body"></div>
            <div class="pc-lbl"><b>${s.score}%</b><span>${fmtDay(s.created)} · ${s.items.length} q.</span></div>
          </button>`).join("")}</div>` : `<div class="empty">Termine ta première session pour voir tes résultats ici.</div>`}
      </div>
    `;

    app.querySelector("#start").onclick = () => startSession({ ...savedOpts(), caces: cc.id });
    app.querySelector("#tune").onclick = openOptionsSheet;
    app.querySelector("#seeAll").onclick = () => (location.hash = "#progres");
    app.querySelectorAll("[data-quick]").forEach((b) => b.onclick = () => {
      const k = b.dataset.quick;
      const o = { caces: cc.id, themes: allThemes() };
      if (k === "express") startSession({ ...o, size: 20, mode: "smart" });
      if (k === "errors") startSession({ ...o, size: 50, mode: "errors" });
      if (k === "exam") startSession({ ...o, size: 100, mode: "random" });
    });
    app.querySelectorAll("[data-session]").forEach((b) => b.onclick = () => renderResults(b.dataset.session));
    if (run) {
      app.querySelector("#resume").onclick = () => renderQuiz(run.id);
      app.querySelector("#abandon").onclick = () => {
        if (!confirm("Abandonner la session en cours ? Elle sera supprimée.")) return;
        db.sessions = db.sessions.filter((s) => s !== run); save(); renderHome();
      };
    }
  }

  // ---------- Feuilles (bas d'écran) ----------
  function openSheet(html, onMount) {
    const wrap = document.createElement("div");
    wrap.className = "sheet-backdrop";
    wrap.innerHTML = `<div class="sheet" role="dialog"><div class="sheet-grip"></div>${html}</div>`;
    document.body.appendChild(wrap);
    document.body.style.overflow = "hidden";
    const close = () => { wrap.remove(); document.body.style.overflow = ""; };
    wrap.onclick = (e) => { if (e.target === wrap) close(); };
    onMount(wrap, close);
  }

  function openOptionsSheet() {
    const st = db.settings;
    const pool = poolFor(st.caces);
    const countBy = (t) => pool.filter((q) => q.t === t).length;
    openSheet(`
      <h2>Réglages de la session</h2>
      <div class="field"><span class="field-title">Nombre de questions</span><div class="seg">
        ${[20, 50, 100, "all"].map((n) => `<label><input type="radio" name="size" value="${n}" ${String(st.size) === String(n) ? "checked" : ""}>${n === "all" ? "Toutes" : n}</label>`).join("")}
      </div></div>
      <div class="field"><span class="field-title">Mode</span><div class="seg">
        ${Object.entries(modeLabel).map(([k, v]) => `<label><input type="radio" name="mode" value="${k}" ${st.mode === k ? "checked" : ""}>${v.replace("Mode ", "").replace(/^./, (c) => c.toUpperCase())}</label>`).join("")}
      </div><p class="muted small" style="margin:10px 4px 0">« Intelligent » propose d'abord les questions jamais vues et celles que tu rates le plus.</p></div>
      <div class="field"><span class="field-title">Thèmes</span><div class="checks">
        ${Object.entries(THEMES).filter(([k]) => countBy(k) > 0).map(([k, v]) => `<label><input type="checkbox" name="theme" value="${k}" ${st.themes.includes(k) ? "checked" : ""}>${esc(v)}<span class="count">${countBy(k)}</span></label>`).join("")}
      </div></div>
      <button class="btn dark" id="saveOpts">Enregistrer</button>`, (w, close) => {
      w.querySelector("#saveOpts").onclick = () => {
        const size = w.querySelector("input[name=size]:checked").value;
        const themes = [...w.querySelectorAll("input[name=theme]:checked")].map((i) => i.value)
          .concat(Object.keys(THEMES).filter((k) => countBy(k) === 0 && st.themes.includes(k)));
        if (!themes.some((t) => countBy(t) > 0)) return toast("Choisis au moins un thème");
        Object.assign(db.settings, { size: size === "all" ? "all" : Number(size), mode: w.querySelector("input[name=mode]:checked").value, themes });
        save(); close(); route();
      };
    });
  }

  function openCacesSheet() {
    const cur = db.settings.caces;
    openSheet(`
      <h2>Quel CACES réviser ?</h2>
      ${CACES.map((c) => `<button class="caces-opt ${c.id === cur ? "on" : ""}" data-c="${c.id}" ${c.ready ? "" : "disabled"}>
        <span><b>${esc(c.label)}</b><br><span class="muted small">${esc(c.sub)}</span></span>
        ${c.ready ? (c.id === cur ? `<span class="pill lav">Choisi</span>` : `<span class="small muted">${poolFor(c.id).length} q.</span>`) : `<span class="pill run">Bientôt</span>`}
      </button>`).join("")}
      <button class="btn" id="closeSheet" style="margin-top:8px">Fermer</button>`, (w, close) => {
      w.querySelector("#closeSheet").onclick = close;
      w.querySelectorAll(".caces-opt:not([disabled])").forEach((b) => b.onclick = () => {
        db.settings.caces = b.dataset.c; save(); close(); route();
        toast(cacesById(b.dataset.c).label + " sélectionné");
      });
    });
  }

  // ---------- Quiz ----------
  let pending = []; // sélection en cours (avant validation)

  function renderQuiz(id, keepScroll) {
    const s = getSession(id);
    if (!s) return renderHome();
    const item = s.items[s.pos];
    const q = Q(item.id);
    const answered = item.sel !== null;
    const nbAnswered = s.items.filter((i) => i.sel).length;
    const goodSoFar = s.items.filter((i) => i.ok).length;
    if (!answered && !keepScroll) pending = [];
    if (!keepScroll) window.scrollTo(0, 0);
    showDock(null);
    setHeader({
      left: "back", title: `Question ${s.pos + 1}<span class="muted" style="font-weight:700"> / ${s.items.length}</span>`,
      sub: `${esc(shortCaces(cacesById(sessCaces(s))))} · ${modeLabel[s.mode] || ""}`,
      right: "score", scoreHtml: `<i>✓</i> ${goodSoFar}/${nbAnswered}`,
    });

    const optHtml = item.order.map((origIdx, displayIdx) => {
      let cls = "";
      if (answered) {
        if (q.ans.includes(origIdx)) cls = "correct";
        else if (item.sel.includes(origIdx)) cls = "wrong";
      } else if (pending.includes(origIdx)) cls = "selected";
      return `<button class="opt ${cls}" data-i="${origIdx}" ${answered ? "disabled" : ""}>
        <span class="letter">${LETTERS[displayIdx]}</span><span>${esc(q.o[origIdx])}</span></button>`;
    }).join("");

    app.innerHTML = `
      <div class="q-progress"><div style="width:${pct(nbAnswered, s.items.length)}%"></div></div>
      <div class="q-tags"><span class="pill lav">${esc(THEMES[q.t])}</span>${q.multi ? `<span class="pill run">Plusieurs réponses</span>` : ""}</div>
      <div class="question">${esc(q.q)}</div>
      <div class="options">${optHtml}</div>
      ${answered ? `<div class="feedback ${item.ok ? "ok" : "ko"}"><b>${item.ok ? "Bonne réponse !" : "Mauvaise réponse"}</b>${esc(q.e)}</div>` : ""}
    `;

    // Barre d'action fixe
    let bar = document.querySelector(".action-bar");
    if (!bar) { bar = document.createElement("div"); bar.className = "action-bar"; document.body.appendChild(bar); }
    const isLast = s.pos === s.items.length - 1;
    const allDone = nbAnswered === s.items.length;
    const main = (id2, label, disabled) => `<button class="main-btn" id="${id2}" ${disabled ? "disabled" : ""}><span>${label}</span><span class="mb-arrow">${I.arrow}</span></button>`;
    let mainBtn;
    if (!answered) mainBtn = main("validate", "Valider", !pending.length);
    else if (allDone) mainBtn = main("finish", "Voir le résultat");
    else mainBtn = main("next", isLast ? "Questions sautées" : "Suivante");
    bar.innerHTML = `
      <button class="ab-ico" id="prev" aria-label="Question précédente" ${s.pos === 0 ? "disabled" : ""}>←</button>
      ${mainBtn}
      ${!answered && !isLast ? `<button class="ab-ico" id="skip" aria-label="Passer la question">⤼</button>` : ""}`;

    app.querySelectorAll(".opt:not([disabled])").forEach((b) => b.onclick = () => {
      const i = Number(b.dataset.i);
      if (q.multi) pending = pending.includes(i) ? pending.filter((x) => x !== i) : [...pending, i];
      else pending = [i];
      renderQuiz(id, true);
    });
    const $ = (sel) => bar.querySelector(sel);
    if ($("#validate")) $("#validate").onclick = () => answer(s, item, q);
    if ($("#next")) $("#next").onclick = () => { s.pos = nextUnanswered(s); save(); renderQuiz(id); };
    if ($("#finish")) $("#finish").onclick = () => finish(s);
    if ($("#skip")) $("#skip").onclick = () => { s.pos++; save(); renderQuiz(id); };
    $("#prev").onclick = () => { if (s.pos > 0) { s.pos--; save(); renderQuiz(id); } };
  }

  function nextUnanswered(s) {
    for (let k = 1; k <= s.items.length; k++) {
      const p = (s.pos + k) % s.items.length;
      if (!s.items[p].sel) return p;
    }
    return s.pos;
  }

  function answer(s, item, q) {
    if (!pending.length) return;
    item.sel = pending.slice();
    item.ok = sameSet(item.sel, q.ans);
    const st = db.qstats[q.id] || (db.qstats[q.id] = { seen: 0, wrong: 0 });
    st.seen++;
    if (!item.ok) st.wrong++;
    else if (s.mode === "errors" && st.wrong > 0) st.wrong--; // une erreur corrigée allège la liste
    pending = [];
    save();
    renderQuiz(s.id, true);
    const fb = app.querySelector(".feedback");
    if (fb) fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (navigator.vibrate && !item.ok) navigator.vibrate(60);
  }

  function finish(s) {
    s.finished = true;
    s.finishedAt = Date.now();
    s.score = pct(s.items.filter((i) => i.ok).length, s.items.length);
    save();
    renderResults(s.id);
  }

  function removeBar() { const b = document.querySelector(".action-bar"); if (b) b.remove(); }

  // ---------- Résultats & correction ----------
  function renderResults(id, filter = "ko") {
    removeBar();
    const s = getSession(id);
    if (!s) return renderHome();
    if (filter === "ko" && !s.items.some((i) => !i.ok)) filter = "all";
    window.scrollTo(0, 0);
    showDock(null);
    const good = s.items.filter((i) => i.ok).length;
    const passed = s.score >= db.settings.threshold;
    setHeader({ left: "back", title: "Résultat", sub: `${esc(cacesById(sessCaces(s)).label)} · ${fmtDate(s.created)}`, right: null });

    const byTheme = {};
    s.items.forEach((it) => {
      const t = Q(it.id).t;
      byTheme[t] = byTheme[t] || { n: 0, ok: 0 };
      byTheme[t].n++; if (it.ok) byTheme[t].ok++;
    });
    const list = s.items.filter((it) => filter === "all" || (filter === "ko" ? !it.ok : it.ok));

    app.innerHTML = `
      <section class="res-hero">
        <div class="kicker" style="color:var(--ink)">Ton score</div>
        <div class="score">${s.score}<small>%</small></div>
        <p>${good} bonnes réponses sur ${s.items.length}</p>
        <span class="verdict">${passed ? "🎉 Objectif atteint" : `Objectif ${db.settings.threshold} % · on continue !`}</span>
      </section>
      <div class="card">
        ${Object.entries(byTheme).map(([t, v]) => { const r = pct(v.ok, v.n); return `
          <div class="bar-line"><div class="lbl"><span>${esc(THEMES[t])}</span><b>${v.ok}/${v.n}</b></div>
          <div class="bar"><div style="width:${r}%;background:${colorFor(r)}"></div></div></div>`; }).join("")}
      </div>
      <div class="row" style="margin-bottom:8px">
        <button class="btn dark" id="again">Nouvelle session</button>
        <button class="btn" id="home">Accueil</button>
      </div>

      <div class="sec-title"><h2>Correction</h2></div>
      <div class="filters">
        <button class="${filter === "ko" ? "on" : ""}" data-f="ko">Erreurs (${s.items.length - good})</button>
        <button class="${filter === "ok" ? "on" : ""}" data-f="ok">Justes (${good})</button>
        <button class="${filter === "all" ? "on" : ""}" data-f="all">Toutes</button>
      </div>
      ${list.length ? list.map((it) => reviewItem(it)).join("") : `<div class="empty">Rien à afficher.</div>`}
      <button class="btn ghost-ko" id="del" style="margin-top:20px">Supprimer cette session</button>
    `;
    app.querySelector("#again").onclick = goHome;
    app.querySelector("#home").onclick = goHome;
    app.querySelectorAll("[data-f]").forEach((b) => b.onclick = () => renderResults(id, b.dataset.f));
    app.querySelector("#del").onclick = () => {
      if (!confirm("Supprimer cette session de l'historique ?")) return;
      db.sessions = db.sessions.filter((x) => x.id !== id); save(); goHome();
    };
  }

  function reviewItem(it) {
    const q = Q(it.id);
    const sel = it.sel || [];
    const lis = it.order.map((i, d) => {
      const cls = q.ans.includes(i) ? "good" : sel.includes(i) ? "bad" : "";
      const mark = q.ans.includes(i) ? " ✓" : "";
      return `<li class="${cls}"><b>${LETTERS[d]}.</b> ${esc(q.o[i])}${mark}${sel.includes(i) ? " <em class='muted'>(ton choix)</em>" : ""}</li>`;
    }).join("");
    return `<div class="review-item ${it.ok ? "ok" : "ko"}">
      <span class="pill lav">${esc(THEMES[q.t])}</span>
      <div class="rq">${esc(q.q)}</div>
      ${!it.sel ? `<p class="muted small" style="margin:6px 0 0">Non répondue</p>` : ""}
      <ul>${lis}</ul>
      <p class="rexp">${esc(q.e)}</p>
    </div>`;
  }

  // ---------- Progrès ----------
  let progView = "sessions";
  function renderProgress() {
    window.scrollTo(0, 0);
    showDock("#progres");
    setHeader({ title: "Bonjour 👋" });
    const { cc, pool, done, avg } = stats();
    const last = done.slice(-6);
    const best = last.length ? Math.max(...last.map((s) => s.score)) : null;

    const themeRows = Object.entries(THEMES).map(([k, v]) => {
      let seen = 0, wrong = 0;
      const qs = pool.filter((q) => q.t === k);
      qs.forEach((q) => { const s = db.qstats[q.id]; if (s) { seen += s.seen; wrong += s.wrong; } });
      return { v, n: qs.length, seen, rate: seen ? pct(seen - wrong, seen) : null };
    }).filter((r) => r.n > 0);

    const chart = progView === "sessions"
      ? (last.length ? `<div class="bars">${last.map((s) => `
          <button class="bcol" data-session="${s.id}" style="border-top:0;border-right:0;border-bottom:0;background:none;font:inherit;padding:0">
            <div class="bpill ${s.score === best ? "best" : ""}" style="height:${44 + Math.round(s.score * 1.1)}px"><span class="bub">${s.score}</span></div>
            <span>${fmtDay(s.created)}</span>
          </button>`).join("")}</div>` : `<div class="empty" style="position:relative">Aucune session terminée pour ${esc(shortCaces(cc))}.</div>`)
      : `<div style="position:relative">${themeRows.map((r) => `
          <div class="bar-line"><div class="lbl"><span>${esc(r.v)}</span><b>${r.rate === null ? "–" : r.rate + " %"}</b></div>
          <div class="bar" style="background:#fff"><div style="width:${r.rate || 0}%;background:${colorFor(r.rate)}"></div></div></div>`).join("")}</div>`;

    app.innerHTML = `
      <div class="title-row"><h1 class="big">Progrès</h1></div>
      <section class="chart-card">
        <div class="chart-ico">${I.chart.replace("<svg", '<svg style="fill:#fff;stroke:none"')}</div>
        <div class="seg-dark"><button data-v="sessions" class="${progView === "sessions" ? "on" : ""}">Sessions</button><button data-v="themes" class="${progView === "themes" ? "on" : ""}">Thèmes</button></div>
        <div class="big-nums" style="position:relative"><div><b>${done.length}</b>session${done.length > 1 ? "s" : ""}</div><span class="sep"></span><div><b>${avg === null ? "–" : avg}</b>${avg === null ? "" : "% moy."}</div></div>
        ${chart}
      </section>

      <div class="sec-title"><h2>Historique</h2></div>
      ${db.sessions.length ? db.sessions.slice().reverse().map(histItem).join("") : `<div class="empty">Aucune session pour l'instant.</div>`}

      <div class="sec-title"><h2>Sauvegarde</h2></div>
      <div class="card stack">
        <p class="muted small" style="margin:0">Tes sessions sont enregistrées dans ce navigateur. Exporte-les pour les transférer vers un autre appareil.</p>
        <div class="row"><button class="btn" id="export">Exporter</button><button class="btn" id="import">Importer</button></div>
        <button class="btn ghost-ko" id="reset">Tout effacer</button>
        <input type="file" id="importFile" accept="application/json" class="hidden">
      </div>
      <p class="foot-note">${pool.length} questions pour ${esc(cc.label)} — outil d'entraînement non officiel.</p>
    `;
    app.querySelectorAll("[data-v]").forEach((b) => b.onclick = () => { progView = b.dataset.v; renderProgress(); });
    app.querySelectorAll("[data-session]").forEach((b) => b.onclick = () => {
      const s = getSession(b.dataset.session);
      s.finished ? renderResults(s.id) : renderQuiz(s.id);
    });
    app.querySelector("#export").onclick = exportData;
    const file = app.querySelector("#importFile");
    app.querySelector("#import").onclick = () => file.click();
    file.onchange = importData;
    app.querySelector("#reset").onclick = () => {
      if (!confirm("Effacer tout l'historique, les statistiques et les checklists ?")) return;
      db = defaults(); save(); renderProgress();
    };
  }

  function histItem(s) {
    const answered = s.items.filter((i) => i.sel).length;
    const passed = s.finished && s.score >= db.settings.threshold;
    const cls = !s.finished ? "run" : passed ? "" : "ko";
    return `<button class="hist-item" data-session="${s.id}">
      <span class="h-score ${cls}">${s.finished ? s.score + "%" : "…"}</span>
      <span class="h-meta"><b>${esc(shortCaces(cacesById(sessCaces(s))))} · ${s.items.length} questions</b><span>${fmtDate(s.created)}${s.finished ? "" : ` · ${answered} répondues`}</span></span>
      ${s.finished ? `<span class="pill ${passed ? "ok" : "ko"}">${passed ? "Réussi" : "À revoir"}</span>` : `<span class="pill run">En cours</span>`}
    </button>`;
  }

  // ---------- Export / import ----------
  function exportData() {
    const blob = new Blob([JSON.stringify(db, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `caces-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function importData(e) {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        if (!Array.isArray(data.sessions) || typeof data.qstats !== "object") throw 0;
        if (!confirm("Remplacer les données actuelles par cette sauvegarde ?")) return;
        localStorage.setItem(STORE_KEY, JSON.stringify(data)); load(); save();
        toast("Sauvegarde importée"); route();
      } catch { toast("Fichier invalide"); }
    };
    r.readAsText(f);
  }

  // ---------- Apprendre ----------
  const openLessons = new Set();
  const COLORS = ["c-dark", "c-lav", "c-orange"];
  function renderLearn() {
    window.scrollTo(0, 0);
    showDock("#apprendre");
    setHeader({ title: "Bonjour 👋", right: null, sub: `${I.bolt} Fiches pratiques · Catégorie 3` });
    db.learn = db.learn || { checks: {} };
    const checks = db.learn.checks;
    const checkState = (b) => checks[b.id] || [];
    const lessonProgress = (sec) => {
      const cl = sec.blocks.filter((b) => b.type === "check");
      if (!cl.length) return null;
      const total = cl.reduce((a, b) => a + b.items.length, 0);
      const done = cl.reduce((a, b) => a + checkState(b).filter(Boolean).length, 0);
      return { done, total };
    };
    const allChecks = LEARN.sections.flatMap((s) => s.blocks.filter((b) => b.type === "check"));
    const totalChecks = allChecks.reduce((a, b) => a + b.items.length, 0);
    const doneChecks = () => allChecks.reduce((a, b) => a + checkState(b).filter(Boolean).length, 0);

    const block = (b) => {
      switch (b.type) {
        case "p": return `<p>${b.text}</p>`;
        case "h": return `<h3>${b.text}</h3>`;
        case "html": return b.html;
        case "tip": return `<div class="tip ${b.warn ? "warn" : ""}">${b.warn ? "⚠️" : "💡"} <span>${b.text}</span></div>`;
        case "list": return `<dl class="terms ${b.numbered ? "numbered" : ""}">${b.items.map(([t, d], i) =>
          `<div>${b.numbered ? `<span class="num">${i + 1}</span>` : ""}<dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>`;
        case "steps": return `<ol class="steps">${b.items.map((x) => `<li>${x}</li>`).join("")}</ol>`;
        case "table": return `<div class="table-wrap"><table><thead><tr>${b.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${
          b.rows.map((r) => `<tr><th>${r[0]}</th>${r[2] === "" ? `<td colspan="2">${r[1]}</td>` : `<td>${r[1]}</td><td>${r[2]}</td>`}</tr>`).join("")}</tbody></table></div>`;
        case "check": {
          const st = checkState(b);
          return `<div class="checklist" data-cl="${b.id}"><div class="cl-head"><span>${b.title}</span><button class="link-btn" data-reset="${b.id}">Décocher</button></div>${
            b.items.map((x, i) => `<label><input type="checkbox" data-i="${i}" ${st[i] ? "checked" : ""}><span>${x}</span></label>`).join("")}</div>`;
        }
        case "qa": return b.items.map(([q, a]) => `<details class="qa"><summary>${q}</summary><div class="qa-a">${a}</div></details>`).join("");
        default: return "";
      }
    };

    app.innerHTML = `
      <h1 class="big">Mes<br>fiches</h1>
      <div class="learn-pills">
        <span class="pill-dark">📘 ${LEARN.sections.length} fiches</span>
        <span class="pill-orange" id="checkCount">✅ ${doneChecks()}/${totalChecks}</span>
      </div>
      <div class="chips" style="margin-bottom:12px">
        ${LEARN.sections.map((s) => `<button class="chip" data-jump="${s.id}"><span class="ci">${s.icon}</span>${s.title}</button>`).join("")}
      </div>
      ${LEARN.sections.map((sec, i) => {
        const pr = lessonProgress(sec);
        return `<details class="lesson ${COLORS[i % 3]}" id="sec-${sec.id}" data-sec="${sec.id}" ${openLessons.has(sec.id) ? "open" : ""}>
          <summary>
            <div class="l-top"><span class="l-icon">${sec.icon}</span>
            ${pr ? `<span class="pill ${pr.done === pr.total ? "ok" : "run"}" data-prog="${sec.id}">${pr.done}/${pr.total}</span>` : ""}</div>
            <span class="l-kick">${sec.sub}</span>
            <span class="l-title">${sec.title}</span>
            <span class="arrow-btn small light" aria-hidden="true">${I.arrow}</span>
          </summary>
          <div class="l-body">${sec.blocks.map(block).join("")}</div>
        </details>`;
      }).join("")}
      <p class="foot-note">Contenu indicatif : la disposition des commandes varie selon les modèles. Suis toujours les consignes de ton formateur.</p>
    `;

    app.querySelectorAll("details.lesson").forEach((d) => d.addEventListener("toggle", () => {
      d.open ? openLessons.add(d.dataset.sec) : openLessons.delete(d.dataset.sec);
    }));
    app.querySelectorAll("[data-jump]").forEach((b) => b.onclick = () => {
      const d = app.querySelector(`#sec-${b.dataset.jump}`);
      d.open = true;
      const y = d.getBoundingClientRect().top + window.scrollY - 12;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
    const refresh = (secEl) => {
      const sec = LEARN.sections.find((s) => s.id === secEl.dataset.sec);
      const pr = lessonProgress(sec); const pill = secEl.querySelector("[data-prog]");
      if (pr && pill) { pill.textContent = `${pr.done}/${pr.total}`; pill.className = `pill ${pr.done === pr.total ? "ok" : "run"}`; }
      app.querySelector("#checkCount").textContent = `✅ ${doneChecks()}/${totalChecks}`;
    };
    app.querySelectorAll(".checklist").forEach((cl) => {
      const id = cl.dataset.cl;
      cl.querySelectorAll("input").forEach((inp) => inp.onchange = () => {
        const arr = checks[id] || (checks[id] = []);
        arr[Number(inp.dataset.i)] = inp.checked; save(); refresh(cl.closest(".lesson"));
      });
      cl.querySelector("[data-reset]").onclick = () => {
        checks[id] = []; save(); cl.querySelectorAll("input").forEach((i) => (i.checked = false)); refresh(cl.closest(".lesson"));
      };
    });
  }

  // Clavier (pratique sur ordinateur) : A-D / 1-4 pour choisir, Entrée pour valider/suivant
  document.addEventListener("keydown", (e) => {
    const bar = document.querySelector(".action-bar");
    if (!bar || document.querySelector(".sheet-backdrop")) return;
    const k = e.key.toUpperCase();
    let idx = LETTERS.indexOf(k);
    if (idx < 0 && /^[1-8]$/.test(k)) idx = Number(k) - 1;
    const opts = app.querySelectorAll(".opt:not([disabled])");
    if (idx >= 0 && opts[idx]) { opts[idx].click(); return; }
    if (e.key === "Enter") { const b = bar.querySelector(".main-btn:not([disabled])"); if (b) { e.preventDefault(); b.click(); } }
    if (e.key === "ArrowLeft") bar.querySelector("#prev")?.click();
  });

  // Au démarrage : reprendre directement la session en cours si elle existe
  const run = current();
  if (location.hash) route();
  else run ? renderQuiz(run.id) : renderHome();
})();
