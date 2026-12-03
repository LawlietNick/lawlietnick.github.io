---
layout: ../../layouts/Base.astro
title: "Browser bot detection for Google Tag Manager and GA4"
description: "Score 10 browser signals associated with bots, send the result to dataLayer and try the checks in your own browser."
date: 2026-12-03
image: /images/blog/browser-bot-detection.jpeg
imageAlt: "A puzzled turtle watches the indicators on a laptop screen as a robot types."
imageCredit: "Generated with OpenAI ImageGen"
category: templates
primaryCategory: analytics
order: 5
icon: "🤖"
summary: "Score browser signals and send the result to dataLayer. Install the script on your site or through Google Tag Manager and use the results in GA4."
tags: ["bot traffic", "GA4", "GTM", "dataLayer"]
alternate:
  lang: fi
  href: /fi/toteutusmallit/bottitunnistus-gtm-ga4/
citations:
  - name: "MDN: Navigator.webdriver"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/webdriver"
  - name: "MDN: NetworkInformation.rtt"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation/rtt"
  - name: "MDN: WEBGL_debug_renderer_info"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/WEBGL_debug_renderer_info"
---

How can you tell whether a visitor is a person, a bot, or an AI agent? The browser turns out to be a reluctant witness. I put together a script to see what the clues it does give us are worth. You can start with your own browser.

## Try it in your browser

This page runs the same script. Your browser calculates the result locally.

<div class="bot-check-demo" data-bot-demo>
  <p><strong>Verdict:</strong> <code data-bot-field="bot_verdict">Enable JavaScript to see the result</code></p>
  <p><strong>Score:</strong> <code data-bot-field="bot_score">–</code> · <strong>Reasons:</strong> <code data-bot-field="bot_reasons">–</code></p>
  <p><strong>Checks run:</strong> <code data-bot-field="bot_checked_count">–</code> / <code data-bot-field="bot_total_checks">–</code> · <strong>Status:</strong> <code data-bot-field="bot_check_status">–</code> · <strong>Version:</strong> <code data-bot-field="bot_check_version">–</code></p>
  <table>
    <thead><tr><th scope="col">Signal</th><th scope="col">Result</th></tr></thead>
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

// Display the latest bot_check result from dataLayer.
(function () {
  var box = document.querySelector('[data-bot-demo]');
  var r = (window.dataLayer || []).filter(function (e) { return e && e.event === 'bot_check'; }).pop();
  if (!box || !r) return;
  box.querySelectorAll('[data-bot-field]').forEach(function (el) {
    el.textContent = String(r[el.getAttribute('data-bot-field')]);
  });
  var label = { true: 'detected', false: 'not detected', null: 'not checked' };
  var tbody = box.querySelector('[data-bot-signals]');
  Object.keys(r.bot_signals).forEach(function (name) {
    var tr = tbody.insertRow();
    tr.insertCell().textContent = name;
    tr.insertCell().textContent = label[String(r.bot_signals[name])];
  });
})();
</script>

## How the score works

| Score | `bot_verdict` | What it means |
| --- | --- | --- |
| 0 | `no_signals` | No bot signals detected |
| 1–3 | `unsure` | A small number of weak signals |
| 4–6 | `suspected_bot` | Suspicious browser environment |
| 7 or more | `likely_bot` | Several signals associated with bots |
| Any score | `likely_automated` | A direct signal of browser automation |
| No checks completed | `unknown` | The browser provided no results for any check |

The script returns `likely_automated` regardless of the score if the browser reports that it is under automated control or its user agent string contains `HeadlessChrome`.

If at least one check ran, a score of zero means those checks found no bot signals.

## Bot detection script

The script checks 10 signals and reports each result separately. Overlapping checks count the same observation once. The script runs once per page load, even if you add it to the page twice.

Both installation methods use the same code. Where you install it determines when it runs during page load.

### Add the script to your site code

Place the script in the HTML document’s `<head>` before the Google Tag Manager snippet. The result will be in dataLayer by the time GTM loads.

I recommend this approach if you can edit the site code.

- **The result is ready before GTM loads.** If you install the script in GTM, the trigger and tag execution order determine whether the result is available for the `page_view` event.
- **The checks run independently of your GTM tag settings.** You can change those settings later without changing when the script runs.
- **The script runs early in the page load.** If you add checks later that depend on the start of the load, you can run them before other scripts.

### Script

Each check returns `true` when it detects the signal, `false` when it finds no signal, or `null` when the check could not run.

<div class="code-accordion" data-code-accordion>
<div class="code-accordion__content" id="bot-detection-script" data-code-accordion-content>

