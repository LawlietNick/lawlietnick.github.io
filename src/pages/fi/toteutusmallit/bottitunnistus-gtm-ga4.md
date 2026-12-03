---
layout: ../../../layouts/Base.astro
title: "Bottitunnistus selaimessa: pisteytys Tag Managerille ja GA4:lle"
description: "Skripti tarkistaa selaimesta 10 bottiin viittaavaa signaalia, laskee pisteet ja vie tuloksen dataLayeriin. Kokeile skriptiä omalla selaimellasi."
date: 2026-12-03
image: /images/blog/browser-bot-detection.jpeg
imageAlt: "Kilpikonna katsoo ihmeissään selaimen merkkivaloja, kun robotti kirjoittaa kannettavalla tietokoneella."
imageCredit: "Luotu OpenAI ImageGenillä"
category: templates
primaryCategory: analytics
order: 5
icon: "🤖"
summary: "Bottitunnistusskripti pisteyttää selaimen bottisignaalit ja vie tuloksen dataLayeriin. Ohje kattaa asennuksen sivuston koodiin tai GTM:ään sekä GTM-muuttujat ja GA4-määritykset."
tags: ["bottiliikenne", "GA4", "GTM", "dataLayer"]
alternate:
  lang: en
  href: /templates/browser-bot-detection-gtm-ga4/
citations:
  - name: "MDN: Navigator.webdriver"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/webdriver"
  - name: "MDN: NetworkInformation.rtt"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation/rtt"
  - name: "MDN: WEBGL_debug_renderer_info"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/WEBGL_debug_renderer_info"
---

Mistä tiedämme, onko verkkosivustolla vieraileva käyttäjä ihminen, botti vai tekoälyagentti? Selain ei välttämättä ole kovin yhteistyöhaluinen asian selvittämisessä. Kokosin kokeeksi skriptin, joka pisteyttää selaimesta löytyviä signaaleja. Voit aloittaa tutkimukset omasta selaimestasi.

## Testaa omalla selaimellasi

Sama skripti ajetaan tällä sivulla. Tulos lasketaan selaimessasi, eikä sitä lähetetä minnekään.

<div class="bot-check-demo" data-bot-demo>
  <p><strong>Luokitus:</strong> <code data-bot-field="bot_verdict">tulos näkyy, kun JavaScript on käytössä</code></p>
  <p><strong>Pisteet:</strong> <code data-bot-field="bot_score">–</code> · <strong>Syyt:</strong> <code data-bot-field="bot_reasons">–</code></p>
  <p><strong>Tarkistettu:</strong> <code data-bot-field="bot_checked_count">–</code> / <code data-bot-field="bot_total_checks">–</code> · <strong>Tila:</strong> <code data-bot-field="bot_check_status">–</code> · <strong>Versio:</strong> <code data-bot-field="bot_check_version">–</code></p>
  <table>
    <thead><tr><th scope="col">Signaali</th><th scope="col">Tulos</th></tr></thead>
    <tbody data-bot-signals></tbody>
  </table>
</div>

