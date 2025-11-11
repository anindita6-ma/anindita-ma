// Reveal on scroll
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('in-view')
    })
  }, {threshold:0.15})

  document.querySelectorAll('[data-animate]').forEach(n => observer.observe(n))

  // theme toggle
  const themeBtn = document.getElementById('themeToggle')
  themeBtn.addEventListener('click', () => {
    const dark = document.documentElement.toggleAttribute('data-dark')
    themeBtn.textContent = dark ? 'Light Mode' : 'Toggle Theme'
    // simple theme invert using CSS variables (optional)
    if (dark) {
      document.documentElement.style.setProperty('--bg','#0b1420')
      document.documentElement.style.setProperty('--card','#07101a')
      document.documentElement.style.setProperty('--muted','#9fb3c9')
    } else {
      document.documentElement.style.removeProperty('--bg')
      document.documentElement.style.removeProperty('--card')
      document.documentElement.style.removeProperty('--muted')
    }
  })

  // image modal
  const modal = document.getElementById('imgModal')
  const modalImg = document.getElementById('modalImg')
  const modalClose = document.getElementById('modalClose')

  document.querySelectorAll('.tile').forEach(tile => {
    tile.addEventListener('click', () => {
      const src = tile.getAttribute('data-src') || tile.querySelector('img').src
      modalImg.src = src
      modal.setAttribute('aria-hidden','false')
    })
    // simple tilt effect
    tile.addEventListener('mousemove', (ev) => {
      const r = tile.getBoundingClientRect()
      const x = (ev.clientX - r.left - r.width/2) / r.width
      const y = (ev.clientY - r.top - r.height/2) / r.height
      tile.style.transform = `rotateX(${ -y*6 }deg) rotateY(${ x*6 }deg) translateZ(8px)`
    })
    tile.addEventListener('mouseleave', () => tile.style.transform = '')
  })

  const closeModal = () => {
    modal.setAttribute('aria-hidden','true')
    modalImg.src = ''
  }
  modalClose.addEventListener('click', closeModal)
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal() })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal() })
})