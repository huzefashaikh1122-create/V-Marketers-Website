document.querySelector('form').addEventListener('submit', function (event) {
  event.preventDefault();
  document.getElementById('pdf-download').click();
  document.getElementById('download-status').hidden = false;
});

// Share consent decisions with the main V-Marketers website.
const consentKey = 'vmarketers_cookie_consent';
const consentUI = document.createElement('div');
consentUI.innerHTML = `
<section class="privacy-banner" id="lp-cookie-banner" role="region" aria-label="Cookie and privacy preferences" hidden>
  <div class="privacy-top">
    <div class="privacy-copy">
      <h2><span class="privacy-shield" aria-hidden="true">&#9826;</span> We value your privacy</h2>
      <p>We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking <strong>"Accept All"</strong>, you consent to our use of cookies. Read our <a href="../../pages/privacy-policy.html">Privacy &amp; Cookie Policy</a>.</p>
    </div>
    <div class="privacy-actions">
      <button type="button" id="lp-customize" class="privacy-customize" aria-expanded="false" aria-controls="lp-preferences">Customise <span aria-hidden="true" class="privacy-chevron">&#8964;</span></button>
      <button type="button" id="lp-reject" class="privacy-reject">Reject All</button>
      <button type="button" id="lp-accept" class="privacy-accept">Accept All</button>
    </div>
  </div>
  <div id="lp-preferences" class="privacy-preferences" hidden>
    <h3>Customise Consent Preferences</h3>
    <p>We use cookies to help you navigate efficiently and perform certain functions. Choose which categories you would like to allow.</p>
    <div class="privacy-list">
      <div class="privacy-category"><span>Necessary</span><span class="privacy-locked">Always Active</span><input type="checkbox" checked disabled aria-label="Necessary cookies always active"></div>
      <label class="privacy-category" for="lp-functional"><span>Functional</span><input type="checkbox" id="lp-functional"></label>
      <label class="privacy-category" for="lp-analytics"><span>Analytics</span><input type="checkbox" id="lp-analytics"></label>
      <label class="privacy-category" for="lp-performance"><span>Performance</span><input type="checkbox" id="lp-performance"></label>
      <label class="privacy-category" for="lp-advertisement"><span>Advertisement</span><input type="checkbox" id="lp-advertisement"></label>
    </div>
    <div class="privacy-bottom"><a href="../../pages/privacy-policy.html">Privacy &amp; Cookie Policy</a><button type="button" id="lp-save" class="privacy-accept">Save My Preferences</button></div>
  </div>
</section>`;
document.body.appendChild(consentUI);
const banner = document.getElementById('lp-cookie-banner');
const preferences = document.getElementById('lp-preferences');
const customize = document.getElementById('lp-customize');
const categories = ['functional', 'analytics', 'performance', 'advertisement'];
function readConsent() {
  try { return JSON.parse(localStorage.getItem(consentKey) || 'null'); } catch (_) { return null; }
}
function setExpanded(expanded) {
  preferences.hidden = !expanded;
  customize.setAttribute('aria-expanded', String(expanded));
}
function openPreferences() {
  const saved = readConsent();
  categories.forEach(function (name) {
    const legacy = {functional: 'intent', analytics: 'analytics', performance: 'analytics', advertisement: 'marketing'}[name];
    document.getElementById('lp-' + name).checked = !!(saved && (saved.categories ? saved.categories[name] : saved[legacy]));
  });
  banner.hidden = false;
  setExpanded(true);
  customize.focus();
}
function saveConsent(status, values) {
  const data = { status: status, necessary: true, analytics: values.analytics || values.performance, intent: values.functional, marketing: values.advertisement, categories: values, timestamp: new Date().toISOString() };
  try { localStorage.setItem(consentKey, JSON.stringify(data)); } catch (_) {}
  banner.hidden = true;
  setExpanded(false);
}
function uniformValues(value) {
  const values = {};
  categories.forEach(function (name) { values[name] = value; });
  return values;
}
customize.addEventListener('click', function () { setExpanded(preferences.hidden); });
document.getElementById('lp-cookie-preferences').addEventListener('click', openPreferences);
document.getElementById('lp-accept').addEventListener('click', function () { saveConsent('all_accepted', uniformValues(true)); });
document.getElementById('lp-reject').addEventListener('click', function () { saveConsent('rejected_non_essential', uniformValues(false)); });
document.getElementById('lp-save').addEventListener('click', function () {
  const values = {};
  categories.forEach(function (name) { values[name] = document.getElementById('lp-' + name).checked; });
  saveConsent('customized', values);
});
if (!readConsent()) setTimeout(function () { banner.hidden = false; }, 700);
