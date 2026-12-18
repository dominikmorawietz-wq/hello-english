{
const app = document.getElementById('app');
const $ = s => app.querySelector(s);
const $$ = s => [...app.querySelectorAll(s)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuffle(a).slice(0, n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Symbole ---------- */
const I = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  duel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path fill="#FFC83D" stroke="#E0A100" stroke-width="1.2" d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6L2.5 9.3l6.6-.8z"/></svg>',
  starOff: '<svg viewBox="0 0 24 24"><path fill="none" stroke="#c5cad6" stroke-width="1.6" d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6L2.5 9.3l6.6-.8z"/></svg>',
  speak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="8.5" y="3" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
  ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 9a5 5 0 0110 0c0 3-3 4-3 7a3 3 0 01-6 0"/><path d="M10 9a2 2 0 014 0"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z" fill="currentColor" fill-opacity=".25"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/></svg>',
  mask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="9" cy="10" r="6"/><circle cx="16" cy="14" r="6" fill="currentColor" fill-opacity=".25"/></svg>',
  bubble: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="14" r="6"/><circle cx="17" cy="7" r="4"/><circle cx="18" cy="17" r="2"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="5" width="9" height="13" rx="2"/><rect x="12" y="6" width="9" height="13" rx="2" fill="currentColor" fill-opacity=".25"/></svg>',
  bolt: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg>',
  blocks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="8" height="6" rx="1.5"/><rect x="13" y="4" width="8" height="6" rx="1.5" fill="currentColor" fill-opacity=".25"/><rect x="7" y="14" width="10" height="6" rx="1.5"/></svg>',
  run: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="15" cy="4.5" r="2" fill="currentColor"/><path d="M6 20l4-5 3 2 2-6 4 3M9 11l3-3 3 1"/></svg>',
  wing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 14c5-1 8-5 9-10 1 5 4 9 9 10-4 0-7 2-9 6-2-4-5-6-9-6z" fill="currentColor" fill-opacity=".25"/></svg>',
  redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg>',
  ball: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z" fill="currentColor"/><path d="M12 3v4M16 10l4.5-1.5M14.5 14.5l2.5 4M9.5 14.5l-2.5 4M8 10L3.5 8.5"/></svg>',
  abc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l3.5-10L10 17M4.3 13.5h4.4M13 7v10h3.5a2.5 2.5 0 000-5H13h3a2.5 2.5 0 000-5z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" fill-opacity=".25"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  q: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 9a3 3 0 115 2c-1 1-2 1.5-2 3"/><circle cx="12" cy="18" r=".6" fill="currentColor"/></svg>'
};

/* ---------- Kinder ---------- */
const KIDS = {
  jonah: { name: 'Jonah', pet: 'Flitz', img: 'img/flitz.webp', cheer: 'img/flitz-cheer.webp', think: 'img/flitz-think.webp', voice: 'rounded', rate: .85, goal: 15,
    hi: [["Hello, Jonah!", "Schön, dass du da bist!"], ["Let's play!", "Lass uns loslegen!"], ["You are super!", "Du bist super!"], ["Ready? Go!", "Bereit? Los geht's!"]] },
  marla: { name: 'Marla', pet: 'Paula', img: 'img/paula.webp', cheer: 'img/paula-cheer.webp', think: 'img/paula-think.webp', voice: 'airy', rate: .95, goal: 20,
    hi: [["Hi Marla! Ready to talk?", "Bereit für ein bisschen Englisch?"], ["Welcome back, Marla!", "Schön, dass du wieder da bist!"], ["Let's practise together!", "Lass uns zusammen üben!"], ["You're doing great!", "Du machst das richtig gut!"]] }
};
const VOICE = { flitz: 'rounded', paula: 'airy', npc: 'buttery', me: 'glassy' };
let kid = null;
const K = () => KIDS[kid];

/* ---------- Speicher (nur auf diesem Gerät) ---------- */
const pad = n => String(n).padStart(2, '0');
const dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dstr(new Date());
const yday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dstr(d); };
const fresh = () => ({ wallet: 0, total: 0, days: {}, streak: 0, last: '', wrong: {}, best: {} });
const db = {};
function load(k) {
  if (db[k]) return db[k];
  let s = null;
  try { s = JSON.parse(localStorage.getItem('hello-english-' + k)); } catch (e) {}
  db[k] = Object.assign(fresh(), s || {});
  return db[k];
}
function save() { try { localStorage.setItem('hello-english-' + kid, JSON.stringify(db[kid])); } catch (e) {} }
const S = () => load(kid);
function addStars(n) {
  if (!n) return;
  const s = S(), t = today();
  if (s.last !== t) { s.streak = s.last === yday() ? s.streak + 1 : 1; s.last = t; }
  s.wallet += n; s.total += n; s.days[t] = (s.days[t] || 0) + n;
  save();
  const w = document.getElementById('wal'); if (w) w.textContent = s.wallet;
}
const addWrong = en => { const s = S(); s.wrong[en] = (s.wrong[en] || 0) + 1; save(); };
const fixWrong = en => { const s = S(); if (s.wrong[en]) { s.wrong[en]--; if (s.wrong[en] <= 0) delete s.wrong[en]; save(); } };

/* ---------- Stimme und Mikrofon ---------- */
let T = null, D = null, SMP = null, cur = null, stopT = 0;
const cl = window.claude;
if (cl && cl.use) {
  cl.use('tts').then(x => { T = x; }).catch(() => {});
  cl.use('dictation').then(x => {
    D = x;
    if (D) {
      D.onPartial(({ text }) => cur && cur.partial(text));
      D.onFinal(({ text }) => cur && cur.final(text));
      D.onState(({ state, reason }) => cur && cur.state(state, reason));
    }
    $$('.mic').forEach(el => el._remount && el._remount());
  }).catch(() => {});
  cl.use('sample').then(x => { SMP = x; }).catch(() => {});
}
/* Ersatz: Spracherkennung des Browsers, falls Claudes Diktat hier fehlt */
const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
function nativeDict() {
  if (!SRC) return null;
  let r = null, stopping = false;
  const fire = (s, why) => cur && cur.state(s, why);
  return {
    native: true,
    start() {
      return new Promise((ok, no) => {
        try {
          r = new SRC(); r.lang = 'en-GB'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
          stopping = false; let started = false, err = '', got = false;
          const to = setTimeout(() => { if (!started) { try { r.abort(); } catch (e) {} no({ code: 'timeout' }); } }, 5000);
          r.onstart = () => { started = true; clearTimeout(to); fire('listening'); ok(); };
          r.onresult = e => {
            let part = '';
            for (let i = e.resultIndex; i < e.results.length; i++) {
              const t = e.results[i][0].transcript;
              got = true; if (e.results[i].isFinal) cur && cur.final(t); else part += t;
            }
            if (part && cur) cur.partial(part);
          };
          r.onerror = e => { const c = e.error; err = c; if (!started) { clearTimeout(to); } if (!started) no({ code: c === 'not-allowed' || c === 'service-not-allowed' ? 'not_granted' : c }); };
          r.onend = () => { if (started) fire('idle', err ? 'err:' + err : got ? 'ended' : 'nothing'); };
          r.start();
        } catch (e) { no(e); }
      });
    },
    stop() { stopping = true; try { r && r.stop(); } catch (e) {} return Promise.resolve(); }
  };
}
let ND = nativeDict(), noNative = false, nativeFails = 0;
try { noNative = localStorage.getItem('hello-english-nomic') === '1'; } catch (e) {}
function giveUpNative() { noNative = true; try { localStorage.setItem('hello-english-nomic', '1'); } catch (e) {} }
const APP_URL = 'https://claude.ai/artifact/13gVBK7W82jY9thNC7UvPk';
const IS_ANDROID = /Android/i.test(navigator.userAgent);
const IN_CLAUDE = !!(cl && cl.use);
const HOME_URL = IN_CLAUDE ? APP_URL : location.href.split('#')[0];
const CHROME_URL = IS_ANDROID ? 'intent://' + HOME_URL.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(HOME_URL) + ';end' : HOME_URL;
let lastSay = { t: '', at: 0 };
function ssSay(text, rate) {
  return new Promise(res => {
    const ss = window.speechSynthesis;
    if (!ss || !window.SpeechSynthesisUtterance) return res();
    try {
      ss.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB'; u.rate = rate;
      const vs = ss.getVoices();
      const v = vs.find(v => /en[-_]GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang));
      if (v) u.voice = v;
      u.onend = u.onerror = () => res();
      ss.speak(u);
      setTimeout(res, 1500 + text.length * 110);
    } catch (e) { res(); }
  });
}
function say(text, who) {
  who = who || (kid === 'jonah' ? 'flitz' : 'paula');
  let rate = K() ? K().rate : .9;
  const now = Date.now();
  if (lastSay.t === text && now - lastSay.at < 6000) rate = .68; // zweimal tippen = langsamer
  lastSay = { t: text, at: now };
  if (T) return T.speak(text, { voice: VOICE[who] || 'airy', language: 'en', rate }).catch(e => {
    if (e && e.code === 'not_granted') { T = null; return ssSay(text, rate); }
  });
  return ssSay(text, rate);
}
async function sayLines(lines, onLine) { // lines: [{text, voice}]
  const rate = K() ? K().rate : .9;
  if (T) {
    const off = T.onLine ? T.onLine(({ line }) => onLine && onLine(line)) : null;
    try { await T.speak(lines.map(l => ({ text: l.text, voice: l.voice, language: 'en' })), { rate }); }
    catch (e) { if (e && e.code === 'not_granted') T = null; }
    if (typeof off === 'function') off();
    onLine && onLine(-1);
    return;
  }
  for (let i = 0; i < lines.length; i++) {
    if (stopFlag) break;
    onLine && onLine(i);
    await ssSay(lines[i].text, rate);
  }
  onLine && onLine(-1);
}
let stopFlag = false;
function hush() {
  stopFlag = true; setTimeout(() => stopFlag = false, 50);
  try { T && T.stop(); } catch (e) {}
  try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
  try { D && cur && D.stop().catch(() => {}); } catch (e) {}
  cur = null;
}

