const shapes = {
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  diagonal: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M2 5h20M2 12h20M2 19h20"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
  zoom: '<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6m-11-14v6m-3-3h6"/>',
  document: '<path d="M14 2H5a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8l-6-6ZM14 2v6h6M8 12h8m-8 4h6"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  phone: '<path d="M7.9 2.5q.9 0 1.2 1l1.1 4.2q.2.7-.4 1.3l-1.9 2a17 17 0 0 0 5.4 5.4l2-2q.6-.6 1.4-.3l4 1.1q.9.3.9 1.2v3.4q0 2-2 1.9C10 21 3 14 2.4 4.4q0-1.9 1.9-1.9Z"/>',
  whatsapp: '<path d="M3.9 17.2a9.95 9.95 0 1 1 3.65 3.5L2 22Z"/><path fill="currentColor" stroke="none" d="M8 6.6h.8q.5 0 .7.5l1.1 2.5q.1.3-.2.7l-.8 1q-.2.2 0 .6 1.3 2 3.5 3 .4.1.7-.2l1-1.3q.3-.3.7-.1l2.4 1.1q.4.2.2.9-.3 2.3-2.9 2.3-2.7-.2-5.5-2.6-3.5-3.2-3.3-6.1.1-1.5 1.6-2.3Z"/>',
  facebook: '<path fill="currentColor" stroke="none" d="M12 1a11 11 0 0 0-2 21.82V15H7.3v-3H10V9.5c0-3 1.79-4.5 4.35-4.5 1.25 0 2.4.22 2.4.22V8H15c-1.4 0-1.75.8-1.75 1.7V12h3.3l-.5 3h-2.8v7.93A11 11 0 0 0 12 1Z"/>',
  linkedin: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2Zm1.1 7.6V19h3V9.6ZM6.6 5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM10 9.6V19h3v-4.9q0-2.1 1.75-2.1 1.5 0 1.5 2.1V19h3v-5.5q0-4.2-3.5-4.2-1.9 0-2.9 1.6V9.6Z"/>'
}

// Two-colour line drawings, sized to share the same visual weight at 40px.
const drawings = {
  alarm: '<path d="M10 34V22a10 10 0 0 1 20 0v12M7 34h26v4H7zM15 24v-2a5 5 0 0 1 5-5"/><path class="accent" d="M20 3v5M6.5 8.5 10 12m20 0 3.5-3.5M2 21h4m28 0h4"/>',
  hydrant: '<path d="M12 13a8 8 0 1 1 16 0M10 13h20v4H10zM12 17v17m16-17v17M10 34h20v4H10zM12 21H6v7h6m16-7h6v7h-6M5 20v9m30-9v9M17 5V2h6v3"/><circle class="accent" cx="20" cy="25" r="4"/>',
  sprinkler: '<path d="M3 5h34M14 5v6h12V5m-14 6h16m-12 0v5l4 5 4-5v-5m-4 10v2m-6 0h12"/><path class="accent" d="m12 26-3 3m-3 3-3 3m14-8-1 3m-1 4-1 3m14-11 3 3m3 3 3 3M23 27l1 3m1 4 1 3"/>',
  foam: '<path d="M7 37V18a7 7 0 0 1 14 0v19ZM11 12V7h6v5M14 7V3l10 2M8 18h12M8 32h12m0-18q7-9 12 0v5m-3 0h6l2 7H27Z"/><g class="accent"><circle cx="28" cy="32" r="2"/><circle cx="35" cy="35" r="2.5"/></g>',
  water: '<path d="M3 23V12l8-5v8l9-6v7m5-5V4h6l1 8M7 20h2m5 0h2M3 34q4-3 8 0t8 0m-16-6q4-3 8 0t8 0"/><path class="accent" d="M37 29a7 7 0 0 1-14 0q0-4 7-14 7 10 7 14Z"/>',
  investigation: '<circle cx="17" cy="17" r="14"/><path d="m27 27 10 10m-8-12 3 3-4 4-3-3"/><path class="accent" d="M17 25c-7 0-8-6-6-10l3 3q3-3 2-10 9 6 7 13-1 4-6 4Z"/>',
  audit: '<path d="M12 7H7v30h25V7h-5M14 5h4a2 2 0 1 1 4 0h4v5H14ZM21 18h6m-6 9h6"/><path class="accent" d="m11 17 2 2 4-5m-6 12 2 2 4-5"/>',
  rack: '<path d="M4 4v33M36 4v33M4 17h32M4 32h32"/><path class="accent" d="M9 17V7h9v10m4 0V7h9v10M14 32V22h12v10m-6-10v3"/>',
  training: '<path d="M16 5h21v20H25m-14-4v16m-6-8v-8q0-4 6-4h6l5-5 3 3-7 7h-2v15"/><circle cx="11" cy="10" r="4"/><path class="accent" d="M27 20h5v-6M23 32h14m-4-4 4 4-4 4"/>'
}

export function icon(name) {
  const art = drawings[name]
  const size = art ? 40 : 24
  return `<svg aria-hidden="true" class="${art ? 'drawing' : 'icon'}" width="${size}" height="${size}" fill="none" stroke="currentColor" viewBox="0 0 ${size} ${size}">${art || shapes[name]}</svg>`
}
