const introKey = 'theseus:sailed-deck'
const parts = [
  { part: 'Compass', destination: 'Find a fix', route: 'browse', x: 50, y: 19, side: 'left' },
  { part: 'Logbook', destination: 'My Guides', route: 'my-guides', x: 39, y: 31, side: 'left' },
  { part: 'Lantern', destination: 'Repair Assistant', route: 'ai', x: 61, y: 31, side: 'right' },
  { part: 'Mast wrench', destination: 'Settings', route: 'settings', x: 50, y: 47, side: 'right' },
  { part: 'Cargo crate', destination: 'Parts Agent', route: 'parts-tools', x: 37, y: 62, side: 'left' },
  { part: 'Locker', destination: 'Saved', route: 'saved', x: 63, y: 62, side: 'right' },
  { part: 'Steering wheel', destination: 'Guides', route: 'guides', x: 50, y: 79, side: 'right' },
  { part: 'Harbor port', destination: 'Home', label: 'Port', route: 'home', x: 83, y: 15, side: 'left' }
]

function drawShip(id) {
  return `<svg class="ship-drawing" viewBox="0 0 420 420" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="deck-${id}" x2="1" y2=".8">
        <stop stop-color="#eac58d"/><stop offset="1" stop-color="#b67546"/>
      </linearGradient>
      <linearGradient id="canvas-${id}" x2="1" y2=".44">
        <stop stop-color="#fff5d9"/><stop offset=".75" stop-color="#f2d9a4"/><stop offset="1" stop-color="#d8aa72"/>
      </linearGradient>
      <clipPath id="planks-${id}">
        <path d="M210 41C176 71 146 115 141 153L135 268Q137 335 169 356Q210 375 251 356Q283 335 285 268L279 153C274 115 244 71 210 41Z"/>
      </clipPath>
    </defs>
    <g class="ship-harbor">
      <path d="M420 0H374Q363 12 361 31L367 57Q378 78 419 91Z" fill="#173f41" stroke="#54817b" stroke-width="2"/>
      <path d="M420 0H384Q370 12 371 34L377 55Q390 74 420 78Z" fill="#416b60"/>
      <path d="M420 0h-19l-13 23 8 25 24 8Z" fill="#567969"/>
      <path d="M379 44l-40 9 6 24 38-9Z" fill="#ba9565" stroke="#5b4433" stroke-width="2"/>
      <path d="M346 52l6 23m4-26 6 23m4-25 6 22m4-24 6 22" stroke="#78583d" stroke-opacity=".65"/>
      <path d="M340 51v6m6 13v9m29-33v5" stroke="#e7c591" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="ship-wake" fill="none" stroke="#a7d9c9" stroke-linecap="round">
      <path d="M138 203C116 265 125 338 73 396M282 203C304 265 295 338 347 396" opacity=".38" stroke-width="2"/>
      <path d="M153 259Q146 330 133 351M267 259Q274 330 287 351M170 365Q158 389 149 401M250 365Q262 389 271 401" opacity=".68" stroke-width="4"/>
      <path d="M195 367Q181 389 184 405M225 367Q239 389 236 405M204 375Q209 389 205 413M216 375Q211 391 216 408" opacity=".39" stroke-width="3"/>
    </g>
    <g class="ship-rig">
    <g class="ship-hull">
      <path d="M210 27C173 58 133 112 128 153L122 269Q124 343 161 368Q210 387 259 368Q296 343 298 269L292 153C287 112 247 58 210 27Z" fill="#091d23" stroke="#609992" stroke-opacity=".68" stroke-width="2"/>
      <path d="M210 36C174 68 143 115 136 152L130 269Q133 339 166 361Q210 380 254 361Q287 339 290 269L284 152C277 115 246 68 210 36Z" fill="#375d55" stroke="#102a2b" stroke-width="4"/>
      <path d="M210 41C176 71 146 115 141 153L135 268Q137 335 169 356Q210 375 251 356Q283 335 285 268L279 153C274 115 244 71 210 41Z" fill="url(#deck-${id})"/>
      <g clip-path="url(#planks-${id})" fill="none" stroke="#754a36" stroke-opacity=".42">
        <path d="M149 55V347M166 52V370M183 38V379M200 35V380M220 35V380M237 38V379M254 52V370M271 55V347" stroke-width="1.5"/>
        <path d="M166 107h17m17 34h20m17-19h17m-105 70h17m17 28h17m20 6h17m17-53h17m-105 110h17m17 33h20m17-29h17m-105 15h17m88 23h17" stroke-width="1.3"/>
      </g>
      <path d="M210 42Q180 69 158 104M145 135Q140 151 139 185L135 265Q137 309 151 331M210 42Q240 69 262 104M275 135Q280 151 281 185L285 265Q283 309 269 331M174 358Q210 372 246 358" fill="none" stroke="#f5ddb0" stroke-opacity=".74" stroke-linecap="round" stroke-width="2.5"/>
      <path d="M128 176l10 1m-12 57 10 1m-9 40 10-1m156-98-10 1m12 57-10 1m9 40-10-1" stroke="#102f32" stroke-linecap="round" stroke-width="4"/>
    </g>
    <g class="ship-mast">
      <path d="M210 50v269" stroke="#614334" stroke-opacity=".34" stroke-width="10" stroke-linecap="round" transform="translate(3 3)"/>
      <path d="M210 49v268" stroke="#6e4932" stroke-width="8" stroke-linecap="round"/>
      <path d="M208 50v263" stroke="#d49b60" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="ship-sail">
      <path d="M141 156 210 62l69 94m-138 69 69 84 69-84" stroke="#845538" fill="none" stroke-width="1.5" opacity=".65"/>
      <path d="M143 149Q207 133 277 149Q261 187 277 226Q210 210 143 226Q158 188 143 149Z" fill="#715041" opacity=".25" transform="translate(5 6)"/>
      <path d="M143 149Q207 133 277 149Q261 187 277 226Q210 210 143 226Q158 188 143 149Z" fill="url(#canvas-${id})" stroke="#b28c59" stroke-width="1.5"/>
      <path d="M146 155Q211 141 274 155M146 219Q211 203 274 219M168 149Q178 184 168 216M251 149Q241 184 251 216" stroke="#ab8550" stroke-opacity=".4" fill="none" stroke-width="1.3"/>
      <path d="M139 149q71-16 142 0m-142 76q71-16 142 0" fill="none" stroke="#715039" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="ship-wrench" transform="translate(210 197) rotate(19)">
      <path d="M-4 18v-17A13 13 0 0 1-8-23v9l7 4 7-4v-9A13 13 0 0 1 4 1v17a4 4 0 0 1-8 0Z" fill="#38675d" stroke="#244d47" stroke-width="1.4"/>
    </g>
    <g class="ship-fixtures" stroke="#51372c" stroke-width="2" stroke-linejoin="round">
      <circle cx="210" cy="80" r="14" fill="#d4a35e"/><circle cx="210" cy="80" r="10" fill="#eee0b6"/>
      <path d="m214 72-2 10-6 7 2-10Z" fill="#ad6448" stroke-width="1"/>
      <rect x="152" y="120" width="23" height="22" rx="3" fill="#457167"/><path d="M159 121v20m4-13h8" stroke="#c6d6a5" stroke-width="1.7"/>
      <rect x="247" y="120" width="18" height="22" rx="4" fill="#f6c271"/><path d="M248 126h16m-16 10h16m-11-14v18m6-18v18" stroke="#956037" stroke-width="1.4"/>
      <rect x="144" y="246" width="24" height="27" rx="3" fill="#c5935a"/><path d="M148 250l16 19m-16 0 16-19m-18 8h20" stroke="#785438" stroke-width="1.6"/>
      <rect x="252" y="247" width="25" height="25" rx="4" fill="#3d6a61"/><path d="M253 255h23" stroke="#254c49"/><rect x="262" y="254" width="5" height="7" rx="1" fill="#e6ba73" stroke-width="1"/>
      <g transform="translate(210 332)" stroke="#593e31">
        <circle r="18" fill="#d8ac70"/><circle r="14" fill="#aa7149"/>
        <path d="M0-21v42M-21 0h42m-15-15 30 30m0-30-30 30" stroke-width="3" stroke-linecap="round"/>
        <circle r="4" fill="#e7c482"/>
      </g>
    </g>
    </g>
  </svg>`
}

