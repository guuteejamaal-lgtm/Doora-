/* DOORA native shell helpers: keep every link inside the app, and give power-saving guidance. */
(function () {
  'use strict';
  var cap = window.Capacitor, native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  function plugin(n) { return cap && cap.Plugins && cap.Plugins[n]; }
  function external(u) { try { return new URL(u, location.href).origin !== location.origin; } catch (e) { return false; } }
  function openIn(u) { var B = plugin('Browser'); if (native && B) { B.open({ url: u }); return true; } return false; }
  // 1) never let a link or window.open leave the app container
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return; var h = a.getAttribute('href');
    if (!/^https?:/i.test(h) || !external(h)) return;
    if (openIn(h)) e.preventDefault(); else { a.target = '_blank'; a.rel = 'noopener'; }   // PWA: opens in the in-app browser sheet, DOORA stays alive
  }, true);
  var wo = window.open; window.open = function (u) { if (u && external(u) && openIn(u)) return null; return wo.apply(window, arguments); };
  // 2) battery / power management: ask Android to exempt DOORA, otherwise show device steps once
  window.DooraPower = {
    async request() {
      var P = plugin('BatteryOptimization');
      if (native && P && P.requestIgnoreBatteryOptimization) { try { await P.requestIgnoreBatteryOptimization(); return 'requested'; } catch (e) { /* fall through */ } }
      return 'manual';
    },
    steps: 'Settings > Battery > DOORA (or Chrome) > "Unrestricted" / "No restrictions". On Tecno, Infinix, Itel, Xiaomi, Oppo and Samsung also enable Auto-start and lock DOORA in the recent-apps list. On iPhone turn off Low Power Mode while a lesson is generating.'
  };
  window.addEventListener('DOMContentLoaded', function () {
    var shown = ''; try { shown = localStorage.getItem('doora_power_hint') || ''; } catch (e) { /* ignore */ }
    if (shown) return;
    setTimeout(function () {
      var b = document.createElement('div'); b.style.cssText = 'position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:9999;background:#1e1b4b;color:#fff;border:1px solid #6366f1;border-radius:14px;padding:12px;font:600 12px/1.5 system-ui';
      b.innerHTML = '<div style="margin-bottom:8px">Power saver can pause DOORA in the background, so alarms and lesson alerts may be late.</div><div style="font-weight:400;opacity:.85;margin-bottom:10px">' + window.DooraPower.steps + '</div><button type="button" id="pw-ok" style="background:#6366f1;border-radius:10px;padding:6px 12px;font-weight:700">Fix it</button> <button type="button" id="pw-x" style="padding:6px 12px">Later</button>';
      document.body.appendChild(b);
      b.querySelector('#pw-ok').onclick = async function () { await window.DooraPower.request(); try { localStorage.setItem('doora_power_hint', '1'); } catch (e) { /* ignore */ } b.remove(); };
      b.querySelector('#pw-x').onclick = function () { b.remove(); };
    }, 4000);
  });
})();
