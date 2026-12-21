import {readFileSync, writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {icon} from './icons.mjs'
import {services, supplies, contact} from './content.mjs'

// Pages can serve a new document while a browser still has older CSS or JS.
function versionedAsset(path) {
  const source = readFileSync(new URL('../' + path, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
  const version = createHash('sha256').update(source).digest('hex').slice(0, 12)
  return path + '?v=' + version
}
const stylesheet = versionedAsset('styles/main.css')
const script = versionedAsset('scripts/main.js')

const esc = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
const phone = n => `<a href="tel:+92${n.slice(1).replace('-', '')}">${n}</a>`
const email = address => `<a href="mailto:${address}">${address}</a>`
const siteLink = (path, title, current) => `<a href="${path}"${current === path ? ' aria-current="page"' : ''}>${title}</a>`
const quote = (service = '') => `<a class="btn navy" href="contact.html${service ? '?service=' + service : ''}#quote">Get a Quote ${icon('diagonal')}</a>`
const whatsapp = (topic = '') => `<a class="btn outline" href="${contact.whatsapp}${topic ? '?text=' + encodeURIComponent('Hello RMC, I’d like to discuss ' + topic + '.') : ''}">${icon('whatsapp')} WhatsApp Us</a>`
const bullets = items => `<ul class="bullets">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`
const brand = `<a class="brand" href="index.html" aria-label="Risk Management Consultants home">
    <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
      <path fill="currentColor" d="M0 32 11 21H21L10 32l11 11H11zm64 0L53 21H43l11 11-11 11h10zM21 43l11 11 11-11v10L32 64 21 53Z"/>
      <path fill="#f88810" d="M21 11 32 0l11 11v10L32 10 21 21zm0 20 11-11 11 11v10L32 30 21 41z"/>
    </svg>
    <span>Risk Management <strong>Consultants</strong></span>
  </a>`
const socials = `<div class="socials">
    <a href="${contact.linkedin}" aria-label="RMC on LinkedIn">${icon('linkedin')}</a>
    <a href="${contact.facebook}" aria-label="RMC on Facebook">${icon('facebook')}</a>
  </div>`

function header(page) {
  const link = (href, label) => siteLink(href, label, page)
  return `
  <a class="skip" href="#main-content">Skip to content</a>
  <header>
    <div class="utility">
      <div class="wrap">
        <div class="direct">${icon('phone')}${phone(contact.phones[0])}</div>
        <div class="direct">${icon('mail')}${email(contact.emails[0])}</div>
        <div class="direct locations">${icon('pin')}<a href="contact.html#offices">Karachi &amp; Islamabad</a></div>
        ${socials}
      </div>
    </div>
    <div class="bar wrap">
      ${brand}
      <button type="button" class="toggle" aria-controls="nav" aria-expanded="false" aria-label="Menu" hidden>${icon('menu')}${icon('close')}</button>
      <nav id="nav" aria-label="Main">
        ${link('index.html','Home')}
        <details class="drop">
          <summary${page === 'services.html' ? ' class="selected"' : ''}>Services ${icon('chevron')}</summary>
          <div>
            ${services.map(s => siteLink('services.html#' + s.id, esc(s.name))).join('\n            ')}
            <a href="case-studies.html">${icon('document')} Service Brochures</a>
          </div>
        </details>
        ${link('index.html#supplies','Supplies')}
        ${link('index.html#clients','Clients')}
        ${link('about.html','About Us')}
        ${link('contact.html','Contact')}
      </nav>
      ${quote()}
    </div>
  </header>`
}

const footer = `
  <footer>
    <div class="wrap foot">
      <div>${brand}
        <p>Fire protection, environmental services and workplace safety across Pakistan since 2016.</p>
        ${socials}
      </div>
      <nav aria-label="Footer">
        <h2>Explore</h2>
        <a href="index.html#services">Our Services</a>
        <a href="case-studies.html">Service Brochures</a>
        <a href="index.html#supplies">Equipment &amp; Supplies</a>
        <a href="index.html#clients">Previous Clients</a>
        <a href="about.html">About Us</a>
      </nav>
      <div>
        <h2>Our offices</h2>
        ${Object.entries(contact.offices).map(([city, address]) => `<address><b>${city}</b>${address}</address>`).join('\n        ')}
      </div>
      <div>
        <h2><a href="contact.html">Contact us ${icon('diagonal')}</a></h2>
        ${contact.phones.map(phone).join('\n        ')}
        ${contact.emails.map(email).join('\n        ')}
      </div>
    </div>
    <div class="wrap legal">© 2026 Risk Management Consultants<a href="#top">Back to top ${icon('down')}</a></div>
  </footer>`

const viewer = `
  <dialog id="viewer" aria-labelledby="view-title" closedby="any">
    <div class="tools">
      <h2 id="view-title"></h2>
      <a download aria-label="Download image">${icon('download')}<span>Download</span></a>
      <button type="button" aria-label="Zoom image" aria-pressed="false">${icon('zoom')}</button>
      <form method="dialog"><button aria-label="Close preview">${icon('close')}</button></form>
    </div>
    <div class="canvas"></div>
  </dialog>`

function page(name, title, description, content, hasViewer = false) {
  const file = name + '.html'
  writeFileSync(new URL('../' + file, import.meta.url), `<!doctype html>
<!-- Generated by node site/build.mjs. Edit the templates in site/. -->
<html lang="en" id="top">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} | Risk Management Consultants</title>
  <meta name="description" content="${esc(description)}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" as="font" href="assets/fonts/manrope.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${stylesheet}">
  <script src="${script}" defer></script>
</head>
<body>${header(file)}
  <main id="main-content" tabindex="-1">${content}
  </main>${footer}${hasViewer ? viewer : ''}
</body>
</html>
`.replace(/[ \t]+$/gm, ''))
}

const clients = [
  ['Unilever Pakistan', 'unilever', 182, 200],
  ['Aisha Steel Mills', 'aisha-steel', 200, 200],
  ['English Biscuit Manufacturers (EBM)', 'ebm', 124, 50],
  ['Avery Dennison', 'avery-dennison', 480, 157],
  ['Lucky Core Industries (LCI)', 'lci', 160, 82],
  ['PharmEvo', 'pharmevo', 390, 187],
  ['Pharmatec Pakistan', 'pharmatec', 500, 144],
  ['ATCO Pharma', 'atco', 196, 242],
  ['Kim’s'], ['Vets Pharma'], ['Syntax']
]

function client([name, file, w, h]) {
  if (!file) return `<li>${name}</li>`
  return `<li><img src="assets/clients/${file}.png" alt="${name}" width="${w}" height="${h}" loading="lazy"></li>`
}

page('index', 'Fire Protection & EHS Solutions in Pakistan',
  'RMC designs, installs and maintains fire protection and effluent treatment systems, supplies equipment, and provides EHS audits and training across Pakistan.', `
    <section class="hero">
      <img src="assets/photos/fire-protection.webp" srcset="assets/photos/fire-protection-sm.webp 1120w, assets/photos/fire-protection.webp 2098w" sizes="(max-width: 700px) 190vw, 100vw" fetchpriority="high" alt="" width="2098" height="749">
      <div class="wrap">
        <p class="eyebrow">Serving Pakistan since 2016</p>
        <h1>Fire Protection &amp;<br><span>EHS Solutions</span></h1>
        <p class="lead">Fire safety systems, wastewater treatment and workplace safety services for industrial and commercial sites.</p>
        <div class="actions">
          <a class="btn orange" href="#services">Explore Services ${icon('down')}</a>
          ${whatsapp()}
        </div>
      </div>
    </section>

    <section class="wrap section" id="services">
      <div class="section-heading">
        <h2>Our Services</h2>
        <a class="text-link" href="case-studies.html">${icon('document')} View Brochures ${icon('diagonal')}</a>
      </div>
      <ul class="service-grid" id="risk-diagnostic" role="list">
        ${services.map(s => `<li><a href="services.html#${s.id}">${icon(s.icon)}<span>${esc(s.name)}</span>${icon('arrow')}</a></li>`).join('\n        ')}
      </ul>
    </section>

    <section id="supplies" class="tint">
      <div class="wrap section split">
        <div>
          <h2>Equipment &amp; Supplies</h2>
          <p>Browse equipment and brands available in Pakistan.</p>
          <img src="assets/photos/equipment.webp" alt="Extinguisher, hose, valve, smoke detector and sprinkler heads" width="1040" height="780" loading="lazy">
        </div>
        <div class="catalogue">
          ${supplies.map((s, i) => `<details name="catalogue">
            <summary>${esc(s.name)}<span class="plus" aria-hidden="true"></span></summary>
            ${bullets(s.items)}
            ${s.brands ? `<p><b>Brands we supply</b> include ${esc(s.brands)}.</p>` : ''}
            <a class="text-link" href="contact.html?service=supplies-${i}#quote">Request a supply quote ${icon('diagonal')}</a>
          </details>`).join('\n          ')}
          ${quote('supplies')}
        </div>
      </div>
    </section>

    <section id="clients" class="wrap section">
      <h2>Previous Clients</h2>
      <ul class="client-list" role="list">${clients.map(client).join('\n        ')}</ul>
    </section>`)

function media(file, label, alt, w, h, priority = false) {
  return `<a class="preview" href="assets/${file}.jpg" data-title="${esc(label)}">
    <div><img src="assets/${file}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>${icon('zoom')}</div>
    <span>${esc(label)}</span>
  </a>`
}

function photo(s) {
  return media('photos/' + s.photo, s.caption, s.alt, s.photo === 'site-review' ? 960 : 1200, s.photo === 'site-review' ? 1280 : 1600)
}

function brochures(s) {
  return ['design', 'maintenance'].map(type => {
    const label = type === 'design' ? 'Design & Installation' : s.brochure === 'etp' ? 'Operation & Maintenance' : 'Inspection & Maintenance'
    return media('brochures/' + s.brochure + '-' + type, label, s.brochureName + ' brochure', 1131, 1600)
  }).join('')
}

function serviceDetail(s) {
  return `
        <article class="service" id="${s.id}" tabindex="-1">
          <h2>${esc(s.name)}</h2>
          <p class="intro">${esc(s.intro)}</p>
          ${s.brochure || s.photo ? `<div class="media">
            ${s.brochure ? brochures(s) : ''}
            ${s.photo ? photo(s) : ''}
          </div>` : ''}
          <h3>What we do</h3>
          ${bullets(s.scope)}
          <div class="enquiry">
            <h3>Discuss your project</h3>
            <p>${esc(s.ask)}</p>
            <div class="actions">${quote(s.id)}${whatsapp(s.name)}</div>
          </div>
        </article>`
}

page('services', 'Our Services', 'Explore fire protection systems, EHS audits, plant operation and maintenance, investigations, warehouse rack testing and fire safety training provided by RMC.', `
    <div class="wrap service-layout">
      <div class="sidebar">
        <h1>Our Services</h1>
        <nav aria-label="Service directory">
          ${services.map(s => `<a href="#${s.id}">${icon(s.icon)}${esc(s.name)}${icon('arrow')}</a>`).join('\n          ')}
        </nav>
        <a class="text-link" href="case-studies.html">${icon('document')} All brochures ${icon('diagonal')}</a>
      </div>
      <div class="service-panels">
        <a class="text-link back" href="index.html#services">${icon('arrow')} All services</a>
        ${services.map(serviceDetail).join('')}
      </div>
    </div>`, true)

page('case-studies', 'Service Brochures & Field Photos', 'Open and download RMC brochures for fire detection, hydrants, FM-200 suppression and effluent treatment plants. See photos from the field.', `
    <div class="wrap section">
      <p class="eyebrow">RMC resources</p>
      <h1>Service Brochures</h1>
      <p class="intro">Open a brochure to read it at full size or save a copy.</p>
      <div class="library">
        ${services.filter(s => s.brochure).map(s => `<section>
          <h2><a href="services.html#${s.id}">${s.brochureName} ${icon('diagonal')}</a></h2>
          <div class="media">${brochures(s)}</div>
        </section>`).join('\n        ')}
      </div>
    </div>
    <section class="tint">
      <div class="wrap section">
        <h2>From the field</h2>
        <div class="media photos">${services.filter(s => s.photo).map(photo).join('')}</div>
      </div>
    </section>`, true)

page('about', 'About RMC', 'Meet Risk Management Consultants, a Pakistani fire protection, environment, health and safety firm serving industrial and commercial facilities since 2016.', `
    <section class="wrap section split story">
      <div>
        <p class="eyebrow">About RMC</p>
        <h1>Risk Management Consultants</h1>
        <p class="intro">Since 2016, we’ve helped factories, warehouses and commercial facilities across Pakistan protect their people, equipment and environment.</p>
        <p>Our teams in Karachi and Islamabad work with facility managers on both new installations and existing systems. That can mean designing a hydrant network for a new warehouse, tracking down a fault in an alarm panel or running a treatment plant day to day.</p>
        <div class="actions"><a class="btn navy" href="index.html#services">Our Services ${icon('arrow')}</a><a class="text-link" href="contact.html">Contact Us ${icon('diagonal')}</a></div>
      </div>
      <img src="assets/photos/site-review.jpg" alt="Site team discussing inspection records" width="960" height="1280" fetchpriority="high">
    </section>
    <section class="tint">
      <div class="wrap section split story">
        <img src="assets/photos/hose-reel.jpg" alt="Technicians checking a hose reel at a client facility" width="1200" height="1600" loading="lazy">
        <div>
          <h2>Support after installation</h2>
          <p class="intro">Once a system is in place, we help your team keep it working.</p>
          <p>We test pumps and detectors, investigate faults and restore non-working alarm and hydrant systems. We also train staff to use extinguishers and hoses and help them practise evacuation procedures.</p>
          <p>When you need spare parts, we supply equipment from local and international brands available in Pakistan.</p>
          <div class="actions">
            <a href="index.html#supplies" class="text-link">Browse supplies ${icon('arrow')}</a>
            <a href="index.html#clients" class="text-link">Previous clients ${icon('arrow')}</a>
          </div>
        </div>
      </div>
    </section>`)

page('contact', 'Contact RMC & Get a Quote', 'Call, email or WhatsApp Risk Management Consultants in Karachi and Islamabad. Ask about new installations, system repairs, audits, training and equipment supplies.', `
    <div class="wrap section contact">
      <section>
        <p class="eyebrow">Karachi &amp; Islamabad</p>
        <h1>Contact Us</h1>
        <p class="intro">Speak with our team about your site, a system fault or the equipment you need.</p>
        <div class="directory">
          <div>${icon('phone')}<h2>Call</h2>${contact.phones.map(phone).join('')}</div>
          <div>${icon('mail')}<h2>Email</h2>${contact.emails.map(email).join('')}</div>
        </div>
        ${whatsapp()}
        <div class="offices" id="offices">
          ${Object.entries(contact.offices).map(([city, address]) => `<div><h2>${city} office</h2><address>${address}</address>
            <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(address + ', Pakistan')}" class="text-link">Find on Google Maps ${icon('diagonal')}</a>
          </div>`).join('')}
        </div>
      </section>
      <form id="request" hidden>
        <h2 id="quote" tabindex="-1">Get a Quote</h2>
        <p>Prepare your enquiry here, then review and send it in WhatsApp or your email app.</p>
        <label for="person">Full name</label>
        <input name="person" id="person" autocomplete="name" maxlength="80" pattern=".*\\S.*" required>
        <div class="pair">
          <div><label for="company">Company <small>(optional)</small></label><input name="company" id="company" maxlength="100" autocomplete="organization"></div>
          <div><label for="city">Site location <small>(optional)</small></label><input name="city" id="city" maxlength="100" autocomplete="address-level2"></div>
        </div>
        <label for="service">Service or equipment</label>
        <select name="service" id="service" required>
          <option value="">Choose a service</option>
          <optgroup label="Services">
            ${services.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('\n            ')}
          </optgroup>
          <optgroup label="Equipment and supplies">
            <option value="supplies">General equipment supply</option>
            ${supplies.map((s, i) => `<option value="supplies-${i}">${esc(s.name)} supplies</option>`).join('\n            ')}
          </optgroup>
          <option value="other">Other enquiry</option>
        </select>
        <label for="message">How can we help?</label>
        <textarea name="message" id="message" rows="4" maxlength="800" placeholder="Describe the installation, repair or supplies you need." required></textarea>
        <div class="actions">
          <button class="btn navy" type="submit" value="whatsapp">${icon('whatsapp')} Open WhatsApp</button>
          <button class="btn outline" type="submit" value="email">${icon('mail')} Open Email</button>
        </div>
        <p class="status" role="status"></p>
      </form>
    </div>`)