<script>
(function () {
  'use strict';
  var VERSION = '1.0.0';
  if (window.__botDetectionExecuted) return;
  window.__botDetectionExecuted = true;

  var WEIGHTS = {
    software_gpu: 4,
    software_gpu_generic: 2,
    window_equals_screen: 3,
    window_equals_screen_relaxed: 2,
    zero_rtt: 1,
    webdriver: 5,
    ua_platform_mismatch: 1,
    headless_ua: 5,
    screen_dimensions_zero: 2,
    languages_empty: 1
  };
  var THRESHOLDS = { likely_bot: 7, suspected_bot: 4, unsure: 1 };
  var signals = {};
  var reasons = [];
  var score = 0;

  function check(name, test) {
    try {
      var result = test();
      signals[name] = typeof result === 'boolean' ? result : null;
    } catch (e) {
      signals[name] = null;
    }
  }

  var renderer = null;
  var gl = null;
  try {
    var canvas = document.createElement('canvas');
    gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (gl) {
      var debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
    }
    if (typeof renderer !== 'string' || !renderer) renderer = null;
  } catch (e) {
    renderer = null;
  } finally {
    try {
      if (gl) {
        var loseContext = gl.getExtension('WEBGL_lose_context');
        if (loseContext) loseContext.loseContext();
      }
    } catch (e) {}
  }

  check('software_gpu', function () {
    if (renderer === null) return null;
    return /swiftshader|llvmpipe|softpipe/i.test(renderer);
  });
  check('software_gpu_generic', function () {
    if (renderer === null) return null;
    if (signals.software_gpu === true) return false;
    return /software|basic render driver/i.test(renderer);
  });
  renderer = null;

  check('window_equals_screen', function () {
    if (!window.screen || typeof screen.width !== 'number' || typeof screen.height !== 'number' ||
        typeof window.innerWidth !== 'number' || typeof window.innerHeight !== 'number' ||
        typeof window.devicePixelRatio !== 'number' || typeof navigator.maxTouchPoints !== 'number') return null;
    return window.innerWidth === screen.width && window.innerHeight === screen.height &&
      window.devicePixelRatio === 1 && navigator.maxTouchPoints === 0 &&
      screen.width >= 1024 && screen.height > 0;
  });
  check('window_equals_screen_relaxed', function () {
    if (signals.window_equals_screen === true) return false;
    if (!window.screen || typeof screen.width !== 'number' || typeof screen.height !== 'number' ||
        typeof window.innerWidth !== 'number' || typeof window.innerHeight !== 'number' ||
        typeof navigator.maxTouchPoints !== 'number') return null;
    return Math.abs(window.innerWidth - screen.width) <= 1 &&
      Math.abs(window.innerHeight - screen.height) <= 1 &&
      navigator.maxTouchPoints === 0 && screen.width >= 1024 && screen.height > 0;
  });
  check('zero_rtt', function () {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!c || typeof c.rtt !== 'number') return null;
    return c.rtt === 0;
  });
  check('webdriver', function () {
    if (typeof navigator.webdriver !== 'boolean') return null;
    return navigator.webdriver === true;
  });
  check('ua_platform_mismatch', function () {
    var ua = navigator.userAgent || '';
    var platform = navigator.platform || '';
    if (!ua || !platform) return null;
    if (/Windows/i.test(ua)) return !/Win/i.test(platform);
    if (/Macintosh/i.test(ua)) return !/Mac/i.test(platform);
    return null;
  });
  check('headless_ua', function () {
    var ua = navigator.userAgent || '';
    if (!ua) return null;
    return /HeadlessChrome/i.test(ua);
  });
  check('screen_dimensions_zero', function () {
    if (!window.screen || typeof screen.width !== 'number' || typeof screen.height !== 'number') return null;
    return screen.width === 0 || screen.height === 0;
  });
  check('languages_empty', function () {
    if (!navigator.languages || typeof navigator.languages.length !== 'number') return null;
    return navigator.languages.length === 0;
  });

  var checkedCount = 0;
  var unavailableCount = 0;
  Object.keys(WEIGHTS).forEach(function (name) {
    var result = signals[name];
    if (result === null) { unavailableCount++; return; }
    checkedCount++;
    if (result === true) { reasons.push(name); score += WEIGHTS[name]; }
  });

  var automationDetected = signals.webdriver === true || signals.headless_ua === true;
  var verdict;
  if (automationDetected) verdict = 'likely_automated';
  else if (checkedCount === 0) verdict = 'unknown';
  else if (score >= THRESHOLDS.likely_bot) verdict = 'likely_bot';
  else if (score >= THRESHOLDS.suspected_bot) verdict = 'suspected_bot';
  else if (score >= THRESHOLDS.unsure) verdict = 'unsure';
  else verdict = 'no_signals';

  var status = checkedCount === 0 ? 'unavailable' : unavailableCount > 0 ? 'partial' : 'completed';

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'bot_check',
    bot_verdict: verdict,
    bot_score: score,
    bot_reasons: reasons.join(',') || 'none',
    bot_signal_count: reasons.length,
    bot_checked_count: checkedCount,
    bot_unavailable_count: unavailableCount,
    bot_total_checks: Object.keys(WEIGHTS).length,
    bot_automation_detected: automationDetected,
    bot_check_version: VERSION,
    bot_check_status: status,
    bot_signals: signals
  });
})();

