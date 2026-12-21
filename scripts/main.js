const toggle = document.querySelector('.toggle')
const menu = document.querySelector('#nav')
const dropdown = menu.querySelector('.drop')
const expanded = () => toggle.getAttribute('aria-expanded') === 'true'

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false')
  dropdown.open = false
}

toggle.hidden = false
toggle.addEventListener('click', () => {
  if (expanded()) closeMenu()
  else toggle.setAttribute('aria-expanded', 'true')
})
document.addEventListener('click', event => {
  if (toggle.contains(event.target)) return
  if (!menu.contains(event.target) || event.target.closest('a')) closeMenu()
  else if (!dropdown.contains(event.target)) dropdown.open = false
})
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && event.target !== toggle) closeMenu()
  if (!dropdown.contains(event.target)) dropdown.open = false
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  if (dropdown.open) {
    dropdown.open = false
    dropdown.querySelector('summary').focus()
  } else if (expanded()) {
    closeMenu()
    toggle.focus()
  }
})

// Keep direct links from the previous site useful.
const oldLinks = {
  '#RMC-CS-01': 'services.html#wastewater-recycling',
  '#RMC-CS-02': 'services.html#fire-detection-alarm',
  '#RMC-CS-03': 'services.html#ehs-audits',
  '#RMC-CS-04': 'services.html#fire-hydrant-suppression',
  '#RMC-CS-05': 'services.html#fire-detection-alarm',
  '#RMC-CS-06': 'services.html#fire-investigation',
  '#scope-estimator': 'contact.html#quote'
}
if (oldLinks[location.hash]) location.replace(oldLinks[location.hash])

const directory = document.querySelector('.service-layout')
if (directory) {
  const articles = [...directory.querySelectorAll('article')]
  const links = directory.querySelectorAll('nav a')
  function showService() {
    const target = articles.find(article => '#' + article.id === location.hash)
    if (!target && ['#top', '#main-content'].includes(location.hash) && directory.querySelector('[aria-current]')) return
    const current = target || articles[0]
    articles.forEach(article => { article.hidden = article !== current })
    links.forEach(link => {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
    document.title = current.querySelector('h2').textContent + ' | Risk Management Consultants'
    if (target) {
      current.focus({ preventScroll: true })
      current.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }
  showService()
  window.addEventListener('hashchange', showService)
}

const viewer = document.querySelector('#viewer')
if (viewer?.showModal) {
  const canvas = viewer.querySelector('.canvas')
  const zoom = viewer.querySelector('[aria-pressed]')
  const download = viewer.querySelector('a')
  const title = viewer.querySelector('h2')
  for (const link of document.querySelectorAll('.preview')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const image = link.querySelector('img').cloneNode()
      image.loading = 'eager'
      title.textContent = link.dataset.title
      download.href = link.href
      canvas.replaceChildren(image)
      viewer.showModal()
      canvas.scrollTo(0, 0)
    })
  }
  function setZoom(active) {
    canvas.classList.toggle('zoomed', active)
    zoom.setAttribute('aria-pressed', String(active))
  }
  zoom.addEventListener('click', () => setZoom(!canvas.classList.contains('zoomed')))
  canvas.addEventListener('click', event => {
    if (event.target.tagName !== 'IMG') return
    const x = event.offsetX / event.target.clientWidth
    const y = event.offsetY / event.target.clientHeight
    zoom.click()
    canvas.scrollTo(event.target.clientWidth * x - canvas.clientWidth / 2,
      event.target.clientHeight * y - canvas.clientHeight / 2)
  })
  viewer.addEventListener('close', () => setZoom(false))
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close()
  })
}

const form = document.querySelector('#request')
if (form) {
  const {service, message} = form.elements
  const requested = new URLSearchParams(location.search).get('service')
  if ([...service.options].some(option => option.value === requested)) service.value = requested
  message.addEventListener('input', () => message.setCustomValidity(''))
  form.addEventListener('submit', event => {
    event.preventDefault()
    if (!message.value.trim()) {
      message.setCustomValidity('Please describe your enquiry.')
      message.reportValidity()
      return
    }
    const fields = new FormData(form)
    const topic = service.selectedOptions[0].textContent
    const body = [
      'Hello RMC, I would like a quote for ' + topic + '.',
      fields.get('company').trim() && 'Company: ' + fields.get('company').trim(),
      fields.get('city').trim() && 'Site: ' + fields.get('city').trim(),
      message.value.trim(),
      fields.get('person').trim()
    ].filter(Boolean).join('\n\n')
    const email = event.submitter?.value === 'email'
    const url = email
      ? document.querySelector('.directory [href^="mailto:"]').href + '?subject=' + encodeURIComponent('Quote request — ' + topic) + '&body='
      : document.querySelector('.contact [href^="https://wa.me/"]').href + '?text='
    form.querySelector('.status').textContent = email
      ? 'Send the draft in your email app. If it doesn’t open, you can email info@rmcpk.org directly.'
      : 'Review the draft and press Send in WhatsApp.'
    if (email) location.href = url + encodeURIComponent(body)
    else window.open(url + encodeURIComponent(body), '_blank', 'noopener,noreferrer')
  })
  form.hidden = false
  if (location.hash === '#quote') {
    document.getElementById('quote').scrollIntoView({ behavior: 'instant' })
  }
}
