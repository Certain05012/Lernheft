'use strict';
// Gesten am Apple Pencil (iPad-App): was die Oberfläche mit dem Ereignis "lh-pencil" aus Sicherung.swift macht.
// Doppelt tippen = Radierer an/aus, zusammendrücken = Palette an der Stelle, über der der Stift schwebt; nichts davon
// mitten im Strich oder hinter einem offenen Dialog; umgestellte Gesten; Anzeige "Pencil prüfen" in den Einstellungen.
// Aufruf: node test/browser/pencil.js [ausgabeordner] -> pencil.json
const { starte, notizbuch, ausgabe } = require('./hilfe');
const fs = require('fs'), path = require('path');
const AUS = ausgabe('pencil');
(async () => {
  const t = await starte({ b: 1133, h: 744, dpr: 2, touch: true });
  const { page } = t;
  const r = {}, ok = (n, b, x) => { r[n] = b ? 'ok' : ['FEHLER', x]; if (!b) console.error(n, 'FEHLER ' + JSON.stringify(x)); };
  await notizbuch(page, { seiten: 1, zeilen: 0, name: 'Pencil' });
  await page.evaluate(() => {
    const cv = document.querySelector('.dok-bereich:not([hidden]) .lw-canvas');
    cv.setPointerCapture = () => {}; cv.releasePointerCapture = () => {}; cv.hasPointerCapture = () => true;
    window.__r = () => cv.parentElement.getBoundingClientRect();
    window.__ev = (typ, x, y, p) => { const h = __r(); cv.dispatchEvent(new PointerEvent(typ, { pointerId: 9, pointerType: 'pen', isPrimary: true, clientX: h.left + x, clientY: h.top + y, pressure: p, buttons: p ? 1 : 0, button: 0, width: 1, height: 1, bubbles: true, cancelable: true })); };
    window.__warte = ms => new Promise(f => setTimeout(f, ms));
    window.__pencil = async (art, pos) => { window.dispatchEvent(new CustomEvent('lh-pencil', { detail: pos ? { art, pos } : { art } })); await __warte(60); };
    window.__wz = () => Dokument.leinwand().einst.werkzeug;
    const lw = Dokument.leinwand(); lw.einst.gesten = {}; lw.setzeWerkzeug('marker'); lw.setzeWerkzeug('stift');
  });
  const doppel = await page.evaluate(async () => { const a = __wz(); await __pencil('doppeltipp'); const b = __wz(), m = document.body.innerText.includes('Radierer'); await __pencil('doppeltipp'); return [a, b, __wz(), m]; });
  ok('doppelt tippen: Radierer an und wieder Stift', doppel.join() === 'stift,radierer,stift,true', doppel);
  const marker = await page.evaluate(async () => { Dokument.leinwand().setzeWerkzeug('marker'); await __pencil('doppeltipp'); const b = __wz(); await __pencil('doppeltipp'); const c = __wz(); Dokument.leinwand().setzeWerkzeug('stift'); return [b, c]; });
  ok('doppelt tippen: zurück zum Marker', marker.join() === 'radierer,marker', marker);
  const alt = await page.evaluate(async () => { window.dispatchEvent(new CustomEvent('lh-pencil', { detail: 'doppeltipp' })); await __warte(60); const a = __wz(); Dokument.leinwand().setzeWerkzeug('stift'); return a; });
  ok('ältere App (nur die Art als Text)', alt === 'radierer', alt);
  const strich = await page.evaluate(async () => {
    const lw = Dokument.leinwand(), n = () => lw.inhalt(lw.seiten()[0].id).e.length, vor = n();
    __ev('pointerdown', 300, 300, 0.4);
    for (let i = 1; i <= 10; i++) { __ev('pointermove', 300 + i * 8, 300 + i * 2, 0.4); if (i === 5) { await __pencil('doppeltipp'); await __pencil('druecken'); } await __warte(8); }
    const mitten = __wz(), pal = !!document.querySelector('.lw-palette');
    __ev('pointerup', 380, 320, 0); await __warte(80);
    const neu = n() - vor;
    await __pencil('doppeltipp'); const danach = __wz(); lw.setzeWerkzeug('stift');
    return { mitten, pal, neu, danach };
  });
  ok('mitten im Strich: nichts wechselt, der Strich bleibt ganz', strich.mitten === 'stift' && !strich.pal && strich.neu === 1 && strich.danach === 'radierer', strich);
  const palette = await page.evaluate(async () => {
    const h = __r(); await __pencil('druecken', [h.left + 620, h.top + 420]);
    const p = document.querySelector('.lw-palette'); if (!p) return null;
    const q = p.getBoundingClientRect(); const aus = { mitte: q.left + q.width / 2 - h.left, unten: q.bottom - h.top };
    await __pencil('druecken'); aus.zu = !document.querySelector('.lw-palette'); return aus;
  });
  ok('zusammendrücken: Palette über der Stiftspitze, nochmal schliesst', !!palette && Math.abs(palette.mitte - 620) < 30 && palette.unten < 420 && palette.unten > 330 && palette.zu, palette);
  const rand = await page.evaluate(async () => { await __pencil('druecken', [-50, 4000]); const p = document.querySelector('.lw-palette'), h = __r(), q = p && p.getBoundingClientRect(); await __pencil('druecken'); return !!q && q.left >= h.left && q.right <= h.right && q.top >= h.top && q.bottom <= h.bottom; });
  ok('Stelle ausserhalb: Palette bleibt im Bild', rand, rand);
  const eigen = await page.evaluate(async () => { const lw = Dokument.leinwand(); lw.einst.gesten = { pencilDoppel: 'lasso', pencilDruecken: 'aus' }; await __pencil('doppeltipp'); const a = __wz(); await __pencil('druecken'); const b = !!document.querySelector('.lw-palette'); lw.einst.gesten = {}; lw.setzeWerkzeug('stift'); return [a, b]; });
  ok('umgestellte Gesten', eigen[0] === 'lasso' && eigen[1] === false, eigen);
  const dialog = await page.evaluate(async () => {
    window.Capacitor = {}; Einstellungen.zeige('gesten'); await __warte(250);
    const z = document.querySelector('[data-pencil-test]'), vor = z && z.textContent;
    await __pencil('doppeltipp'); const a = z.textContent, w = __wz(); await __pencil('druecken'); const b = z.textContent, pal = !!document.querySelector('.lw-palette');
    return { vor, a, b, w, pal };
  });
  await page.screenshot({ path: path.join(AUS, 'pruefen.png') });
  ok('Einstellungen: zeigt die Geste an, führt sie nicht aus', /doppelt tippen/.test(dialog.vor) && /doppelt getippt/.test(dialog.a) && /zusammengedrückt/.test(dialog.b) && dialog.w === 'stift' && !dialog.pal, dialog);
  const danach = await page.evaluate(async () => { document.querySelector('dialog[open] [data-abbrechen]').click(); delete window.Capacitor; await __warte(200); await __pencil('doppeltipp'); return __wz(); });
  ok('nach dem Dialog wieder aktiv', danach === 'radierer', danach);
  r.fehler = t.fehler.filter(x => !/Failed to load resource/.test(x));
  ok('keine Fehler in der Konsole', !r.fehler.length, r.fehler);
  fs.writeFileSync(path.join(AUS, 'pencil.json'), JSON.stringify(r, null, 2));
  const schlecht = Object.entries(r).filter(([k, v]) => k !== 'fehler' && v !== 'ok');
  console.log(schlecht.length ? `${schlecht.length} FEHLER` : 'Alles in Ordnung', '->', AUS);
  await t.zu();
  process.exit(schlecht.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