// Näyttää viimeisimmän bot_check-tuloksen dataLayerista.
(function () {
  var box = document.querySelector('[data-bot-demo]');
  var r = (window.dataLayer || []).filter(function (e) { return e && e.event === 'bot_check'; }).pop();
  if (!box || !r) return;
  box.querySelectorAll('[data-bot-field]').forEach(function (el) {
    el.textContent = String(r[el.getAttribute('data-bot-field')]);
  });
  var label = { true: 'havaittu', false: 'ei havaittu', null: 'ei tarkistettu' };
  var tbody = box.querySelector('[data-bot-signals]');
  Object.keys(r.bot_signals).forEach(function (name) {
    var tr = tbody.insertRow();
    tr.insertCell().textContent = name;
    tr.insertCell().textContent = label[String(r.bot_signals[name])];
  });
})();

</script>

## Miten pisteet lasketaan?

| Pisteet | `bot_verdict` | Tulkinta |
| --- | --- | --- |
| 0 | `no_signals` | Ei havaittuja bottisignaaleja |
| 1–3 | `unsure` | Yksittäisiä heikkoja signaaleja |
| 4–6 | `suspected_bot` | Epäilyttävä selainympäristö |
| 7+ | `likely_bot` | Useita bottiin viittaavia signaaleja |
| Pisteistä riippumatta | `likely_automated` | Suora automaatioon viittaava signaali |
| Ei yhtään tarkistusta | `unknown` | Selain ei antanut tehdä yhtäkään tarkistusta |

Skripti antaa luokituksen `likely_automated` pisteistä riippumatta, jos selain ilmoittaa olevansa automaation ohjauksessa tai user agent -merkkijono sisältää `HeadlessChrome`-tunnisteen.

Kun tarkistuksia voitiin tehdä, nolla pistettä kertoo, ettei niissä havaittu bottiin viittaavia signaaleja.

## Bottitunnistusskripti

Skripti tarkistaa 10 signaalia ja raportoi jokaisen tarkistuksen tuloksen erikseen. Samasta havainnosta saa pisteet vain kerran. Skripti suoritetaan kerran sivulatausta kohden, vaikka se olisi lisätty sivulle kahdesti.

Molemmissa asennustavoissa käytetään samaa koodia. Asennustapa vaikuttaa siihen, missä vaiheessa sivun latausta skripti suoritetaan.

### Asennus sivuston koodiin

Lisää skripti HTML-dokumentin `<head>`-osioon ennen Google Tag Managerin koodia. Tulos on silloin dataLayerissa jo GTM:n latautuessa.

Suosittelen tätä tapaa, jos voit muokata sivuston koodia.

- **Tulos on käytettävissä ennen GTM:n latautumista.** Jos asennat skriptin GTM:ään, tuloksen saatavuus `page_view`-tapahtumalle riippuu laukaisimesta ja tagien suoritusjärjestyksestä.
- **Tunnistus toimii GTM:n tagiasetuksista riippumatta.** Voit muuttaa tagien asetuksia myöhemmin ilman, että skriptin suoritus muuttuu.
- **Skripti suoritetaan sivun latauksen alussa.** Jos otat myöhemmin käyttöön latauksen alkuun sidottuja signaaleja, tarkistukset voi tehdä ennen muuta koodia.

### Koodi

Jokaisella tarkistuksella on kolme mahdollista tulosta: `true` (signaali havaittu), `false` (ei havaittu) tai `null` (tarkistusta ei voitu tehdä).

<div class="code-accordion" data-code-accordion>
<div class="code-accordion__content" id="bot-detection-script" data-code-accordion-content>

