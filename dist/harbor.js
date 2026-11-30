const INTRO_KEY = 'theseus:harbor-intro'

export function initHarbor() {
  const scene = document.getElementById('harbor-scene')
  const replay = document.getElementById('replay-sailing')
  let visited = false

  function play() {
    if (document.documentElement.dataset.reduceMotion === 'true' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return
    scene.classList.remove('is-sailing')
    // Restart the same finite animation from the original harbor position.
    void scene.offsetWidth
    scene.classList.add('is-sailing')
  }

  replay.addEventListener('click', play)
  return () => {
    if (visited) return
    visited = true
    try {
      if (localStorage.getItem(INTRO_KEY)) return
      localStorage.setItem(INTRO_KEY, '1')
    } catch {
      // This page still plays only once if storage is disabled.
    }
    requestAnimationFrame(() => {
      if (document.body.dataset.view === 'home') play()
    })
  }
}