/* ---------- Sprechen prüfen ---------- */
const NUMW = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const EXP = { "i'm": 'i am', "it's": 'it is', "don't": 'do not', "what's": 'what is', "that's": 'that is', "i'd": 'i would', "i'll": 'i will', "haven't": 'have not', "isn't": 'is not', "there's": 'there is', "where's": 'where is', "she's": 'she is', "he's": 'he is', "doesn't": 'does not', "i've": 'i have', "we're": 'we are', "you're": 'you are', "let's": 'let us', "can't": 'can not', cannot: 'can not', "here's": 'here is' };
const ALIAS = { mom: 'mum', gray: 'grey', color: 'colour', favorite: 'favourite', tshirt: 't shirt', okay: 'ok' };
function norm(s) {
  return String(s).toLowerCase().replace(/[’`´]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean)
    .map(w => EXP[w] || ALIAS[w] || (/^\d+$/.test(w) && NUMW[+w]) || w.replace(/'/g, '')).join(' ').split(' ').filter(Boolean);
}
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
function match(said, target) {
  const tw = norm(target), sw = norm(said);
  const marks = tw.map(w => sw.some(x => x === w || (w.length > 3 && lev(x, w) <= Math.floor(w.length / 4))));
  const ratio = tw.length ? marks.filter(Boolean).length / tw.length : 0;
  return { ratio, ok: ratio >= .75, marks, words: target.split(/\s+/) };
}
function marksHTML(target, said) {
  const tw = target.split(/\s+/), sw = norm(said);
  return tw.map(w => { const n = norm(w); const hit = n.every(p => sw.some(x => x === p || (p.length > 3 && lev(x, p) <= Math.floor(p.length / 4)))); return `<span class="${hit ? 'y' : 'n'}">${esc(w)}</span>`; }).join(' ');
}

/* Mikrofon-Baustein: el = Container, onText(text) liefert Gesprochenes oder Getipptes */
function mountMic(el, onText, opts = {}) {
  el.classList.add('mic');
  el._remount = () => mountMic(el, onText, opts);
  const M = D || (!noNative && ND) || null;
  const typeOnly = !M;
  const showChrome = IN_CLAUDE || !SRC;
  el.innerHTML = (typeOnly ? `${opts.why ? `<p class="why center" style="margin:0 0 8px">${esc(opts.why)}</p>` : ''}${showChrome ? `<div class="chromebox"><p style="margin:0 0 8px"><b>Zum Sprechen:</b> Öffne die App in Chrome.</p>
      <a class="btn" href="${CHROME_URL}" target="_blank" rel="noopener">${I.mic} In Chrome öffnen</a>
      <p class="small mut" style="margin:8px 0 0">Beim ersten Mal das Mikrofon erlauben.</p></div>` : ''}
      <details class="kbhint"><summary>Oder hier tippen bzw. Tastatur-Mikrofon</summary><ol><li>Stell die Tastatur auf <b>Englisch</b> (sonst versteht sie Deutsch).</li><li>Tippe unten ins Feld und drück das Mikrofon <span aria-hidden="true">🎤</span> der Tastatur.</li><li>Sprich, dann <b>OK</b>.</li></ol>${ND ? '<button class="link small retry">Mikrofon dieser App nochmal testen</button>' : ''}</details>` :
    `<button class="micb" aria-label="Sprechen">${I.mic}</button><div class="live">Tippe aufs Mikrofon und sprich!</div>`) +
    `<div class="typed ${typeOnly ? '' : 'hide'}"><input enterkeyhint="done" autocomplete="off" autocapitalize="off" placeholder="${typeOnly ? 'Hier tippen oder 🎤 auf der Tastatur' : (opts.ph || 'Hier tippen…')}"><button class="btn" aria-label="Prüfen">OK</button></div>` +
    (!typeOnly ? '<button class="link small tt">lieber tippen</button>' : '') +
    (opts.selfCheck ? '<button class="btn ghost sc">Ich hab\'s laut gesagt</button>' : '');
  const inp = el.querySelector('input'), ok = el.querySelector('.typed .btn');
  const sendTyped = () => { const v = inp.value.trim(); if (v) { onText(v, 'typed'); inp.value = ''; } };
  ok.onclick = sendTyped;
  inp.onkeydown = e => { if (e.key === 'Enter') sendTyped(); };
  const tt = el.querySelector('.tt'); if (tt) tt.onclick = () => { el.querySelector('.typed').classList.remove('hide'); tt.remove(); inp.focus(); };
  const sc = el.querySelector('.sc'); if (sc) sc.onclick = () => onText(null, 'self');
  const rt = el.querySelector('.retry'); if (rt) rt.onclick = () => { noNative = false; nativeFails = 0; opts.why = ''; try { localStorage.removeItem('hello-english-nomic'); } catch (e) {} mountMic(el, onText, opts); };
  const b = el.querySelector('.micb');
  if (!b) return;
  const live = el.querySelector('.live');
  let listening = false, heard = '';
  b.onclick = () => {
    if (listening) { M.stop().catch(() => {}); return; }
    heard = '';
    try { T && T.stop(); window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
    cur = {
      partial: t => { live.textContent = (heard + ' ' + t).trim(); },
      final: t => { heard = (heard + ' ' + t).trim(); live.textContent = heard; clearTimeout(stopT); stopT = setTimeout(() => M.stop().catch(() => {}), 1300); },
      state: (s, r) => {
        listening = s === 'listening'; b.classList.toggle('on', listening);
        if (listening) live.textContent = 'Ich höre zu …';
        if (s === 'idle') {
          clearTimeout(stopT); cur = null;
          if (heard) { if (M.native) { nativeFails = 0; try { localStorage.removeItem('hello-english-nomic'); } catch (e) {} } onText(heard, 'voice'); return; }
          if (M.native) {
            nativeFails++;
            const fatal = /not-allowed|service-not-allowed|audio-capture|network|language-not-supported/.test(r || '');
            if (fatal || nativeFails >= 2) { giveUpNative(); opts.why = IN_CLAUDE ? 'Das Mikrofon funktioniert in dieser App leider nicht.' : 'Das Mikrofon hat nicht geklappt. Hast du es erlaubt? Du kannst es unten nochmal testen.'; mountMic(el, onText, opts); return; }
          }
          if (r !== 'hidden') live.textContent = 'Ich habe nichts gehört. Tippe nochmal aufs Mikrofon und sprich laut.';
        }
      }
    };
    M.start().catch(e => {
      const c = e && (e.code || e.message);
      if (c === 'not_granted') { if (M.native) noNative = true; else D = null; cur = null; mountMic(el, onText, opts); }
      else { live.textContent = 'Das Mikrofon geht gerade nicht. Du kannst tippen.'; el.querySelector('.typed').classList.remove('hide'); }
    });
  };
}

/* ---------- Töne & Konfetti ---------- */
let AC = null;
function tone(fs, dur = .12) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime;
    fs.forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t + i * dur); g.gain.exponentialRampToValueAtTime(.22, t + i * dur + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * dur + dur);
      o.connect(g).connect(AC.destination); o.start(t + i * dur); o.stop(t + i * dur + dur + .03);
    });
  } catch (e) {}
}
let moodT = 0;
function mood(m) { // Lerntier jubelt oder denkt nach, dann wieder normal
  if (!K()) return;
  const ims = $$('.coach img, .hero img');
  if (!ims.length) return;
  ims.forEach(im => im.src = m === 'ok' ? K().cheer : m === 'no' ? K().think : K().img);
  clearTimeout(moodT);
  if (m) moodT = setTimeout(() => mood(''), 1800);
}
const good = () => { tone([660, 880]); mood('ok'); }, bad = () => { tone([300, 220], .15); mood('no'); }, win = () => tone([523, 659, 784, 1046], .13);
for (const k in KIDS) for (const f of ['cheer', 'think']) { const im = new Image(); im.src = KIDS[k][f]; }
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cs = ['#FFC83D', '#E8718D', '#2E6FB7', '#D9661A', '#1f9d55'];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('i'); c.className = 'conf';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = cs[i % 5]; c.style.animationDelay = Math.random() * .6 + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 3200);
  }
}

/* ---------- Bilder für Wörter ---------- */
function pic(it) {
  if (!it) return '';
  if (it.c) return `<span class="pic col" style="background:${it.c}" role="img" aria-label="${esc(it.en)}"></span>`;
  if (it.n) return `<span class="pic num">${it.n}</span>`;
  return `<span class="pic" role="img" aria-label="${esc(it.en)}">${it.e}</span>`;
}

const HAS = new Set(['town','classroom','cafe','school','shop','station','pet','castle','handball-marla','garde','football','handball-jonah','birthday','zoo','beach']);
const scene = (k, alt) => k && HAS.has(k) ? `<img class="scene" src="img/scene-${k}.webp" alt="${esc(alt || '')}" onerror="this.remove()">` : '';
const thumb = (k, ic) => k && HAS.has(k) ? `<img class="th" src="img/scene-${k}.webp" alt="" onerror="this.outerHTML='<span class=ic>'+'\u2605'+'</span>'">` : `<span class="ic">${ic}</span>`;

/* ---------- Navigation ---------- */
let loopStop = null, screen = 'home';
function go(fn, ...a) {
  hush();
  if (loopStop) { loopStop(); loopStop = null; }
  screen = fn.name;
  fn(...a);
  window.scrollTo(0, 0);
}
function bar(title, backTo) {
  return `<header class="bar"><button class="ib" id="back" aria-label="Zurück">${I.back}</button><h2>${esc(title)}</h2><span class="wal" aria-label="Sterne">${I.star}<b id="wal">${S().wallet}</b></span></header>`;
}
function bindBar(backTo) { $('#back').onclick = () => backTo ? backTo() : go(hub); }
function coach(en, de) {
  return `<div class="coach"><img src="${K().img}" alt="${K().pet}"><div class="say"><span class="en">${esc(en)}</span>${de ? esc(de) : ''}</div></div>`;
}
function dots(n, i, res) { return `<div class="dots">${Array.from({ length: n }, (_, k) => `<i class="${res[k] === true ? 'ok' : res[k] === false ? 'no' : k === i ? 'now' : ''}"></i>`).join('')}</div>`; }

function finish(title, got, max, again, g) {
  win(); confetti();
  if (g) g.end();
  const n = max ? Math.max(1, Math.round(3 * got / max)) : 3;
  const head = g && g.head ? g.head : g && g.dead() ? 'Keine Herzen mehr!' : n === 3 ? 'Super gemacht!' : n === 2 ? 'Gut gemacht!' : 'Weiter so!';
  app.innerHTML = bar(title) + `<main class="wrap done"><img src="${n >= 2 ? K().cheer : K().img}" alt="${K().pet} freut sich"><h2>${esc(head)}</h2>
    <div class="starsrow">${[0, 1, 2].map(i => i < n ? I.star : I.starOff).join('')}</div>
    ${g ? `<p class="bigscore"><b>${g.score}</b> Punkte</p>${g.record ? '<div class="newrec">Neuer Rekord!</div>' : `<p class="mut" style="margin:0">Rekord: ${S().best[g.key] || 0}</p>`}` : ''}
    <p class="lead">${max ? `${got} von ${max} richtig.` : ''} Du hast <b>${S().wallet}</b> Sterne zum Spielen.</p>
    <div class="row" style="justify-content:center"><button class="btn" id="again">${I.redo} Nochmal</button><button class="btn ghost" id="home">Zur Übersicht</button></div></main>`;
  bindBar();
  $('#again').onclick = () => go(again);
  $('#home').onclick = () => go(hub);
  say(g && g.record ? 'New record! Fantastic!' : n === 3 ? 'Fantastic! Well done!' : n === 2 ? 'Well done!' : 'Good job! Keep going!');
}

/* ---------- Spielgefühl: Herzen, Punkte, Combo, Rekord ---------- */
const hud = lives => `<div class="hud">${lives ? '<span class="hearts" id="hh" aria-label="Herzen"></span>' : ''}<span class="hsc"><b id="hs">0</b> Punkte</span><span class="hcb" id="hc"></span><span class="hbest">Rekord <b id="hb">0</b></span></div>`;
function arcade(key, lives = 0) {
  const g = { key, score: 0, combo: 0, lives, max: lives, ok: 0, best: S().best[key] || 0, record: false, head: '' };
  g.mult = () => g.combo >= 8 ? 3 : g.combo >= 3 ? 2 : 1;
  g.dead = () => g.max > 0 && g.lives <= 0;
  g.draw = () => {
    const h = $('#hh');
    if (h) {
      if (h.children.length !== g.max) h.innerHTML = Array.from({ length: g.max }, () => '<i>\u2665</i>').join('');
      [...h.children].forEach((x, k) => x.classList.toggle('off', k >= g.lives));
    }
    const s = $('#hs'); if (s) s.textContent = g.score;
    const c = $('#hc'); if (c) { c.textContent = g.mult() > 1 ? `Combo x${g.mult()}` : ''; c.classList.toggle('hot', g.mult() > 1); }
    const b = $('#hb'); if (b) b.textContent = Math.max(g.best, g.score);
  };
  g.hit = (el, base = 10) => {
    g.combo++; g.ok++;
    const p = base * g.mult(); g.score += p;
    floatAt(el, '+' + p); bumpEl($('#hs'));
    if (g.combo === 3 || g.combo === 8) { setTimeout(() => floatAt(el, g.combo >= 8 ? 'Combo x3!' : 'Combo x2!', 'xl'), 250); tone([784, 988, 1319], .07); }
    g.draw(); return p;
  };
  g.miss = () => {
    g.combo = 0;
    if (g.max) g.lives = Math.max(0, g.lives - 1);
    shakeEl($('main')); g.draw();
    return g.dead();
  };
  g.bonus = (el, p, txt) => { if (p <= 0) return; g.score += p; setTimeout(() => floatAt(el, txt || '+' + p, 'xl'), 300); g.draw(); };
  g.end = () => { const b = S().best; g.record = g.score > 0 && g.score > (b[key] || 0); if (g.record) { b[key] = g.score; save(); } };
  return g;
}
function floatAt(el, txt, cls = '') {
  if (!el || !el.isConnected) return;
  const r = el.getBoundingClientRect(), f = document.createElement('div');
  f.className = 'floatp ' + cls; f.textContent = txt;
  f.style.left = Math.max(60, Math.min(innerWidth - 60, r.left + r.width / 2)) + 'px';
  f.style.top = Math.max(40, Math.min(innerHeight - 40, r.top + r.height / 2)) + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 1200);
}
function bumpEl(el) { if (!el) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
function shakeEl(el) { if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return; el.classList.remove('shk'); void el.offsetWidth; el.classList.add('shk'); }
function countdown(sec, onTick, onEnd) { // Zeitleiste; gibt Stopp-Funktion zurück
  let left = sec; const iv = setInterval(() => { left--; onTick(left); if (left <= 0) { clearInterval(iv); onEnd && onEnd(); } }, 1000);
  const stop = () => { clearInterval(iv); return left; };
  loopStop = stop; return stop;
}

/* ---------- Startseite ---------- */
function home() {
  kid = null; document.body.className = '';
  const st = k => load(k);
  app.innerHTML = `<div class="town"><img src="img/town.webp" alt="Aquarell einer englischen Kleinstadt mit rotem Doppeldeckerbus"><h1>Hello English!<small>Hören, sprechen, spielen</small></h1></div>
  <main class="wrap"><div class="kids">
    <button class="kid j" data-k="jonah"><img src="img/flitz.webp" alt="Flitz der Gepard"><div><h2>Jonah</h2><p>mit Flitz · Klasse 3</p><span class="st">${I.star.replace('<svg', '<svg width="20" height="20"')} ${st('jonah').total} · ${st('jonah').streak} Tage</span></div></button>
    <button class="kid m" data-k="marla"><img src="img/paula.webp" alt="Paula die Eule"><div><h2>Marla</h2><p>mit Paula · Klasse 6</p><span class="st">${I.star.replace('<svg', '<svg width="20" height="20"')} ${st('marla').total} · ${st('marla').streak} Tage</span></div></button>
  </div></main>
  <div class="foot"><button class="link" id="par">Für Eltern: Fortschritt ansehen</button></div>`;
  $$('.kid').forEach(b => b.onclick = () => { kid = b.dataset.k; go(hub); });
  $('#par').onclick = () => go(parents);
}

/* ---------- Spiele: Freischalten mit gesammelten Sternen, Spielen kostet Sterne ---------- */
const GAMES = {
  jonah: [
    { id: 'bubbles', ic: 'bubble', t: 'Blasen-Platzen', d: 'Hören und richtige Blase antippen', need: 0, cost: 2 },
    { id: 'memory', ic: 'cards', t: 'Memory', d: 'Bild und Wort finden', need: 10, cost: 2 },
    { id: 'duel', ic: 'duel', t: 'Quizduell', d: 'Quiz gegen Flitz oder zu zweit', need: 18, cost: 2 },
    { id: 'penalty', ic: 'ball', t: 'Elfmeter', d: 'Elfmeterschießen gegen ein anderes Team', need: 25, cost: 3 },
    { id: 'fun', ic: 'run', t: 'Flitz rennt!', d: 'Springen und Sterne fangen', need: 40, cost: 5 }],
  marla: [
    { id: 'rush', ic: 'bolt', t: 'Word Rush', d: '60 Sekunden Vokabel-Jagd', need: 0, cost: 2 },
    { id: 'memory', ic: 'cards', t: 'Memory', d: 'Englisch und Deutsch finden', need: 10, cost: 2 },
    { id: 'duel', ic: 'duel', t: 'Quizduell', d: 'Quiz gegen Paula oder zu zweit', need: 15, cost: 2 },
    { id: 'build', ic: 'blocks', t: 'Sentence Builder', d: 'Sätze zusammenbauen', need: 20, cost: 2 },
    { id: 'scramble', ic: 'abc', t: 'Buchstabensalat', d: 'Wörter richtig schreiben', need: 35, cost: 3 },
    { id: 'escape', ic: 'lock', t: 'Exit Game', d: 'Rätsel lösen und aus dem Raum entkommen', need: 30, cost: 3 },
    { id: 'seven', ic: 'ball', t: 'Siebenmeter', d: 'Siebenmeterwerfen gegen ein anderes Team', need: 55, cost: 3 },
    { id: 'fun', ic: 'wing', t: 'Paula fliegt!', d: 'Fliegen und Sterne fangen', need: 75, cost: 5 }]
};
let note = '';
function play(id) {
  const g = GAMES[kid].find(x => x.id === id), s = S();
  const fn = { bubbles, memory, duel, penalty: () => shootout('football'), fun, rush, build, scramble, seven: () => shootout('handball'), escape: escapePick }[id];
  if (s.total < g.need) { note = `${g.t} wird ab ${g.need} gesammelten Sternen freigeschaltet. Noch ${g.need - s.total} Sterne!`; return go(hub); }
  if (s.wallet < g.cost) { note = `Für ${g.t} brauchst du ${g.cost} Sterne. Dir fehlen noch ${g.cost - s.wallet}. Üben bringt Sterne!`; return go(hub); }
  s.wallet -= g.cost; save();
  go(fn);
}

/* ---------- Übersicht je Kind ---------- */
function hub() {
  document.body.className = kid;
  const k = K(), s = S(), t = s.days[today()] || 0;
  const [en, de] = k.hi[Math.random() * k.hi.length | 0];
  const wrongN = Object.keys(s.wrong).length;
  const J = kid === 'jonah';
  const learn = J ? [
    ['listen', I.ear, 'Hör genau hin', 'Wort hören, Bild antippen'],
    ['sayit', I.mic, 'Sag es!', 'Bild ansehen und laut sagen'],
    ['jstory', I.book, 'Geschichten', 'Zuhören und Bilder antippen'],
    ['dia', I.chat, 'Reden mit Flitz', 'Kleine Gespräche üben'],
    ['talk', I.mask, 'Plaudern mit Flitz', 'Flitz antwortet dir frei', 'alt']
  ] : [
    ['story', I.book, 'Listening Stories', 'Zuhören und Fragen beantworten'],
    ['role', I.mask, 'Role-plays', 'Café, Bahnhof, Shopping …'],
    ['pron', I.mic, 'Speak like a pro', 'Sätze nachsprechen'],
    ['talk', I.chat, 'Talk with Paula', 'Freies Gespräch auf Englisch', 'alt']
  ];
  const learnV = learn.filter(t => IN_CLAUDE || t[0] !== 'talk');
  if (!s.seen) s.seen = [];
  const fresh = GAMES[kid].filter(g => g.need > 0 && s.total >= g.need && !s.seen.includes(g.id));
  GAMES[kid].forEach(g => { if (s.total >= g.need && !s.seen.includes(g.id)) s.seen.push(g.id); }); save();
  const nextG = GAMES[kid].find(g => s.total < g.need);
  const gtile = g => { const open = s.total >= g.need;
    return `<button class="tile game ${open ? '' : 'lock'}" data-play="${g.id}"><span class="ic">${open ? I[g.ic] : I.lock}</span><span><b>${g.t}</b><span>${open ? `${g.d}<em class="cost">${I.star} ${g.cost}</em>` : `Ab ${g.need} gesammelten Sternen`}</span></span></button>`; };
  const tile = ([id, ic, b, d, cls]) => `<button class="tile ${cls === 'alt' ? 'alt' : ''}" data-go="${id}"><span class="ic">${ic}</span><span><b>${b}</b><span>${d}</span></span></button>`;
  app.innerHTML = bar(k.name) + `<section class="hero"><div class="wrap"><img src="${t >= k.goal ? k.cheer : k.img}" alt="${k.pet}"><div>
      <div class="say"><span class="en">${esc(en)}</span>${esc(de)}</div>
      <div class="goal"><div class="row"><span>${t >= k.goal ? 'Tagesziel geschafft!' : `Tagesziel: ${t} von ${k.goal} Sternen`}</span><span>${s.streak > 0 ? `${s.streak} ${s.streak === 1 ? 'Tag' : 'Tage'} in Folge` : ''}</span></div><div class="track"><i style="width:${Math.min(100, 100 * t / k.goal)}%"></i></div></div>
    </div></div></section>
    <main class="wrap">
      ${wrongN ? `<div class="tiles" style="margin-top:6px"><button class="tile warm" data-go="warm"><span class="ic">${I.redo}</span><span><b>Aufwärmen</b><span>${Math.min(wrongN, 5)} ${Math.min(wrongN, 5) === 1 ? 'Wort' : 'Wörter'} von letztem Mal wiederholen</span></span></button></div>` : ''}
      <h3 class="sec">Üben</h3><div class="tiles">${learnV.map(tile).join('')}</div>
      <h3 class="sec">Spiele</h3>
      <p class="mut" style="margin:-4px 0 12px">Üben bringt Sterne, Spielen kostet Sterne. Gesammelt: <b>${s.total}</b>${nextG ? ` · nächstes Spiel ab ${nextG.need}` : ''}</p>
      <div id="note"></div>
      <div class="tiles">${GAMES[kid].map(gtile).join('')}</div>
      <p class="small mut" style="margin-top:22px">Tipp: Tippe zweimal auf einen Lautsprecher, dann spricht ${k.pet} langsamer.</p>
    </main>`;
  $('#back').onclick = () => go(home);
  const R = { listen: () => topicPick('Hör genau hin', listenQuiz), sayit: () => topicPick('Sag es!', sayIt), dia: diaPick, talk: talkPick, story: storyPick, jstory: jstoryPick, role: rolePick, pron, warm };
  $$('[data-go]').forEach(b => b.onclick = () => go(R[b.dataset.go]));
  $$('[data-play]').forEach(b => b.onclick = () => play(b.dataset.play));
  const msg = note || (fresh.length ? `Neu freigeschaltet: ${fresh.map(g => g.t).join(', ')}`.replace(/!?$/, '!') : '');
  if (msg) { $('#note').innerHTML = `<p class="why" style="background:${note ? 'var(--badbg)' : 'var(--goodbg)'};margin-bottom:12px">${esc(msg)}</p>`; if (!note) { win(); confetti(); } $('#note').scrollIntoView({ block: 'center' }); }
  note = '';
}

/* ---------- Jonah: Themenwahl ---------- */
function topicPick(title, next) {
  app.innerHTML = bar(title) + `<main class="wrap">${coach('Choose a topic!', 'Such dir ein Thema aus.')}<div class="chips">
    <button class="chip on" data-k="mix">Alles gemischt</button>${Object.keys(JT).map(k => `<button class="chip" data-k="${k}">${JT[k].de}</button>`).join('')}</div></main>`;
  bindBar();
  $$('.chip').forEach(b => b.onclick = () => { const k = b.dataset.k; go(next, k === 'mix' ? pickN(JALL, 8) : pickN(JT[k].items, Math.min(8, JT[k].items.length))); });
}

/* ---------- Jonah: Hör genau hin ---------- */
function listenQuiz(list, title = 'Hör genau hin') {
  let i = 0; const res = [];
  const again = () => listenQuiz(pickN(list.length > 3 ? list : JALL, list.length), title);
  function round() {
    const tg = list[i];
    const others = pickN(JT[tg.t].items.filter(x => x.en !== tg.en), 3);
    const opts = shuffle([tg, ...others]);
    app.innerHTML = bar(title) + `<main class="wrap">${dots(list.length, i, res)}${coach('Listen!', 'Hör zu und tippe auf das richtige Bild.')}
      <button class="big" id="play">${I.speak} Nochmal hören</button>
      <div class="grid4">${opts.map((o, k) => `<button class="pcard" data-i="${k}">${pic(o)}<span class="de hide">${esc(o.en)}</span></button>`).join('')}</div></main>`;
    bindBar();
    $('#play').onclick = () => say(tg.en);
    say(tg.en);
    let done = false;
    $$('.pcard').forEach(b => b.onclick = async () => {
      if (done) return;
      const o = opts[+b.dataset.i];
      b.querySelector('.de').classList.remove('hide');
      if (o.en === tg.en) {
        done = true; b.classList.add('ok'); good();
        if (res[i] === undefined) { res[i] = true; addStars(1); fixWrong(tg.en); }
        await say('Yes! ' + tg.en + '!'); await wait(400);
        i++; i < list.length ? round() : finish(title, res.filter(Boolean).length, list.length, again);
      } else {
        b.classList.add('no'); bad();
        if (res[i] === undefined) { res[i] = false; addWrong(tg.en); }
        say(o.en);
      }
    });
  }
  round();
}

/* ---------- Jonah: Sag es! ---------- */
function sayIt(list) {
  let i = 0; const res = [];
  const again = () => sayIt(pickN(JALL, 6));
  list = list.slice(0, 6);
  function round() {
    const tg = list[i];
    app.innerHTML = bar('Sag es!') + `<main class="wrap">${dots(list.length, i, res)}
      <div class="stage">${pic(tg)}<div class="word">${esc(tg.en)}</div><div class="mut">${esc(tg.de)}</div></div>
      <button class="big" id="play">${I.speak} Anhören</button>
      <div id="mic"></div><div id="fb" class="center"></div></main>`;
    bindBar();
    $('#play').onclick = () => say(tg.en);
    say(tg.en);
    mountMic($('#mic'), async (txt, how) => {
      const fb = $('#fb');
      if (how === 'self' || match(txt, tg.en).ok) {
        good(); if (res[i] === undefined) { res[i] = true; addStars(1); }
        fb.innerHTML = `<p class="lead" style="color:var(--good)">${txt ? 'Ich habe gehört: „' + esc(txt) + '“. ' : ''}Super!</p>`;
        await say(['Great!', 'Super!', 'Well done!', 'Yes!'][Math.random() * 4 | 0]); await wait(500);
        i++; i < list.length ? round() : finish('Sag es!', res.filter(Boolean).length, list.length, again);
      } else {
        bad();
        fb.innerHTML = `<p class="lead">Ich habe „${esc(txt)}“ verstanden. Hör nochmal hin und probier es noch einmal!</p><button class="link" id="skip">Weiter zum nächsten Wort</button>`;
        $('#skip').onclick = () => { if (res[i] === undefined) res[i] = false; i++; i < list.length ? round() : finish('Sag es!', res.filter(Boolean).length, list.length, again); };
        say(tg.en);
      }
    }, { selfCheck: true, ph: 'Wort tippen…' });
  }
  round();
}

/* ---------- Gespräche (Jonah: Dialoge, Marla: Rollenspiele) ---------- */
function diaPick() {
  app.innerHTML = bar('Reden mit Flitz') + `<main class="wrap">${coach("Let's talk!", 'Wähle ein Gespräch.')}<div class="tiles">${JDIA.map((d, i) => `<button class="tile" data-i="${i}"><span class="ic">${I.chat}</span><span><b>${esc(d.t)}</b><span>${esc(d.d)}</span></span></button>`).join('')}</div></main>`;
  bindBar();
  $$('[data-i]').forEach(b => b.onclick = () => go(dialog, JDIA[+b.dataset.i], 'jonah'));
}
function rolePick() {
  app.innerHTML = bar('Role-plays') + `<main class="wrap">${coach("Let's play a scene!", 'Du bist in England. Was sagst du?')}<div class="tiles">${MROLE.map((d, i) => `<button class="tile" data-i="${i}">${thumb(d.img, I.mask)}<span><b>${esc(d.t)}</b><span>${esc(d.d)}</span></span></button>`).join('')}</div></main>`;
  bindBar();
  $$('[data-i]').forEach(b => b.onclick = () => go(dialog, MROLE[+b.dataset.i], 'marla'));
}
function dialog(set) {
  const J = kid === 'jonah';
  const npc = J ? 'Flitz' : set.npc, npcV = J ? 'flitz' : 'npc';
  let i = 0, got = 0;
  app.innerHTML = bar(set.t) + `<main class="wrap">${scene(set.img, set.t)}<div class="chat" id="chat"></div><div id="act"></div></main>`;
  bindBar(() => go(J ? diaPick : rolePick));
  const chat = $('#chat'), act = $('#act');
  const add = (cls, html) => { const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html; chat.appendChild(d); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return d; };
  function step() {
    const st = set.steps[i];
    const opts = J ? st.o.map((t, k) => ({ t, ok: st.c === -1 || st.c === k })) : st.o.map(([t, why], k) => ({ t, why, ok: k === 0 }));
    const sh = shuffle(opts);
    add('them', `<span class="who">${esc(npc)}</span>${esc(st.q)}${st.pic ? '<br>' + pic(byEn(st.pic)) : ''}`);
    say(st.q, npcV);
    act.innerHTML = `<div class="panel"><div class="coach" style="margin-bottom:8px"><img src="${K().img}" alt="${K().pet}"><p class="lead" style="margin:0">${J ? 'Was sagst du? Tippe auf eine Antwort.' : 'Wähle die beste Antwort.'}</p></div>
      <div class="opts">${sh.map((o, k) => `<div class="orow"><button class="opt" data-k="${k}">${esc(o.t)}</button><button class="ib" data-h="${k}" aria-label="Anhören">${I.speak}</button></div>`).join('')}</div>
      <div id="why"></div><div class="row" style="margin-top:10px"><button class="link small" id="rep">${npc} nochmal hören</button></div></div>`;
    $('#rep').onclick = () => say(st.q, npcV);
    $$('[data-h]').forEach(b => b.onclick = () => say(sh[+b.dataset.h].t, 'me'));
    let first = true;
    $$('.opt').forEach(b => b.onclick = () => {
      const o = sh[+b.dataset.k];
      if (!o.ok) {
        b.classList.add('no'); bad(); first = false;
        $('#why').innerHTML = `<p class="why">${esc(o.why || 'Hmm, das passt nicht so gut. Probier eine andere Antwort!')}</p>`;
        return;
      }
      good(); if (first) { got++; addStars(1); }
      add('me', esc(o.t));
      practise(o.t);
    });
  }
  function practise(text) {
    act.innerHTML = `<div class="panel center"><p class="lead" style="margin-top:0">Jetzt du! Sag den Satz laut:</p><div class="marks" id="mk">${esc(text)}</div>
      <button class="big" id="hear" style="margin-top:12px">${I.speak} Anhören</button><div id="mic"></div>
      <div class="row" style="justify-content:center"><button class="btn ghost" id="next">Weiter</button></div></div>`;
    say(text, 'me');
    $('#hear').onclick = () => say(text, 'me');
    $('#next').onclick = next;
    let bonus = false;
    mountMic($('#mic'), (txt, how) => {
      if (how === 'self') { if (!bonus) { bonus = true; addStars(1); good(); } next(); return; }
      const m = match(txt, text);
      $('#mk').innerHTML = marksHTML(text, txt);
      if (m.ok) { good(); if (!bonus) { bonus = true; addStars(1); } say(['Great!', 'Perfect!', 'Well done!'][Math.random() * 3 | 0]).then(() => wait(300)).then(next); }
      else { bad(); say(text, 'me'); }
    }, { selfCheck: true, ph: 'Satz tippen…' });
  }
  function next() {
    hush(); i++;
    if (i < set.steps.length) step(); else finish(set.t, got, set.steps.length, () => dialog(set));
  }
  step();
}

/* ---------- Marla: Hörgeschichten ---------- */
function storyPick() {
  app.innerHTML = bar('Listening Stories') + `<main class="wrap">${coach('Listen carefully!', 'Hör dir die Geschichte an und beantworte die Fragen.')}<div class="tiles">${MSTORY.map((d, i) => `<button class="tile" data-i="${i}">${thumb(d.img, I.book)}<span><b>${esc(d.t)}</b><span>${esc(d.d)}</span></span></button>`).join('')}</div></main>`;
  bindBar();
  $$('[data-i]').forEach(b => b.onclick = () => go(story, MSTORY[+b.dataset.i]));
}
function story(st) {
  let got = 0, answered = 0;
  const qs = st.qs.map(([q, o]) => ({ q, right: o[0], o: shuffle(o) }));
  app.innerHTML = bar(st.t) + `<main class="wrap">${st.img ? scene(st.img, st.t) + `<p class="lead center" style="margin-top:0">${esc(st.d)}</p>` : coach(st.t, st.d)}
    <button class="big" id="play">${I.speak} Geschichte anhören</button>
    <div class="row" style="justify-content:center"><button class="link" id="tx">Text anzeigen</button></div>
    <div class="lines hide" id="lines">${st.lines.map(([w, t]) => `<p><b>${esc(w)}:</b> ${esc(t)}</p>`).join('')}</div>
    ${qs.map((q, k) => `<p class="q">${k + 1}. ${esc(q.q)}</p><div class="opts" data-q="${k}">${q.o.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}</div>`).join('')}
    <div class="center" style="margin-top:20px"><button class="btn hide" id="fin">Fertig</button></div></main>`;
  bindBar(() => go(storyPick));
  const ps = $$('#lines p');
  $('#play').onclick = () => sayLines(st.lines.map(([w, t]) => ({ text: t, voice: st.cast[w] || 'buttery' })), n => ps.forEach((p, k) => p.classList.toggle('now', k === n)));
  $('#tx').onclick = e => { $('#lines').classList.toggle('hide'); e.target.textContent = $('#lines').classList.contains('hide') ? 'Text anzeigen' : 'Text verstecken'; };
  $$('[data-q]').forEach(box => {
    const q = qs[+box.dataset.q]; let first = true, done = false;
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (done) return;
      if (q.o[+b.dataset.j] === q.right) { b.classList.add('ok'); good(); done = true; answered++; if (first) { got++; addStars(1); } if (answered === qs.length) $('#fin').classList.remove('hide'); }
      else { b.classList.add('no'); bad(); first = false; }
    });
  });
  $('#fin').onclick = () => finish(st.t, got, qs.length, () => story(st));
}

/* ---------- Marla: Aussprache ---------- */
function pron() {
  const list = pickN(MSPEAK, 6); let i = 0; const res = [];
  function round() {
    const tg = list[i];
    app.innerHTML = bar('Speak like a pro') + `<main class="wrap">${dots(list.length, i, res)}
      <div class="coach"><img src="${K().img}" alt="${K().pet}"><p class="lead" style="margin:0">Hör zu und sprich den Satz nach.</p></div><div class="stage"><div class="marks" id="mk" style="font-size:26px">${esc(tg)}</div></div>
      <div class="row" style="justify-content:center;margin-bottom:6px"><button class="btn" id="play">${I.speak} Anhören</button><button class="btn ghost" id="slow">Langsam</button></div>
      <div id="mic"></div><div id="fb" class="center"></div></main>`;
    bindBar();
    $('#play').onclick = () => say(tg);
    $('#slow').onclick = () => { lastSay = { t: tg, at: Date.now() }; say(tg); };
    say(tg);
    const nx = () => { i++; i < list.length ? round() : finish('Speak like a pro', res.filter(Boolean).length, list.length, pron); };
    mountMic($('#mic'), async (txt, how) => {
      if (how === 'self') { if (res[i] === undefined) { res[i] = true; addStars(1); } good(); nx(); return; }
      const m = match(txt, tg);
      $('#mk').innerHTML = marksHTML(tg, txt);
      const pc = Math.round(m.ratio * 100);
      if (m.ok) {
        good(); if (res[i] === undefined) { res[i] = true; addStars(1); }
        $('#fb').innerHTML = `<p class="lead" style="color:var(--good)">${pc} % verstanden. Klasse!</p>`;
        await say(pc === 100 ? 'Perfect!' : 'Very good!'); await wait(500); nx();
      } else {
        bad();
        $('#fb').innerHTML = `<p class="lead">${pc} % verstanden. Die roten Wörter nochmal üben!</p><button class="link" id="skip">Weiter</button>`;
        $('#skip').onclick = () => { if (res[i] === undefined) res[i] = false; nx(); };
      }
    }, { selfCheck: true, ph: 'Satz tippen…' });
  }
  round();
}

/* ---------- Freies Gespräch (Claude) ---------- */
function talkPick() {
  const J = kid === 'jonah';
  app.innerHTML = bar(J ? 'Plaudern mit Flitz' : 'Talk with Paula') + `<main class="wrap">${coach(J ? "Let's chat!" : "Let's talk!", J ? 'Worüber willst du mit Flitz reden?' : 'Worüber möchtest du mit Paula sprechen?')}
    <div class="tiles">${CHATS[kid].map((c, i) => `<button class="tile" data-i="${i}"><span class="ic">${I.chat}</span><span><b>${esc(c.t)}</b><span>${esc(c.open)}</span></span></button>`).join('')}</div>
    <p class="small mut" style="margin-top:18px">${K().pet} antwortet mit Hilfe von Claude. Verrate im Gespräch keine Adresse, Telefonnummer oder Passwörter.</p></main>`;
  bindBar();
  $$('[data-i]').forEach(b => b.onclick = () => go(talk, CHATS[kid][+b.dataset.i]));
}
function talkPrompt(sc, hist) {
  const J = kid === 'jonah';
  const who = J
    ? `You are Flitz, a cheerful young cheetah. You talk with Jonah, an 8-year-old German boy in his first year of English at primary school (3rd grade). Use VERY simple English: 1 or 2 short sentences, 3 to 8 words each, only basic words (colours, numbers, animals, food, family, toys, weather, feelings, school things). Always end with one very easy question (yes/no or either-or). Put a German translation of your reply in "de".`
    : `You are Paula, a kind and funny owl. You talk with Marla, a 12-year-old German girl in year 6 of Gymnasium (second year of English, CEFR A1-A2). Use simple English: at most 2 or 3 short sentences, present simple, present progressive, past simple and going-to future. Always end with one question to keep the conversation going. Put a short German translation of only the hard words in "de" (or "" if none).`;
  return `${who}
Topic of the conversation: ${sc.topic}.
Rules:
- Be warm, patient and encouraging. Praise good answers briefly.
- If the child's last message has a clear English mistake, write a short, friendly correction in German in "tip", like: Sag lieber: "I went to the beach." Otherwise "tip" is "". Never correct spelling of names.
- If the child writes German, help: say how it goes in English in "tip" and go on in English.
- Keep everything suitable for children. If the child mentions something unsuitable, scary or private (address, phone number, passwords, school name), do not go into it: gently steer back to the topic. Never ask for personal data.
- "ideas": 3 very short possible answers the child could give next, in English, at the child's level.
Reply ONLY with JSON: {"reply": "...", "de": "...", "tip": "...", "ideas": ["...", "...", "..."]}

Conversation so far:
${hist.map(m => (m.r === 'a' ? (J ? 'Flitz' : 'Paula') : (J ? 'Jonah' : 'Marla')) + ': ' + m.t).join('\n')}`;
}
function talk(sc) {
  const J = kid === 'jonah', pet = K().pet;
  const hist = [{ r: 'a', t: sc.open }];
  let turns = 0, busy = false, voiceOn = true;
  app.innerHTML = bar(sc.t) + `<main class="wrap">${scene(sc.img, sc.t)}<div class="chat" id="chat"></div>
    <div class="panel"><div id="ideas" class="chips" style="margin-bottom:10px"></div><div id="mic"></div>
    <div class="row" style="justify-content:space-between"><button class="link small" id="vo">Vorlesen: an</button><button class="link small" id="end">Gespräch beenden</button></div></div></main>`;
  bindBar(() => go(talkPick));
  const chat = $('#chat');
  const add = (cls, text, sub, who) => {
    const d = document.createElement('div'); d.className = 'msg ' + cls;
    if (who) { const w = document.createElement('span'); w.className = 'who'; w.textContent = who; d.appendChild(w); }
    d.appendChild(document.createTextNode(text));
    if (sub) { const s = document.createElement('span'); s.className = 'de'; s.textContent = sub; d.appendChild(s); }
    chat.appendChild(d); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return d;
  };
  const speakIt = t => voiceOn && say(t, J ? 'flitz' : 'paula');
  const setIdeas = list => {
    const box = $('#ideas'); box.innerHTML = '';
    (list || []).slice(0, 3).forEach(t => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = String(t); b.onclick = () => send(String(t)); box.appendChild(b); });
  };
  add('them', sc.open, null, pet); speakIt(sc.open);
  setIdeas(J ? (sc.t === 'Tiere' ? ['Yes, I do!', "No, I don't.", 'I like dogs.'] : sc.t === 'Farben' ? ['Blue!', 'My favourite colour is red.', 'I like green.'] : sc.t === 'Essen' ? ['Yes, I do!', "No, I don't.", 'I like pasta.'] : ["I'm fine, thank you.", "I'm happy.", "I'm tired."]) : []);
  $('#vo').onclick = e => { voiceOn = !voiceOn; e.target.textContent = 'Vorlesen: ' + (voiceOn ? 'an' : 'aus'); if (!voiceOn) hush(); };
  $('#end').onclick = () => finish(sc.t, 0, 0, () => talk(sc));
  async function send(text) {
    if (busy || !text) return;
    if (!SMP) { add('tip', `Das freie Gespräch klappt nur, wenn die App in Claude geöffnet ist und ${pet} denken darf. Probier solange die ${J ? 'Gespräche mit Flitz' : 'Role-plays'}!`); return; }
    busy = true; hush();
    add('me', text); hist.push({ r: 'u', t: text });
    const th = add('them thinking', `${pet} denkt nach …`);
    const ti = document.createElement('img'); ti.src = K().think; ti.alt = ''; ti.style.cssText = 'width:56px;height:60px;object-fit:contain;display:block;margin-top:4px'; th.appendChild(ti);
    try {
      const v = await SMP.json(talkPrompt(sc, hist), { modelTier: 'quick', cache: false });
      th.remove();
      const reply = String((v && v.reply) || 'Sorry, can you say that again?');
      if (v && v.tip) add('tip', 'Tipp: ' + String(v.tip));
      add('them', reply, v && v.de ? String(v.de) : null, pet);
      hist.push({ r: 'a', t: reply });
      setIdeas(v && Array.isArray(v.ideas) ? v.ideas : []);
      turns++; if (turns <= 8) addStars(1);
      if (turns === 6) { win(); add('tip', `Super Gespräch! Du hast schon 6 Mal geantwortet. Du kannst weiterreden oder unten beenden.`); }
      speakIt(reply);
    } catch (e) {
      th.remove();
      const c = e && e.code;
      add('tip', c === 'rate_limited' ? `${pet} braucht eine kurze Pause. Versuch es gleich nochmal.` : c === 'not_granted' ? 'Das Gespräch ist gerade nicht erlaubt. Frag Mama oder Papa.' : `${pet} hat dich gerade nicht verstanden. Versuch es nochmal.`);
      if (c === 'not_granted') SMP = null;
      hist.pop();
    }
    busy = false;
  }
  mountMic($('#mic'), t => send(t), { ph: 'Auf Englisch antworten…' });
}

/* ---------- Aufwärmen mit Fehlerwörtern ---------- */
function warm() {
  const ws = Object.keys(S().wrong).slice(0, 5);
  if (kid === 'jonah') { const l = ws.map(byEn).filter(Boolean); return l.length ? listenQuiz(l, 'Aufwärmen') : go(hub); }
  const l = ws.map(en => MVOC.find(v => v.en === en)).filter(Boolean);
  if (!l.length) { S().wrong = {}; save(); return go(hub); }
  let i = 0, got = 0;
  function round() {
    const tg = l[i], opts = shuffle([tg, ...pickN(MVOC.filter(v => v.en !== tg.en), 3)]);
    app.innerHTML = bar('Aufwärmen') + `<main class="wrap">${dots(l.length, i, [])}${coach('Do you remember?', 'Weißt du es noch? Wie heißt das auf Englisch?')}
      <div class="rushw" style="color:var(--ink)">${esc(tg.de)}</div><div class="opts">${opts.map((o, k) => `<div class="orow"><button class="opt" data-k="${k}">${esc(o.en)}</button><button class="ib" data-h="${k}" aria-label="Anhören">${I.speak}</button></div>`).join('')}</div></main>`;
    bindBar();
    $$('[data-h]').forEach(b => b.onclick = () => say(opts[+b.dataset.h].en));
    let first = true;
    $$('.opt').forEach(b => b.onclick = async () => {
      const o = opts[+b.dataset.k];
      if (o.en === tg.en) { b.classList.add('ok'); good(); if (first) { got++; addStars(1); fixWrong(tg.en); } await say(tg.en); await wait(300); i++; i < l.length ? round() : finish('Aufwärmen', got, l.length, warm); }
      else { b.classList.add('no'); bad(); first = false; }
    });
  }
  round();
}

/* ---------- Spiel: Blasen-Platzen (Jonah) ---------- */
function bubbles() {
  const g = arcade('bubbles', 3);
  let tg = null, lvl = 1, cnt = 0, wrongs = 0, alive = true;
  app.innerHTML = bar('Blasen-Platzen') + `<main class="wrap">${hud(3)}
    <div class="row" style="justify-content:space-between;align-items:center;margin:0 0 10px"><span class="lvl" id="lv">Level 1</span><button class="btn" id="play">${I.speak} Nochmal hören</button></div>
    <div class="pond" id="pond"></div><p class="center small mut">Tippe die Blase, die du hörst. Lass sie nicht wegfliegen!</p></main>`;
  bindBar(); g.draw();
  const pond = $('#pond');
  $('#play').onclick = () => tg && say(tg.en);
  loopStop = () => { alive = false; };
  function lose() {
    wrongs++;
    if (!g.miss()) return false;
    alive = false;
    pond.querySelectorAll('.bub').forEach(b => b.getAnimations().forEach(a => a.pause()));
    floatAt(pond, 'Game over!', 'xl neg');
    setTimeout(() => screen === 'bubbles' && finish('Blasen-Platzen', g.ok, g.ok + wrongs, () => play('bubbles'), g), 1300);
    return true;
  }
  function round() {
    if (!alive) return;
    pond.innerHTML = '';
    const target = tg = pickN(JALL, 1)[0];
    const nb = Math.min(7, 4 + lvl), dur = Math.max(3300, 8200 - lvl * 900);
    const items = shuffle([target, ...pickN(JALL.filter(x => x.en !== target.en), nb - 1)]);
    const W = pond.clientWidth, H = pond.clientHeight, slot = W / items.length;
    say(target.en);
    let solved = false;
    items.forEach((it, k) => {
      const b = document.createElement('button'); b.className = 'bub'; b.innerHTML = pic(it); b.setAttribute('aria-label', 'Blase');
      const sz = Math.min(110, slot * 1.2); b.style.width = b.style.height = sz + 'px';
      b.style.left = Math.max(0, Math.min(W - sz, k * slot + (slot - sz) / 2 + (Math.random() - .5) * 10)) + 'px';
      pond.appendChild(b);
      const an = b.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-(H + sz + 140)}px)` }], { duration: dur + Math.random() * 1500, delay: Math.random() * 1200, easing: 'linear', fill: 'forwards' });
      an.onfinish = () => {
        b.remove();
        if (it === target && !solved && alive) { solved = true; bad(); floatAt(pond, 'Weggeflogen!', 'neg'); if (!lose()) setTimeout(round, 800); }
      };
      b.onclick = async () => {
        if (solved || !alive) return;
        if (it === target) {
          solved = true; good(); an.pause(); b.classList.add('pop'); g.hit(b, 10 * lvl); cnt++;
          await say(target.en + '!');
          if (cnt % 5 === 0 && alive) { lvl++; $('#lv').textContent = 'Level ' + lvl; bumpEl($('#lv')); floatAt(pond, 'Level ' + lvl + '!', 'xl'); win(); await wait(700); }
          round();
        } else {
          bad(); b.classList.remove('wrongb'); void b.offsetWidth; b.classList.add('wrongb'); say(it.en); lose();
        }
      };
    });
  }
  setTimeout(round, 300);
}