```html
<script>
/*
 * Bot Detection v1.0.0
 *
 * Tunnistaa botteihin ja automaatioon viittaavia signaaleja,
 * laskee niistä pisteet ja vie tuloksen dataLayeriin.
 * Enemmän pisteitä = enemmän epäilyttäviä havaintoja.
 *
 * Sijoitus: <head>-osioon ennen Google Tag Manageria
 * tai GTM:n Custom HTML -tagiin (Initialization - All Pages).
 * Ei estä liikennettä eikä tagien laukeamista.
 * Ei lähetä tietoja suoraan ulkopuolisiin palveluihin.
 * Ei käytä evästeitä tai localStoragea.
 * Painot ja kynnysarvot ovat alustavia.
 *
 * Tiedostetut haasteet:
 * - Skripti tunnistaa selainympäristön, ei käyttäjää. Agentti, joka ohjaa
 *   oikeaa selainta oikealla koneella (esim. Ego Lite), saa 0 pistettä.
 * - Käyttäytymistä (klikkaukset, vieritys, ajoitus) ei mitata.
 * - Yksittäinen signaali voi syntyä myös ihmiselle, esim. koko näytön
 *   ikkuna tai sovellukseen upotettu selainnäkymä.
 */
(function () {
  'use strict';

  var VERSION = '1.0.0';

  // Estetään suorittaminen kahdesti samalla sivulla.
  if (window.__botDetectionExecuted) return;
  window.__botDetectionExecuted = true;

  // Tunnistussignaalien painoarvot.
  var WEIGHTS = {
    software_gpu: 4,
    software_gpu_generic: 2,
    window_equals_screen: 3,
    window_equals_screen_relaxed: 2,
    zero_rtt: 1,
    webdriver: 5,
    ua_platform_mismatch: 1,
    headless_ua: 5,
    screen_dimensions_zero: 2,
    languages_empty: 1
  };

  // Luokittelun kynnysarvot.
  var THRESHOLDS = { likely_bot: 7, suspected_bot: 4, unsure: 1 };

  var signals = {};
  var reasons = [];
  var score = 0;

  // true = havaittu, false = ei havaittu, null = ei voitu tarkistaa
  function check(name, test) {
    try {
      var result = test();
      signals[name] = typeof result === 'boolean' ? result : null;
    } catch (e) {
      signals[name] = null;
    }
  }

  // 1. GRAFIIKKASUORITIN
  var renderer = null;
  var gl = null;
  try {
    var canvas = document.createElement('canvas');
    gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (gl) {
      var debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
    }
    if (typeof renderer !== 'string' || !renderer) renderer = null;
  } catch (e) {
    renderer = null;
  } finally {
    try {
      if (gl) {
        var loseContext = gl.getExtension('WEBGL_lose_context');
        if (loseContext) loseContext.loseContext();
      }
    } catch (e) {}
  }

  // Tunnetut ohjelmalliset grafiikkasuorittimet.
  check('software_gpu', function () {
    if (renderer === null) return null;
    return /swiftshader|llvmpipe|softpipe/i.test(renderer);
  });

  // Muut ohjelmalliseen grafiikkaan viittaavat tunnisteet.
  check('software_gpu_generic', function () {
    if (renderer === null) return null;
    if (signals.software_gpu === true) return false;
    return /software|basic render driver/i.test(renderer);
  });

  // Raakaa GPU-tietoa ei säilytetä.
  renderer = null;

  // 2. SELAINIKKUNA VASTAA NÄYTÖN KOKOA
  check('window_equals_screen', function () {
    if (!window.screen || typeof screen.width !== 'number' || typeof screen.height !== 'number' ||
        typeof window.innerWidth !== 'number' || typeof window.innerHeight !== 'number' ||
        typeof window.devicePixelRatio !== 'number' || typeof navigator.maxTouchPoints !== 'number') return null;
    return window.innerWidth === screen.width && window.innerHeight === screen.height &&
      window.devicePixelRatio === 1 && navigator.maxTouchPoints === 0 &&
      screen.width >= 1024 && screen.height > 0;
  });

  // 3. SELAINIKKUNAN VÄLJEMPI KOKOTARKISTUS
  check('window_equals_screen_relaxed', function () {
    if (signals.window_equals_screen === true) return false;
    if (!window.screen || typeof screen.width !== 'number' || typeof screen.height !== 'number' ||
        typeof window.innerWidth !== 'number' || typeof window.innerHeight !== 'number' ||
        typeof navigator.maxTouchPoints !== 'number') return null;
    return Math.abs(window.innerWidth - screen.width) <= 1 &&
      Math.abs(window.innerHeight - screen.height) <= 1 &&
      navigator.maxTouchPoints === 0 && screen.width >= 1024 && screen.height > 0;
  });

  // 4. VERKON ILMOITTAMA VIIVE ON NOLLA
  // Haaste: selain pyöristää viiveen 25 ms:n tarkkuuteen, joten nopea
  // yhteys voi näyttää nollaa. Siksi painoarvo on vain 1.
  check('zero_rtt', function () {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!c || typeof c.rtt !== 'number') return null;
    return c.rtt === 0;
  });

  // 5. SELAIN ON AUTOMAATION OHJAUKSESSA
  // Haaste: lippu on true vain, kun selain on käynnistetty automaatiotilaan
  // (Selenium, Playwright). Jo käynnissä olevaa selainta ohjaava agentti
  // ei näy tässä.
  check('webdriver', function () {
    if (typeof navigator.webdriver !== 'boolean') return null;
    return navigator.webdriver === true;
  });

  // 6. USER AGENT JA ALUSTA EIVÄT TÄSMÄÄ
  check('ua_platform_mismatch', function () {
    var ua = navigator.userAgent || '';
    var platform = navigator.platform || '';
    if (!ua || !platform) return null;
    if (/Windows/i.test(ua)) return !/Win/i.test(platform);
    if (/Macintosh/i.test(ua)) return !/Mac/i.test(platform);
    return null; // Muut alustat jätetään tarkistamatta.
  });


  // 7. HEADLESS-SELAIN USER AGENTISSA
  check('headless_ua', function () {
    var ua = navigator.userAgent || '';
    if (!ua) return null;
    return /HeadlessChrome/i.test(ua);
  });

  // 8. NÄYTÖN MITAT OVAT NOLLA
  check('screen_dimensions_zero', function () {
    if (!window.screen || typeof screen.width !== 'number' || typeof screen.height !== 'number') return null;
    return screen.width === 0 || screen.height === 0;
  });

  // 9. SELAIMEN KIELIASETUKSET PUUTTUVAT
  check('languages_empty', function () {
    if (!navigator.languages || typeof navigator.languages.length !== 'number') return null;
    return navigator.languages.length === 0;
  });

  // PISTEIDEN LASKENTA
  var checkedCount = 0;
  var unavailableCount = 0;
  Object.keys(WEIGHTS).forEach(function (name) {
    var result = signals[name];
    if (result === null) { unavailableCount++; return; }
    checkedCount++;
    if (result === true) { reasons.push(name); score += WEIGHTS[name]; }
  });

  // AUTOMAATION TUNNISTAMINEN
  var automationDetected = signals.webdriver === true || signals.headless_ua === true;

  // LIIKENTEEN LUOKITTELU
  var verdict;
  if (automationDetected) verdict = 'likely_automated';
  else if (checkedCount === 0) verdict = 'unknown';
  else if (score >= THRESHOLDS.likely_bot) verdict = 'likely_bot';
  else if (score >= THRESHOLDS.suspected_bot) verdict = 'suspected_bot';
  else if (score >= THRESHOLDS.unsure) verdict = 'unsure';
  else verdict = 'no_signals';

  // TARKISTUSTEN TILA
  var status = checkedCount === 0 ? 'unavailable' : unavailableCount > 0 ? 'partial' : 'completed';

  // TULOSTEN VIENTI DATALAYERIIN
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'bot_check',
    bot_verdict: verdict,
    bot_score: score,
    bot_reasons: reasons.join(',') || 'none',
    bot_signal_count: reasons.length,
    bot_checked_count: checkedCount,
    bot_unavailable_count: unavailableCount,
    bot_total_checks: Object.keys(WEIGHTS).length,
    bot_automation_detected: automationDetected,
    bot_check_version: VERSION,
    bot_check_status: status,
    bot_signals: signals
  });
})();
</script>
```

