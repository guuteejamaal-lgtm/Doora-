/* DOORA i18n layer: translates every visible string when the language changes (English / Afaan Oromoo / Amharic).
   1) built-in dictionary for the core UI, 2) anything else is translated by Gemini in batches and cached on the device. */
(function () {
  'use strict';
  var D = {
    'Home': ['Mana', 'ቤት'], 'Calendar': ['Kaleendarii', 'የቀን መቁጠሪያ'], 'Journal': ['Galmee', 'ማስታወሻ'], 'Menu': ['Tarree', 'ምናሌ'], 'Dashboard': ['Daashboordii', 'ዳሽቦርድ'],
    'Alarms': ['Akeekkachiisaawwan', 'ማንቂያዎች'], 'Alarm': ['Akeekkachiisaa', 'ማንቂያ'], 'Themes': ['Bifoota', 'ገጽታዎች'], 'Save': ["Olkaa'i", 'አስቀምጥ'], 'Clear': ['Haqi', 'አጽዳ'],
    'Reset': ['Haaromsi', 'ዳግም አስጀምር'], 'Start': ['Jalqabi', 'ጀምር'], 'Stop': ['Dhaabi', 'አቁም'], 'Today': ["Har'a", 'ዛሬ'], 'Daily': ['Guyyaa guyyaan', 'ዕለታዊ'], 'Weekly': ['Torbanitti', 'ሳምንታዊ'],
    'Monthly': ["Ji'aan", 'ወርሃዊ'], 'Yearly': ['Waggaan', 'ዓመታዊ'], 'Complete': ['Xumuri', 'ጨርስ'], 'Done': ['Xumurameera', 'ተጠናቋል'], 'Dark': ['Dukkana', 'ጨለማ'], 'Light': ['Ifa', 'ብርሃን'],
    'Logout': ["Ba'i", 'ውጣ'], 'Add': ['Dabali', 'ጨምር'], 'Dismiss': ['Cufi', 'አሰናብት'], 'Switch': ['Jijjiiri', 'ቀይር'], 'None': ['Tokkollee', 'ምንም'], 'Mode': ['Haala', 'ሁነታ'],
    'Forex Journal': ['Galmee Forex', 'የፎሬክስ ማስታወሻ'], 'Forex Academy': ['Barnoota Forex', 'የፎሬክስ አካዳሚ'], 'Exam Prep': ['Qophii Qormaataa', 'የፈተና ዝግጅት'], 'Notifications': ['Beeksisa', 'ማሳወቂያዎች'],
    'Enable notifications': ['Beeksisa banuu', 'ማሳወቂያ አብራ'], 'Today Routine': ["Sirna Har'aa", 'የዛሬ ተግባር'], 'Daily Routine': ['Sirna Guyyaa', 'የዕለት ተግባር'], 'Home (Daily Routines)': ['Mana (Sirna Guyyaa)', 'ቤት (የዕለት ተግባራት)'],
    'Weekly Shift Cycle': ['Marsaa Jijjiirama Torbanii', 'ሳምንታዊ የፈረቃ ዑደት'], 'Discipline Overview': ['Ilaalcha Sirna-qabeessummaa', 'የዲሲፕሊን አጠቃላይ እይታ'], 'Discipline Streak': ['Itti fufiinsa Sirna-qabeessummaa', 'የዲሲፕሊን ተከታታይነት'],
    'Forex Win Rate': ['Hamma Injifannoo Forex', 'የፎሬክስ የማሸነፍ መጠን'], 'Trading rules': ['Seera daldalaa', 'የንግድ ሕጎች'], 'Risk (%)': ['Balaa (%)', 'ስጋት (%)'], 'Lot size calculator': ['Herregaa Hammi Lot', 'የሎት መጠን ማስያ'],
    'Max daily loss (R)': ["Hir'ina guyyaa ol-aanaa (R)", 'ከፍተኛ የቀን ኪሳራ (R)'], 'Max trades per day': ['Daldala guyyaa tokkoo ol-aanaa', 'በቀን ከፍተኛ ንግዶች'], 'Stop loss (pips)': ["Dhaabbii Hir'ina (pips)", 'ኪሳራ ማስቆሚያ (pips)'],
    'Daily reflection': ['Yaada Guyyaa', 'የዕለት ማሰላሰል'], 'What went well today?': ["Har'a maaltu gaarii ture?", 'ዛሬ ምን ጥሩ ሆነ?'], 'What will I improve?': ['Maal fooyyessa?', 'ምን አሻሽላለሁ?'],
    'Save Reflection': ["Yaada Olkaa'i", 'ማሰላሰል አስቀምጥ'], 'Save reflection': ["Yaada Olkaa'i", 'ማሰላሰል አስቀምጥ'], 'Saved Reflections': ["Yaadota Olkaa'aman", 'የተቀመጡ ማሰላሰሎች'],
    'Data Backup & Reset': ['Kuusaa Deebisanii Fayyadamuu fi Haaromsa', 'የውሂብ ምትኬ እና ዳግም ማስጀመር'], 'Export JSON Backup': ['JSON Backup Baasi', 'JSON ምትኬ ላክ'], 'Import JSON': ['JSON Galchi', 'JSON አስገባ'],
    'Download backup': ['Backup Buusi', 'ምትኬ አውርድ'], 'Reset All Data': ['Daataa Hunda Haaromsi', 'ሁሉንም ውሂብ ዳግም አስጀምር'], 'AI Assistant': ['Gargaaraa AI', 'AI ረዳት'], 'New Chat': ['Haasaa Haaraa', 'አዲስ ውይይት'],
    'Recent Conversations': ['Haasaawwan Dhiyoo', 'የቅርብ ጊዜ ውይይቶች'], 'How can I help today?': ["Har'a akkamitti si gargaaru?", 'ዛሬ እንዴት ልርዳዎት?'], 'Key & Settings': ['Furtuu fi Qindaa\'ina', 'ቁልፍ እና ቅንብሮች'],
    'Model name': ['Maqaa model', 'የሞዴል ስም'], 'Test key': ['Furtuu Qori', 'ቁልፍ ሞክር'], 'Remove key': ['Furtuu Haqi', 'ቁልፍ አስወግድ'], 'Select a Date': ['Guyyaa Filadhu', 'ቀን ምረጥ'], 'Jump to Today': ["Har'atti Ce'i", 'ወደ ዛሬ ሂድ'],
    'Focus sessions today:': ["Yeroo xiyyeeffannaa har'a:", 'የዛሬ የትኩረት ክፍለ ጊዜዎች:'], 'Log Forex Trade / Session': ['Daldala Forex Galmeessi', 'የፎሬክስ ንግድ መዝግብ'], 'Save Forex Entry': ["Galmee Forex Olkaa'i", 'የፎሬክስ ግቤት አስቀምጥ'],
    'Forex Trade History': ['Seenaa Daldala Forex', 'የፎሬክስ ንግድ ታሪክ'], 'Missed Tasks Log': ['Galmee Hojii Darbe', 'ያመለጡ ተግባራት መዝገብ'], 'Toolkit': ['Meeshaalee', 'መሳሪያዎች'], 'Profile & Themes': ['Piroofaayilii fi Bifoota', 'መገለጫ እና ገጽታዎች'],
    'Today\'s Block Timeline': ["Ssagantaa Har'aa", 'የዛሬ የጊዜ ሰሌዳ'], 'Rolling completion': ['Xumura Itti Fufiinsaa', 'ቀጣይ ማጠናቀቂያ'], 'Routine streak': ['Itti fufiinsa Sirna', 'የተግባር ተከታታይነት'], 'Active streak': ['Itti fufiinsa Hojiirra', 'ንቁ ተከታታይነት']
  };
  var LS = 'doora_i18n_cache_v1', IDX = { en: -1, om: 0, am: 1 }, lang = 'en', orig = new WeakMap(), cache = {}, queue = {}, busy = false, timer = 0;
  try { cache = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { cache = {}; }
  var skip = /^(SCRIPT|STYLE|SVG|TEXTAREA|INPUT|CODE|PRE|NOSCRIPT)$/;
  function want(s) { return /[A-Za-z]{3}/.test(s) && !/^[\d\s:.,%+\-\/()A-Za-z]{0,3}$/.test(s) && s.length <= 140; }
  function lookup(src) {
    var k = src.trim(); if (!k) return null; var d = D[k]; if (d) return d[IDX[lang]];
    var c = cache[lang] && cache[lang][k]; if (c) return c;
    if (want(k) && !queue[k]) { queue[k] = 1; sched(); } return null;
  }
  function tx(node) {
    var raw = orig.has(node) ? orig.get(node) : null, cur = node.nodeValue;
    if (raw === null) { raw = cur; orig.set(node, raw); } else if (lang !== 'en' && cur !== raw && cur !== node.__tr) { raw = cur; orig.set(node, raw); }  // app re-rendered the text: new source
    if (lang === 'en') { if (cur !== raw) node.nodeValue = raw; return; }
    var t = lookup(raw); if (t) { var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0]; node.__tr = lead + t + trail; if (node.nodeValue !== node.__tr) node.nodeValue = node.__tr; }
  }
  var ATTR = ['placeholder', 'title', 'aria-label'];
  function attrs(el) { ATTR.forEach(function (a) { var k = 'data-i18n-' + a, v = el.getAttribute(a); if (v == null) return; var src = el.getAttribute(k); if (src == null || (lang !== 'en' && v !== el.__trA)) { src = v; el.setAttribute(k, src); }
      if (lang === 'en') { if (v !== src) el.setAttribute(a, src); return; } var t = lookup(src); if (t) { el.__trA = t; if (v !== t) el.setAttribute(a, t); } }); }
  function walk(root) {
    if (!root) return; if (root.nodeType === 3) { tx(root); return; } if (root.nodeType !== 1) return;
    attrs(root); if (skip.test(root.nodeName.toUpperCase())) return; for (var n = root.firstChild; n; n = n.nextSibling) walk(n);
  }
  function sched() { clearTimeout(timer); timer = setTimeout(flush, 700); }
  async function flush() {
    if (busy || lang === 'en') return; var key = ''; try { key = localStorage.getItem('doora_ai_key_v1') || ''; } catch (e) { /* ignore */ } if (!key) return;
    var batch = Object.keys(queue).slice(0, 40); if (!batch.length) return; busy = true; var L = lang, name = { om: 'Afaan Oromoo', am: 'Amharic' }[L];
    try {
      var model = 'gemini-2.5-flash'; try { var c = JSON.parse(localStorage.getItem('doora_ai_cfg_v1') || 'null'); if (c && c.model) model = c.model; } catch (e) { /* ignore */ }
      var body = { contents: [{ role: 'user', parts: [{ text: 'Translate each UI string from English to ' + name + '. Keep numbers, symbols, emoji, trading terms (Forex, pips, lot, R) as they are. Return ONLY a JSON array of exactly ' + batch.length + ' strings in the same order.\n' + JSON.stringify(batch) }] }], generationConfig: { responseMimeType: 'application/json' } };
      var f = window.fetchNoSignal || function (u, i) { return fetch(u, i); };
      var r = await f('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) }, 60000);
      if (r.ok) {
        var j = await r.json(), txt = (((j.candidates || [])[0] || {}).content || {}).parts; txt = txt && txt.map(function (p) { return p.text || ''; }).join(''); var arr = JSON.parse(txt);
        if (Array.isArray(arr) && arr.length === batch.length) { cache[L] = cache[L] || {}; batch.forEach(function (k, i) { if (arr[i]) cache[L][k] = String(arr[i]); delete queue[k]; }); try { localStorage.setItem(LS, JSON.stringify(cache)); } catch (e) { /* full */ } if (lang === L) walk(document.body); }
      }
    } catch (e) { /* retry later */ }
    busy = false; if (Object.keys(queue).length && lang !== 'en') { clearTimeout(timer); timer = setTimeout(flush, 4000); }
  }
  var mo = new MutationObserver(function (ms) { if (lang === 'en') return; mo.disconnect(); ms.forEach(function (m) { if (m.type === 'characterData') walk(m.target); else m.addedNodes.forEach(walk); }); observe(); });
  function observe() { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  function set(l) {
    if (!IDX.hasOwnProperty(l)) return; lang = l; document.documentElement.lang = l === 'am' ? 'am' : l === 'om' ? 'om' : 'en';
    try { localStorage.setItem('doora_ac_lang', l); } catch (e) { /* ignore */ }  // keep Academy lessons in the same language
    mo.disconnect(); walk(document.body); observe();
    try { if (window.DooraAcademy && window.DooraAcademy.setLang) window.DooraAcademy.setLang(l); } catch (e) { /* ignore */ }
  }
  window.DooraI18n = { set: set, get: function () { return lang; } };
  window.addEventListener('DOMContentLoaded', function () {
    var l = 'en'; try { l = (JSON.parse(localStorage.getItem('doora_meta_v8') || '{}').lang) || 'en'; } catch (e) { /* ignore */ }
    observe(); if (l !== 'en') set(l);
    document.addEventListener('change', function (e) { if (e.target && e.target.id === 'header-lang-select') set(e.target.value); });
  });
})();
