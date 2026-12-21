// Eingebunden in: beitreten/index.html (Crew-Einladung piked.app/beitreten#CODE, wie CarpD).
// Eigene Datei statt <script>…</script> in der Seite – so braucht eine Content-Security-Policy keine eingebauten Skripte.
(function () {
  'use strict';
  var START = new Date('2027-05-01T00:00:00+02:00'); // wie START_TAG in der App (src/abo/zugang.ts)
  var EN = {
    titelSeite: 'Invitation to a PikeD crew',
    titel: 'You’ve been invited to a crew',
    intro: 'A mate is inviting you to their crew on PikeD – the app for predator and lure anglers. In a crew you see each other’s catches, plan fishing days together and chat. Spots stay secret.',
    codeLabel: 'Your invitation code', kopieren: 'Copy code', kopiert: 'Copied', gueltig: 'The code is valid for 7 days.',
    oeffnen: 'Open in PikeD',
    ohneCode: 'This link has no code. Ask the crew owner for a new one – a code is valid for 7 days.',
    schritteTitel: 'How to join', schritt1: 'Install and open PikeD',
    schritt2: 'Sign in with Apple, Google or your email and choose a nickname',
    schritt3: 'Tap this link again – or enter the code in PikeD under More → My crews → Join with a code',
    vorStart: 'PikeD launches on 1 May 2027 on the App Store. Join the waiting list now – until launch you can also get in as a test angler (while places last).',
    warteliste: 'Join the waiting list', appStore: 'Download on the App Store', impressum: 'Imprint', datenschutz: 'Privacy'
  };
  var wahl = new URLSearchParams(location.search).get('sprache'); // zum Ausprobieren: ?sprache=en
  var sp = (wahl || navigator.language || 'de').slice(0, 2).toLowerCase() === 'de' ? 'de' : 'en';
  document.documentElement.lang = sp; // vor dem Besucherzähler (zählt die Sprache)
  var t = sp === 'en' ? EN : { kopiert: 'Kopiert' };
  if (t.titelSeite) document.title = t.titelSeite;
  document.querySelectorAll('[data-t]').forEach(function (el) {
    var k = el.getAttribute('data-t');
    if (t[k]) el.textContent = t[k];
  });

  // Code aus dem Teil hinter dem # (wie die App: Buchstaben, Ziffern, Bindestrich)
  var roh = '';
  try { roh = decodeURIComponent((location.hash || '').slice(1)); } catch (e) { roh = ''; }
  var code = roh.trim().toUpperCase();
  if (/^[A-Z0-9-]{4,20}$/.test(code)) {
    document.getElementById('mit-code').hidden = false;
    document.getElementById('code').textContent = code;
    document.getElementById('oeffnen').setAttribute('href', 'piked://beitreten?code=' + encodeURIComponent(code));
    var knopf = document.getElementById('kopieren');
    knopf.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { knopf.textContent = t.kopiert; }).catch(function () {});
    });
  } else {
    document.getElementById('ohne-code').hidden = false;
  }

  // Vor dem Start: Warteliste; ab dem Start: App Store
  document.getElementById(new Date() < START ? 'vor-start' : 'nach-start').hidden = false;
})();
