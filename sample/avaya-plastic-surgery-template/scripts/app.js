const state = { langCode: localStorage.getItem('langCode') || 'en' };
const byId = (id) => document.getElementById(id);

function getLangEntry() {
  return (window.SITE_LANGUAGES || []).find(x => x.code === state.langCode) || (window.SITE_LANGUAGES || [])[0];
}
function t() {
  const entry = getLangEntry();
  return window.SITE_TRANSLATIONS?.[entry?.fileKey] || window.SITE_TRANSLATIONS?.english;
}
function pageId() { return (location.hash || '#home').replace('#', '') || 'home'; }
function link(page) { return `#${page}`; }

// ----- Language selector (enabled so users can switch language) -----
function renderLanguageSelect() {
  const sel = byId('languageSelect');
  sel.innerHTML = '';
  (window.SITE_LANGUAGES || []).forEach(l => {
    const opt = document.createElement('option');
    opt.value = l.code;
    opt.textContent = l.label;
    sel.appendChild(opt);
  });
  sel.value = getLangEntry()?.code || 'en';
  sel.onchange = () => {
    state.langCode = sel.value;
    localStorage.setItem('langCode', state.langCode);
    document.documentElement.lang = state.langCode;
    render();
  };
}

function renderNav() {
  const nav = byId('mainNav');
  const data = t();
  nav.innerHTML = data.menus.map(m =>
    `<div class="nav-item"><a class="nav-link" href="${link(m.page)}">${m.label}</a>${m.children ? `<div class="sub-menu">${m.children.map(c => `<a href="${link(c.page)}">${c.label}</a>`).join('')}</div>` : ''}</div>`
  ).join('');
}

function card(item) {
  return `<article class="card">
    ${item.image ? `<img src="${item.image}" alt="${item.title}">` : ''}
    <span class="tag">${item.tag || item.title}</span>
    <h3>${item.title}</h3>
    <p>${item.description}</p>
    ${item.page ? `<p style="margin-top:14px"><a class="secondary-button small" href="${link(item.page)}">${t().common.learnMore}</a></p>` : ''}
  </article>`;
}

// ----- Home: layout mirrors the AVAYA main banner, sliced into bands -----
function serviceCircle(item) {
  return `<a class="service-circle" href="${link(item.page)}">
    <span class="service-dot" aria-hidden="true">${(item.title || '').charAt(0)}</span>
    <span class="service-name">${item.title}</span>
  </a>`;
}
function featureItem(item) {
  return `<div class="feature-item"><span class="feature-ico" aria-hidden="true">✦</span><span>${item.title}</span></div>`;
}
function journeyItem(item) {
  return `<article class="journey-item"><h4>${item.title}</h4><p>${item.description}</p></article>`;
}
function contactChip(item) {
  return `<a class="contact-chip" href="#contact"><span aria-hidden="true">${item.icon}</span>${item.label}</a>`;
}

function renderHome() {
  const data = t();
  const h = data.pages.home.hero;
  const s = data.pages.home.sections;
  return `
  <!-- Band 1: Hero banner (logo title + beauty journey tagline) -->
  <section class="hero-banner" style="background-image:linear-gradient(180deg,rgba(255,250,245,.55),rgba(255,245,238,.75)),url('${h.image}')">
    <div class="hero-overlay">
      <div class="hero-logo-block">
        <img class="hero-logo" src="assets/images/logo-ci.jpg" alt="${data.brand.name}">
        <p class="hero-sub">${data.brand.subtitle}</p>
      </div>
      <div class="hero-journey">
        <p class="eyebrow">${h.eyebrow}</p>
        <h1>${h.title}</h1>
        <p class="hero-pills">${h.description}</p>
        <div class="hero-actions">
          <a class="primary-button" href="#consultation">${data.common.getStarted}</a>
          <a class="secondary-button" href="#services">${data.common.viewAll}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Band 2: Service circles -->
  <section class="section service-strip">
    <div class="section-header"><h2>${s.servicesTitle}</h2></div>
    <div class="service-row">${data.services.map(serviceCircle).join('')}</div>
  </section>

  <!-- Band 3: Feature strip -->
  <section class="feature-strip">
    <div class="feature-row">${data.features.map(featureItem).join('')}</div>
  </section>

  <!-- Band 4: Partner hospitals -->
  <section class="section hospitals-band">
    <div class="hospitals-grid">
      <div class="hospitals-intro">
        <h2>${s.hospitalsTitle}</h2>
        <ul class="check-list">${data.why.map(w => `<li>${w.title}</li>`).join('')}</ul>
      </div>
      <div class="grid">${data.hospitals.map(card).join('')}</div>
    </div>
  </section>

  <!-- Band 5: Complete care journey -->
  <section class="section journey-band">
    <div class="section-header"><h2>${s.journeyTitle}</h2></div>
    <div class="grid four">${data.journey.map(journeyItem).join('')}</div>
  </section>

  <!-- Band 6: Stories + How it works -->
  ${section(s.storiesTitle, data.stories, 'grid')}
  ${steps(s.howTitle, data.steps)}

  <!-- Band 7: Contact bar + disclaimer -->
  <section class="section contact-band">
    <a class="primary-button large" href="#consultation">${data.common.getStarted} ›</a>
    <div class="contact-chips">${data.contactBar.map(contactChip).join('')}</div>
  </section>
  <section class="section disclaimer"><p>${data.common.notice}</p></section>
  `;
}

