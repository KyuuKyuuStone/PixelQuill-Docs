'use strict'
const all = s => Array.from(document.querySelectorAll(s))
const menu = document.querySelector('.language')
document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false })
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.open) {
    menu.open = false
    menu.querySelector('summary').focus()
  }
})
const topics = all('article section')
const nav = all('aside nav a')
function update() {
  let current = topics[0]
  for (const t of topics) if (t.getBoundingClientRect().top < 172) current = t
  if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 5) current = topics.at(-1)
  for (const a of nav) {
    if (a.hash === '#' + current.id) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  }
  for (const a of all('.language a')) a.hash = scrollY < 250 ? '' : current.id
}
update()
addEventListener('scroll', update, {passive:true})
addEventListener('load', update)
const values = all('.stages button')
const shot = document.querySelector('#route-frame')
for (const btn of values) {
  btn.addEventListener('click', () => {
    for (const option of values) option.setAttribute('aria-pressed', String(option === btn))
    shot.src = 'images/' + btn.dataset.frame + '.webp'
    shot.alt = shot.dataset.title + ' · ' + btn.textContent
    document.querySelector('#readout').textContent = btn.dataset.value
  })
}
const links = window.pixelQuillLinks || {}
const trusted = {
  fab: /^https:\/\/www\.fab\.com\/listings\/[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}\/?$/i,
  youtube: /^https:\/\/(?:(?:www\.)?youtube\.com\/watch\?v=|youtu\.be\/)[a-zA-Z0-9_-]{11}$/
}
for (const a of all('[data-service]')) {
  const key = a.dataset.service
  const href = links[key]
  if (typeof href === 'string' && trusted[key].test(href)) {
    a.href = href
    a.hidden = false
  }
}