</div>
<button class="code-accordion__toggle" type="button" aria-expanded="false" aria-controls="bot-detection-script" data-code-accordion-toggle data-collapsed-label="Näytä koko skripti" data-expanded-label="Piilota koko skripti">Näytä koko skripti</button>
</div>

## Miltä tulokset näyttävät käytännössä?

| Tilanne | Pisteet | Luokitus | Syyt |
| --- | --- | --- | --- |
| Tavallinen selain | 0 | `no_signals` | Ei havaittuja signaaleja |
| Koko näytön kokoinen selainikkuna | 3 | `unsure` | `window_equals_screen` |
| Selain käyttää SwiftShaderia | 4 | `suspected_bot` | `software_gpu` |
| SwiftShader ja koko näytön kokoinen ikkuna | 7 | `likely_bot` | `software_gpu`, `window_equals_screen` |
| Playwright tai Selenium | 5 | `likely_automated` | `webdriver`, kun automaatiolippu on käytössä |
| Headless-selain, SwiftShader ja koko näytön kokoinen ikkuna | 12 | `likely_automated` | `headless_ua`, `software_gpu`, `window_equals_screen` |

Todelliset pisteet riippuvat selaimessa havaituista signaaleista.

## Google Tag Managerin muuttujat

Luo GTM:ään alla olevat Data Layer Variable -muuttujat. Valitse kullekin muuttujalle kohdassa **Data Layer Version** arvo **2**.