/* ---------- Spiel: Memory ---------- */
function memory() {
  const J = kid === 'jonah', g = arcade('memory');
  const src = J ? pickN(JALL, 6) : pickN(MVOC, 6);
  const cards = shuffle(src.flatMap((it, k) => J ? [{ k, html: pic(it), en: it.en }, { k, html: esc(it.en), en: it.en }] : [{ k, html: esc(it.en), en: it.en }, { k, html: esc(it.de) }]));
  let open = [], pairs = 0, moves = 0, lock = false, secs = 0;
  app.innerHTML = bar('Memory') + `<main class="wrap">${hud(0)}
    <div class="row" style="justify-content:space-between;margin:0 0 10px"><span class="lvl" id="tm">0 s</span><span class="lvl" id="mv">Züge: 0</span></div>
    <div class="mem">${cards.map((c, i) => `<button class="mc" data-i="${i}" aria-label="Karte">${I.q}</button>`).join('')}</div>
    <p class="center small mut">${J ? 'Finde Bild und Wort, die zusammengehören.' : 'Finde Englisch und Deutsch, die zusammengehören.'} Schnell sein gibt Bonuspunkte!</p></main>`;
  bindBar(); g.draw();
  const iv = setInterval(() => { secs++; const t = $('#tm'); if (t) t.textContent = secs + ' s'; }, 1000);
  loopStop = () => clearInterval(iv);
  $$('.mc').forEach(b => b.onclick = async () => {
    const i = +b.dataset.i, c = cards[i];
    if (lock || b.classList.contains('open') || b.classList.contains('done')) return;
    b.classList.add('open', 'flip'); b.innerHTML = c.html; setTimeout(() => b.classList.remove('flip'), 300);
    if (c.en) say(c.en);
    open.push([b, c]);
    if (open.length < 2) return;
    moves++; $('#mv').textContent = 'Züge: ' + moves;
    const [[b1, c1], [b2, c2]] = open; open = [];
    if (c1.k === c2.k) {
      b1.classList.add('done'); b2.classList.add('done'); good(); pairs++; g.hit(b2, 20);
      if (pairs === src.length) {
        clearInterval(iv); loopStop = null;
        g.bonus($('#tm'), Math.max(0, 90 - secs) * 2, `Zeitbonus +${Math.max(0, 90 - secs) * 2}`);
        await wait(1100); finish('Memory', src.length, moves, () => play('memory'), g);
      }
    } else { g.combo = 0; g.draw(); lock = true; await wait(1000); [b1, b2].forEach(x => { x.classList.remove('open'); x.innerHTML = I.q; }); lock = false; }
  });
}

