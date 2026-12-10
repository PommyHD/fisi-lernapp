/* FISI Lernapp AP2 – Hauptlogik */
(() => {
'use strict';

/* ---------- Hilfsfunktionen ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const pct = (n, d) => (d ? Math.round((100 * n) / d) : 0);
const main = $('#main');
const TYPE_NAMES = { mc: 'Einfachauswahl', multi: 'Mehrfachauswahl', match: 'Zuordnung', calc: 'Rechnen / Kurzantwort', free: 'Freitext' };
const MODE_NAMES = { all: 'Alle', new: 'Neue', wrong: 'Falsche', bm: 'Gemerkte' };

/* ---------- Speicher ---------- */
const KEY = 'fisi-lernapp-v1';
let S = {};
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.st = S.st || {}; S.bm = S.bm || {}; S.hist = S.hist || []; S.cs = S.cs || {};
  S.sub = S.sub || { n: 0, c: 0 };
  S.ui = Object.assign({ type: 'all', mode: 'all', count: 20 }, S.ui || {});
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* privater Modus */ } }
function record(q, ok) {
  const s = S.st[q.id] || (S.st[q.id] = { n: 0, c: 0, l: 0, t: 0 });
  s.n++; if (ok) s.c++; s.l = ok ? 1 : 0; s.t = Date.now(); save();
}

/* ---------- Bewertung ---------- */
const pts = (q) => q.ty === 'mc' ? 2 : q.ty === 'multi' ? 3 : q.ty === 'match' ? q.p.length : q.ty === 'calc' ? 3 : q.k.reduce((s, k) => s + k[1], 0);
const normCalc = (s) => String(s).trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.');
function checkCalc(q, v) {
  const n = normCalc(v); if (!n) return false;
  if (q.num) {
    const x = parseFloat(n); if (isNaN(x)) return false;
    return q.a.some((a) => { const t = parseFloat(a); const tol = q.tol == null ? 0.01 : q.tol; return Math.abs(t - x) <= (q.rel ? Math.abs(t) * tol : tol); });
  }
  return q.a.some((a) => normCalc(a) === n);
}
function grade(it) {
  const q = it.q;
  if (q.ty === 'mc') return it.ans === q.c[0] ? 1 : 0;
  if (q.ty === 'multi') { const a = it.ans || []; return a.length === q.c.length && q.c.every((x) => a.includes(x)) ? 1 : 0; }
  if (q.ty === 'match') return it.ans.filter((v, i) => v === i).length / q.p.length;
  if (q.ty === 'calc') return checkCalc(q, it.ans || '') ? 1 : 0;
  const m = pts(q); const g = q.k.reduce((s, k, i) => s + (it.ticks[i] ? k[1] : 0), 0);
  return m ? g / m : 0;
}
function answered(it) {
  const q = it.q;
  if (q.ty === 'mc') return it.ans != null;
  if (q.ty === 'multi') return it.ans.length > 0;
  if (q.ty === 'match') return it.ans.some((v) => v !== -1);
  if (q.ty === 'calc') return !!(it.ans || '').trim();
  return !!(it.txt || '').trim();
}
const noteOf = (p) => p >= 92 ? 1 : p >= 81 ? 2 : p >= 67 ? 3 : p >= 50 ? 4 : p >= 30 ? 5 : 6;
const NOTE_TXT = ['', 'sehr gut', 'gut', 'befriedigend', 'ausreichend', 'mangelhaft', 'ungenügend'];
function newItem(q) {
  const it = { q, ans: null, checked: false, flag: false, txt: '', ticks: [], recorded: false };
  if (q.o) it.order = shuffle(q.o.map((_, i) => i));
  if (q.ty === 'multi') it.ans = [];
  if (q.ty === 'match') { it.ans = q.p.map(() => -1); it.rorder = shuffle(q.p.map((_, i) => i)); }
  if (q.ty === 'free') it.ticks = q.k.map(() => false);
  return it;
}

/* ---------- Darstellung einer Frage ---------- */
function bodyHTML(it, o) {
  const q = it.q; let h = `<div class="qtext">${fmt(q.q)}</div>`;
  if (q.ty === 'mc' || q.ty === 'multi') {
    if (q.ty === 'multi') h += `<div class="hint">Wählen Sie ${q.c.length} Antworten.</div>`;
    h += `<div class="opts ${q.ty === 'multi' ? 'multi' : ''}">`;
    for (const oi of it.order) {
      const sel = q.ty === 'mc' ? it.ans === oi : it.ans.includes(oi);
      let cls = 'opt' + (sel ? ' sel' : '');
      if (o.reveal) { if (q.c.includes(oi)) cls += ' right'; else if (sel) cls += ' wrong'; }
      h += `<button class="${cls}" data-act="opt" data-oi="${oi}" ${o.locked ? 'disabled' : ''}><span class="mark"></span><span>${fmt(q.o[oi])}</span></button>`;
    }
    h += '</div>';
  } else if (q.ty === 'match') {
    h += '<div class="hint">Ordnen Sie jedem Begriff die passende Aussage zu.</div>';
    q.p.forEach((p, i) => {
      const v = it.ans[i]; let cls = 'mrow';
      if (o.reveal) cls += v === i ? ' right' : ' wrong';
      h += `<div class="${cls}"><div class="ml">${fmt(p[0])}</div><select data-in="match" data-mi="${i}" ${o.locked ? 'disabled' : ''}><option value="-1">– wählen –</option>`;
      for (const ri of it.rorder) h += `<option value="${ri}" ${v === ri ? 'selected' : ''}>${esc(q.p[ri][1])}</option>`;
      h += '</select>';
      if (o.reveal && v !== i) h += `<div class="small" style="margin-top:6px">Richtig: <b>${esc(p[1])}</b></div>`;
      h += '</div>';
    });
  } else if (q.ty === 'calc') {
    let cls = 'field';
    if (o.reveal) cls += checkCalc(q, it.ans || '') ? ' right' : ' wrong';
    h += `<div class="${cls}"><label>Ihre Antwort${q.unit ? ' (in ' + esc(q.unit) + ')' : ''}</label><input type="text" data-in="calc" value="${esc(it.ans || '')}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Antwort eingeben" ${o.locked ? 'disabled' : ''}></div>`;
    if (o.reveal && !checkCalc(q, it.ans || '')) h += `<div class="small">Richtige Antwort: <b>${esc(q.a[0])}${q.unit ? ' ' + esc(q.unit) : ''}</b></div>`;
  } else {
    h += `<textarea data-in="free" placeholder="Eigene Antwort in Stichpunkten …" ${o.locked ? 'disabled' : ''}>${esc(it.txt || '')}</textarea>`;
    if (o.reveal) {
      h += `<div class="muster"><b>Musterlösung</b><br>${fmt(q.m)}</div><div class="small muted">Haken Sie die Punkte an, die Ihre Antwort enthalten hat:</div>`;
      q.k.forEach((k, i) => { h += `<label class="crit"><input type="checkbox" data-in="tick" data-ki="${i}" ${it.ticks[i] ? 'checked' : ''} ${o.tickLocked ? 'disabled' : ''}><span>${fmt(k[0])} <span class="muted small">(${k[1]} P.)</span></span></label>`; });
    }
  }
  return h;
}
const tName = (q) => TOPICS[q.t].n;

