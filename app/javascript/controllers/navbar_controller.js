import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    this.lastScrollTop = 0
    this.boundHandleScroll = this.handleScroll.bind(this)
    window.addEventListener("scroll", this.boundHandleScroll)
  }

  disconnect() {
    window.removeEventListener("scroll", this.boundHandleScroll)
  }

  handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    // Ignorar rebotes de scroll en dispositivos móviles (iOS bounce)
    if (scrollTop < 0) return

    // Si hace scroll hacia ABAJO y ha bajado más de 80px -> Ocultar
    if (scrollTop > this.lastScrollTop && scrollTop > 80) {
      this.element.classList.add("navbar-hidden")
    } else {
      // Si hace scroll hacia ARRIBA -> Reaparecer
      this.element.classList.remove("navbar-hidden")
    }

    // Agregar fondo oscuro translúcido si no está en la cima absoluta
    if (scrollTop > 50) {
      this.element.classList.add("navbar-scrolled")
    } else {
      this.element.classList.remove("navbar-scrolled")
    }

    this.lastScrollTop = scrollTop
  }
}