| Muuttujan nimi GTM:ssä | Data Layer Variable Name | Kuvaus |
| --- | --- | --- |
| DLV - Bot Verdict | `bot_verdict` | Luokitus: `no_signals`, `unsure`, `suspected_bot`, `likely_bot`, `likely_automated` tai `unknown` |
| DLV - Bot Score | `bot_score` | Havaittujen signaalien painoarvojen summa |
| DLV - Bot Reasons | `bot_reasons` | Havaitut signaalit pilkulla erotettuna, esimerkiksi `software_gpu,window_equals_screen`. `none`, jos mitään ei havaittu |
| DLV - Bot Signal Count | `bot_signal_count` | Havaittujen signaalien määrä |
| DLV - Bot Checked Count | `bot_checked_count` | Niiden tarkistusten määrä, jotka selain antoi tehdä |
| DLV - Bot Unavailable Count | `bot_unavailable_count` | Niiden tarkistusten määrä, joita ei voitu tehdä, esimerkiksi siksi, että selain piilottaa tiedon |
| DLV - Bot Automation Detected | `bot_automation_detected` | `true`, jos selain ilmoittaa olevansa automaation ohjauksessa tai user agent kertoo headless-selaimesta |
| DLV - Bot Check Version | `bot_check_version` | Skriptin versio. Erottaa eri painoilla ja kynnysarvoilla kerätyn datan |
| DLV - Bot Check Status | `bot_check_status` | `completed` = kaikki tarkistukset tehtiin, `partial` = osa jäi tekemättä, `unavailable` = yhtäkään ei voitu tehdä |
| DLV - Bot Signal - Software GPU | `bot_signals.software_gpu` | Grafiikka piirretään tunnetulla ohjelmallisella suorittimella (SwiftShader, llvmpipe, softpipe) |
| DLV - Bot Signal - Software GPU Generic | `bot_signals.software_gpu_generic` | Grafiikkasuorittimen nimi viittaa muuten ohjelmalliseen piirtoon, esimerkiksi Microsoft Basic Render Driver |
| DLV - Bot Signal - Window Equals Screen | `bot_signals.window_equals_screen` | Selainikkunan sisämitat vastaavat näytön mittoja. Pikselisuhde on 1, eikä selain ilmoita kosketuspisteitä |
| DLV - Bot Signal - Window Equals Screen Relaxed | `bot_signals.window_equals_screen_relaxed` | Sama kuin edellä yhden pikselin toleranssilla ja ilman pikselisuhteen ehtoa |
| DLV - Bot Signal - Zero RTT | `bot_signals.zero_rtt` | Selaimen ilmoittama verkon viive (RTT) on 0 ms |
| DLV - Bot Signal - Webdriver | `bot_signals.webdriver` | `navigator.webdriver` on `true`, eli selain on automaation ohjauksessa |
| DLV - Bot Signal - UA Platform Mismatch | `bot_signals.ua_platform_mismatch` | User agent -merkkijonon ilmoittama Windows- tai macOS-alusta ei vastaa `navigator.platform`-arvoa |
| DLV - Bot Signal - Headless UA | `bot_signals.headless_ua` | User agent sisältää tunnisteen HeadlessChrome |
| DLV - Bot Signal - Screen Dimensions Zero | `bot_signals.screen_dimensions_zero` | Näytön leveys tai korkeus on 0 |
| DLV - Bot Signal - Languages Empty | `bot_signals.languages_empty` | Selain ei ilmoita yhtään kieliasetusta |