function renderMap(mount, index) {
  mount.innerHTML = `<nav class="ship-board" aria-label="Explore Theseus by ship part">
    <div class="ship-camera">
      ${drawShip(index)}
      ${parts.map(({ part, destination, label = destination, route, x, y, side }) => `<a
        class="ship-port ship-port-${side}" href="#${route}" data-port="${route}" aria-label="${part}: ${destination}"
        style="--port-x:${x}%;--port-y:${y}%"
      ><span class="ship-port-dot" aria-hidden="true"></span><span class="ship-port-label" aria-hidden="true">${label}</span></a>`).join('')}
    </div>
  </nav>`
}

export function initHarbor() {
  const $ = id => document.getElementById(id)
  const dialog = $('sailing-dialog')
  const title = $('sailing-title')
  const leave = $('leave-sailing')
  const previewReturn = $('ship-preview-return')
  const main = $('main')
  const pageSlot = $('site-content')
  const panel = $('ship-panel')
  const panelTitle = $('ship-panel-title')
  const panelScroll = $('ship-panel-scroll')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const phone = matchMedia('(max-width: 760px)')
  const partByRoute = new Map(parts.map(part => [part.route, part]))
  const reduceMotion = () => motion.matches || document.documentElement.dataset.reduceMotion === 'true'
  let introTimer
  let revealTimer
  let selected
  let previousView

  document.querySelectorAll('[data-ship-mount]').forEach(renderMap)
  const board = dialog.querySelector('.ship-board')

  function focusPage() {
    const heading = [...main.querySelectorAll('h1[tabindex], h2[tabindex]')].find(node => node.getClientRects().length)
    ;(heading || main).focus({ preventScroll: true })
  }

  function closePanel() {
    clearTimeout(revealTimer)
    if (main.parentElement !== pageSlot) pageSlot.append(main)
    panel.hidden = true
    panel.removeAttribute('data-stage')
    board.inert = false
    board.classList.remove('is-zoomed')
    previewReturn.hidden = true
    board.querySelector('.is-previewed')?.classList.remove('is-previewed')
    selected = undefined
  }

  function finishIntro() {
    clearTimeout(introTimer)
    dialog.classList.remove('is-intro')
    board.inert = false
    title.textContent = 'Ship map'
    leave.textContent = 'Standard view'
  }

  function showDialog(intro = false) {
    closePanel()
    if (!dialog.open) dialog.showModal()
    finishIntro()
    leave.focus({ preventScroll: true })
    if (!intro) return
    board.inert = true
    title.textContent = 'The Ship of Theseus'
    leave.textContent = 'Skip intro'
    // Force the animation to restart if Replay was used from the map.
    void dialog.offsetWidth
    dialog.classList.add('is-intro')
    introTimer = setTimeout(finishIntro, 4200)
  }

  function positionCamera() {
    if (!selected) return
    const view = dialog.getBoundingClientRect()
    const map = board.getBoundingClientRect()
    const narrow = phone.matches
    const scale = narrow ? 2.1 : 2.25
    const preview = previewReturn.getBoundingClientRect()
    const marker = board.querySelector('[data-port="' + selected.route + '"]')
    const label = marker.querySelector('.ship-port-label')
    // Offsets are measured before transforms, so changing ports never accumulates zoom.
    const labelX = marker.offsetLeft - marker.offsetWidth / 2 + label.offsetLeft + label.offsetWidth / 2
    const labelY = marker.offsetTop - marker.offsetHeight / 2 + label.offsetTop
    const x = (preview.left + preview.width / 2 || view.left + view.width / 2) - map.left - labelX * scale
    const y = (preview.top + preview.height / 2 || view.top + view.height / 2) - map.top - labelY * scale
    board.style.setProperty('--camera-transform', `translate(${x}px, ${y}px) scale(${scale})`)
  }

  function showDestination(part) {
    const changePart = selected !== part
    selected = part
    panelTitle.textContent = part.destination
    if (panel.hidden) {
      panel.dataset.stage = 'zooming'
      panel.hidden = false
      panelScroll.append(main)
      previewReturn.hidden = false
    }
    panelScroll.scrollTop = 0
    board.inert = true
    board.querySelector('.is-previewed')?.classList.remove('is-previewed')
    board.querySelector('[data-port="' + part.route + '"]').classList.add('is-previewed')
    positionCamera()
    board.classList.add('is-zoomed')
    clearTimeout(revealTimer)
    const reveal = () => {
      if (!dialog.open || !selected) return
      panel.dataset.stage = 'shown'
      requestAnimationFrame(focusPage)
    }
    if (changePart && panel.dataset.stage === 'zooming' && !reduceMotion()) revealTimer = setTimeout(reveal, 440)
    else reveal()
  }

  function sync(hash, view) {
    const current = hash === 'saved' ? 'saved' : view === 'guide' ? 'guides' : view
    const part = hash && hash !== 'ship' ? partByRoute.get(current) : undefined
    document.querySelectorAll('[data-port]').forEach(link => {
      if (part && link.dataset.port === part.route) link.setAttribute('aria-current', 'page')
      else link.removeAttribute('aria-current')
    })
    if (dialog.open && !dialog.classList.contains('is-intro')) {
      if (part) showDestination(part)
      else if (selected) closePanel()
    } else if (!dialog.open && previousView && previousView !== view && !reduceMotion()) {
      main.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' })
    }
    previousView = view
  }

  function backToMap() {
    const active = selected && board.querySelector(`[data-port="${selected.route}"]`)
    closePanel()
    if (location.hash !== '#ship') location.hash = 'ship'
    ;(active || leave).focus({ preventScroll: true })
  }

  $('open-ship-map').addEventListener('click', () => {
    if (location.hash && location.hash !== '#ship') location.hash = 'ship'
    showDialog()
  })
  $('back-to-ship').addEventListener('click', backToMap)
  previewReturn.addEventListener('click', backToMap)
  leave.addEventListener('click', () => {
    if (dialog.classList.contains('is-intro')) finishIntro()
    else dialog.close()
  })
  $('replay-sailing').addEventListener('click', () => {
    if (!reduceMotion()) showDialog(true)
  })
  dialog.addEventListener('cancel', event => {
    if (dialog.classList.contains('is-intro')) {
      event.preventDefault()
      finishIntro()
    } else if (selected) {
      event.preventDefault()
      backToMap()
    }
  })
  dialog.addEventListener('close', () => {
    const focusMain = Boolean(selected)
    closePanel()
    finishIntro()
    if (focusMain) requestAnimationFrame(focusPage)
  })
  window.addEventListener('resize', positionCamera)
  motion.addEventListener('change', () => {
    if (reduceMotion() && dialog.classList.contains('is-intro')) finishIntro()
  })
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-port]')
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (!dialog.open) showDialog()
    const route = link.dataset.port
    if (location.hash === link.hash) sync(route, document.body.dataset.view)
    else location.hash = route
  })

  return {
    sync,
    start() {
      let intro = !location.hash && !reduceMotion()
      if (intro) {
        try {
          intro = !sessionStorage.getItem(introKey)
          sessionStorage.setItem(introKey, '1')
        } catch {
          // A browser without storage can replay the intro on refresh.
        }
      }
      showDialog(intro)
    }
  }
}