/* ---------- Navigation ---------- */
let tab = 'home';
let run = null;
function go(t) {
  tab = t;
  $$('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
  $('#title').textContent = { home: 'FISI Lernapp', practice: 'Üben', exam: 'Prüfung', cards: 'Karteikarten', tools: 'Tools' }[t];
  $('#topright').textContent = '';
  if (run && run.tab === t && !run.closed) { drawRun(); return; }
  ({ home: viewHome, practice: viewPractice, exam: viewExam, cards: viewCards, tools: viewTools })[t]();
  main.scrollTop = 0;
}
function setMain(h, keep) { const y = main.scrollTop; main.innerHTML = h; main.scrollTop = keep ? y : 0; }

/* ---------- Fortschritt ---------- */
function topicStats(list) {
  let seen = 0, good = 0, n = 0, c = 0;
  for (const q of list) { const s = S.st[q.id]; if (s) { seen++; if (s.l) good++; n += s.n; c += s.c; } }
  return { total: list.length, seen, good, rate: n ? pct(c, n) : null };
}
function barHTML(st, cls) { return `<div class="bar ${cls || ''}"><i style="width:${pct(st.good, st.total)}%"></i></div>`; }

/* ---------- Start ---------- */
function viewHome() {
  const all = Q; const st = topicStats(all);
  const wrong = all.filter((q) => S.st[q.id] && S.st[q.id].l === 0).length;
  const bm = all.filter((q) => S.bm[q.id]).length;
  let h = `<div class="card"><div class="row between"><div><div class="big">${pct(st.good, st.total)}%</div><div class="muted small">zuletzt richtig beantwortet</div></div><div class="small muted" style="text-align:right">${st.seen} von ${st.total} Fragen gesehen<br>${CARDS.length} Karteikarten</div></div>${barHTML(st, 'ok')}</div>`;
  h += `<button class="btn" data-act="quick">Los geht’s: 10 gemischte Fragen</button>`;
  h += `<div class="grid2" style="margin-top:10px"><button class="btn sec" data-act="wrongs" ${wrong ? '' : 'disabled'}>Falsche wiederholen (${wrong})</button><button class="btn sec" data-act="bms" ${bm ? '' : 'disabled'}>Gemerkte (${bm})</button></div>`;
  h += '<h2>Fortschritt nach Bereich</h2>';
  for (const b of Object.keys(BEREICHE)) {
    const s = topicStats(Q.filter((q) => q.b === b));
    h += `<div class="card"><div class="row between"><b>${BEREICHE[b].icon} ${BEREICHE[b].n}</b><span class="small muted">${s.seen}/${s.total} gesehen${s.rate == null ? '' : ' · ' + s.rate + ' % richtig'}</span></div><div style="margin-top:8px">${barHTML(s)}</div></div>`;
  }
  const weak = Object.keys(TOPICS).map((k) => ({ k, s: topicStats(Q.filter((q) => q.t === k)) })).filter((x) => x.s.rate != null && x.s.seen >= 3).sort((a, b) => a.s.rate - b.s.rate).slice(0, 3);
  if (weak.length) {
    h += '<h2>Hier lohnt sich Üben</h2>';
    for (const w of weak) h += `<button class="topic" data-act="topic" data-t="${w.k}"><div class="t1">${esc(TOPICS[w.k].n)}</div><div class="t2">${w.s.rate} % richtig · ${w.s.seen} Fragen gesehen</div>${barHTML(w.s)}</button>`;
  }
  if (S.hist.length) {
    h += '<h2>Letzte Prüfungen</h2><div class="card">';
    for (const e of S.hist.slice(0, 5)) h += `<div class="row between" style="padding:5px 0"><div><b>${esc(e.name)}</b><div class="small muted">${new Date(e.d).toLocaleDateString('de-DE')}</div></div><div style="text-align:right"><b>${e.pct} %</b> <span class="pill ${e.note <= 4 ? 'ok' : 'bad'}">Note ${e.note}</span></div></div>`;
    h += '</div>';
  }
  h += `<h2>Sicherung</h2><div class="card stack"><div class="small muted">Dein Fortschritt liegt nur auf diesem Gerät (im Browser). Sichere ihn regelmäßig, falls Safari-Daten gelöscht werden oder du das Gerät wechselst.</div>
  <div class="grid2"><button class="btn sec" data-act="exp">Sichern (Text)</button><button class="btn sec" data-act="expfile">Als Datei</button></div>
  <textarea id="bk" class="mono" placeholder="Hier steht die Sicherung. Zum Wiederherstellen Text einfügen und auf „Einlesen“ tippen."></textarea>
  <div class="grid2"><button class="btn ghost" data-act="imp">Einlesen</button><button class="btn ghost" data-act="impfile">Datei wählen</button></div>
  <input type="file" id="fileimp" accept=".json,application/json" style="display:none">
  <button class="btn bad" data-act="reset">Alles zurücksetzen</button></div>
  <div class="small muted" style="margin:14px 4px">Alle Fragen sind eigene Übungsaufgaben im Stil der IHK-Prüfung und keine Originalaufgaben. Prüfungsaufbau laut Ausbildungsordnung (FIAusbV §§ 21–23); verbindliche Termine und Details gibt die IHK Potsdam bekannt.</div>`;
  setMain(h);
}

/* ---------- Üben: Auswahl ---------- */
function filteredBase(list) {
  const f = S.ui;
  return list.filter((q) => {
    if (f.type !== 'all' && q.ty !== f.type) return false;
    const st = S.st[q.id];
    if (f.mode === 'new' && st) return false;
    if (f.mode === 'wrong' && !(st && st.l === 0)) return false;
    if (f.mode === 'bm' && !S.bm[q.id]) return false;
    return true;
  });
}
function chips(name, map, cur) { return `<div class="chips">${Object.keys(map).map((k) => `<button class="chip ${cur === k ? 'on' : ''}" data-act="set" data-k="${name}" data-v="${k}">${map[k]}</button>`).join('')}</div>`; }
function viewPractice() {
  const f = S.ui;
  let h = '<div class="small muted" style="margin:0 2px">Sofortiges Feedback mit Erklärung nach jeder Frage.</div>';
  h += '<h3>Fragetyp</h3>' + chips('type', Object.assign({ all: 'Alle' }, TYPE_NAMES), f.type);
  h += '<h3>Welche Fragen?</h3>' + chips('mode', MODE_NAMES, f.mode);
  h += '<h3>Anzahl pro Runde</h3>' + chips('count', { 10: '10', 20: '20', 40: '40', 999: 'Alle' }, String(f.count));
  for (const b of Object.keys(BEREICHE)) {
    const base = Q.filter((q) => q.b === b); const fl = filteredBase(base);
    h += `<h2>${BEREICHE[b].icon} ${BEREICHE[b].long}</h2><button class="btn sec" data-act="bereich" data-b="${b}" ${fl.length ? '' : 'disabled'}>Ganzer Bereich (${fl.length} Fragen)</button>`;
    for (const k of Object.keys(TOPICS).filter((k) => TOPICS[k].b === b)) {
      const all = Q.filter((q) => q.t === k); const fl2 = filteredBase(all); const s = topicStats(all);
      h += `<button class="topic" data-act="topic" data-t="${k}" ${fl2.length ? '' : 'disabled style="opacity:.45"'}><div class="row between"><div class="t1">${esc(TOPICS[k].n)}</div><span class="pill">${fl2.length}</span></div><div class="t2">${s.seen}/${s.total} gesehen${s.rate == null ? '' : ' · ' + s.rate + ' % richtig'}</div>${barHTML(s)}</button>`;
    }
  }
  setMain(h, true);
}
function buildList(base) {
  const fl = filteredBase(base);
  const prio = (q) => { const s = S.st[q.id]; return !s ? 1 : s.l ? 2 : 0; };
  const sorted = shuffle(fl).sort((a, b) => prio(a) - prio(b));
  return shuffle(sorted.slice(0, S.ui.count));
}
function startPractice(list, title) {
  if (!list.length) { alert('Keine passenden Fragen gefunden. Ändere die Filter.'); return; }
  run = { kind: 'practice', tab: 'practice', title, items: list.map(newItem), i: 0, view: 'q', closed: false };
  go('practice');
}

/* ---------- Lauf (Üben + Prüfung) ---------- */
function drawRun() {
  if (!run) return;
  if (run.view === 'summary') return drawSummary();
  if (run.view === 'result') return drawResult();
  if (run.kind === 'exam' && run.view === 'nav') return drawNav();
  const it = run.items[run.i]; const q = it.q; const n = run.items.length;
  const practice = run.kind === 'practice';
  const reveal = practice && it.checked;
  let h = '';
  if (practice) {
    $('#topright').innerHTML = `<button class="btn sm ghost" data-act="endrun">Beenden</button>`;
    h += `<div class="qhead"><span>Frage ${run.i + 1} von ${n} · ${esc(tName(q))}</span><button class="chip ${S.bm[q.id] ? 'on' : ''}" data-act="bm">${S.bm[q.id] ? '★ Gemerkt' : '☆ Merken'}</button></div>`;
  } else {
    $('#topright').innerHTML = `<span class="timer" id="tmr"></span>`;
    h += `<div class="qhead"><span>Frage ${run.i + 1} von ${n} · ${esc(BEREICHE[q.b].n)}</span><span class="pill">${pts(q)} P.</span></div>`;
  }
  h += `<div class="card">${bodyHTML(it, { locked: practice && it.checked, reveal, tickLocked: false })}</div>`;
  if (reveal && q.ty !== 'free') {
    const ok = grade(it) === 1;
    h += `<div class="expl ${ok ? 'ok' : 'bad'}"><b>${it.skipped && !ok ? 'Übersprungen – so wäre es richtig:' : ok ? 'Richtig!' : (q.ty === 'match' && grade(it) > 0 ? 'Teilweise richtig.' : 'Leider falsch.')}</b><br>${fmt(q.e)}</div>`;
  } else if (reveal && q.e) h += `<div class="expl">${fmt(q.e)}</div>`;
  h += '<div class="sticky stack">';
  if (practice) {
    const back = `<button class="btn ghost" data-act="prev" ${run.i === 0 ? 'disabled' : ''}>← Zurück</button>`;
    if (!it.checked) h += `<button class="btn" id="main-btn" data-act="check" ${answered(it) || q.ty === 'free' ? '' : 'disabled'}>${q.ty === 'free' ? 'Lösung zeigen' : 'Prüfen'}</button><div class="grid2">${back}<button class="btn ghost" data-act="skip">Überspringen</button></div>`;
    else h += `<div class="grid2">${back}<button class="btn" data-act="next">${run.i + 1 >= n ? 'Auswertung' : 'Weiter'}</button></div>`;
  } else {
    h += `<div class="grid2"><button class="btn ghost" data-act="prev" ${run.i === 0 ? 'disabled' : ''}>Zurück</button><button class="btn ghost" data-act="flag">${it.flag ? '⚑ Markiert' : '⚐ Markieren'}</button></div>`;
    h += `<div class="grid2"><button class="btn sec" data-act="nav">Übersicht</button><button class="btn" data-act="${run.i + 1 >= n ? 'nav' : 'next'}">${run.i + 1 >= n ? 'Zur Abgabe' : 'Weiter'}</button></div>`;
  }
  h += '</div>';
  setMain(h, true);
  if (!practice) tickTimer();
}
function refreshMainBtn() { const b = $('#main-btn'); if (b && run && run.kind === 'practice') b.disabled = !answered(run.items[run.i]) && run.items[run.i].q.ty !== 'free'; }
function finishItemPractice(it) {
  if (it.recorded) return; it.recorded = true;
  const g = grade(it); record(it.q, it.q.ty === 'free' ? g >= 0.7 : g === 1);
}
function drawSummary() {
  $('#topright').innerHTML = '';
  const isOk = (i) => (i.q.ty === 'free' ? grade(i) >= 0.7 : grade(i) === 1);
  const items = run.items.filter((i) => i.checked);
  const ok = items.filter(isOk).length;
  const bad = items.filter((i) => !isOk(i));
  let h = `<div class="card" style="text-align:center"><div class="big">${ok} / ${run.items.length}</div><div class="muted">richtig beantwortet (${pct(ok, run.items.length)} %)</div></div>`;
  if (bad.length) h += `<button class="btn" data-act="repeatbad">Falsche wiederholen (${bad.length})</button>`;
  else h += '<div class="expl ok"><b>Alles richtig – stark!</b></div>';
  h += '<h2>Alle Fragen zum Nachlesen</h2>';
  run.items.forEach((it, i) => {
    const mark = !it.checked ? '–' : isOk(it) ? '✓' : '✗';
    const cls = !it.checked ? '' : isOk(it) ? 'ok' : 'bad';
    h += `<details><summary><span class="pill ${cls}">${mark}</span> ${i + 1}. ${esc(it.q.q.slice(0, 80))}${it.q.q.length > 80 ? '…' : ''}${it.skipped ? ' <span class="muted">(übersprungen)</span>' : ''}</summary>${it.q.ty === 'free' ? '<div class="muster">' + fmt(it.q.m) + '</div>' : bodyHTML(it, { locked: true, reveal: true, tickLocked: true }) + '<div class="expl">' + fmt(it.q.e) + '</div>'}</details>`;
  });
  h += '<div class="sticky"><button class="btn sec" data-act="closerun">Zurück zur Auswahl</button></div>';
  setMain(h);
}

/* ---------- Prüfung ---------- */
let tickInt = null;
function viewExam() {
  const mins = (b) => BEREICHE[b].min;
  let h = `<div class="small muted" style="margin:0 2px">Ohne Feedback während der Prüfung, Auswertung mit Note am Ende (IHK-Notenschlüssel).</div>`;
  h += '<h2>AP2-Simulation</h2>';
  for (const b of ['NET', 'SYS', 'WISO']) {
    const poolN = Q.filter((q) => q.b === b || (q.b === 'SEC' && b !== 'WISO')).length;
    h += `<div class="card"><div class="row between"><b>${BEREICHE[b].icon} ${BEREICHE[b].long}</b><span class="pill">${mins(b)} Min.</span></div><div class="small muted" style="margin:6px 0 10px">${b === 'WISO' ? '30 überwiegend gebundene Aufgaben, wie in der echten Prüfung.' : 'Mix aus gebundenen und offenen Aufgaben, ca. 100 Punkte, mit Selbstbewertung der Freitexte.'} Pool: ${poolN} Fragen.</div><button class="btn" data-act="sim" data-b="${b}">Simulation starten</button></div>`;
  }
  h += '<h2>Schnelle Runde</h2><div class="card stack"><div class="small muted">Zufällige Fragen ohne Freitext, Auswertung am Ende.</div>';
  h += '<div class="chips">' + [['ALL', 'Alle Bereiche'], ['NET', 'Netzwerke'], ['SYS', 'IT-Systeme'], ['SEC', 'Sicherheit'], ['WISO', 'WiSo']].map(([k, n]) => `<button class="chip ${(S.ui.qb || 'ALL') === k ? 'on' : ''}" data-act="set" data-k="qb" data-v="${k}">${n}</button>`).join('') + '</div>';
  h += '<div class="chips">' + [10, 20, 30].map((n) => `<button class="chip ${(S.ui.qn || 20) === n ? 'on' : ''}" data-act="set" data-k="qn" data-v="${n}">${n} Fragen</button>`).join('') + '</div>';
  h += '<button class="btn" data-act="quickexam">Schnelle Runde starten</button></div>';
  setMain(h);
}
function composeSim(b) {
  const pool = Q.filter((q) => q.b === b || (q.b === 'SEC' && b !== 'WISO'));
  if (b === 'WISO') return shuffle(pool.filter((q) => q.ty !== 'free')).slice(0, 30);
  const free = shuffle(pool.filter((q) => q.ty === 'free')).slice(0, 4);
  const rest = shuffle(pool.filter((q) => q.ty !== 'free'));
  const list = free.slice(); let total = free.reduce((s, q) => s + pts(q), 0);
  for (const q of rest) { if (total >= 100) break; list.push(q); total += pts(q); }
  return shuffle(list);
}
function startExam(list, name, minutes) {
  if (!list.length) { alert('Keine Fragen verfügbar.'); return; }
  run = { kind: 'exam', tab: 'exam', title: name, items: list.map(newItem), i: 0, view: 'q', closed: false, end: minutes ? Date.now() + minutes * 60000 : null, limit: minutes };
  go('exam');
}
function tickTimer() {
  clearInterval(tickInt);
  const upd = () => {
    if (!run || run.kind !== 'exam' || run.view === 'result' || !run.end) { clearInterval(tickInt); return; }
    const left = Math.max(0, Math.round((run.end - Date.now()) / 1000));
    const t = $('#tmr');
    if (t) { t.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; t.classList.toggle('low', left < 300); }
    if (left <= 0) { clearInterval(tickInt); submitExam(true); }
  };
  upd(); tickInt = setInterval(upd, 1000);
}
function drawNav() {
  $('#topright').innerHTML = `<span class="timer" id="tmr"></span>`;
  const items = run.items; const open = items.filter((i) => !answered(i)).length;
  let h = `<h2>Übersicht</h2><div class="card"><div class="nav">${items.map((it, i) => `<button class="${answered(it) ? 'done' : ''} ${it.flag ? 'flag' : ''}" data-act="goto" data-i="${i}">${i + 1}</button>`).join('')}</div><div class="small muted" style="margin-top:10px">Blau = beantwortet · orange Rand = markiert · ${open} unbeantwortet</div></div>`;
  h += `<div class="sticky stack"><button class="btn" data-act="submit">Prüfung abgeben</button><button class="btn ghost" data-act="goto" data-i="${run.i}">Zurück zur Frage</button></div>`;
  setMain(h); tickTimer();
}
function submitExam(auto) {
  if (!auto) {
    const open = run.items.filter((i) => !answered(i)).length;
    if (!confirm(open ? `${open} Frage(n) sind noch unbeantwortet. Trotzdem abgeben?` : 'Prüfung jetzt abgeben?')) return;
  }
  clearInterval(tickInt);
  run.view = 'result'; run.submitted = Date.now();
  for (const it of run.items) { it.checked = true; if (it.q.ty !== 'free') { it.recorded = true; record(it.q, grade(it) === 1); } }
  run.histRef = { name: run.title, d: Date.now(), pct: 0, note: 6 };
  S.hist.unshift(run.histRef); S.hist = S.hist.slice(0, 30);
  updateHist(); drawResult();
}
function totals() {
  let got = 0, max = 0;
  for (const it of run.items) { const m = pts(it.q); max += m; got += grade(it) * m; }
  const p = max ? Math.round((got / max) * 1000) / 10 : 0;
  return { got: Math.round(got * 10) / 10, max, p, note: noteOf(p) };
}
function updateHist() { const t = totals(); if (run.histRef) { run.histRef.pct = Math.round(t.p); run.histRef.note = t.note; save(); } }
function summaryHTML() {
  const t = totals();
  return `<div class="big">${t.got} / ${t.max} <span class="muted" style="font-size:18px;font-weight:600">Punkte</span></div><div style="margin:4px 0 8px"><b>${t.p} %</b> · <span class="pill ${t.note <= 4 ? 'ok' : 'bad'}">Note ${t.note} (${NOTE_TXT[t.note]})</span></div>`;
}
function drawResult() {
  $('#topright').innerHTML = '';
  const byT = {};
  for (const it of run.items) { const k = it.q.t; byT[k] = byT[k] || { g: 0, m: 0 }; const m = pts(it.q); byT[k].m += m; byT[k].g += grade(it) * m; }
  let h = `<div class="card" id="sumcard">${summaryHTML()}<div class="small muted">${esc(run.title)}${run.items.some((i) => i.q.ty === 'free') ? ' · Freitext-Aufgaben unten selbst bewerten, die Note aktualisiert sich dabei.' : ''}</div></div>`;
  h += '<h3>Nach Thema</h3><div class="card" id="bytopic">' + topicBreakdown(byT) + '</div>';
  h += '<h3>Alle Aufgaben</h3>';
  run.items.forEach((it, i) => {
    const g = grade(it); const m = pts(it.q);
    h += `<details ${it.q.ty === 'free' ? 'open' : ''}><summary>${i + 1}. ${esc(it.q.q.slice(0, 70))}${it.q.q.length > 70 ? '…' : ''} <span class="pill ${g === 1 ? 'ok' : g > 0 ? '' : 'bad'}" data-pill="${i}">${Math.round(g * m * 10) / 10}/${m}</span></summary>${bodyHTML(it, { locked: true, reveal: true, tickLocked: false })}${it.q.ty !== 'free' || it.q.e ? '<div class="expl">' + fmt(it.q.e) + '</div>' : ''}</details>`;
  });
  h += '<div class="sticky"><button class="btn sec" data-act="closerun">Fertig</button></div>';
  setMain(h);
}
function topicBreakdown(byT) {
  return Object.keys(byT).map((k) => `<div style="margin:6px 0"><div class="row between small"><span>${esc(TOPICS[k].n)}</span><span class="muted">${Math.round(byT[k].g * 10) / 10}/${byT[k].m}</span></div><div class="bar ${pct(byT[k].g, byT[k].m) >= 50 ? 'ok' : ''}"><i style="width:${pct(byT[k].g, byT[k].m)}%"></i></div></div>`).join('');
}

/* ---------- Karteikarten ---------- */
let deck = null;
const cardId = (c) => c.cat + '|' + c.f;
function viewCards() {
  deck = null;
  const cats = [...new Set(CARDS.map((c) => c.cat))];
  let h = '<div class="small muted" style="margin:0 2px">Karte antippen zum Umdrehen. „Gewusst“ schiebt die Karte nach hinten, „Nochmal“ kommt bald wieder.</div>';
  h += `<button class="btn" data-act="deck" data-c="ALL" style="margin-top:10px">Alle gemischt (${CARDS.length})</button>`;
  for (const c of cats) {
    const l = CARDS.filter((x) => x.cat === c); const k = l.filter((x) => (S.cs[cardId(x)] || 0) >= 2).length;
    h += `<button class="topic" data-act="deck" data-c="${esc(c)}"><div class="row between"><div class="t1">${esc(c)}</div><span class="pill">${l.length}</span></div><div class="t2">${k} sicher gewusst</div><div class="bar ok"><i style="width:${pct(k, l.length)}%"></i></div></button>`;
  }
  setMain(h);
}
function startDeck(cat) {
  let l = CARDS.filter((c) => cat === 'ALL' || c.cat === cat);
  const open = l.filter((c) => (S.cs[cardId(c)] || 0) < 2);
  l = shuffle(open.length ? open : l);
  deck = { list: l, i: 0, flip: false, cat, known: 0 };
  drawDeck();
}
function drawDeck() {
  $('#topright').innerHTML = `<button class="btn sm ghost" data-act="enddeck">Beenden</button>`;
  if (deck.i >= deck.list.length) {
    $('#topright').innerHTML = '';
    setMain(`<div class="card" style="text-align:center"><div class="big">${deck.known} / ${deck.list.length}</div><div class="muted">gewusst in dieser Runde</div></div><button class="btn" data-act="deck" data-c="${esc(deck.cat)}">Nochmal (offene Karten)</button><div style="height:10px"></div><button class="btn sec" data-act="enddeck">Zurück</button>`);
    return;
  }
  const c = deck.list[deck.i];
  let h = `<div class="qhead"><span>Karte ${deck.i + 1} von ${deck.list.length} · ${esc(c.cat)}</span></div><div class="flash"><div class="face ${deck.flip ? 'back' : ''}" data-act="flip"><div>${deck.flip ? '<div class="lbl">Antwort</div>' + fmt(c.b) : '<div class="lbl">Frage</div>' + fmt(c.f)}</div></div></div>`;
  h += '<div class="sticky stack">' + (deck.flip ? '<div class="grid2"><button class="btn bad" data-act="cardno">Nochmal</button><button class="btn" data-act="cardyes">Gewusst</button></div>' : '<button class="btn sec" data-act="flip">Umdrehen</button>') + '</div>';
  setMain(h);
}

/* ---------- Tools ---------- */
function viewTools() {
  let h = '<div class="small muted" style="margin:0 2px">Rechnen und Nachschlagen für die Prüfung.</div>';
  const tile = (a, t, d) => `<button class="topic" data-act="${a}"><div class="t1">${t}</div><div class="t2" style="margin:2px 0 0">${d}</div></button>`;
  h += tile('t-sub', '🧮 Subnetting-Trainer', `Zufällige Aufgaben mit Lösungsweg · ${S.sub.n ? S.sub.c + ' von ' + S.sub.n + ' richtig' : 'noch nicht geübt'}`);
  h += tile('t-v6', '🔢 IPv6-Trainer', 'Kürzen, erweitern, Adresstypen, Präfixe');
  h += '<h2>Spickzettel</h2>';
  SPICKER.forEach((s, i) => { h += tile('spick', esc(s.t), esc(s.d || '')).replace('data-act="spick"', `data-act="spick" data-i="${i}"`); });
  setMain(h);
}
function drawSpicker(i) {
  const s = SPICKER[i];
  $('#topright').innerHTML = `<button class="btn sm ghost" data-act="tools">Zurück</button>`;
  setMain(`<h2>${esc(s.t)}</h2><div class="card">${s.h}</div>`);
}

/* IPv4-Hilfen */
const ip2n = (s) => s.split('.').reduce((a, b) => a * 256 + (+b), 0);
const n2ip = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
const maskN = (p) => (p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0);
const bin8 = (x) => x.toString(2).padStart(8, '0');
const binIp = (n) => [24, 16, 8, 0].map((s) => bin8((n >>> s) & 255)).join('.');
function randIp() {
  const t = rnd(0, 2);
  if (t === 0) return `192.168.${rnd(0, 255)}.${rnd(1, 254)}`;
  if (t === 1) return `10.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(1, 254)}`;
  return `172.${rnd(16, 31)}.${rnd(0, 255)}.${rnd(1, 254)}`;
}
/* IPv6-Hilfen */
function parse6(s) {
  s = String(s).trim().toLowerCase(); if (!s || !/^[0-9a-f:]+$/.test(s)) return null;
  const parts = s.split('::'); if (parts.length > 2) return null;
  const head = parts[0] ? parts[0].split(':') : []; const tail = parts.length === 2 && parts[1] ? parts[1].split(':') : [];
  if (parts.length === 1 && head.length !== 8) return null;
  if (parts.length === 2 && head.length + tail.length > 7) return null;
  const mid = parts.length === 2 ? Array(8 - head.length - tail.length).fill('0') : [];
  const g = [...head, ...mid, ...tail]; if (g.length !== 8) return null;
  const out = []; for (const x of g) { if (!/^[0-9a-f]{1,4}$/.test(x)) return null; out.push(parseInt(x, 16)); }
  return out;
}
const full6 = (a) => a.map((x) => x.toString(16).padStart(4, '0')).join(':');
function short6(a) {
  let best = -1, bl = 0, cs = -1, cl = 0;
  for (let i = 0; i < 8; i++) { if (a[i] === 0) { if (cs < 0) { cs = i; cl = 1; } else cl++; if (cl > bl) { bl = cl; best = cs; } } else { cs = -1; cl = 0; } }
  const h = a.map((x) => x.toString(16));
  if (bl < 2) return h.join(':');
  return h.slice(0, best).join(':') + '::' + h.slice(best + bl).join(':');
}

/* Aufgabengeneratoren: { prompt, fields:[{label,type,ans,opts}], sol } */
const GEN = {
  sub: {
    net() {
      let p; do { p = rnd(17, 30); } while (p === 24);
      const ip = randIp(); const m = maskN(p); const n = ip2n(ip); const net = (n & m) >>> 0; const bc = (net | (~m >>> 0)) >>> 0;
      const oct = Math.ceil(p / 8); const mo = (m >>> (32 - oct * 8)) & 255; const blk = 256 - mo;
      const val = (n >>> (32 - oct * 8)) & 255;
      return { prompt: `Gegeben ist der Host <code>${ip}/${p}</code>. Bestimmen Sie die Netzdaten.`,
        fields: [{ label: 'Netzadresse', type: 'text', ans: [n2ip(net)] }, { label: 'Broadcast-Adresse', type: 'text', ans: [n2ip(bc)] }, { label: 'Erste nutzbare Hostadresse', type: 'text', ans: [n2ip(net + 1)] }, { label: 'Letzte nutzbare Hostadresse', type: 'text', ans: [n2ip(bc - 1)] }, { label: 'Anzahl nutzbarer Hosts', type: 'num', ans: [Math.pow(2, 32 - p) - 2] }],
        sol: `<b>Lösungsweg</b><br>1. Maske /${p} = <code>${n2ip(m)}</code> (${32 - p} Hostbits).<br>2. Interessantes Oktett ist das ${oct}. (Maske dort: ${mo}). Blockgröße = 256 − ${mo} = <b>${blk}</b>.<br>3. Wert im ${oct}. Oktett: ${val}. Größtes Vielfaches von ${blk} kleiner oder gleich ${val}: <b>${Math.floor(val / blk) * blk}</b> → Netzadresse <code>${n2ip(net)}</code>.<br>4. Broadcast = nächste Netzadresse − 1 = <code>${n2ip(bc)}</code>.<br>5. Hosts = 2<sup>${32 - p}</sup> − 2 = <b>${Math.pow(2, 32 - p) - 2}</b>.<br><span class="small muted">Binär: IP ${binIp(n)} · Maske ${binIp(m)}</span>` };
    },
    mask() {
      const p = rnd(9, 30);
      if (Math.random() < 0.5) return { prompt: `Wie lautet die Subnetzmaske zu <code>/${p}</code> in Dezimalschreibweise?`, fields: [{ label: 'Subnetzmaske', type: 'text', ans: [n2ip(maskN(p))] }], sol: `/${p} bedeutet ${p} Einsen von links: <code>${binIp(maskN(p))}</code> = <code>${n2ip(maskN(p))}</code>.` };
      return { prompt: `Wie lautet die CIDR-Schreibweise der Subnetzmaske <code>${n2ip(maskN(p))}</code>?`, fields: [{ label: 'Präfixlänge (z. B. 26)', type: 'num', ans: [p] }], sol: `Binär <code>${binIp(maskN(p))}</code>. Die Einsen zählen: <b>${p}</b> → /${p}.` };
    },
    hosts() {
      const N = pick([6, 10, 12, 25, 30, 50, 60, 100, 120, 200, 250, 500, 1000, 2000]);
      let h = 1; while (Math.pow(2, h) - 2 < N) h++; const p = 32 - h;
      return { prompt: `Für ein Subnetz werden mindestens <b>${N} Hostadressen</b> benötigt. Welches ist das kleinste passende Präfix?`,
        fields: [{ label: 'Präfixlänge (z. B. 26)', type: 'num', ans: [p] }, { label: 'Subnetzmaske', type: 'text', ans: [n2ip(maskN(p))] }],
        sol: `Gesucht: kleinste Hostbit-Zahl h mit 2<sup>h</sup> − 2 ≥ ${N}.<br>h = ${h - 1}: ${Math.pow(2, h - 1) - 2} (zu klein) · h = ${h}: ${Math.pow(2, h) - 2} ✓.<br>Präfix = 32 − ${h} = <b>/${p}</b>, Maske <code>${n2ip(maskN(p))}</code>.` };
    },
    split() {
      const base = pick([[24, `192.168.${rnd(0, 255)}.0`], [24, `10.${rnd(0, 255)}.${rnd(0, 255)}.0`], [16, `172.${rnd(16, 31)}.0.0`], [22, null]]);
      let bp = base[0], bip = base[1];
      if (!bip) { bp = 22; bip = `10.${rnd(0, 255)}.${pick([0, 4, 8, 12, 16, 20, 24, 28])}.0`; }
      const bits = pick([1, 2, 3, 4]); const k = 1 << bits; const np = bp + bits; const bn = ip2n(bip); const size = Math.pow(2, 32 - np);
      const m = rnd(2, k); const sn = bn + (m - 1) * size;
      return { prompt: `Das Netz <code>${bip}/${bp}</code> soll in <b>${k} gleich große Subnetze</b> geteilt werden.`,
        fields: [{ label: 'Neues Präfix', type: 'num', ans: [np] }, { label: `Netzadresse des ${m}. Subnetzes`, type: 'text', ans: [n2ip(sn)] }, { label: `Broadcast des ${m}. Subnetzes`, type: 'text', ans: [n2ip(sn + size - 1)] }],
        sol: `${k} Subnetze = 2<sup>${bits}</sup> → ${bits} Bit vom Hostteil ausleihen: ${bp} + ${bits} = <b>/${np}</b>.<br>Jedes Subnetz hat ${size} Adressen. Das ${m}. Subnetz beginnt bei Startadresse + ${(m - 1)} × ${size} = <code>${n2ip(sn)}</code>, Broadcast = <code>${n2ip(sn + size - 1)}</code>.` };
    },
    same() {
      let p; do { p = rnd(20, 29); } while (p === 24);
      const ipA = randIp(); const m = maskN(p); const net = (ip2n(ipA) & m) >>> 0; const size = Math.pow(2, 32 - p);
      const inside = Math.random() < 0.5; let b;
      if (inside) b = net + rnd(1, size - 2); else b = net + (Math.random() < 0.5 ? size + rnd(0, 3) : -rnd(1, 3));
      b = b >>> 0; const same = ((b & m) >>> 0) === net;
      return { prompt: `Liegt der Host <code>${n2ip(b)}</code> im Netz <code>${n2ip(net)}/${p}</code>?`, fields: [{ label: 'Antwort', type: 'sel', opts: ['ja', 'nein'], ans: [same ? 'ja' : 'nein'] }],
        sol: `Das Netz reicht von <code>${n2ip(net)}</code> bis <code>${n2ip(net + size - 1)}</code> (Broadcast). <code>${n2ip(b)}</code> liegt ${same ? '<b>innerhalb</b>' : '<b>außerhalb</b>'}.` };
    }
  },
  v6: {
    kuerzen() {
      const z = rnd(2, 4); const st = rnd(2, 8 - z);
      const a = [0x2001, 0x0db8, rnd(1, 0xffff), rnd(1, 0xffff), rnd(1, 0xffff), rnd(1, 0xffff), rnd(1, 0xffff), rnd(1, 0xffff)];
      for (let i = 0; i < z; i++) a[st + i] = 0;
      return { prompt: `Schreiben Sie die Adresse <code>${full6(a)}</code> in der <b>kürzesten zulässigen Form</b>.`, fields: [{ label: 'Gekürzte Adresse', type: 'ip6s', ans: [short6(a)] }],
        sol: `1. Führende Nullen jeder Gruppe weglassen.<br>2. Die längste Folge aufeinanderfolgender Null-Gruppen einmalig durch <code>::</code> ersetzen.<br>Ergebnis: <code>${short6(a)}</code>` };
    },
    erweitern() {
      const a = [0x2001, 0x0db8, rnd(1, 0xffff), 0, 0, 0, rnd(1, 0xff), rnd(1, 0xff)]; if (Math.random() < 0.5) { a[2] = 0; a[3] = 0; }
      return { prompt: `Schreiben Sie <code>${short6(a)}</code> vollständig aus (8 Gruppen mit je 4 Stellen).`, fields: [{ label: 'Volle Schreibweise', type: 'ip6', ans: [full6(a)] }],
        sol: `Das <code>::</code> steht für so viele Null-Gruppen, dass insgesamt 8 Gruppen entstehen. Jede Gruppe wird auf 4 Stellen aufgefüllt:<br><code>${full6(a)}</code>` };
    },
    subnetze() {
      const p = pick([48, 52, 56, 60]);
      return { prompt: `Ihr Provider weist Ihnen das Präfix <code>2001:db8:abcd::/${p}</code> zu. Wie viele <b>/64-Subnetze</b> können Sie daraus bilden?`, fields: [{ label: 'Anzahl /64-Subnetze', type: 'num', ans: [Math.pow(2, 64 - p)] }],
        sol: `Es stehen 64 − ${p} = ${64 - p} Bit für die Subnetz-ID zur Verfügung: 2<sup>${64 - p}</sup> = <b>${Math.pow(2, 64 - p)}</b>.` };
    },
    typ() {
      const T = [['Link-Local (fe80::/10)', () => `fe80::${rnd(1, 0xffff).toString(16)}:${rnd(1, 0xffff).toString(16)}:${rnd(1, 0xffff).toString(16)}:${rnd(1, 0xffff).toString(16)}`],
        ['Unique Local (fc00::/7)', () => `fd${rnd(16, 255).toString(16)}:${rnd(1, 0xffff).toString(16)}:${rnd(1, 0xffff).toString(16)}::${rnd(1, 0xff).toString(16)}`],
        ['Global Unicast (2000::/3)', () => `2a0${rnd(0, 9)}:${rnd(1, 0xffff).toString(16)}:${rnd(1, 0xffff).toString(16)}::${rnd(1, 0xff).toString(16)}`],
        ['Multicast (ff00::/8)', () => pick(['ff02::1', 'ff02::2', 'ff02::1:2', 'ff05::1:3'])],
        ['Loopback (::1/128)', () => '::1']];
      const t = pick(T); const addr = t[1]();
      return { prompt: `Um welchen Adresstyp handelt es sich bei <code>${addr}</code>?`, fields: [{ label: 'Adresstyp', type: 'sel', opts: T.map((x) => x[0]), ans: [t[0]] }],
        sol: `Entscheidend ist das Präfix: fe80 → Link-Local, fc/fd → Unique Local, 2/3 am Anfang → Global Unicast, ff → Multicast, ::1 → Loopback. Hier: <b>${esc(t[0])}</b>.` };
    }
  }
};
let task = null;
function viewTask(kind) {
  const defs = kind === 'sub' ? [['net', 'Netz berechnen'], ['mask', 'Maske ↔ CIDR'], ['hosts', 'Hosts → Präfix'], ['split', 'Netz teilen'], ['same', 'Gleiches Netz?']] : [['kuerzen', 'Kürzen'], ['erweitern', 'Erweitern'], ['subnetze', 'Subnetze'], ['typ', 'Adresstyp']];
  task = task && task.kind === kind ? task : { kind, mode: defs[0][0], cur: null, checked: false };
  task.defs = defs; if (!task.cur) task.cur = GEN[kind][task.mode]();
  drawTask();
}
function drawTask() {
  const t = task; $('#topright').innerHTML = `<button class="btn sm ghost" data-act="tools">Zurück</button>`;
  let h = `<h3>${t.kind === 'sub' ? 'Subnetting-Trainer' : 'IPv6-Trainer'}</h3><div class="chips">${t.defs.map(([k, n]) => `<button class="chip ${t.mode === k ? 'on' : ''}" data-act="tmode" data-m="${k}">${n}</button>`).join('')}</div>`;
  h += `<div class="card"><div class="qtext" style="font-weight:500">${t.cur.prompt}</div>`;
  t.cur.fields.forEach((f, i) => {
    let cls = 'field'; if (t.checked) cls += f.ok ? ' right' : ' wrong';
    const val = f.val == null ? '' : f.val;
    h += `<div class="${cls}"><label>${esc(f.label)}</label>`;
    if (f.type === 'sel') h += `<select data-in="tf" data-fi="${i}" ${t.checked ? 'disabled' : ''}><option value="">– wählen –</option>${f.opts.map((o) => `<option ${val === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    else h += `<input type="text" data-in="tf" data-fi="${i}" value="${esc(val)}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" ${t.checked ? 'disabled' : ''}>`;
    if (t.checked && !f.ok) h += `<div class="small" style="margin-top:4px">Richtig: <b>${esc(f.ans[0])}</b></div>`;
    h += '</div>';
  });
  h += '</div>';
  if (t.checked) h += `<div class="expl ${t.cur.fields.every((f) => f.ok) ? 'ok' : 'bad'}">${t.cur.sol}</div>`;
  h += `<div class="sticky stack">${t.checked ? '<button class="btn" data-act="tnext">Nächste Aufgabe</button>' : '<button class="btn" data-act="tcheck">Prüfen</button>'}</div>`;
  setMain(h, true);
}
function checkField(f) {
  const v = String(f.val || '').trim(); if (!v) return false;
  if (f.type === 'num') { const x = parseFloat(v.replace(',', '.').replace(/^\//, '')); return !isNaN(x) && x === Number(f.ans[0]); }
  if (f.type === 'ip6') { const a = parse6(v); return !!a && full6(a) === full6(parse6(f.ans[0])); }
  if (f.type === 'ip6s') return v.toLowerCase() === f.ans[0];
  return normCalc(v).replace(/^\//, '') === normCalc(f.ans[0]);
}

/* ---------- Ereignisse ---------- */
const ACT = {
  quick() { startPractice(shuffle(Q.filter((q) => q.ty !== 'free')).sort((a, b) => ((S.st[a.id] ? 1 : 0) - (S.st[b.id] ? 1 : 0))).slice(0, 10), 'Gemischt'); },
  wrongs() { startPractice(shuffle(Q.filter((q) => S.st[q.id] && S.st[q.id].l === 0)).slice(0, 40), 'Falsche'); },
  bms() { startPractice(shuffle(Q.filter((q) => S.bm[q.id])), 'Gemerkte'); },
  set(d) { const v = d.v; S.ui[d.k] = ['count', 'qn'].includes(d.k) ? Number(v) : v; save(); tab === 'exam' ? viewExam() : viewPractice(); },
  bereich(d) { startPractice(buildList(Q.filter((q) => q.b === d.b)), BEREICHE[d.b].n); },
  topic(d) { tab !== 'practice' && go('practice'); startPractice(buildList(Q.filter((q) => q.t === d.t)), TOPICS[d.t].n); },
  opt(d) {
    if (!run) return; const it = run.items[run.i]; if (it.checked && run.kind === 'practice') return; const oi = +d.oi;
    if (it.q.ty === 'mc') it.ans = oi; else { const k = it.ans.indexOf(oi); if (k >= 0) it.ans.splice(k, 1); else it.ans.push(oi); }
    drawRun();
  },
  check() { const it = run.items[run.i]; it.checked = true; if (it.q.ty !== 'free') finishItemPractice(it); drawRun(); },
  skip() { const it = run.items[run.i]; it.checked = true; it.skipped = true; if (it.q.ty !== 'free') finishItemPractice(it); drawRun(); },
  next() {
    const it = run.items[run.i];
    if (run.kind === 'practice') { if (it.checked) finishItemPractice(it); if (run.i + 1 >= run.items.length) { run.view = 'summary'; return drawRun(); } }
    run.i = Math.min(run.i + 1, run.items.length - 1); drawRun();
  },
  prev() { run.i = Math.max(0, run.i - 1); drawRun(); },
  flag() { const it = run.items[run.i]; it.flag = !it.flag; drawRun(); },
  nav() { run.view = 'nav'; drawRun(); },
  goto(d) { run.i = +d.i; run.view = 'q'; drawRun(); },
  submit() { submitExam(false); },
  bm() { const q = run.items[run.i].q; if (S.bm[q.id]) delete S.bm[q.id]; else S.bm[q.id] = 1; save(); drawRun(); },
  endrun() { run.items.forEach((it) => { if (it.checked) finishItemPractice(it); }); run.view = 'summary'; drawRun(); },
  closerun() { clearInterval(tickInt); const t = run.tab; run = null; go(t); },
  repeatbad() { const bad = run.items.filter((i) => i.checked && !(i.q.ty === 'free' ? grade(i) >= 0.7 : grade(i) === 1)).map((i) => i.q); startPractice(bad, 'Wiederholung'); },
  sim(d) { startExam(composeSim(d.b), 'AP2-Simulation ' + BEREICHE[d.b].n, BEREICHE[d.b].min); },
  quickexam() {
    const b = S.ui.qb || 'ALL'; const n = S.ui.qn || 20;
    const pool = Q.filter((q) => q.ty !== 'free' && (b === 'ALL' || q.b === b));
    startExam(shuffle(pool).slice(0, n), 'Schnelle Runde (' + (b === 'ALL' ? 'alle' : BEREICHE[b].n) + ')', null);
  },
  deck(d) { startDeck(d.c); },
  flip() { deck.flip = !deck.flip; drawDeck(); },
  cardyes() { const c = deck.list[deck.i]; const id = cardId(c); S.cs[id] = Math.min(3, (S.cs[id] || 0) + 1); deck.known++; save(); deck.i++; deck.flip = false; drawDeck(); },
  cardno() { const c = deck.list[deck.i]; S.cs[cardId(c)] = 0; save(); deck.list.splice(Math.min(deck.list.length, deck.i + 4), 0, c); deck.i++; deck.flip = false; drawDeck(); },
  enddeck() { deck = null; viewCards(); $('#topright').innerHTML = ''; },
  'tools'() { task = task; viewTools(); $('#topright').innerHTML = ''; },
  't-sub'() { task = null; viewTask('sub'); },
  't-v6'() { task = null; viewTask('v6'); },
  tmode(d) { task.mode = d.m; task.cur = GEN[task.kind][d.m](); task.checked = false; drawTask(); },
  tcheck() {
    let all = true; task.cur.fields.forEach((f) => { f.ok = checkField(f); if (!f.ok) all = false; });
    task.checked = true; if (task.kind === 'sub') { S.sub.n++; if (all) S.sub.c++; save(); } drawTask();
  },
  tnext() { task.cur = GEN[task.kind][task.mode](); task.checked = false; drawTask(); },
  spick(d) { drawSpicker(+d.i); },
  exp() { const t = $('#bk'); t.value = JSON.stringify({ v: 1, st: S.st, bm: S.bm, hist: S.hist, cs: S.cs, sub: S.sub }); t.select(); try { navigator.clipboard.writeText(t.value); } catch (e) { /* manuell kopieren */ } },
  expfile() {
    const blob = new Blob([JSON.stringify({ v: 1, st: S.st, bm: S.bm, hist: S.hist, cs: S.cs, sub: S.sub })], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'fisi-lernapp-sicherung.json'; document.body.appendChild(a); a.click(); a.remove();
  },
  imp() { doImport($('#bk').value); },
  impfile() { $('#fileimp').click(); },
  reset() { if (confirm('Wirklich den gesamten Lernfortschritt löschen?')) { S = {}; try { localStorage.removeItem(KEY); } catch (e) { /* egal */ } load(); viewHome(); } }
};
function doImport(txt) {
  try {
    const o = JSON.parse(txt); if (!o || typeof o.st !== 'object') throw new Error('Format');
    if (!confirm('Aktuellen Fortschritt mit der Sicherung überschreiben?')) return;
    S.st = o.st || {}; S.bm = o.bm || {}; S.hist = o.hist || []; S.cs = o.cs || {}; S.sub = o.sub || { n: 0, c: 0 }; save(); viewHome(); alert('Sicherung eingelesen.');
  } catch (e) { alert('Das war keine gültige Sicherung.'); }
}
main.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const f = ACT[b.dataset.act]; if (f) f(b.dataset, b);
});
$('#topright').addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && ACT[b.dataset.act]) ACT[b.dataset.act](b.dataset, b); });
main.addEventListener('input', (e) => {
  const t = e.target; if (!run && !task) return; const k = t.dataset.in;
  if (k === 'calc') { run.items[run.i].ans = t.value; refreshMainBtn(); }
  else if (k === 'free') { run.items[run.i].txt = t.value; }
  else if (k === 'tf') { task.cur.fields[+t.dataset.fi].val = t.value; }
});
main.addEventListener('change', (e) => {
  const t = e.target; const k = t.dataset.in;
  if (t.id === 'fileimp') { const f = t.files[0]; if (f) { const r = new FileReader(); r.onload = () => doImport(r.result); r.readAsText(f); } return; }
  if (k === 'match') { run.items[run.i].ans[+t.dataset.mi] = +t.value; refreshMainBtn(); }
  else if (k === 'tf') { task.cur.fields[+t.dataset.fi].val = t.value; }
  else if (k === 'tick') {
    const idx = run.view === 'result' ? +(t.closest('details').querySelector('[data-pill]').dataset.pill) : run.i;
    const it = run.items[idx]; it.ticks[+t.dataset.ki] = t.checked;
    if (run.view === 'result') {
      $('#sumcard').innerHTML = summaryHTML() + '<div class="small muted">' + esc(run.title) + '</div>';
      const g = grade(it), m = pts(it.q); const pill = $(`[data-pill="${idx}"]`); pill.textContent = `${Math.round(g * m * 10) / 10}/${m}`;
      pill.className = 'pill ' + (g === 1 ? 'ok' : g > 0 ? '' : 'bad'); updateHist();
      const byT = {}; for (const x of run.items) { const kk = x.q.t; byT[kk] = byT[kk] || { g: 0, m: 0 }; const mm = pts(x.q); byT[kk].m += mm; byT[kk].g += grade(x) * mm; } $('#bytopic').innerHTML = topicBreakdown(byT);
    }
  }
});
$('#tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(b.dataset.tab); });

/* Freitext-Ergebnisse beim Verlassen der Prüfung in die Statistik übernehmen */
const _close = ACT.closerun;
ACT.closerun = () => { if (run && run.kind === 'exam') run.items.forEach((it) => { if (it.q.ty === 'free' && !it.recorded) { it.recorded = true; record(it.q, grade(it) >= 0.7); } }); _close(); };

/* Start */
load();
go('home');
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
window.__app = { ACT, Q, get S() { return S; }, parse6, short6, full6, GEN };
})();