## Mitä tietoja GA4:ään kannattaa lähettää?

Lähettäisin alkuun alla olevat tiedot `page_view`-tapahtuman mukana. Yksittäisiä tunnistussignaaleja varten ei tässä vaiheessa tarvita omia muokattuja ulottuvuuksia.

| Event parameter | GTM-muuttuja | GA4-rekisteröinti |
| --- | --- | --- |
| `bot_verdict` | DLV - Bot Verdict | Custom dimension |
| `bot_score` | DLV - Bot Score | Custom metric |
| `bot_reasons` | DLV - Bot Reasons | Tarvittaessa custom dimension |
| `bot_signal_count` | DLV - Bot Signal Count | Custom metric |
| `bot_checked_count` | DLV - Bot Checked Count | Custom metric |
| `bot_check_version` | DLV - Bot Check Version | Custom dimension |
| `bot_check_status` | DLV - Bot Check Status | Custom dimension |

Näin ei tarvitse lähettää erillistä GA4:n `bot_check`-tapahtumaa.

`bot_reasons` kannattaa analysoida BigQueryssä. Signaalien yhdistelmistä syntyy paljon eri arvoja, ja GA4 voi koota osan niistä riville `(other)`.

### GA4:ään lisättävät muokatut ulottuvuudet

Lisää nämä GA4:ssä kohdassa Admin → Custom definitions → Create custom dimension.

| Dimension name | Scope | Description | Event parameter |
| --- | --- | --- | --- |
| Bot Verdict | Event | Bottitunnistuksen luokitus: no_signals, unsure, suspected_bot, likely_bot, likely_automated tai unknown. | `bot_verdict` |
| Bot Check Version | Event | Bottitunnistusskriptin versio. Erottaa eri painoilla ja kynnysarvoilla kerätyn datan. | `bot_check_version` |
| Bot Check Status | Event | Tehtiinkö tarkistukset: completed = kaikki, partial = osa, unavailable = ei yhtään. | `bot_check_status` |
| Bot Reasons | Event | Havaitut bottisignaalit pilkulla erotettuna, none, jos havaintoja ei ole. Valinnainen, analysoi ensisijaisesti BigQueryssä. | `bot_reasons` |

### GA4:ään lisättävät muokatut mittarit

Lisää nämä samassa näkymässä välilehdellä Custom metrics → Create custom metric.

| Metric name | Description | Scope | Parameter name | Unit of measurement |
| --- | --- | --- | --- | --- |
| Bot Score | Sum of the weights of the bot signals detected when the page loaded. A higher score means more suspicious signals. | Event | `bot_score` | Standard |
| Bot Signal Count | Number of bot signals detected when the page loaded. | Event | `bot_signal_count` | Standard |
| Bot Checked Count | Number of bot detection checks the browser allowed to run when the page loaded. | Event | `bot_checked_count` | Standard |

