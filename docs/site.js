const intro = document.querySelector('#intro')
const video = intro.querySelector('video')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let timeout

function dismissIntro() {
  clearTimeout(timeout)
  video.pause()
  if (!intro.open || intro.classList.contains('leaving')) return
  intro.classList.add('leaving')
  timeout = setTimeout(() => {
    intro.close()
    intro.classList.remove('leaving')
  }, reduced.matches ? 0 : 510)
}

function playIntro() {
  if (intro.open) return
  intro.showModal()
  video.currentTime = 0
  timeout = setTimeout(dismissIntro, 3800)
  video.play().catch(dismissIntro)
}

video.addEventListener('ended', dismissIntro)
video.addEventListener('error', dismissIntro)
intro.addEventListener('click', dismissIntro)
intro.addEventListener('cancel', event => {
  event.preventDefault()
  dismissIntro()
})
document.querySelector('#replay').addEventListener('click', playIntro)
if (!location.hash && !reduced.matches) {
  try {
    if (!sessionStorage.getItem('dems-intro')) {
      sessionStorage.setItem('dems-intro', 'true')
      playIntro()
    }
  } catch {
    // Keep the site accessible when the browser blocks storage.
  }
}

const menu = document.querySelector('.menu')
const header = menu.closest('header')
const expanded = () => menu.getAttribute('aria-expanded') === 'true'
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
}
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!expanded())))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu()
})
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && expanded()) {
    closeMenu()
    menu.focus()
  }
})
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) closeMenu()
})

const art = document.querySelector('.art img')
if (matchMedia('(pointer:fine)').matches) {
  const sky = document.querySelector('.sky')
  sky.addEventListener('pointermove', event => {
    if (reduced.matches) return
    const box = sky.getBoundingClientRect()
    art.style.setProperty('--x', (event.clientX / box.width - .5) * 24 + 'px')
    art.style.setProperty('--y', ((event.clientY - box.top) / box.height - .5) * 24 + 'px')
  })
  sky.addEventListener('pointerleave', () => {
    art.style.removeProperty('--x')
    art.style.removeProperty('--y')
  })
}

const tabs = document.querySelectorAll('.switch button')
const shot = document.querySelector('figure img')
for (const tab of tabs) {
  tab.addEventListener('click', () => {
    for (const other of tabs) other.setAttribute('aria-pressed', String(other === tab))
    shot.src = tab.dataset.image
    shot.alt = 'DEMS – ' + tab.textContent
    document.querySelector('figcaption').textContent = tab.dataset.caption
  })
}

const preview = document.querySelector('#preview')
for (const button of document.querySelectorAll('.zoom')) {
  button.addEventListener('click', () => {
    const source = button.querySelector('img')
    const image = preview.querySelector('img')
    image.alt = source.alt
    image.src = source.src
    preview.showModal()
  })
}
preview.addEventListener('click', () => preview.close())

const copy = document.querySelector('#copy')
const label = copy.querySelector('span')
let reset
copy.addEventListener('click', async () => {
  const command = document.querySelector('#command')
  clearTimeout(reset)
  try {
    await navigator.clipboard.writeText(command.textContent)
    label.textContent = 'Kopiert'
  } catch {
    window.getSelection().selectAllChildren(command)
    label.textContent = 'Markierten Befehl kopieren'
  }
  reset = setTimeout(() => { label.textContent = 'Befehl kopieren' }, 3000)
})
