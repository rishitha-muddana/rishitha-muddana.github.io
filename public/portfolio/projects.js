(() => {
  const projects = document.getElementById('projects')
  const grid = projects.querySelector('.project-grid')
  let current

  function close() {
    current.button.setAttribute('aria-expanded', 'false')
    current.panel.hidden = true
    current = null
  }

  for (const button of grid.querySelectorAll('.open-project')) {
    const card = button.closest('article')
    const panel = document.getElementById(button.getAttribute('aria-controls'))
    const template = document.getElementById('read-' + card.id)
    panel.append(template.content.cloneNode(true))
    panel.style.setProperty('--tone', card.style.getPropertyValue('--tone'))

    button.addEventListener('click', () => {
      if (current?.button === button) {
        close()
        return
      }
      if (current) close()
      current = { button, panel }
      grid.dataset.last = card.id
      button.setAttribute('aria-expanded', 'true')
      panel.hidden = false
      projects.dispatchEvent(new Event('projectchange'))

      // Switching rows can move the new card up as the previous panel closes.
      // Keep both the card and its links clear of the bottom dock when possible.
      if (card.getBoundingClientRect().top < 0) {
        card.scrollIntoView({ block: 'start', behavior: 'instant' })
      } else {
        panel.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
    })
  }

  grid.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !current) return
    const { button } = current
    close()
    button.focus()
  })
})()