/* ---------- Spiel: Word Rush (Marla) ---------- */
function rush() {
  const g = arcade('rush'); let left = 60, tg, tries = 0, over = false;
  app.innerHTML = bar('Word Rush') + `<main class="wrap">${hud(0)}<div class="timer" id="tbar"><i id="tm" style="width:100%"></i></div><p class="center small mut" id="tl" style="margin:4px 0 0">60 Sekunden</p>
    <div class="rushw" id="w"></div><div class="row" style="justify-content:center;margin-bottom:12px"><button class="ib" id="hw" aria-label="Anhören">${I.speak}</button></div>
    <div class="opts" id="op"></div><p class="center small mut">Jede 5er-Serie bringt 3 Sekunden extra!</p></main>`;
  bindBar(); g.draw();
  $('#hw').onclick = () => say(tg.en);
  const tick = l => { left = l; $('#tm').style.width = (left / 60 * 100) + '%'; $('#tl').textContent = left + ' Sekunden'; $('#tbar').classList.toggle('low', left <= 10); if (left <= 5 && left > 0) tone([500], .05); };
  let stop = countdown(60, tick, end);
  function end() { over = true; stop(); loopStop = null; finish('Word Rush', g.ok, tries, () => play('rush'), g); }
  function next() {
    tg = pickN(MVOC, 1)[0];
    const opts = shuffle([tg, ...pickN(MVOC.filter(v => v.en !== tg.en), 3)]);
    const w = $('#w'); w.textContent = tg.en; bumpEl(w);
    $('#op').innerHTML = opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o.de)}</button>`).join('');
    let done = false;
    $$('#op .opt').forEach(b => b.onclick = () => {
      if (over || done) return; done = true; tries++;
      const ok = opts[+b.dataset.k].en === tg.en;
      if (ok) {
        good(); fixWrong(tg.en); b.classList.add('ok'); g.hit(b, 10);
        if (g.combo % 5 === 0) { const l = Math.min(60, left + 3); stop(); stop = countdown(l, tick, end); tick(l); floatAt($('#tbar'), '+3 Sekunden', 'xl'); }
      } else { g.miss(); bad(); addWrong(tg.en); b.classList.add('no'); $$('#op .opt').find(x => opts[+x.dataset.k].en === tg.en).classList.add('ok'); }
      setTimeout(() => !over && next(), ok ? 300 : 900);
    });
  }
  next();
}

/* ---------- Spiel: Sentence Builder (Marla) ---------- */
function build() {
  const list = pickN(MBUILD, 8), g = arcade('build', 3); let i = 0;
  function round() {
    const [sent, de] = list[i];
    const words = sent.split(' ');
    const pool = shuffle(words.map((w, k) => ({ w, k })));
    let ans = [], tipUsed = false;
    app.innerHTML = bar('Sentence Builder') + `<main class="wrap">${hud(3)}${dots(list.length, i, [])}${coach('Build the sentence!', de)}
      <div class="timer" id="tbar"><i id="tm" style="width:100%"></i></div>
      <div class="slot" id="ans"></div><div class="chips" id="pool"></div>
      <div class="row" style="margin-top:16px"><button class="btn" id="chk">Prüfen</button><button class="btn ghost" id="tip">Tipp</button></div><div id="fb"></div></main>`;
    bindBar(); g.draw();
    const T = 40; let tl = T;
    const stop = countdown(T, l => { tl = l; $('#tm').style.width = (l / T * 100) + '%'; $('#tbar').classList.toggle('low', l <= 8); });
    const draw = () => {
      $('#ans').innerHTML = ans.map((p, k) => `<button class="wchip" data-a="${k}">${esc(p.w)}</button>`).join('');
      $('#pool').innerHTML = pool.filter(p => !ans.includes(p)).map(p => `<button class="wchip" data-p="${pool.indexOf(p)}">${esc(p.w)}</button>`).join('');
      $$('[data-a]').forEach(b => b.onclick = () => { ans.splice(+b.dataset.a, 1); draw(); });
      $$('[data-p]').forEach(b => b.onclick = () => { ans.push(pool[+b.dataset.p]); tone([600 + ans.length * 40], .04); draw(); });
    };
    draw();
    $('#tip').onclick = () => { tipUsed = true; const nextW = words[ans.length]; $('#fb').innerHTML = `<p class="why" style="background:var(--soft)">Das nächste Wort ist: <b>${esc(nextW || '–')}</b> (Tipp kostet den Zeitbonus)</p>`; };
    $('#chk').onclick = async () => {
      const s = ans.map(p => p.w).join(' ');
      if (s === sent) {
        stop(); loopStop = null;
        $('#ans').classList.add('ok'); good(); g.hit($('#ans'), 20);
        if (!tipUsed) g.bonus($('#ans'), tl, `Zeitbonus +${tl}`);
        await say(sent); await wait(500); i++; i < list.length ? round() : finish('Sentence Builder', g.ok, list.length, () => play('build'), g);
      } else {
        bad(); const a = $('#ans'); a.classList.remove('no'); void a.offsetWidth; a.classList.add('no');
        if (ans.length < words.length) { $('#fb').innerHTML = '<p class="why">Es fehlen noch Wörter.</p>'; return; }
        if (g.miss()) { stop(); loopStop = null; await wait(900); return finish('Sentence Builder', g.ok, list.length, () => play('build'), g); }
        $('#fb').innerHTML = '<p class="why">Die Reihenfolge stimmt noch nicht ganz. Denk an: Subjekt – Verb – Objekt – Ort – Zeit. (Ein Herz weg!)</p>';
      }
    };
  }
  round();
}

/* ---------- Belohnungsspiel: Flitz rennt / Paula fliegt ---------- */
function fun() {
  const run = kid === 'jonah';
  app.innerHTML = bar(run ? 'Flitz rennt!' : 'Paula fliegt!') + `<main class="wrap"><p class="lead center" style="margin-top:0">${run ? 'Tippe, um zu springen. Zweimal tippen = Doppelsprung!' : 'Tippe, damit Paula nach oben fliegt.'}</p>
    <div class="cvbox"><canvas id="cv"></canvas><div class="over" id="ov"><div><h3>Bereit?</h3><p>Sammle Sterne und weiche aus!</p><button class="btn" id="go">Los!</button></div></div></div>
    <p class="center lead" id="sc">Sterne: 0</p></main>`;
  bindBar();
  const cv = $('#cv'), ctx = cv.getContext('2d'), img = new Image(); img.src = K().img;
  let W, H, dpr, raf = 0, alive = false, last = 0, t = 0, score = 0, spawn = 0, sspawn = 0, speed;
  const p = { x: 0, y: 0, vy: 0, w: 0, h: 0, jumps: 0 };
  let obs = [], stars = [];
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = Math.round(Math.min(window.innerHeight * .58, W * .8));
    cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const ro = new ResizeObserver(() => { size(); if (!alive) draw(); }); ro.observe(cv);
  size();
  const ground = () => H * .86;
  function reset() {
    p.h = H * .2; p.w = p.h * (img.naturalWidth / img.naturalHeight || .75); p.x = W * .14; p.y = run ? ground() - p.h : H * .4; p.vy = 0; p.jumps = 0;
    obs = []; stars = []; score = 0; t = 0; spawn = 1; sspawn = .6; speed = W * .45;
    $('#sc').textContent = 'Sterne: 0';
  }
  function tap() {
    if (!alive) return;
    if (run) { if (p.jumps < 2) { p.vy = -H * (p.jumps ? 1.45 : 1.75); p.jumps++; tone([520 + p.jumps * 120], .06); } }
    else { p.vy = -H * .95; tone([700], .04); }
  }
  cv.addEventListener('pointerdown', e => { e.preventDefault(); tap(); });
  const onKey = e => { if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); tap(); } };
  window.addEventListener('keydown', onKey);
  loopStop = () => { cancelAnimationFrame(raf); alive = false; ro.disconnect(); window.removeEventListener('keydown', onKey); };
  function starPath(x, y, r) { ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); }
  function draw() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, run ? '#8fd3ff' : '#ffd7a8'); g.addColorStop(1, run ? '#e6f6ff' : '#bfe0ff');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // Hügel
    ctx.fillStyle = run ? '#b9e08a' : '#a9cfa0';
    for (let k = -1; k < 4; k++) { const hx = ((k * W * .5 - t * speed * .2) % (W * 2) + W * 2) % (W * 2) - W * .4; ctx.beginPath(); ctx.ellipse(hx, ground(), W * .35, H * .22, 0, Math.PI, 0); ctx.fill(); }
    ctx.fillStyle = run ? '#e8c27a' : '#7cb36a'; ctx.fillRect(0, ground(), W, H - ground());
    ctx.fillStyle = run ? '#d4a95a' : '#5f9a52'; ctx.fillRect(0, ground(), W, 5);
    for (const o of obs) {
      if (run) { ctx.fillStyle = '#8a8f99'; ctx.beginPath(); ctx.ellipse(o.x + o.w / 2, ground(), o.w / 2, o.h, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#a7acb5'; ctx.beginPath(); ctx.ellipse(o.x + o.w * .4, ground() - o.h * .55, o.w * .18, o.h * .22, 0, 0, Math.PI * 2); ctx.fill(); }
      else {
        ctx.fillStyle = '#8b5a2b'; ctx.fillRect(o.x, 0, o.w, o.top); ctx.fillRect(o.x, o.top + o.gap, o.w, ground() - o.top - o.gap);
        ctx.fillStyle = '#3f8f3a'; ctx.beginPath(); ctx.ellipse(o.x + o.w / 2, o.top + o.gap + 4, o.w * .95, 16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(o.x + o.w / 2, o.top - 4, o.w * .95, 16, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
    for (const s of stars) { starPath(s.x, s.y, s.r); ctx.fillStyle = '#FFC83D'; ctx.fill(); ctx.strokeStyle = '#d99a00'; ctx.lineWidth = 2; ctx.stroke(); }
    if (img.complete && img.naturalWidth) { ctx.save(); ctx.translate(p.x + p.w / 2, p.y + p.h / 2); if (!run) ctx.rotate(Math.max(-.4, Math.min(.5, p.vy / H * .5))); ctx.drawImage(img, -p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); }
  }
  function hit(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
  function frame(ts) {
    if (!alive) return;
    const dt = Math.min(.033, (ts - last) / 1000 || 0); last = ts; t += dt; speed = W * (.45 + Math.min(.45, t * .012));
    p.vy += H * (run ? 4.6 : 2.6) * dt; p.y += p.vy * dt;
    if (run && p.y > ground() - p.h) { p.y = ground() - p.h; p.vy = 0; p.jumps = 0; }
    if (!run && (p.y < -p.h * .3 || p.y + p.h > ground())) return over();
    spawn -= dt; sspawn -= dt;
    if (spawn <= 0) {
      if (run) { const w = W * (.06 + Math.random() * .05); obs.push({ x: W + 10, w, h: H * (.08 + Math.random() * .08) }); spawn = .9 + Math.random() * 1.1; }
      else { const gap = H * .36, top = H * .08 + Math.random() * (ground() - gap - H * .16); obs.push({ x: W + 10, w: W * .09, top, gap }); stars.push({ x: W + 10 + W * .045, y: top + gap / 2, r: 13 }); spawn = 1.7; }
    }
    if (run && sspawn <= 0) { stars.push({ x: W + 10, y: ground() - H * (.12 + Math.random() * .45), r: 13 }); sspawn = .7 + Math.random() * .8; }
    for (const o of obs) o.x -= speed * dt;
    for (const s of stars) s.x -= speed * dt;
    obs = obs.filter(o => o.x + o.w > -20); stars = stars.filter(s => s.x > -30 && !s.got);
    const pb = { x: p.x + p.w * .2, y: p.y + p.h * .15, w: p.w * .6, h: p.h * .75 };
    for (const o of obs) {
      if (run ? hit(pb, { x: o.x + o.w * .15, y: ground() - o.h * .85, w: o.w * .7, h: o.h }) : (hit(pb, { x: o.x, y: 0, w: o.w, h: o.top }) || hit(pb, { x: o.x, y: o.top + o.gap, w: o.w, h: H })))
        return over();
    }
    for (const s of stars) if (hit(pb, { x: s.x - s.r, y: s.y - s.r, w: s.r * 2, h: s.r * 2 })) { s.got = true; score++; tone([880, 1175], .07); $('#sc').textContent = 'Sterne: ' + score; }
    stars = stars.filter(s => !s.got);
    draw(); raf = requestAnimationFrame(frame);
  }
  function over() {
    alive = false; bad();
    const bonus = 0;
    const b = S().best, key = run ? 'run' : 'fly'; if (score > (b[key] || 0)) { b[key] = score; save(); }
    const ov = $('#ov'); ov.classList.remove('hide');
    ov.innerHTML = `<div><h3>${score} Sterne gesammelt!</h3><p>Rekord: ${S().best[key] || 0}${bonus ? ` · Bonus: +${bonus} Sterne` : ''}</p><div class="row" style="justify-content:center">${S().wallet >= 5 ? `<button class="btn" id="re">Nochmal (5 Sterne)</button>` : '<p>Für eine neue Runde brauchst du 5 Sterne. Ab zum Üben!</p>'}<button class="btn ghost" id="hb">Zur Übersicht</button></div></div>`;
    const re = $('#re'); if (re) re.onclick = () => { S().wallet -= 5; save(); $('#wal').textContent = S().wallet; start(); };
    $('#hb').onclick = () => go(hub);
  }
  function start() { $('#ov').classList.add('hide'); reset(); if (!run) p.vy = -H * .6; alive = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  $('#go').onclick = start;
  img.onload = () => { reset(); draw(); };
  reset(); draw();
}

/* ---------- Jonah: Geschichten ---------- */
function jstoryPick() {
  app.innerHTML = bar('Geschichten') + `<main class="wrap">${coach('Listen to my story!', 'Hör dir eine Geschichte an und tippe die richtigen Bilder an.')}<div class="tiles">${JSTORY.map((d, i) => `<button class="tile" data-i="${i}">${thumb(d.img, I.book)}<span><b>${esc(d.t)}</b><span>${esc(d.d)}</span></span></button>`).join('')}</div></main>`;
  bindBar();
  $$('[data-i]').forEach(b => b.onclick = () => go(jstory, JSTORY[+b.dataset.i]));
}
function jstory(st) {
  let i = 0, got = 0;
  const lines = st.lines.map(([w, t]) => ({ text: t, voice: st.cast[w] || 'rounded' }));
  function intro() {
    app.innerHTML = bar(st.t) + `<main class="wrap">${scene(st.img, st.t)}
      <button class="big" id="play">${I.speak} Geschichte anhören</button>
      <div class="lines" id="lines">${st.lines.map(([w, t]) => `<p><b>${esc(w)}:</b> ${esc(t)}</p>`).join('')}</div>
      <div class="center"><button class="btn" id="go">Zu den Fragen</button></div></main>`;
    bindBar(() => go(jstoryPick));
    const ps = $$('#lines p');
    $('#play').onclick = () => sayLines(lines, n => ps.forEach((p, k) => p.classList.toggle('now', k === n)));
    $('#go').onclick = () => { hush(); q(); };
    $('#play').click();
  }
  function q() {
    const [qe, qd, keys] = st.qs[i];
    const opts = shuffle(keys.map((k, j) => ({ it: pk(k), ok: j === 0 })));
    app.innerHTML = bar(st.t) + `<main class="wrap">${dots(st.qs.length, i, [])}${coach(qe, qd)}
      <div class="row" style="justify-content:center;margin-bottom:14px"><button class="btn" id="hq">${I.speak} Frage hören</button><button class="btn ghost" id="hs">Geschichte nochmal</button></div>
      <div class="grid3">${opts.map((o, k) => `<button class="pcard" data-k="${k}">${pic(o.it)}<span class="de hide">${esc(o.it.en)}</span></button>`).join('')}</div></main>`;
    bindBar(() => go(jstoryPick));
    $('#hq').onclick = () => say(qe);
    $('#hs').onclick = () => sayLines(lines);
    say(qe);
    let first = true, done = false;
    $$('.pcard').forEach(b => b.onclick = async () => {
      if (done) return;
      const o = opts[+b.dataset.k];
      b.querySelector('.de').classList.remove('hide');
      if (o.ok) {
        done = true; b.classList.add('ok'); good(); if (first) { got++; addStars(1); }
        await say('Yes! ' + o.it.en + '!'); await wait(300);
        i++; i < st.qs.length ? q() : finish(st.t, got, st.qs.length, () => jstory(st));
      } else { b.classList.add('no'); bad(); first = false; say(o.it.en); }
    });
  }
  intro();
}

/* ---------- Spiel: Elfmeter (Jonah) und Siebenmeter (Marla) – Duell gegen ein anderes Team ---------- */
function shootout(sport) {
  const J = sport === 'football', title = J ? 'Elfmeter' : 'Siebenmeter', key = J ? 'penalty' : 'seven';
  const shots = 5, nT = J ? 3 : 4, g = arcade(key);
  let n = 0, goals = 0, opp = 0, busy = false, alive = true, tg, opts;
  const me = [], them = [];
  loopStop = () => { alive = false; };
  app.innerHTML = bar(title) + `<main class="wrap">${hud(0)}
    <div class="sboard"><span>Du</span><span class="sdots" id="sme"></span><b id="res">0 : 0</b><span class="sdots" id="sop"></span><span>Gegner</span></div>
    <div class="field ${sport}" id="field"><div class="gnet" id="goal"></div><div class="keeper" id="kp"><i></i></div><div class="ball" id="ball"></div><div class="shout" id="sh"></div></div>
    <div class="row" style="justify-content:space-between;margin-top:12px"><span class="lead" id="sc" style="margin:0">${J ? 'Hör zu und schieß aufs richtige Bild!' : 'Wirf in die Ecke mit dem englischen Wort!'}</span><button class="btn" id="hw">${I.speak} Nochmal hören</button></div>
    ${J ? '' : '<p class="rushw" id="dw" style="color:var(--ink)"></p>'}</main>`;
  bindBar(); g.draw();
  const goal = $('#goal'), ball = $('#ball'), kp = $('#kp'), sh = $('#sh');
  const sdots = () => {
    const d = (arr) => Array.from({ length: shots }, (_, k) => `<i class="${arr[k] === true ? 'ok' : arr[k] === false ? 'no' : ''}"></i>`).join('');
    $('#sme').innerHTML = d(me); $('#sop').innerHTML = d(them); $('#res').textContent = `${goals} : ${opp}`;
  };
  sdots();
  $('#hw').onclick = () => J && say(tg.en);
  if (!J) $('#hw').classList.add('hide');
  function setup() {
    busy = false; sh.textContent = ''; ball.style.transform = ''; kp.style.transform = '';
    if (J) { tg = pickN(JALL, 1)[0]; opts = shuffle([tg, ...pickN(JT[tg.t].items.filter(x => x.en !== tg.en), nT - 1)]); }
    else { tg = pickN(MVOC, 1)[0]; opts = shuffle([tg, ...pickN(MVOC.filter(v => v.en !== tg.en), nT - 1)]); $('#dw').textContent = tg.de; }
    goal.innerHTML = opts.map((o, k) => `<button class="tgt" data-k="${k}">${J ? pic(o) : esc(o.en)}</button>`).join('');
    if (J) say(tg.en);
    $$('.tgt').forEach(b => b.onclick = () => shoot(b, opts[+b.dataset.k]));
  }
  function center(el) { const f = $('#field').getBoundingClientRect(), r = el.getBoundingClientRect(); return [r.left + r.width / 2 - f.left, r.top + r.height / 2 - f.top]; }
  async function shoot(b, o) {
    if (busy) return; busy = true;
    const ok = o.en === tg.en;
    const [bx, by] = center(ball), [tx, ty] = center(b);
    const others = $$('.tgt').filter(x => x !== b), dive = ok ? others[Math.random() * others.length | 0] : b;
    const [kx] = center(dive), [k0] = center(kp);
    kp.style.transform = `translateX(${kx - k0}px) rotate(${kx < k0 ? -25 : kx > k0 ? 25 : 0}deg)`;
    ball.style.transform = `translate(${tx - bx}px,${ty - by}px) scale(.55)`;
    tone([400, 600], .08);
    await wait(550);
    n++; me.push(ok);
    if (ok) { goals++; good(); sh.textContent = J ? 'GOAL!' : 'TOR!'; b.classList.add('hit'); fixWrong(tg.en); g.hit(b, 20); }
    else { g.miss(); bad(); sh.textContent = J ? 'Saved!' : 'Gehalten!'; $$('.tgt')[opts.indexOf(tg)].classList.add('hit'); if (!J) addWrong(tg.en); }
    sdots();
    await say(ok ? 'Goal! ' + tg.en + '!' : tg.en);
    await wait(400);
    if (!alive) return;
    // Der Gegner wirft/schießt
    ball.style.transform = ''; kp.style.transform = '';
    sh.textContent = 'Gegner ist dran …'; await wait(800);
    const hit = Math.random() < .55; them.push(hit); if (hit) opp++;
    sh.textContent = hit ? 'Gegner trifft!' : 'Gegner verschießt!'; tone(hit ? [300, 250] : [700, 900], .08); sdots();
    await wait(1000);
    if (!alive) return;
    if (n < shots) return setup();
    g.head = goals > opp ? 'Gewonnen!' : goals === opp ? 'Unentschieden!' : 'Knapp verloren!';
    if (goals > opp) g.bonus($('#res'), 50, 'Sieg +50');
    await wait(400);
    finish(title, goals, shots, () => play(key), g);
  }
  setup();
}

/* ---------- Spiel: Buchstabensalat (Marla) ---------- */
function scramble() {
  const list = pickN(MVOC.filter(v => /^[a-z]{4,9}$/.test(v.en)), 8), g = arcade('scramble', 3); let i = 0;
  function round() {
    const w = list[i].en; let letters, tries = 0;
    do { letters = shuffle(w.split('').map((c, k) => ({ c, k }))); } while (letters.map(l => l.c).join('') === w && ++tries < 9);
    let ans = [], heard = false;
    app.innerHTML = bar('Buchstabensalat') + `<main class="wrap">${hud(3)}${dots(list.length, i, [])}
      <div class="timer" id="tbar"><i id="tm" style="width:100%"></i></div>
      <div class="rushw" style="color:var(--ink)">${esc(list[i].de)}</div>
      <div class="slot" id="ans" style="justify-content:center"></div><div class="chips" id="pool" style="justify-content:center"></div>
      <div class="row" style="justify-content:center;margin-top:16px"><button class="btn ghost" id="del">Löschen</button><button class="btn ghost" id="hw">${I.speak} Anhören</button></div><div id="fb"></div></main>`;
    bindBar(); g.draw();
    const T = 30; let tl = T;
    const stop = countdown(T, l => { tl = l; $('#tm').style.width = (l / T * 100) + '%'; $('#tbar').classList.toggle('low', l <= 6); });
    $('#hw').onclick = () => { heard = true; say(w); };
    $('#del').onclick = () => { ans.pop(); draw(); };
    function draw() {
      $('#ans').innerHTML = w.split('').map((_, k) => `<span class="wchip lt">${ans[k] ? esc(ans[k].c) : '&nbsp;'}</span>`).join('');
      $('#pool').innerHTML = letters.map((l, k) => ans.includes(l) ? '' : `<button class="wchip lt" data-k="${k}">${esc(l.c)}</button>`).join('');
      $$('#pool [data-k]').forEach(b => b.onclick = () => { ans.push(letters[+b.dataset.k]); tone([500 + ans.length * 50], .04); draw(); if (ans.length === w.length) check(); });
    }
    async function check() {
      const s2 = ans.map(l => l.c).join('');
      if (s2 === w) {
        stop(); loopStop = null;
        $('#ans').classList.add('ok'); good(); fixWrong(w); g.hit($('#ans'), 20);
        if (!heard) g.bonus($('#ans'), tl, `Zeitbonus +${tl}`);
        await say(w); await wait(500); i++; i < list.length ? round() : finish('Buchstabensalat', g.ok, list.length, () => play('scramble'), g);
      } else {
        bad(); const a = $('#ans'); a.classList.remove('no'); void a.offsetWidth; a.classList.add('no');
        if (g.miss()) { stop(); loopStop = null; await wait(900); return finish('Buchstabensalat', g.ok, list.length, () => play('scramble'), g); }
        $('#fb').innerHTML = `<p class="why center">Fast! Der erste Buchstabe ist <b>${esc(w[0])}</b>. Lösche und probier nochmal.</p>`;
      }
    }
    draw();
  }
  round();
}

/* ---------- Spiel: Quizduell ---------- */
function duelCats() {
  const deck = (list, make) => { let d = []; return () => { if (!d.length) d = shuffle(list.slice()); return make(d.pop()); }; };
  const fixed = en => ([q, ...a]) => { // en: Frage ist Englisch und wird vorgelesen; „Was heißt …“: deutsche Antworten
    const de = /^Was heißt/.test(q) || /^What is (a |an )?„|in German/.test(q), quote = (q.match(/„(.+?)“/) || [])[1] || '';
    return { q, sayQ: en ? q.replace(/_+/g, ' … ').replace(/[„“]/g, '') : de ? quote : '', a: shuffle(a.map((o, k) => ({ html: esc(o), ok: k === 0 }))), sayA: de ? '' : a[0] };
  };
  if (kid === 'jonah') {
    const cats = Object.values(JT).filter(t => t.items.length >= 4).map(t => ({
      n: t.de, gen: () => {
        const it = pickN(t.items, 1)[0], all = shuffle([it, ...pickN(t.items.filter(x => x.en !== it.en), 3)]);
        return Math.random() < .5
          ? { q: 'Was hörst du?', sayQ: it.en, a: all.map(o => ({ html: pic(o), ok: o === it })), sayA: it.en, pics: true }
          : { q: 'What is this?', big: pic(it), a: all.map(o => ({ html: esc(o.en), ok: o === it })), sayA: it.en };
      }
    }));
    cats.push({ n: 'Sätze', gen: deck(JQUIZ, fixed(false)) });
    return cats;
  }
  const voc = MVOC.filter(v => !/\(/.test(v.en));
  return [...MQUIZ.map(c => ({ n: c.n, gen: deck(c.qs, fixed(true)) })), {
    n: 'Vocabulary', gen: () => {
      const it = pickN(voc, 1)[0], all = shuffle([it, ...pickN(voc.filter(v => v.en !== it.en), 3)]);
      return Math.random() < .5
        ? { q: `What does „${it.en}“ mean?`, sayQ: `What does ${it.en} mean?`, a: all.map(o => ({ html: esc(o.de), ok: o === it })), sayA: it.en }
        : { q: `Wie heißt „${it.de}“ auf Englisch?`, sayQ: '', a: all.map(o => ({ html: esc(o.en), ok: o === it })), sayA: it.en };
    }
  }];
}
function duel() {
  const J = kid === 'jonah', R = 3, Q = 3, T = J ? 20 : 15, k = K();
  const cats = duelCats();
  const P = [{ name: k.name, res: [] }, { name: k.pet, res: [], bot: true }];
  const rounds = [];
  let acc = J ? .6 : .65;
  const total = p => P[p].res.flat().filter(Boolean).length;
  const av = p => P[p].bot ? `<img src="${k.img}" alt="${esc(k.pet)}">` : `<span class="avl">${esc(P[p].name[0] || '?')}</span>`;
  function setupScreen() {
    app.innerHTML = bar('Quizduell') + `<main class="wrap">${coach(J ? 'Quiz time! Can you beat me?' : 'Quiz duel! Are you ready?', `Quizduell auf Englisch: ${R} Runden, je ${Q} Fragen. Wer mehr richtig hat, gewinnt!`)}
      <div class="tiles">
        <button class="tile" id="bot"><span class="ic"><img src="${k.img}" alt="" style="width:44px;height:44px;object-fit:contain"></span><span><b>Gegen ${esc(k.pet)}</b><span>${esc(k.pet)} spielt mit – mal sehen, wer gewinnt!</span></span></button>
        <button class="tile" id="two"><span class="ic">${I.chat}</span><span><b>Zu zweit</b><span>Handy weitergeben, z. B. an Mama, Papa oder ${J ? 'Marla' : 'Jonah'}</span></span></button>
      </div>
      <div id="nm" class="panel hide" style="margin-top:14px"><label class="small mut" for="p2">Name von Spieler 2</label><input id="p2" maxlength="14" placeholder="Spieler 2" autocomplete="off"><div class="row" style="margin-top:10px"><button class="btn" id="go2">Los geht's!</button></div></div></main>`;
    bindBar();
    $('#bot').onclick = () => { nextRound(); };
    $('#two').onclick = () => { $('#nm').classList.remove('hide'); $('#p2').focus(); };
    $('#go2').onclick = () => { P[1] = { name: ($('#p2').value.trim() || 'Spieler 2').slice(0, 14), res: [] }; nextRound(); };
  }
  function vsHead() {
    return `<div class="vs"><div>${av(0)}<b>${esc(P[0].name)}</b></div><div class="sc">${total(0)} : ${total(1)}</div><div>${av(1)}<b>${esc(P[1].name)}</b></div></div>`;
  }
  function nextRound() {
    const r = rounds.length;
    if (r === R) return end();
    const chooser = r % 2 === 0 ? 0 : 1;
    const used = rounds.map(x => x.cat.n);
    const offer = pickN(cats.filter(c => !used.includes(c.n)), 3);
    const pickCat = c => { rounds.push({ cat: c, qs: Array.from({ length: Q }, () => c.gen()) }); P.forEach(p => p.res.push([])); handover(P[1].bot ? [0] : [chooser, 1 - chooser], 0); };
    app.innerHTML = bar('Quizduell') + `<main class="wrap">${vsHead()}<h3 class="sec center">Runde ${r + 1} von ${R}</h3>
      <p class="center lead">${P[chooser].bot ? `${esc(P[chooser].name)} wählt eine Kategorie …` : `${esc(P[chooser].name)}, wähle eine Kategorie!`}</p>
      <div class="opts">${offer.map((c, i) => `<button class="opt catb" data-c="${i}">${esc(c.n)}</button>`).join('')}</div></main>`;
    bindBar(() => go(hub));
    if (P[chooser].bot) {
      const pick = Math.random() * offer.length | 0, bs = $$('.catb');
      bs.forEach(b => b.disabled = true);
      let s = 0; const iv = setInterval(() => { bs.forEach((b, i) => b.classList.toggle('sel', i === s % bs.length)); tone([500 + s * 30], .03); s++; if (s > 6 + pick) { clearInterval(iv); bs.forEach((b, i) => b.classList.toggle('sel', i === pick)); setTimeout(() => screen === 'duel' && pickCat(offer[pick]), 900); } }, 220);
      loopStop = () => clearInterval(iv);
    } else $$('.catb').forEach(b => b.onclick = () => pickCat(offer[+b.dataset.c]));
  }
  function handover(order, idx) {
    if (idx >= order.length) return board();
    const p = order[idx];
    if (P[1].bot) return ask(p, 0, () => handover(order, idx + 1));
    app.innerHTML = bar('Quizduell') + `<main class="wrap center">${vsHead()}<div class="panel" style="margin-top:20px"><h2>${esc(P[p].name)} ist dran!</h2>
      <p class="lead">${idx ? 'Gib das Handy weiter. Nicht spicken!' : `Kategorie: <b>${esc(rounds[rounds.length - 1].cat.n)}</b>`}</p><button class="btn" id="rdy">Ich bin ${esc(P[p].name)} – los!</button></div></main>`;
    bindBar(() => go(hub));
    $('#rdy').onclick = () => ask(p, 0, () => handover(order, idx + 1));
  }
  function ask(p, qi, done) {
    const r = rounds.length - 1, rd = rounds[r], q = rd.qs[qi];
    let busy = false;
    app.innerHTML = bar('Quizduell') + `<main class="wrap">${vsHead()}
      <div class="row" style="justify-content:space-between;align-items:center"><span class="lvl">${esc(rd.cat.n)} · ${qi + 1}/${Q}</span>${q.sayQ ? `<button class="ib" id="hq" aria-label="Frage anhören">${I.speak}</button>` : ''}</div>
      <div class="timer" id="tbar" style="margin-top:10px"><i id="tm" style="width:100%"></i></div>
      <p class="qq">${esc(q.q)}</p>${q.big ? `<div class="qbig">${q.big}</div>` : ''}
      <div class="qgrid ${q.pics ? 'pics' : ''}">${q.a.map((o, i) => `<button class="qa" data-i="${i}">${o.html}</button>`).join('')}</div>
      <div class="botline" id="bl"></div></main>`;
    bindBar(() => go(hub));
    if (q.sayQ) { $('#hq').onclick = () => say(q.sayQ); say(q.sayQ); }
    const stop = countdown(T, l => { $('#tm').style.width = (l / T * 100) + '%'; $('#tbar').classList.toggle('low', l <= 5); if (l <= 3 && l > 0) tone([520], .05); }, () => pick(-1));
    $$('.qa').forEach(b => b.onclick = () => pick(+b.dataset.i));
    async function pick(i) {
      if (busy) return; busy = true; stop(); loopStop = null;
      const ok = i >= 0 && q.a[i].ok, bs = $$('.qa');
      bs.forEach((b, j) => { b.disabled = true; if (q.a[j].ok) b.classList.add('ok'); });
      if (i >= 0 && !ok) bs[i].classList.add('no');
      if (ok) { good(); floatAt(bs[i], 'Richtig!'); } else { bad(); if (i < 0) floatAt($('.qgrid'), 'Zeit um!', 'neg'); }
      P[p].res[r][qi] = ok;
      if (P[1].bot) {
        const bo = Math.random() < acc; P[1].res[r][qi] = bo;
        $('#bl').innerHTML = `<img src="${bo ? k.cheer : k.think}" alt=""><span>${esc(k.pet)}: ${bo ? 'richtig' : 'falsch'}</span>`;
      }
      $('.vs .sc').textContent = `${total(0)} : ${total(1)}`;
      if (q.sayA) await say(q.sayA); else await wait(700);
      await wait(900);
      if (screen !== 'duel') return;
      qi + 1 < Q ? ask(p, qi + 1, done) : done();
    }
  }
  function grid() {
    return `<div class="brd">${rounds.map((rd, r) => `<div class="brow"><span class="sq">${P[0].res[r].map(x => `<i class="${x ? 'ok' : 'no'}"></i>`).join('')}</span><span class="cat">${esc(rd.cat.n)}</span><span class="sq">${P[1].res[r].map(x => `<i class="${x ? 'ok' : 'no'}"></i>`).join('')}</span></div>`).join('')}</div>`;
  }
  function board() {
    const last = rounds.length === R;
    app.innerHTML = bar('Quizduell') + `<main class="wrap">${vsHead()}${grid()}<div class="center" style="margin-top:16px"><button class="btn" id="nx">${last ? 'Zum Ergebnis' : 'Nächste Runde'}</button></div></main>`;
    bindBar(() => go(hub));
    $('#nx').onclick = nextRound;
  }
  function end() {
    const a = total(0), b = total(1), s = S();
    const head = a > b ? `${P[0].name} gewinnt!` : a < b ? `${P[1].name} gewinnt!` : 'Unentschieden!';
    if (P[1].bot && a > b) { s.best.duelWins = (s.best.duelWins || 0) + 1; save(); }
    if (a >= b || !P[1].bot) { win(); confetti(); } else bad();
    app.innerHTML = bar('Quizduell') + `<main class="wrap done"><img src="${a >= b ? k.cheer : k.img}" alt="${esc(k.pet)}"><h2>${esc(head)}</h2>${vsHead()}${grid()}
      ${P[1].bot ? `<p class="lead">Siege gegen ${esc(k.pet)}: <b>${s.best.duelWins || 0}</b></p>` : ''}
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="again">${I.redo} Neues Duell</button><button class="btn ghost" id="home">Zur Übersicht</button></div></main>`;
    bindBar();
    $('#again').onclick = () => play('duel');
    $('#home').onclick = () => go(hub);
    say(P[1].bot ? (a > b ? 'You win! Fantastic!' : a === b ? "It's a draw!" : 'I win this time! Try again!') : 'Well played, both of you!');
  }
  setupScreen();
}

