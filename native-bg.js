/* DOORA background engine (native Android/iOS shell). Alarms and notification sounds are handed to the operating system's own
   scheduler (AlarmManager / UNUserNotificationCenter), so they ring even when DOORA is closed, the screen is locked or the WebView is asleep. */
(function () {
  'use strict';
  var cap = window.Capacitor; if (!(cap && cap.isNativePlatform && cap.isNativePlatform())) return;
  var P = function (n) { return cap.Plugins && cap.Plugins[n]; }, LN = P('LocalNotifications'); if (!LN) return;
  var ALARMS = 'doora_alarms_v8', ready = null, timer = 0;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function soundNo(key) { try { var i = window.dooraAudio && window.dooraAudio.index ? window.dooraAudio.index(key) : 0; return i > 0 ? i : 1; } catch (e) { return 1; } }
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 100000 + (Math.abs(h) % 1000000000); }
  function setup() {
    if (ready) return ready;
    ready = (async function () {
      // Android fixes a channel's sound when it is created, so every one of the 20 sounds gets its own channel (iOS has no channels: it uses the file name).
      for (var i = 1; i <= 20; i++) {
        try { await LN.createChannel({ id: 'doora_alarm_' + pad(i), name: 'DOORA alarm sound ' + i, description: 'Loud wake-up alarm', importance: 5, visibility: 1, sound: 'alarm_' + pad(i) + '.wav', vibration: true, lights: true }); } catch (e) { /* iOS */ }
        try { await LN.createChannel({ id: 'doora_notify_' + pad(i), name: 'DOORA notification sound ' + i, importance: 4, visibility: 1, sound: 'notif_' + pad(i) + '.wav', vibration: true }); } catch (e) { /* iOS */ }
      }
      try { await LN.createChannel({ id: 'doora_notify_silent', name: 'DOORA silent alerts', importance: 2, visibility: 1, vibration: false }); } catch (e) { /* ignore */ }
      var p = await LN.checkPermissions(); if (p.display !== 'granted') p = await LN.requestPermissions();
      try { var x = await LN.checkExactNotificationSetting(); if (x && x.exact_alarm === 'prompt' || x && x.exact_alarm === 'denied') await LN.changeExactNotificationSetting(); } catch (e) { /* older Android */ }
      return p.display === 'granted';
    })();
    return ready;
  }
  async function syncAlarms() {
    if (!(await setup())) return;
    var list = []; try { list = JSON.parse(localStorage.getItem(ALARMS) || '[]') || []; } catch (e) { list = []; }
    try { var pend = await LN.getPending(); var mine = (pend.notifications || []).filter(function (n) { return n.extra && n.extra.doora === 'alarm'; }); if (mine.length) await LN.cancel({ notifications: mine.map(function (n) { return { id: n.id }; }) }); } catch (e) { /* ignore */ }
    var items = [];
    list.forEach(function (a) {
      var m = a && a.enabled && /^(\d{1,2}):(\d{2})$/.exec(String(a.time)); if (!m) return;
      var h = +m[1], mi = +m[2], base = { id: hash(String(a.id)), title: 'DOORA \u23F0 ' + a.time, body: String(a.label || 'Alarm'), channelId: 'doora_alarm_' + pad(soundNo(a.sound)), sound: 'alarm_' + pad(soundNo(a.sound)) + '.wav', smallIcon: 'ic_stat_icon', extra: { doora: 'alarm', alarmId: a.id } };
      if (a.repeat === 'once') { var d = new Date(); d.setHours(h, mi, 0, 0); if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1); base.schedule = { at: d, allowWhileIdle: true }; }
      else base.schedule = { on: { hour: h, minute: mi }, allowWhileIdle: true };
      items.push(base);
    });
    if (items.length) { try { await LN.schedule({ notifications: items }); } catch (e) { items.forEach(function (n) { delete n.smallIcon; }); try { await LN.schedule({ notifications: items }); } catch (e2) { /* ignore */ } } }
  }
  function later() { clearTimeout(timer); timer = setTimeout(syncAlarms, 600); }
  // re-sync whenever DOORA saves its alarm list
  var si = Storage.prototype.setItem; Storage.prototype.setItem = function (k) { var r = si.apply(this, arguments); if (k === ALARMS) later(); return r; };
  // lesson / system notifications: native notification with sound, delivered even if the WebView is paused
  var DEF = { timer: 'morning_chime', lesson: 'crystal_bell', error: 'double_knock' };
  function kindOf(tag) { tag = String(tag || ''); return /pomo|timer/.test(tag) ? 'timer' : /err|stop/.test(tag) ? 'error' : 'lesson'; }
  async function notify(title, body, tag) {
    if (!(await setup())) return;
    var cfg = {}; try { cfg = JSON.parse(localStorage.getItem('doora_notif_sounds_v1') || '{}') || {}; } catch (e) { cfg = {}; }
    var kind = kindOf(tag), key = cfg[kind] || DEF[kind], silent = key === 'silent', n = pad(soundNo(key));
    var item = { id: 1 + Math.floor(Math.random() * 90000), title: String(title).slice(0, 80), body: String(body).slice(0, 300), channelId: silent ? 'doora_notify_silent' : 'doora_notify_' + n, schedule: { at: new Date(Date.now() + 400), allowWhileIdle: true }, extra: { doora: 'notify' } };
    if (!silent) item.sound = 'notif_' + n + '.wav';
    try { await LN.schedule({ notifications: [item] }); } catch (e) { /* ignore */ }
  }
  // keep the process alive while a lesson is being generated (Android foreground service)
  var FG = P('ForegroundService'), fgOn = false;
  async function fg(on) {
    if (!FG || on === fgOn) return; fgOn = on;
    try { if (on) { await FG.requestPermissions(); await FG.startForegroundService({ id: 7001, title: 'DOORA', body: 'Generating your lessons\u2026 keep going in the background.', smallIcon: 'ic_stat_icon', silent: true }); } else await FG.stopForegroundService(); } catch (e) { fgOn = false; }
  }
  window.addEventListener('load', function () {
    var on = window.dooraNotify; window.dooraNotify = function (t, b, tag) { notify(t, b, tag); };
    var aw = window.aiWake; if (typeof aw === 'function') window.aiWake = function (v) { fg(!!v); return aw.apply(this, arguments); };
    syncAlarms();
  });
  var A = P('App'); if (A && A.addListener) A.addListener('resume', function () { later(); });
  window.DooraNativeBg = { syncAlarms: syncAlarms, notify: notify, testAlarm: function () { return notify('DOORA test', 'If you hear the sound, background sound works.', 'doora-test'); } };
})();
