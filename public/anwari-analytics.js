/* Optional Google Analytics. Fixed public pages only; no form or query data. */
(() => {
  'use strict';
  if (window.__anwariAnalyticsConsent) return;
  window.__anwariAnalyticsConsent = true;
  const ID = 'G-MR7589F2V4';
  const KEY = 'anwari-google-analytics-v1';
  const MAX_AGE = 180 * 86400000;
  const production = location.protocol === 'https:' && location.hostname === 'www.anwarilaw.ca';
  const routes = new Set(['/en', '/en/services', '/en/about', '/en/contact', '/ja', '/ja/services', '/ja/about', '/ja/contact']);
  const titles = { '/en': 'Anwari Law | Home', '/ja': 'Anwari Law | Home', services: 'Anwari Law | Services', about: 'Anwari Law | About', contact: 'Anwari Law | Contact' };
  const copy = {
    en: { title: 'Optional Google Analytics', text: 'May we use Google Analytics to understand visits to our public pages? It stays off unless you allow it. We do not send form details or URL query text. Your choice lasts 180 days and can be changed here anytime. This choice controls Google Analytics only.', allow: 'Allow Analytics', deny: 'No thanks', details: 'How Analytics works', settings: 'Analytics settings' },
    ja: { title: 'Google \u30a2\u30ca\u30ea\u30c6\u30a3\u30af\u30b9\uff08\u4efb\u610f\uff09', text: '\u516c\u958b\u30da\u30fc\u30b8\u306e\u95b2\u89a7\u72b6\u6cc1\u3092\u628a\u63e1\u3059\u308b\u305f\u3081\u3001Google \u30a2\u30ca\u30ea\u30c6\u30a3\u30af\u30b9\u3092\u4f7f\u7528\u3057\u3066\u3082\u3088\u308d\u3057\u3044\u3067\u3059\u304b\uff1f\u8a31\u53ef\u3059\u308b\u307e\u3067\u6709\u52b9\u306b\u306a\u308a\u307e\u305b\u3093\u3002\u30d5\u30a9\u30fc\u30e0\u306e\u5165\u529b\u5185\u5bb9\u3084 URL \u306e\u30af\u30a8\u30ea\u6587\u5b57\u5217\u306f\u9001\u4fe1\u3057\u307e\u305b\u3093\u3002\u9078\u629e\u306f180\u65e5\u9593\u4fdd\u5b58\u3055\u308c\u3001\u3044\u3064\u3067\u3082\u5909\u66f4\u3067\u304d\u307e\u3059\u3002\u3053\u306e\u8a2d\u5b9a\u306f Google \u30a2\u30ca\u30ea\u30c6\u30a3\u30af\u30b9\u306e\u307f\u306b\u9069\u7528\u3055\u308c\u307e\u3059\u3002', allow: '\u30a2\u30ca\u30ea\u30c6\u30a3\u30af\u30b9\u3092\u8a31\u53ef', deny: '\u8a31\u53ef\u3057\u306a\u3044', details: '\u30a2\u30ca\u30ea\u30c6\u30a3\u30af\u30b9\u306b\u3064\u3044\u3066', settings: '\u30a2\u30ca\u30ea\u30c6\u30a3\u30af\u30b9\u8a2d\u5b9a' }
  };
  function saved() {
    try {
      const x = JSON.parse(localStorage.getItem(KEY));
      return x && ['allowed', 'denied'].includes(x.choice) && Number.isFinite(x.at) && x.at <= Date.now() && Date.now() - x.at < MAX_AGE ? x.choice : null;
    } catch { return null; }
  }
  let choice = saved(), initialized = false, lastPath = null, timer;
  window['ga-disable-' + ID] = choice !== 'allowed' || !production;
  let panel, title, description, allow, deny, details, settings;
  const locale = () => location.pathname.split('/')[1] === 'ja' ? 'ja' : 'en';
  function translate() {
    const text = copy[locale()];
    panel.lang = locale(); settings.lang = locale();
    details.href = '/analytics-privacy.html' + (locale() === 'ja' ? '#japanese' : ''); details.textContent = text.details; title.textContent = text.title; description.textContent = text.text;
    allow.textContent = text.allow; deny.textContent = text.deny; settings.textContent = text.settings;
    panel.setAttribute('aria-label', text.title);
  }
  function sendPage() {
    const path = location.pathname.replace(/\/$/, '');
    if (!production || choice !== 'allowed' || !routes.has(path)) { window['ga-disable-' + ID] = true; lastPath = null; return; }
    window['ga-disable-' + ID] = false;
    if (path === lastPath) return;
    const page = { page_location: 'https://www.anwarilaw.ca' + path, page_referrer: '', page_title: titles[path] || titles[path.split('/')[2]], send_to: ID };
    if (!initialized) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window['ga-disable-' + ID] = false;
      window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      window.gtag('set', { page_location: page.page_location, page_referrer: '', page_title: page.page_title, allow_google_signals: false, allow_ad_personalization_signals: false, ads_data_redaction: true });
      window.gtag('js', new Date());
      window.gtag('config', ID, { ...page, send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_domain: 'www.anwarilaw.ca', cookie_expires: MAX_AGE / 1000, cookie_update: false, cookie_flags: 'SameSite=Lax;Secure' });
      const script = document.createElement('script');
      script.id = 'anwari-google-tag'; script.async = true; script.referrerPolicy = 'no-referrer';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
      document.head.appendChild(script); initialized = true;
    }
    window.gtag('set', { page_location: page.page_location, page_referrer: '', page_title: page.page_title });
    window.gtag('event', 'page_view', page); lastPath = path;
  }
  function forgetCookies() {
    for (const part of document.cookie.split(';')) {
      const name = part.trim().split('=')[0];
      if (name !== '_ga' && name !== '_ga_MR7589F2V4') continue;
      for (const domain of ['', '; Domain=www.anwarilaw.ca', '; Domain=.anwarilaw.ca']) {
        document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure' + domain;
      }
    }
  }
  function choose(next) {
    const wasInitialized = initialized;
    choice = next;
    try { localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })); } catch { /* Session choice still applies. */ }
    panel.hidden = true; settings.setAttribute('aria-expanded', 'false');
    if (next === 'allowed') sendPage();
    else {
      window['ga-disable-' + ID] = true;
      forgetCookies();
      if (wasInitialized) { location.reload(); return; }
    }
    settings.focus();
  }
  function changed() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      translate();
      // Recheck expiry before every SPA page view; stale permission fails closed.
      if (choice === 'allowed' && saved() === null) {
        choice = null; window['ga-disable-' + ID] = true; forgetCookies(); panel.hidden = false; settings.setAttribute('aria-expanded', 'true');
        if (initialized) { location.reload(); return; }
      }
      sendPage();
    }, 0);
  }
  function start() {
    const style = document.createElement('style');
    style.textContent = '#anwari-analytics-panel{position:fixed;z-index:10000;bottom:64px;left:16px;max-width:460px;width:calc(100vw - 32px);box-sizing:border-box;padding:20px;background:#fff;color:#0f172a;border:1px solid #b49b65;border-radius:6px;box-shadow:0 8px 30px #0003;font:16px/1.5 Arial,sans-serif}#anwari-analytics-panel[hidden]{display:none}#anwari-analytics-panel h2{font:600 20px/1.3 Georgia,serif;margin:0 0 10px}#anwari-analytics-panel p{margin:0 0 16px}#anwari-analytics-panel button,#anwari-analytics-settings{font:inherit;cursor:pointer;border:1px solid #0f172a;border-radius:4px;padding:10px 14px;background:#fff;color:#0f172a}#anwari-analytics-panel button{margin:4px 8px 0 0}#anwari-analytics-panel button:focus-visible,#anwari-analytics-settings:focus-visible{outline:3px solid #2563eb;outline-offset:3px}#anwari-analytics-settings{position:fixed;z-index:9999;bottom:12px;left:16px;font:14px/1.3 Arial,sans-serif;box-shadow:0 2px 8px #0002}';
    document.head.appendChild(style);
    panel = document.createElement('section'); panel.id = 'anwari-analytics-panel';
    title = document.createElement('h2'); description = document.createElement('p');
    allow = document.createElement('button'); deny = document.createElement('button');
    allow.type = deny.type = 'button'; allow.dataset.analyticsChoice = 'allow'; deny.dataset.analyticsChoice = 'deny';
    allow.addEventListener('click', () => choose('allowed')); deny.addEventListener('click', () => choose('denied'));
    details = document.createElement('a'); details.href = '/analytics-privacy.html' + (locale() === 'ja' ? '#japanese' : '');
    details.style.cssText = 'display:block;margin:0 0 12px;color:#173e70;text-decoration:underline';
    panel.append(title, description, details, allow, deny); panel.hidden = choice !== null;
    settings = document.createElement('button'); settings.id = 'anwari-analytics-settings'; settings.type = 'button';
    settings.setAttribute('aria-controls', panel.id); settings.setAttribute('aria-expanded', String(!panel.hidden));
    settings.addEventListener('click', () => { panel.hidden = !panel.hidden; settings.setAttribute('aria-expanded', String(!panel.hidden)); if (!panel.hidden) deny.focus(); });
    document.body.append(panel, settings); translate();
    for (const method of ['pushState', 'replaceState']) {
      const original = history[method];
      history[method] = function (...args) { const result = original.apply(this, args); changed(); return result; };
    }
    addEventListener('popstate', changed);
    addEventListener('storage', event => { if (event.key === KEY && choice === 'allowed' && saved() !== 'allowed') { window['ga-disable-' + ID] = true; forgetCookies(); location.reload(); } });
    sendPage();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