```html
<script>
/*
 * Bot Detection v1.0.0
 *
 * Checks for signals associated with bots or browser automation,
 * scores them and sends the result to dataLayer.
 * Higher scores indicate stronger evidence from the detected signals.
 *
 * Place in <head> before Google Tag Manager, or in a GTM Custom HTML tag
 * with the Initialization - All Pages trigger.
 * The script leaves traffic and tag firing alone. It uses no cookies
 * or localStorage and sends no data directly to external services.
 * Weights and thresholds are provisional.
 *
 * Known limitations
 * - The checks cover the browser environment. In the Ego Lite test,
 *   the agent-controlled browser scored zero.
 * - The script does not check clicks, scrolling or interaction timing.
 * - A person using a full-screen window or an in-app browser can also
 *   trigger an individual signal.
 */
(function () {
  'use strict';

  var VERSION = '1.0.0';

  // Run once per page load.
  if (window.__botDetectionExecuted) return;
  window.__botDetectionExecuted = true;

  // Signal weights.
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

  // Classification thresholds.
  var THRESHOLDS = { likely_bot: 7, suspected_bot: 4, unsure: 1 };

  var signals = {};
  var reasons = [];
  var score = 0;

  // true = detected, false = not detected, null = check unavailable
  function check(name, test) {
    try {
      var result = test();
      signals[name] = typeof result === 'boolean' ? result : null;
    } catch (e) {
      signals[name] = null;
    }
  }

  // 1. GRAPHICS RENDERER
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

  // Known software renderers.
  check('software_gpu', function () {
    if (renderer === null) return null;
    return /swiftshader|llvmpipe|softpipe/i.test(renderer);
  });

  // Other identifiers that suggest software rendering.
  check('software_gpu_generic', function () {
    if (renderer === null) return null;
    if (signals.software_gpu === true) return false;
    return /software|basic render driver/i.test(renderer);
  });

  // Discard the raw renderer string.
  renderer = null;

  // 2. BROWSER WINDOW MATCHES SCREEN SIZE
  check('window_equals_screen', function () {
    if (!window.screen || typeof screen.width !== 'number' || typeof screen.height !== 'number' ||
        typeof window.innerWidth !== 'number' || typeof window.innerHeight !== 'number' ||
        typeof window.devicePixelRatio !== 'number' || typeof navigator.maxTouchPoints !== 'number') return null;
    return window.innerWidth === screen.width && window.innerHeight === screen.height &&
      window.devicePixelRatio === 1 && navigator.maxTouchPoints === 0 &&
      screen.width >= 1024 && screen.height > 0;
  });

  // 3. BROWSER WINDOW SIZE WITH A TOLERANCE
  check('window_equals_screen_relaxed', function () {
    if (signals.window_equals_screen === true) return false;
    if (!window.screen || typeof screen.width !== 'number' || typeof screen.height !== 'number' ||
        typeof window.innerWidth !== 'number' || typeof window.innerHeight !== 'number' ||
        typeof navigator.maxTouchPoints !== 'number') return null;
    return Math.abs(window.innerWidth - screen.width) <= 1 &&
      Math.abs(window.innerHeight - screen.height) <= 1 &&
      navigator.maxTouchPoints === 0 && screen.width >= 1024 && screen.height > 0;
  });

  // 4. REPORTED NETWORK LATENCY IS ZERO
  // The browser rounds latency to the nearest 25 ms, so a fast connection
  // can report zero. This signal is worth one point.
  check('zero_rtt', function () {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!c || typeof c.rtt !== 'number') return null;
    return c.rtt === 0;
  });

  // 5. BROWSER REPORTS AUTOMATION
  // This checks the automation flag reported by the browser.
  check('webdriver', function () {
    if (typeof navigator.webdriver !== 'boolean') return null;
    return navigator.webdriver === true;
  });

  // 6. USER AGENT AND PLATFORM DO NOT MATCH
  check('ua_platform_mismatch', function () {
    var ua = navigator.userAgent || '';
    var platform = navigator.platform || '';
    if (!ua || !platform) return null;
    if (/Windows/i.test(ua)) return !/Win/i.test(platform);
    if (/Macintosh/i.test(ua)) return !/Mac/i.test(platform);
    return null; // Skip other platforms.
  });


  // 7. USER AGENT REPORTS A HEADLESS BROWSER
  check('headless_ua', function () {
    var ua = navigator.userAgent || '';
    if (!ua) return null;
    return /HeadlessChrome/i.test(ua);
  });

  // 8. A SCREEN DIMENSION IS ZERO
  check('screen_dimensions_zero', function () {
    if (!window.screen || typeof screen.width !== 'number' || typeof screen.height !== 'number') return null;
    return screen.width === 0 || screen.height === 0;
  });

  // 9. BROWSER REPORTS AN EMPTY LANGUAGE LIST
  check('languages_empty', function () {
    if (!navigator.languages || typeof navigator.languages.length !== 'number') return null;
    return navigator.languages.length === 0;
  });

  // CALCULATE THE SCORE
  var checkedCount = 0;
  var unavailableCount = 0;
  Object.keys(WEIGHTS).forEach(function (name) {
    var result = signals[name];
    if (result === null) { unavailableCount++; return; }
    checkedCount++;
    if (result === true) { reasons.push(name); score += WEIGHTS[name]; }
  });

  // CHECK FOR AUTOMATION
  var automationDetected = signals.webdriver === true || signals.headless_ua === true;

  // CLASSIFY THE VISIT
  var verdict;
  if (automationDetected) verdict = 'likely_automated';
  else if (checkedCount === 0) verdict = 'unknown';
  else if (score >= THRESHOLDS.likely_bot) verdict = 'likely_bot';
  else if (score >= THRESHOLDS.suspected_bot) verdict = 'suspected_bot';
  else if (score >= THRESHOLDS.unsure) verdict = 'unsure';
  else verdict = 'no_signals';

  // CHECK STATUS
  var status = checkedCount === 0 ? 'unavailable' : unavailableCount > 0 ? 'partial' : 'completed';

  // PUSH THE RESULT TO DATALAYER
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
<button class="code-accordion__toggle" type="button" aria-expanded="false" aria-controls="bot-detection-script" data-code-accordion-toggle data-collapsed-label="Show full script" data-expanded-label="Hide full script">Show full script</button>
</div>

## What the results look like

| Scenario | Score | Verdict | Reasons |
| --- | --- | --- | --- |
| Typical browser | 0 | `no_signals` | No signals detected |
| Browser window matches the screen size | 3 | `unsure` | `window_equals_screen` |
| Browser uses SwiftShader | 4 | `suspected_bot` | `software_gpu` |
| SwiftShader and a browser window matching the screen size | 7 | `likely_bot` | `software_gpu`, `window_equals_screen` |
| Playwright or Selenium | 5 | `likely_automated` | `webdriver` when the automation flag is set |
| Headless browser, SwiftShader and a browser window matching the screen size | 12 | `likely_automated` | `headless_ua`, `software_gpu`, `window_equals_screen` |

The actual score depends on the signals the script detects in the browser.

## Google Tag Manager variables

Create the following Data Layer Variables in GTM. Set **Data Layer Version** to **2** for each variable.

| GTM variable name | Data Layer Variable Name | Description |
| --- | --- | --- |
| DLV - Bot Verdict | `bot_verdict` | Classification. Possible values are `no_signals`, `unsure`, `suspected_bot`, `likely_bot`, `likely_automated` and `unknown` |
| DLV - Bot Score | `bot_score` | Sum of the weights of the detected signals |
| DLV - Bot Reasons | `bot_reasons` | Comma-separated signals, such as `software_gpu,window_equals_screen`. Returns `none` if no signals were detected |
| DLV - Bot Signal Count | `bot_signal_count` | Number of signals detected |
| DLV - Bot Checked Count | `bot_checked_count` | Number of checks that ran |
| DLV - Bot Unavailable Count | `bot_unavailable_count` | Number of checks that could not run, for example when the browser withholds the data |
| DLV - Bot Automation Detected | `bot_automation_detected` | `true` if the browser reports automated control or the user agent string identifies a headless browser |
| DLV - Bot Check Version | `bot_check_version` | Script version. Use it to distinguish results collected with different weights and thresholds |
| DLV - Bot Check Status | `bot_check_status` | `completed` when all checks ran, `partial` when some ran, and `unavailable` when none ran |
| DLV - Bot Signal - Software GPU | `bot_signals.software_gpu` | The browser uses a known software renderer such as SwiftShader, llvmpipe or softpipe |
| DLV - Bot Signal - Software GPU Generic | `bot_signals.software_gpu_generic` | The renderer name suggests software rendering, for example Microsoft Basic Render Driver |
| DLV - Bot Signal - Window Equals Screen | `bot_signals.window_equals_screen` | The browser’s inner dimensions match the screen, the device pixel ratio is 1 and the browser reports no touch points |
| DLV - Bot Signal - Window Equals Screen Relaxed | `bot_signals.window_equals_screen_relaxed` | A similar check with a one-pixel tolerance and no device pixel ratio requirement |
| DLV - Bot Signal - Zero RTT | `bot_signals.zero_rtt` | The browser reports a network round-trip time (RTT) of 0 ms |
| DLV - Bot Signal - Webdriver | `bot_signals.webdriver` | `navigator.webdriver` is `true`, which signals that the browser is under automated control |
| DLV - Bot Signal - UA Platform Mismatch | `bot_signals.ua_platform_mismatch` | The Windows or macOS platform in the user agent string disagrees with `navigator.platform` |
| DLV - Bot Signal - Headless UA | `bot_signals.headless_ua` | The user agent string contains `HeadlessChrome` |
| DLV - Bot Signal - Screen Dimensions Zero | `bot_signals.screen_dimensions_zero` | The reported screen width or height is 0 |
| DLV - Bot Signal - Languages Empty | `bot_signals.languages_empty` | The browser reports an empty language list |

## What should you send to GA4?

I’d start by sending the fields below with the `page_view` event. That gives you a combined score and verdict without creating a custom dimension for each signal.

| Event parameter | GTM variable | GA4 registration |
| --- | --- | --- |
| `bot_verdict` | DLV - Bot Verdict | Custom dimension |
| `bot_score` | DLV - Bot Score | Custom metric |
| `bot_reasons` | DLV - Bot Reasons | Optional custom dimension |
| `bot_signal_count` | DLV - Bot Signal Count | Custom metric |
| `bot_checked_count` | DLV - Bot Checked Count | Custom metric |
| `bot_check_version` | DLV - Bot Check Version | Custom dimension |
| `bot_check_status` | DLV - Bot Check Status | Custom dimension |

The `page_view` event can carry these fields on its own. A separate GA4 `bot_check` event is optional.

I’d analyze `bot_reasons` in BigQuery. The combinations of signals can produce many distinct values, and GA4 may group some of them in the `(other)` row.

### GA4 custom dimensions

In GA4, go to **Admin → Custom definitions → Create custom dimension**.

| Dimension name | Scope | Description | Event parameter |
| --- | --- | --- | --- |
| Bot Verdict | Event | Bot check classification. Possible values are `no_signals`, `unsure`, `suspected_bot`, `likely_bot`, `likely_automated` and `unknown`. | `bot_verdict` |
| Bot Check Version | Event | Script version. Distinguishes data collected with different weights and thresholds. | `bot_check_version` |
| Bot Check Status | Event | Indicates whether all, some or none of the checks ran. | `bot_check_status` |
| Bot Reasons | Event | Comma-separated bot signals, or `none` if no signals were detected. Optional. BigQuery is the preferred place to analyze this field. | `bot_reasons` |

### GA4 custom metrics

In the same view, go to **Custom metrics → Create custom metric**.

| Metric name | Description | Scope | Parameter name | Unit of measurement |
| --- | --- | --- | --- | --- |
| Bot Score | Sum of the weights of the bot signals detected when the page loaded. Higher scores indicate stronger evidence. | Event | `bot_score` | Standard |
| Bot Signal Count | Number of bot signals detected when the page loaded. | Event | `bot_signal_count` | Standard |
| Bot Checked Count | Number of bot detection checks that ran when the page loaded. | Event | `bot_checked_count` | Standard |

## When should you filter traffic?

Collect 2–4 weeks of data and check its quality before deciding how to handle each verdict in your reports.

| Verdict | What to do |
| --- | --- |
| `no_signals`, `unsure`, `unknown` | Keep in your reports |
| `suspected_bot` | Review separately |
| `likely_bot`, `likely_automated` | Consider filtering |

Review the verdicts alongside these fields and metrics.

- Traffic source and medium
- Landing page
- Country, browser and operating system
- Engagement rate and conversion rate
- Page loads per session

## Before you deploy

WebDriver is a standardized browser automation signal. Browsers round the reported RTT to the nearest 25 milliseconds, so the script gives it one point. Browser privacy settings can prevent the WebGL check from running.

I haven’t tested the scoring weights or thresholds on production traffic yet. Before deployment, check what privacy requirements apply to reading browser data and measure whether the script slows down your pages. Assess whether you need consent even for a script that uses no cookies.

You can use the results in Google Tag Manager and revisit the thresholds once you’ve collected some data.

## Why did the script miss an agent-controlled browser?

I tested the script in Ego Lite with an AI agent controlling the browser.

With the script installed in the page code, the agent’s browser scored zero and returned `no_signals` on all three visits. The browser reported no automated control, the user agent string contained no `HeadlessChrome` identifier, and the browser rendered graphics on a GPU.

The checks look at the browser environment. In these tests, that environment gave the script no evidence of automation. Signals based on how someone interacts with the page would need separate checks.

I haven’t found an interaction signal I’d trust on its own. The browser environment looked ordinary in this test, so I looked at what a click might tell us.

- `isTrusted` can help distinguish a browser-generated click from an `element.click()` call made by page JavaScript.
- `pointerType` tells you whether a pointer event came from a mouse, touch input or a pen.
- Pointer movement tells you whether the cursor moved before the click.

Each has a limitation, which is why I left them out.

- Keyboard users can activate an element without moving a pointer. A check that expects mouse movement could flag keyboard and screen reader users as bots.
- A click routed through the browser’s developer interface can still have `isTrusted` set to `true`, and pointer movement can be simulated.
- A single click tells you little. Looking for patterns across an entire session would add code and raise more privacy questions.
