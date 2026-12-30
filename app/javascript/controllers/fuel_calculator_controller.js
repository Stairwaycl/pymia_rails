import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [
    "fleetSize",
    "fleetSizeVal",
    "monthlySpend",
    "industrySegment",
    "segmentTitle",
    "ralentiRef",
    "totalRisk",
    "monthlySavings",
    "annualRoi",
    "ralentiLoss",
    "shrinkLoss",
    "drivingLoss",
    "ralentiBar",
    "shrinkBar",
    "drivingBar"
  ]

  connect() {
    this.calculate()
  }

  calculate() {
    const fleetSize = parseInt(this.fleetSizeTarget.value) || 1
    const monthlySpend = parseFloat(this.monthlySpendTarget.value) || 0
    const segment = this.industrySegmentTarget.value

    // Actualizar etiqueta del slider
    this.fleetSizeValTarget.innerText = `${fleetSize} ${fleetSize === 1 ? 'unidad' : 'unidades'}`

    // 1. Horas de ralentí por segmento operacional (Fuente oficial PymIA / Sinergy)
    let ralentiHours = 2.5
    let segmentName = 'Transporte Logístico'

    if (segment === 'construccion') {
      ralentiHours = 3.2
      segmentName = 'Maquinaria y Construcción'
    } else if (segment === 'forestal') {
      ralentiHours = 3.8
      segmentName = 'Operación Forestal'
    } else if (segment === 'agro') {
      ralentiHours = 2.1
      segmentName = 'Agroindustria'
    }

    this.segmentTitleTarget.innerText = `Segmento: ${segmentName}`
    this.ralentiRefTarget.innerText = `${ralentiHours.toString().replace('.', ',')} h/día`

    // 2. Fórmulas exactas de faena (Fuente oficial):
    // 22 días operativos/mes, 3.8 L/hora ralentí, $1.050 CLP/Litro
    const DAYS_PER_MONTH = 22
    const LITERS_PER_HOUR = 3.8
    const DIESEL_PRICE = 1050

    // Pérdida por Ralentí Invisible (vinculada a la cantidad de vehículos)
    const ralentiLoss = fleetSize * ralentiHours * DAYS_PER_MONTH * LITERS_PER_HOUR * DIESEL_PRICE

    // Pérdidas por Mermas/Fraude (5%) y Conducción (3%) sobre gasto en diésel
    const shrinkLoss = monthlySpend * 0.05
    const drivingLoss = monthlySpend * 0.03

    // Capital Total en Riesgo Operacional
    const totalRisk = ralentiLoss + shrinkLoss + drivingLoss

    // Mitigación del 80% con Sinergy Cloud IoT y ROI Anualizado (x 12)
    const monthlySavings = totalRisk * 0.80
    const annualRoi = monthlySavings * 12

    // 3. Actualización de textos en pantalla
    this.totalRiskTarget.innerText = this.formatCLP(totalRisk)
    this.monthlySavingsTarget.innerText = this.formatCLP(monthlySavings)
    this.annualRoiTarget.innerText = this.formatCLP(annualRoi)

    this.ralentiLossTarget.innerText = this.formatCLP(ralentiLoss)
    this.shrinkLossTarget.innerText = this.formatCLP(shrinkLoss)
    this.drivingLossTarget.innerText = this.formatCLP(drivingLoss)

    // 4. Actualización dinámica del ancho de las barras de porcentaje
    if (totalRisk > 0) {
      const ralentiPct = Math.round((ralentiLoss / totalRisk) * 100)
      const shrinkPct = Math.round((shrinkLoss / totalRisk) * 100)
      const drivingPct = 100 - ralentiPct - shrinkPct

      if (this.hasRalentiBarTarget) this.ralentiBarTarget.style.width = `${ralentiPct}%`
      if (this.hasShrinkBarTarget) this.shrinkBarTarget.style.width = `${shrinkPct}%`
      if (this.hasDrivingBarTarget) this.drivingBarTarget.style.width = `${drivingPct}%`
    }
  }

  formatCLP(val) {
    return '$' + Math.round(val).toLocaleString('es-CL')
  }
}