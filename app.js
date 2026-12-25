/**
 * Matouš Bubeník — Interactive Baseball Hub Controller
 * Handles bilingual EN/CZ switching, live next-game countdown,
 * stats filtering, Prague/Wilmington timezone conversion,
 * monthly calendar grid, and RFC 5545 (.ics) calendar exports.
 */

(function () {
  /* ------------------------------------------------------------
     Password Gate (SHA-256 verified, works over HTTPS, localhost, & file://)
  ------------------------------------------------------------ */
  const GATE_STORAGE_KEY = "mb_gate_v1";
  const GATE_HASH = "1e8a43b5de120f5b19fac9f15e5312f42d47be864b69fb52220e3327de75a112";

  function sha256Fallback(ascii) {
    function rightRotate(v, amount) { return (v >>> amount) | (v << (32 - amount)); }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  async function hashText(str) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    return sha256Fallback(str);
  }

  function initGate() {
    const form = document.getElementById("gate-form");
    const input = document.getElementById("gate-input");
    const errorEl = document.getElementById("gate-error");
    const card = document.querySelector(".gate-card");
    if (!form || !input) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const candidate = input.value.trim().toLowerCase();
      const digest = await hashText(candidate);
      if (digest === GATE_HASH) {
        try { localStorage.setItem(GATE_STORAGE_KEY, GATE_HASH); } catch (err) {}
        document.body.classList.remove("site-locked");
        if (errorEl) errorEl.textContent = "";
      } else {
        if (errorEl) errorEl.textContent = "Wrong password / Nesprávné heslo";
        input.value = "";
        input.focus();
        if (card) {
          card.classList.remove("gate-shake");
          void card.offsetWidth;
          card.classList.add("gate-shake");
        }
      }
    });
  }

  initGate();

  const DATA = window.PLAYER_DATA;
  if (!DATA) return;

  const state = {
    lang: "en",
    statFilter: "all",
    schedFilter: "all",
    monthFilter: "all",
    tz: "Europe/Prague", // Default to Prague time for family in Czechia; instant 1-click toggle to ET
    view: "list",
    calMonth: 2 // 1-indexed month (Feb 2027)
  };

  const ACTIVE_CAL_MONTHS = [2, 3, 4, 5, 8, 9];

  const MONTH_NAMES = {
    en: ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    cs: ["", "Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"]
  };

  const MONTH_SHORT = {
    en: ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    cs: ["", "led", "úno", "bře", "dub", "kvě", "čvn", "čvc", "srp", "zář", "říj", "lis", "pro"]
  };

  const MONTH_TAB = {
    en: ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    cs: ["", "Led", "Úno", "Bře", "Dub", "Kvě", "Čvn", "Čvc", "Srp", "Zář", "Říj", "Lis", "Pro"]
  };

  const DOW_SHORT = {
    en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    cs: ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"]
  };

  const t = (key) => (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || DATA.i18n.en[key] || key;
  const loc = (obj) => (obj && typeof obj === "object" ? (obj[state.lang] || obj.en || "") : obj);
  const dash = (val) => (val === null || val === undefined ? "—" : val);

  /* ------------------------------------------------------------
     Timezone & Date Formatting Helpers
  ------------------------------------------------------------ */
  function getZonedParts(isoStr, timeZone) {
    const d = new Date(isoStr);
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(d);
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    const hourNum = Number(map.hour === "24" ? "00" : map.hour);
    return {
      year: Number(map.year),
      month: Number(map.month),
      day: Number(map.day),
      hour: hourNum,
      minute: Number(map.minute),
      dateObj: d
    };
  }

  function formatEventDateAndTime(ev) {
    const locale = state.lang === "cs" ? "cs-CZ" : "en-US";
    const isPrague = state.tz === "Europe/Prague";

    if (ev.allDay) {
      const s = parseYMD(ev.date);
      const e = ev.endDate ? parseYMD(ev.endDate) : null;
      const fmtDay = (p) =>
        state.lang === "cs"
          ? `${p.day}. ${MONTH_SHORT.cs[p.month]}`
          : `${MONTH_SHORT.en[p.month]} ${p.day}`;
      const dateStr = e ? `${fmtDay(s)} – ${fmtDay(e)}` : fmtDay(s);
      return {
        dateStr,
        timeStr: t("allDayLabel"),
        rollover: false,
        displayMonth: s.month,
        displayDay: s.day,
        endDay: e ? e.day : s.day,
        endMonth: e ? e.month : s.month
      };
    }

    if (ev.tba) {
      const s = parseYMD(ev.date);
      const d = new Date(Date.UTC(s.year, s.month - 1, s.day, 12, 0, 0));
      const wd = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" }).format(d);
      const dateStr =
        state.lang === "cs"
          ? `${wd} ${s.day}. ${MONTH_SHORT.cs[s.month]}`
          : `${wd}, ${MONTH_SHORT.en[s.month]} ${s.day}`;
      return {
        dateStr,
        timeStr: t("tbaLabel"),
        rollover: false,
        displayMonth: s.month,
        displayDay: s.day
      };
    }

    // Exact timestamp game
    const etParts = getZonedParts(ev.start, "America/New_York");
    const targetParts = getZonedParts(ev.start, state.tz);
    const d = targetParts.dateObj;

    const wd = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: state.tz }).format(d);
    const dateStr =
      state.lang === "cs"
        ? `${wd} ${targetParts.day}. ${MONTH_SHORT.cs[targetParts.month]}`
        : `${wd}, ${MONTH_SHORT.en[targetParts.month]} ${targetParts.day}`;

    let tzShort = new Intl.DateTimeFormat("en-US", {
      timeZone: state.tz,
      timeZoneName: "short"
    })
      .formatToParts(d)
      .find((p) => p.type === "timeZoneName")?.value || (isPrague ? "CET" : "ET");

    if (isPrague) {
      if (tzShort === "GMT+1" || tzShort === "CET") tzShort = state.lang === "cs" ? "SEČ" : "CET";
      if (tzShort === "GMT+2" || tzShort === "CEST") tzShort = state.lang === "cs" ? "SELČ" : "CEST";
    }

    let timeStr;
    if (isPrague) {
      const hh = String(targetParts.hour).padStart(2, "0");
      const mm = String(targetParts.minute).padStart(2, "0");
      timeStr = `${hh}:${mm} ${tzShort}`;
    } else {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: state.tz,
        hour: "numeric",
        minute: "2-digit",
        hour12: true
      }).format(d);
      timeStr = `${formatted} ${tzShort}`;
    }

    const rollover =
      isPrague &&
      (targetParts.day !== etParts.day || targetParts.month !== etParts.month);

    return {
      dateStr,
      timeStr,
      rollover,
      displayMonth: targetParts.month,
      displayDay: targetParts.day
    };
  }

  function parseYMD(str) {
    const [y, m, d] = str.split("-").map(Number);
    return { year: y, month: m, day: d };
  }

  /* ------------------------------------------------------------
     Static & Dynamic Section Renderers
  ------------------------------------------------------------ */
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
  }

  function renderHero() {
    // Jersey pills
    const jerseysEl = document.getElementById("hero-jerseys");
    jerseysEl.innerHTML = DATA.profile.jerseys
      .map(
        (j) => `
        <div class="jersey-pill">
          <span class="jersey-num ${j.accent}">#${j.number}</span>
          <div class="jersey-meta">
            <span class="jersey-team">${j.team}</span>
            <span class="jersey-role">${loc(j.role)}</span>
          </div>
        </div>`
      )
      .join("");

    // Optional real profile photo if user drops one in
    if (DATA.profile.photoUrl) {
      const visualEl = document.getElementById("vitals-visual");
      visualEl.innerHTML = `<img src="${DATA.profile.photoUrl}" alt="${DATA.profile.name}" />`;
    } else {
      const embSub = document.getElementById("emblem-subtitle");
      if (embSub) {
        embSub.textContent =
          state.lang === "cs"
            ? `C · R/R · ${DATA.profile.heightMetric}`
            : `C · R/R · ${DATA.profile.height}`;
      }
    }

    // Vitals list
    const bornText = state.lang === "cs" ? "28. 10. 2005" : "Oct 28, 2005";
    const sizeText =
      state.lang === "cs"
        ? `${DATA.profile.heightMetric} / ${DATA.profile.weightMetric}`
        : `${DATA.profile.height} / ${DATA.profile.weight}`;

    const vitals = [
      { k: t("vitalPos"), v: loc(DATA.profile.positions) },
      { k: t("vitalBT"), v: DATA.profile.batsThrows },
      { k: t("vitalSize"), v: sizeText },
      { k: t("vitalBorn"), v: bornText },
      { k: t("vitalHome"), v: loc(DATA.profile.hometown) },
      { k: t("vitalClass"), v: loc(DATA.profile.classYear) }
    ];

    document.getElementById("vitals-list").innerHTML = vitals
      .map(
        (item) => `
        <div class="vital-item">
          <dt>${item.k}</dt>
          <dd>${item.v}</dd>
        </div>`
      )
      .join("");

    // Instagram links (Hero & Footer)
    if (DATA.profile.instagram) {
      const heroIg = document.getElementById("hero-instagram");
      const heroIgHandle = document.getElementById("hero-instagram-handle");
      const footerIg = document.getElementById("footer-instagram");
      const footerIgHandle = document.getElementById("footer-instagram-handle");
      if (heroIg) heroIg.href = DATA.profile.instagram.url;
      if (heroIgHandle) heroIgHandle.textContent = DATA.profile.instagram.handle;
      if (footerIg) footerIg.href = DATA.profile.instagram.url;
      if (footerIgHandle) footerIgHandle.textContent = `Instagram · ${DATA.profile.instagram.handle}`;
    }

    // Scoreboard strip
    document.getElementById("scoreboard-strip").innerHTML = DATA.headlineStats
      .map(
        (s) => `
        <div class="score-cell">
          <div class="score-val tabular">${s.value}</div>
          <div class="score-lbl">${loc(s.label)}</div>
          <div class="score-sub">${loc(s.sub)}</div>
        </div>`
      )
      .join("");
  }

  function renderStats() {
    const rows = DATA.battingStats.filter((r) =>
      state.statFilter === "all" ? true : r.category === state.statFilter
    );

    const tbody = document.getElementById("batting-tbody");
    tbody.innerHTML = rows
      .map((r) => {
        const badgeClass =
          r.category === "ncaa"
            ? "badge-teal"
            : r.category === "international"
            ? "badge-crimson"
            : "badge-navy";
        return `
        <tr>
          <td class="left num" style="font-weight:700;">${r.season}</td>
          <td class="left">
            <div class="team-cell">
              <span class="team-main">${r.team} <span class="badge ${badgeClass}" style="margin-left:5px;">${r.league}</span></span>
              <span class="team-sub">${loc(r.note)}</span>
            </div>
          </td>
          <td class="num">${dash(r.g)}</td>
          <td class="num">${dash(r.gs)}</td>
          <td class="num">${dash(r.ab)}</td>
          <td class="num">${dash(r.r)}</td>
          <td class="num">${dash(r.h)}</td>
          <td class="num">${dash(r.d2)}</td>
          <td class="num">${dash(r.hr)}</td>
          <td class="num">${dash(r.rbi)}</td>
          <td class="num muted">${dash(r.bb)}</td>
          <td class="num muted">${dash(r.so)}</td>
          <td class="num highlight">${r.avg}</td>
          <td class="num">${r.obp}</td>
          <td class="num">${r.slg}</td>
          <td class="num highlight">${r.ops}</td>
        </tr>`;
      })
      .join("");

    // Fielding table
    document.getElementById("fielding-tbody").innerHTML = DATA.fieldingStats
      .map(
        (f) => `
        <tr>
          <td class="left num" style="font-weight:700;">${f.season}</td>
          <td class="left">
            <div class="team-cell">
              <span class="team-main">${f.team}</span>
              <span class="team-sub">${f.league}</span>
            </div>
          </td>
          <td class="num">${f.tc}</td>
          <td class="num">${f.po}</td>
          <td class="num">${f.a}</td>
          <td class="num">${f.e}</td>
          <td class="num highlight">${f.fld}</td>
        </tr>`
      )
      .join("");

    // OPS visual chart
    document.getElementById("ops-chart").innerHTML = DATA.chartSeries
      .map((c) => {
        const pct = Math.min(100, Math.round((c.ops / 1.05) * 100));
        const slash = `${c.avg.toFixed(3).slice(1)} / ${c.obp.toFixed(3).slice(1)} / ${c.slg.toFixed(3).slice(1)}`;
        return `
        <div class="chart-row">
          <div class="chart-meta-mobile">
            <span class="chart-lbl">${c.label}</span>
            <span class="chart-slash-mobile">${slash}</span>
            <span class="chart-val-mobile">${c.ops.toFixed(3).slice(1)}</span>
          </div>
          <div class="chart-track">
            <div class="chart-bar-ops ${c.tone}" style="width:${pct}%"><span class="chart-bar-text">${slash}</span></div>
          </div>
          <div class="chart-val">${c.ops.toFixed(3).slice(1)}</div>
        </div>`;
      })
      .join("");

    // Scouting tiles
    document.getElementById("scouting-grid").innerHTML = DATA.profile.scoutingMetrics
      .map(
        (m) => `
        <div class="scout-tile">
          <div class="scout-val">${m.value}</div>
          <div class="scout-lbl">${loc(m.label)}</div>
          <div class="scout-note">${loc(m.note)}</div>
        </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------
     Schedule Filtering, Table & Monthly Calendar Grid
  ------------------------------------------------------------ */
  function getFilteredSchedule() {
    return DATA.schedule2027.filter((ev) => {
      if (state.schedFilter === "uncw-all" && ev.competition === "czech") return false;
      if (state.schedFilter === "caa" && ev.competition !== "caa") return false;
      if (state.schedFilter === "home" && (ev.homeAway !== "home" || ev.competition === "czech")) return false;
      if (state.schedFilter === "czech" && ev.competition !== "czech") return false;

      if (state.monthFilter !== "all") {
        const formatted = formatEventDateAndTime(ev);
        if (String(formatted.displayMonth) !== state.monthFilter) return false;
      }
      return true;
    });
  }

  function renderSchedule() {
    const events = getFilteredSchedule();
    const tbody = document.getElementById("schedule-tbody");

    tbody.innerHTML = events
      .map((ev) => {
        const fmt = formatEventDateAndTime(ev);
        const prefix =
          ev.competition === "czech"
            ? ""
            : ev.homeAway === "home"
            ? `<span class="matchup-prefix">${t("homeLabel")}</span>`
            : ev.homeAway === "away"
            ? `<span class="matchup-prefix">${t("awayLabel")}</span>`
            : `<span class="matchup-prefix">${t("neutralLabel")}</span>`;

        const compBadge =
          ev.competition === "czech"
            ? "badge-crimson"
            : ev.competition === "caa"
            ? "badge-navy"
            : ev.tag === "Marquee" || ev.tag === "Opening Day"
            ? "badge-gold"
            : "badge-teal";

        const rolloverHtml = fmt.rollover
          ? `<span class="rollover-tag">${t("nextDayBadge")}</span>`
          : "";

        return `
        <tr>
          <td class="left num col-date" style="font-weight:600;">${fmt.dateStr}${rolloverHtml}</td>
          <td class="left num col-time">${fmt.timeStr}</td>
          <td class="left matchup-cell col-matchup">${prefix}<span class="matchup-name">${ev.opponent}</span></td>
          <td class="left col-venue" style="color:var(--ink-secondary);">${ev.venue}</td>
          <td class="left col-comp"><span class="badge ${compBadge}">${ev.tag}</span></td>
          <td class="col-cal"><button type="button" class="ics-mini-btn" data-ics-id="${ev.id}" title="Add to calendar">+ .ics</button></td>
        </tr>`;
      })
      .join("");

    // Bind single-event .ics buttons
    tbody.querySelectorAll("[data-ics-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ev = DATA.schedule2027.find((e) => e.id === btn.getAttribute("data-ics-id"));
        if (ev) downloadIcs([ev], `matous-bubenik-${ev.id}.ics`);
      });
    });

    renderCalendarGrid();
  }

  function renderCalendarGrid() {
    const month = state.calMonth;
    const year = 2027;

    document.getElementById("cal-month-title").textContent = `${MONTH_NAMES[state.lang][month]} ${year}`;

    // Month quick-jump buttons
    const tabsEl = document.getElementById("cal-month-tabs");
    tabsEl.innerHTML = ACTIVE_CAL_MONTHS.map(
      (m) =>
        `<button type="button" class="pill-btn ${m === month ? "active" : ""}" data-cal-month="${m}">${MONTH_TAB[state.lang][m]}</button>`
    ).join("");
    tabsEl.querySelectorAll("[data-cal-month]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.calMonth = Number(btn.getAttribute("data-cal-month"));
        renderCalendarGrid();
      });
    });

    // Build month matrix (Monday-first, Czech & European standard)
    const firstDow = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7; // 0=Mon..6=Sun
    const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

    // Index filtered events (ignoring month dropdown when in calendar mode, using competition filter)
    const filteredForCal = DATA.schedule2027.filter((ev) => {
      if (state.schedFilter === "uncw-all" && ev.competition === "czech") return false;
      if (state.schedFilter === "caa" && ev.competition !== "caa") return false;
      if (state.schedFilter === "home" && (ev.homeAway !== "home" || ev.competition === "czech")) return false;
      if (state.schedFilter === "czech" && ev.competition !== "czech") return false;
      return true;
    });

    const dayMap = {};
    filteredForCal.forEach((ev) => {
      const fmt = formatEventDateAndTime(ev);
      if (ev.allDay && ev.endDate) {
        const startD = new Date(Date.UTC(2027, fmt.displayMonth - 1, fmt.displayDay));
        const endD = new Date(Date.UTC(2027, fmt.endMonth - 1, fmt.endDay));
        for (let cur = new Date(startD); cur <= endD; cur.setUTCDate(cur.getUTCDate() + 1)) {
          if (cur.getUTCMonth() + 1 === month) {
            const dNum = cur.getUTCDate();
            if (!dayMap[dNum]) dayMap[dNum] = [];
            dayMap[dNum].push({ ev, fmt });
          }
        }
      } else if (fmt.displayMonth === month) {
        if (!dayMap[fmt.displayDay]) dayMap[fmt.displayDay] = [];
        dayMap[fmt.displayDay].push({ ev, fmt });
      }
    });

    let html = DOW_SHORT[state.lang].map((d) => `<div class="cal-dow">${d}</div>`).join("");

    for (let i = 0; i < firstDow; i++) {
      html += `<div class="cal-cell empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const items = dayMap[day] || [];
      const chips = items
        .map(({ ev, fmt }) => {
          const cls = ev.competition === "czech" ? "czech" : ev.competition === "caa" ? "caa" : "";
          const prefix =
            ev.competition === "czech"
              ? ""
              : ev.homeAway === "away"
              ? "@ "
              : "vs ";
          return `
            <div class="cal-event-chip ${cls}" title="${ev.opponent} · ${ev.venue}">
              <span class="cal-chip-time">${fmt.timeStr}</span>
              <span class="cal-chip-title">${prefix}${ev.opponent}</span>
            </div>`;
        })
        .join("");

      html += `
        <div class="cal-cell">
          <div class="cal-day-num">${day}</div>
          ${chips}
        </div>`;
    }

    const totalCells = firstDow + daysInMonth;
    const trailing = (7 - (totalCells % 7)) % 7;
    for (let i = 0; i < trailing; i++) {
      html += `<div class="cal-cell empty"></div>`;
    }

    document.getElementById("cal-grid").innerHTML = html;
  }

  /* ------------------------------------------------------------
     Moments, Timeline & Official Links
  ------------------------------------------------------------ */
  function renderMoments() {
    document.getElementById("moments-grid").innerHTML = DATA.moments
      .map(
        (m) => `
        <article class="moment-card accent-${m.accent}">
          <div>
            <div class="moment-meta">
              <span>${loc(m.tag)}</span>
              <span>${loc(m.date)}</span>
            </div>
            <h3 class="moment-title">${loc(m.title)}</h3>
            <p class="moment-body">${loc(m.body)}</p>
          </div>
          <div class="moment-stat-pill">${m.stat}</div>
        </article>`
      )
      .join("");
  }

  function renderArticles() {
    const el = document.getElementById("articles-grid");
    if (!el || !DATA.articles) return;

    el.innerHTML = DATA.articles
      .map((a) => {
        const langBadge = a.lang === "CZ" ? "badge-crimson" : "badge-teal";
        return `
        <a class="article-card accent-${a.accent}" href="${a.url}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="article-top">
              <div class="article-source-row">
                <span class="article-source">${a.source}</span>
                <span class="badge ${langBadge}">${a.lang}</span>
              </div>
              <span class="article-date">${loc(a.date)}</span>
            </div>
            <h3 class="article-title">${a.title}</h3>
            <p class="article-summary">${loc(a.summary)}</p>
          </div>
          <span class="article-read">${t("readArticle")} ↗</span>
        </a>`;
      })
      .join("");
  }

  function renderTimeline() {
    document.getElementById("timeline-list").innerHTML = DATA.timeline
      .map(
        (step) => `
        <div class="timeline-step">
          <div class="timeline-year">${step.year}</div>
          <div class="timeline-team">${step.team}</div>
          <h3 class="timeline-title">${loc(step.title)}</h3>
          <p class="timeline-detail">${loc(step.detail)}</p>
        </div>`
      )
      .join("");
  }

  function renderLinks() {
    document.getElementById("links-grid").innerHTML = DATA.officialLinks
      .map(
        (item) => `
        <a class="link-card" href="${item.url}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="link-card-top">
              <span class="link-cat">${loc(item.category)}</span>
              <span class="badge badge-navy">${item.badge}</span>
            </div>
            <h3 class="link-name">${item.name}</h3>
            <p class="link-desc">${loc(item.desc)}</p>
          </div>
          <span class="link-url">${item.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗</span>
        </a>`
      )
      .join("");
  }

  /* ------------------------------------------------------------
     Live Next-Game Countdown
  ------------------------------------------------------------ */
  function findNextGame() {
    const now = Date.now();
    const timed = DATA.schedule2027.filter((e) => e.start);
    const upcoming = timed.find((e) => new Date(e.start).getTime() > now);
    return upcoming || timed[0];
  }

  function updateCountdown() {
    const next = findNextGame();
    if (!next) return;

    const targetMs = new Date(next.start).getTime();
    const diff = Math.max(0, targetMs - Date.now());

    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const min = Math.floor((diff % 3600000) / 60000);
    const sec = Math.floor((diff % 60000) / 1000);

    document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
    document.getElementById("cd-hrs").textContent = String(hrs).padStart(2, "0");
    document.getElementById("cd-min").textContent = String(min).padStart(2, "0");
    document.getElementById("cd-sec").textContent = String(sec).padStart(2, "0");

    const fmt = formatEventDateAndTime(next);
    const prefix = next.homeAway === "away" ? t("awayLabel") : t("homeLabel");
    document.getElementById("countdown-matchup").textContent =
      `UNCW ${prefix} ${next.opponent} · ${fmt.dateStr} · ${fmt.timeStr}`;
  }

  /* ------------------------------------------------------------
     RFC 5545 (.ics) Calendar Export
  ------------------------------------------------------------ */
  function toIcsUtc(date) {
    const pad = (n) => String(n).padStart(2, "0");
    return (
      date.getUTCFullYear() +
      pad(date.getUTCMonth() + 1) +
      pad(date.getUTCDate()) +
      "T" +
      pad(date.getUTCHours()) +
      pad(date.getUTCMinutes()) +
      pad(date.getUTCSeconds()) +
      "Z"
    );
  }

  function nextDayYmd(ymd) {
    const p = parseYMD(ymd);
    const d = new Date(Date.UTC(p.year, p.month - 1, p.day + 1));
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
  }

  function downloadIcs(events, filename) {
    const nowStamp = toIcsUtc(new Date());
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Matous Bubenik Baseball Hub//matousbubenik.com//EN",
      "CALSCALE:GREGORIAN",
      "X-WR-CALNAME:Matouš Bubeník — 2027 Baseball"
    ];

    events.forEach((ev) => {
      const summary =
        ev.competition === "czech"
          ? `⚾ ${ev.opponent} (Matouš Bubeník)`
          : `⚾ UNCW ${ev.homeAway === "away" ? "at" : "vs."} ${ev.opponent} (#29 Matouš Bubeník)`;

      lines.push("BEGIN:VEVENT");
      lines.push(`UID:${ev.id}@matousbubenik.com`);
      lines.push(`DTSTAMP:${nowStamp}`);

      if (ev.start) {
        const s = new Date(ev.start);
        const e = new Date(s.getTime() + 3 * 3600 * 1000); // 3-hour ballpark block
        lines.push(`DTSTART:${toIcsUtc(s)}`);
        lines.push(`DTEND:${toIcsUtc(e)}`);
      } else {
        const sCompact = ev.date.replace(/-/g, "");
        const eCompact = nextDayYmd(ev.endDate || ev.date);
        lines.push(`DTSTART;VALUE=DATE:${sCompact}`);
        lines.push(`DTEND;VALUE=DATE:${eCompact}`);
      }

      lines.push(`SUMMARY:${summary}`);
      lines.push(`LOCATION:${ev.venue}`);
      lines.push(`DESCRIPTION:2027 Baseball Schedule (${ev.tag}) — matousbubenik.com`);
      lines.push("END:VEVENT");
    });

    lines.push("END:VCALENDAR");

    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ------------------------------------------------------------
     Event Listeners & Initialization
  ------------------------------------------------------------ */
  function renderAll() {
    applyI18n();
    renderHero();
    renderStats();
    renderSchedule();
    renderMoments();
    renderArticles();
    renderTimeline();
    renderLinks();
    updateCountdown();
  }

  function bindEvents() {
    // Language toggle
    document.getElementById("lang-en").addEventListener("click", () => {
      state.lang = "en";
      document.getElementById("lang-en").classList.add("active");
      document.getElementById("lang-cs").classList.remove("active");
      renderAll();
    });

    document.getElementById("lang-cs").addEventListener("click", () => {
      state.lang = "cs";
      document.getElementById("lang-cs").classList.add("active");
      document.getElementById("lang-en").classList.remove("active");
      renderAll();
    });

    // Stats level filter
    document.querySelectorAll("[data-stat-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.statFilter = btn.getAttribute("data-stat-filter");
        document.querySelectorAll("[data-stat-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderStats();
      });
    });

    // Time zone switcher
    document.getElementById("tz-prague").addEventListener("click", () => {
      state.tz = "Europe/Prague";
      document.getElementById("tz-prague").classList.add("active");
      document.getElementById("tz-wilmington").classList.remove("active");
      renderSchedule();
      updateCountdown();
    });

    document.getElementById("tz-wilmington").addEventListener("click", () => {
      state.tz = "America/New_York";
      document.getElementById("tz-wilmington").classList.add("active");
      document.getElementById("tz-prague").classList.remove("active");
      renderSchedule();
      updateCountdown();
    });

    // List vs Calendar Grid toggle
    document.getElementById("view-list").addEventListener("click", () => {
      state.view = "list";
      document.getElementById("view-list").classList.add("active");
      document.getElementById("view-cal").classList.remove("active");
      document.getElementById("schedule-list-panel").classList.remove("hidden");
      document.getElementById("schedule-calendar-panel").classList.add("hidden");
    });

    document.getElementById("view-cal").addEventListener("click", () => {
      state.view = "cal";
      document.getElementById("view-cal").classList.add("active");
      document.getElementById("view-list").classList.remove("active");
      document.getElementById("schedule-calendar-panel").classList.remove("hidden");
      document.getElementById("schedule-list-panel").classList.add("hidden");
      renderCalendarGrid();
    });

    // Schedule competition filters
    document.querySelectorAll("[data-sched-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.schedFilter = btn.getAttribute("data-sched-filter");
        document.querySelectorAll("[data-sched-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderSchedule();
      });
    });

    // Month dropdown
    document.getElementById("month-filter").addEventListener("change", (e) => {
      state.monthFilter = e.target.value;
      if (state.monthFilter !== "all") {
        state.calMonth = Number(state.monthFilter);
      }
      renderSchedule();
    });

    // Calendar exports
    document.getElementById("btn-export-filtered-ics").addEventListener("click", () => {
      const shown = getFilteredSchedule();
      downloadIcs(shown, "matous-bubenik-2027-filtered.ics");
    });
  }

  bindEvents();
  renderAll();
  setInterval(updateCountdown, 1000);
})();