function section(title, items, cls = 'grid') {
  return `<section class="section"><div class="section-header"><h2>${title}</h2></div><div class="${cls}">${items.map(card).join('')}</div></section>`;
}
function steps(title, items) {
  return `<section class="section steps"><div class="section-header"><h2>${title}</h2></div><div class="grid four">${items.map(i => `<article class="card step"><div><h3>${i.title}</h3><p>${i.description}</p></div></article>`).join('')}</div></section>`;
}

function renderGeneric(id) {
  const data = t();
  const p = data.pages[id] || data.pages.home;
  let listItems;
  if (id === 'consultation') listItems = null;
  else if (id === 'services') listItems = data.services;
  else if (id === 'hospitals') listItems = data.hospitals;
  else if (id === 'beforeafter' || id === 'stories') listItems = data.stories;
  else if (id === 'travel') listItems = data.journey;
  else listItems = data.why;

  const extra = id === 'consultation'
    ? consultForm()
    : `<div class="grid">${listItems.map(card).join('')}</div>`;

  return `<section class="page-hero">
      <div class="content-block">
        <p class="eyebrow">${data.brand.name}</p>
        <h1>${p.title}</h1>
        <p class="lead">${p.description}</p>
        <div class="hero-actions">
          <a class="primary-button" href="#consultation">${data.common.freeConsultation}</a>
          <a class="secondary-button" href="#home">HOME</a>
        </div>
      </div>
      <div class="hero-card"><img src="${p.image}" alt="${p.title}"></div>
    </section>
    <section class="section">${extra}</section>`;
}

function consultForm() {
  const f = t().form;
  const svc = t().services || [];
  return `<form class="consult-form" onsubmit="event.preventDefault(); alert('This template is a demo only. Connect a form backend such as Formspree or Google Forms for production.');">
    <input required placeholder="${f.name}">
    <input required placeholder="${f.contact}">
    <select><option>${f.service}</option>${svc.map(s => `<option>${s.title}</option>`).join('')}</select>
    <textarea rows="6" placeholder="${f.message}"></textarea>
    <button class="primary-button" type="submit">${f.submit}</button>
  </form>`;
}

function renderFooter() {
  const data = t();
  const f = data.footer;
  byId('footer').innerHTML = `
    <div class="footer-grid">
      <div><h3>${f.company}</h3><p class="footer-muted">${f.address}</p></div>
      <div><h4>${f.resources}</h4><a href="#services">${data.common.viewAll}</a><a href="#procedures">${f.packages}</a></div>
      <div><h4>${f.about}</h4><a href="#hospitals">${data.menus.find(m=>m.id==='hospitals')?.label || f.about}</a><a href="#contact">${f.contact}</a></div>
      <div><h4>${f.policy}</h4><a href="#">${f.terms}</a><a href="#">${f.privacy}</a></div>
    </div>
    <p class="footer-muted">${f.copyright}</p>`;
}

function render() {
  renderLanguageSelect();
  renderNav();
  document.querySelectorAll('[data-i18n="brand.name"]').forEach(el => el.textContent = t().brand.name);
  document.querySelectorAll('[data-i18n="common.freeConsultation"]').forEach(el => el.textContent = t().common.freeConsultation);
  document.documentElement.lang = state.langCode;
  const id = pageId();
  byId('app').innerHTML = id === 'home' ? renderHome() : renderGeneric(id);
  renderFooter();
  byId('mainNav').classList.remove('open');
}

window.addEventListener('hashchange', render);
byId('mobileMenuButton').onclick = () => byId('mainNav').classList.toggle('open');
render();