/* ---------- Spiel: Exit Game (Marla) ---------- */
const mmss = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
function escapePick() {
  const b = S().best;
  app.innerHTML = bar('Exit Game') + `<main class="wrap">${coach("Can you escape?", 'Löse die Rätsel auf Englisch, sammle die Code-Ziffern und öffne das Schloss. Je schneller, desto besser!')}
    <div class="tiles">${ESCAPE.map((r, i) => `<button class="tile" data-i="${i}">${thumb(r.img, I.lock)}<span><b>${esc(r.t)}</b><span>${esc(r.d)}${b['esc' + i] ? ` · Bestzeit ${mmss(b['esc' + i])}` : ''}</span></span></button>`).join('')}</div></main>`;
  bindBar();
  $$('[data-i]').forEach(x => x.onclick = () => go(escapeRoom, +x.dataset.i));
}
function escapeRoom(ri) {
  const room = ESCAPE[ri], P = room.puzzles, code = P.map(() => Math.random() * 10 | 0);
  let i = 0, pen = 0, t0 = 0, clean = 0, iv = 0;
  const secs = () => Math.floor((Date.now() - t0) / 1000) + pen;
  const slots = () => `<div class="inv">${P.map((_, k) => `<span class="${k < i ? 'got' : ''}">${k < i ? NUMW[code[k]].toUpperCase() : '?'}</span>`).join('')}</div>`;
  const head = () => `<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px"><span class="lvl">Rätsel ${Math.min(i + 1, P.length)}/${P.length}</span><span class="lvl" id="tm">${mmss(t0 ? secs() : 0)}</span></div>${slots()}`;
  const penalty = (el, s) => { pen += s; floatAt(el, `+${s} s`, 'neg'); };
  function startClock() { t0 = Date.now(); iv = setInterval(() => { const t = $('#tm'); if (t) t.textContent = mmss(secs()); }, 1000); loopStop = () => clearInterval(iv); }
  function intro() {
    app.innerHTML = bar(room.t) + `<main class="wrap">${scene(room.img, room.t)}
      <div class="panel"><p class="lead" style="margin-top:0"><span class="en" style="font-weight:800">${esc(room.intro)}</span></p><p class="mut" style="margin:0">${esc(room.de)}</p>
      <div class="row" style="margin-top:12px"><button class="btn ghost" id="hi">${I.speak} Anhören</button><button class="btn" id="go">Los geht's!</button></div></div>
      <p class="small mut">Tipp kostet 30 Sekunden, eine falsche Antwort 10 Sekunden.</p></main>`;
    bindBar(() => go(escapePick));
    $('#hi').onclick = () => say(room.intro);
    $('#go').onclick = () => { hush(); startClock(); puzzle(); };
    say(room.intro);
  }
  function puzzle() {
    if (i >= P.length) return lock();
    const p = P[i], opts = p.a ? shuffle(p.a.map((t, k) => ({ t, ok: k === 0 }))) : null;
    app.innerHTML = bar(room.t) + `<main class="wrap">${head()}
      <div class="panel clue">${p.type === 'listen' ? `<p class="lead" style="margin-top:0">Hör genau zu! Die Nachricht wird nur vorgelesen.</p><button class="big" id="pl">${I.speak} Nachricht anhören</button>` : `<p class="mut" style="margin-top:0">${esc(p.story || '')}</p>`}
      <p class="qq" style="text-align:left">${esc(p.q)}</p>
      ${opts ? `<div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o.t)}</button>`).join('')}</div>`
        : `<div class="row"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Antwort auf Englisch"><button class="btn" id="ok">Prüfen</button></div>`}
      <div id="fb"></div><div class="row" style="margin-top:10px"><button class="link small" id="tip">Tipp anzeigen (+30 s)</button></div></div></main>`;
    bindBar(() => go(hub));
    let first = true, done = false;
    if (p.type === 'listen') { $('#pl').onclick = () => say(p.say, 'npc'); say(p.say, 'npc'); }
    $('#tip').onclick = () => { if ($('#fb').dataset.tip) return; $('#fb').dataset.tip = 1; first = false; penalty($('#tip'), 30); $('#fb').innerHTML = `<p class="why" style="background:var(--soft)">${esc(p.hint)}</p>`; };
    const solved = async el => {
      done = true; good(); if (first) clean++;
      floatAt(el, 'Richtig!');
      const d = code[i]; i++;
      $('main').insertAdjacentHTML('beforeend', `<div class="note"><p class="mut" style="margin:0">Du findest einen Zettel mit einer Code-Ziffer:</p><b>${NUMW[d].toUpperCase()}</b><button class="btn" id="nx">${i < P.length ? 'Weiter zum nächsten Rätsel' : 'Zum Schloss'}</button></div>`);
      $('.inv').outerHTML = slots();
      $('#nx').onclick = puzzle; $('#nx').scrollIntoView({ block: 'center', behavior: 'smooth' });
      say(NUMW[d]);
    };
    const wrong = (el, msg) => { first = false; bad(); shakeEl(el); penalty(el, 10); if (msg) $('#fb').innerHTML = `<p class="why">${msg}</p>`; };
    if (opts) $$('.opt').forEach(b => b.onclick = () => {
      if (done) return;
      const o = opts[+b.dataset.k];
      if (o.ok) { b.classList.add('ok'); solved(b); } else { b.classList.add('no'); wrong(b, 'Nicht ganz. Versuch es nochmal!'); }
    });
    else {
      const inp = $('#ans');
      const norm = s => s.toLowerCase().replace(/[.!?,"„“]/g, '').replace(/\s+/g, ' ').trim();
      const check = () => {
        if (done || !inp.value.trim()) return;
        if (p.ok.map(norm).includes(norm(inp.value))) { inp.classList.add('okin'); inp.disabled = true; solved(inp); }
        else wrong(inp, 'Das stimmt noch nicht. Achte auf die Schreibweise!');
      };
      $('#ok').onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
      inp.focus();
    }
  }
  function lock() {
    let entry = [];
    app.innerHTML = bar(room.t) + `<main class="wrap center">${head()}<h2 style="margin:10px 0">Das Schloss</h2>
      <p class="lead">Übersetze die Wörter in Ziffern und gib den Code ein!</p>
      <div class="padlock" id="pad"><div class="code">${P.map(() => '<span></span>').join('')}</div>
      <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'del', 0, 'ok'].map(k => `<button class="key ${typeof k === 'string' ? 'fn' : ''}" data-k="${k}">${k === 'del' ? '←' : k === 'ok' ? 'OK' : k}</button>`).join('')}</div></div></main>`;
    bindBar(() => go(hub));
    const show = () => $$('.code span').forEach((s, k) => s.textContent = entry[k] ?? '');
    $$('.key').forEach(b => b.onclick = () => {
      const k = b.dataset.k;
      if (k === 'del') entry.pop();
      else if (k === 'ok') {
        if (entry.length < P.length) return;
        if (entry.join('') === code.join('')) return opened();
        bad(); shakeEl($('#pad')); penalty($('#pad'), 20); entry = [];
      } else if (entry.length < P.length) { entry.push(+k); tone([600 + entry.length * 80], .05); }
      show();
    });
  }
  async function opened() {
    clearInterval(iv); loopStop = null;
    const t = secs(), b = S().best, key = 'esc' + ri, rec = !b[key] || t < b[key];
    if (rec) { b[key] = t; save(); }
    $('#pad').classList.add('open'); tone([523, 659, 784, 1046], .12);
    await wait(900);
    win(); confetti();
    const n = t <= 180 ? 3 : t <= 300 ? 2 : 1;
    app.innerHTML = bar(room.t) + `<main class="wrap done"><img src="${K().cheer}" alt="${K().pet} jubelt"><h2>You escaped!</h2>
      <div class="starsrow">${[0, 1, 2].map(k => k < n ? I.star : I.starOff).join('')}</div>
      <p class="bigscore"><b>${mmss(t)}</b> Minuten</p>${rec ? '<div class="newrec">Neue Bestzeit!</div>' : `<p class="mut" style="margin:0">Bestzeit: ${mmss(b[key])}</p>`}
      <p class="lead">${clean} von ${P.length} Rätseln ohne Fehler und ohne Tipp gelöst.${pen ? ` Strafzeit: ${pen} s.` : ''}</p>
      <div class="row" style="justify-content:center"><button class="btn" id="again">${I.redo} Anderer Raum</button><button class="btn ghost" id="home">Zur Übersicht</button></div></main>`;
    bindBar();
    $('#again').onclick = () => play('escape');
    $('#home').onclick = () => go(hub);
    say(rec ? 'You escaped! New record!' : 'You escaped! Well done!');
  }
  intro();
}

/* ---------- Eltern ---------- */
function parents() {
  document.body.className = '';
  const card = k => {
    const s = load(k), N = KIDS[k];
    const ds = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [d.toLocaleDateString('de-DE', { weekday: 'short' }), s.days[dstr(d)] || 0]; });
    const mx = Math.max(N.goal, ...ds.map(d => d[1]));
    const wl = Object.entries(s.wrong).sort((a, b) => b[1] - a[1]);
    return `<section class="pcard2"><h3>${N.name} mit ${N.pet}</h3>
      <div class="kv"><div>${s.total}<span>Sterne gesamt</span></div><div>${s.streak}<span>Tage in Folge</span></div><div>${s.days[today()] || 0}/${N.goal}<span>Tagesziel heute</span></div></div>
      <div class="days">${ds.map(([d, v]) => `<div><span>${d}</span><span><i style="width:${Math.max(2, 100 * v / mx)}%"></i></span><span>${v}</span></div>`).join('')}</div>
      <p style="margin:14px 0 4px;font-weight:800">Wörter zum Wiederholen (${wl.length})</p>
      <div class="wl">${wl.length ? wl.map(([w, n]) => `<span>${esc(w)} · ${n}×</span>`).join('') : '<span style="background:var(--goodbg)">Keine offenen Fehler</span>'}</div>
      ${wl.length ? `<button class="link small" data-clr="${k}">Liste leeren</button>` : ''}</section>`;
  };
  app.innerHTML = `<header class="bar"><button class="ib" id="back" aria-label="Zurück">${I.back}</button><h2>Für Eltern</h2></header><main class="wrap">
    ${card('jonah')}${card('marla')}
    <section class="pcard2"><h3>Was auf diesem Gerät funktioniert</h3><ul class="status">
      <li>Englische Stimme: ${T ? 'Claude-Stimme' : (window.speechSynthesis ? 'Stimme des Handys' : 'nicht verfügbar')}</li>
      <li>Mikrofon in der App: ${D ? 'ja' : 'nein (Kinder tippen oder nutzen das Mikrofon der Handy-Tastatur)'}</li>
      <li>Freies Gespräch mit Flitz und Paula: ${SMP ? 'ja' : 'nein (nur in Claude angemeldet verfügbar)'}</li></ul>
      <p class="small mut">Fortschritt und Fehlerwörter werden nur auf diesem Gerät gespeichert.</p></section></main>`;
  $('#back').onclick = () => go(home);
  $$('[data-clr]').forEach(b => b.onclick = () => { const k = b.dataset.clr; load(k).wrong = {}; kid = k; save(); kid = null; go(parents); });
}

/* ---------- Start ---------- */
const hot = window.claude && window.claude.hot;
function boot(d) { if (d && d.kid && KIDS[d.kid]) { kid = d.kid; go(hub); } else go(home); }
if (hot) { hot.snapshot(() => ({ kid })); hot.ready ? hot.ready(boot) : boot(hot.data || {}); } else boot({});
}
