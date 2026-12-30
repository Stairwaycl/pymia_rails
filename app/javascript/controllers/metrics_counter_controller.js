import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["value"]

  connect() {
    this.animated = false
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.animated) {
            this.animated = true
            this.animateAll()
            this.observer.disconnect()
          }
        })
      },
      { threshold: 0.15 }
    )

    this.observer.observe(this.element)
  }

  disconnect() {
    if (this.observer) {
      this.observer.disconnect()
    }
  }

  animateAll() {
    this.valueTargets.forEach((el) => {
      const target = Number(el.dataset.target || 0)
      const suffix = el.dataset.suffix || ""
      const finalText = el.dataset.finalText
      const duration = Number(el.dataset.duration || 1200)
      const start = performance.now()

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = Math.round(target * eased)

        if (progress < 1) {
          el.textContent = `${current}${suffix}`
          requestAnimationFrame(tick)
        } else {
          el.textContent = finalText || `${target}${suffix}`
        }
      }

      requestAnimationFrame(tick)
    })
  }
}