## Milloin liikennettä kannattaa suodattaa?

Kerää ensin 2–4 viikon ajalta havaintoja ja tarkista niiden laatu. Päätä sen jälkeen, miten käsittelet eri luokituksia raporteissa.

| Luokitus | Mitä tehdä |
| --- | --- |
| `no_signals`, `unsure`, `unknown` | Pidä raporteissa |
| `suspected_bot` | Tarkastele erikseen |
| `likely_bot`, `likely_automated` | Harkitse suodattamista |

Tarkastele luokituksia yhdessä muiden tietojen kanssa:

- liikenteen lähde ja tulotapa
- laskeutumissivu
- maa, selain ja käyttöjärjestelmä
- sitoutumisaste ja konversioaste
- sivulatausten määrä istuntoa kohden

## Huomioitavaa ennen käyttöönottoa

WebDriver on selaimen standardoitu automaatiosignaali. RTT puolestaan pyöristetään 25 millisekunnin tarkkuuteen, joten sille annetaan vain yksi piste. WebGL-tarkistus voi jäädä tekemättä selaimen tietosuoja-asetusten takia.

Painoarvoja ja kynnysarvoja ei ole vielä testattu oikealla datalla. Selvitä ennen tuotantokäyttöä, mitä tietosuojavaatimuksia selaintietojen lukemiseen liittyy ja hidastaako skripti sivua. Arvioi suostumuksen tarve myös silloin, kun skripti ei käytä evästeitä.

Voit käyttää havaintoja Google Tag Managerissa ja tarkistaa kynnysarvot myöhemmin kertyneen datan perusteella.

## Miksi skripti ei tunnista agentin ohjaamaa selainta?

Testasin skriptiä Ego Lite -selaimella, jota tekoälyagentti ohjasi.

Kun skripti oli sivun koodissa, agentin selain sai kaikilla kolmella käynnillä 0 pistettä ja luokituksen `no_signals`. Selain ei ilmoittanut olevansa automaation ohjauksessa. Sen user agent -merkkijonossa ei ollut `HeadlessChrome`-tunnistetta, ja selain piirsi grafiikan näytönohjaimella.

Skripti tarkistaa selainympäristön ominaisuuksia, eikä se näissä testeissä tunnistanut agentin ohjaamaa selainta automaatioksi. Käyttäytymiseen perustuvat signaalit vaatisivat erillisiä tarkistuksia.

Skriptissä on puutteita, joihin en ole vielä keksinyt järkevää ratkaisua. Agentin ohjaama selain näyttää ympäristöltään tavalliselta selaimelta, joten eron pitäisi löytyä siitä, miten sivua käytetään.

Yksi vaihtoehto on lähettää klikkauksen mukana tieto siitä, miten klikkaus tehtiin:

- `isTrusted` kertoo, tuliko klikkaus käyttäjän syötteestä vai sivun skriptin `element.click()`-kutsusta.
- `pointerType` kertoo, käytettiinkö hiirtä, kosketusta vai kynää.
- Hiiren liike kertoo, liikkuiko osoitin ennen klikkausta vai ilmestyikö klikkaus suoraan elementin päälle.

En ole lisännyt näitä, koska jokaisessa on oma ongelmansa:

- Näppäimistöllä tehty klikkaus ei sisällä hiiren liikettä. Liikkeeseen perustuva signaali leimaisi näppäimistön ja ruudunlukijan käyttäjät boteiksi.
- Agentti voi lähettää klikkauksen selaimen kehittäjärajapinnan (Chrome DevTools Protocol) kautta. Silloin `isTrusted` on `true`, ja hiiren liikkeen voi simuloida.
- Yksittäinen klikkaus kertoo vähän. Luotettava arvio vaatisi liikkeiden keräämistä koko istunnon ajalta, mikä lisää koodia ja tietosuojakysymyksiä.
