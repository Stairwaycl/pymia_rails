import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [
    "clientsGoal",
    "clientsGoalVal",
    "cpc",
    "crWeb",
    "winRate",
    "arpu",
    "leadsRequired",
    "visitsRequired",
    "monthlyBudget",
    "cac",
    "arrProjected",
    "ltv",
    "ltvCacRatio",
    "annualClients",
    "annualLtv",
    "annualBudget"
  ]

  connect() {
    this.calculate()
  }

  calculate() {
    // Parámetros de entrada
    const clientsGoal = parseInt(this.clientsGoalTarget.value) || 1
    const cpc = parseFloat(this.hasCpcTarget ? this.cpcTarget.value : 1250) || 1250
    const crWeb = (parseFloat(this.hasCrWebTarget ? this.crWebTarget.value : 2) || 2) / 100
    const winRate = (parseFloat(this.hasWinRateTarget ? this.winRateTarget.value : 8) || 8) / 100
    const arpu = parseFloat(this.hasArpuTarget ? this.arpuTarget.value : 4500000) || 4500000

    // Actualizar etiqueta del slider
    this.clientsGoalValTarget.innerText = `${clientsGoal} ${clientsGoal === 1 ? 'cliente' : 'clientes'}`

    // 1. Leads mensuales requeridos = Meta de clientes / Win Rate
    const exactLeads = clientsGoal / winRate
    const leadsRequired = Math.ceil(exactLeads)

    // 2. Visitas mensuales requeridas = Leads requeridos / CR Web
    const visitsRequired = Math.round(exactLeads / crWeb)

    // 3. Presupuesto mensual de pauta = Visitas requeridas * CPC
    const monthlyBudget = visitsRequired * cpc

    // 4. Costo de Adquisición por Cliente (CAC) = Presupuesto mensual / Meta de clientes
    const cac = monthlyBudget / clientsGoal

    // 5. Nuevo Ingreso ARR Proyectado = Meta de clientes * ARPU anual
    const arrProjected = clientsGoal * arpu

    // 6. LTV cliente enterprise (3 años de valor de vida por defecto)
    const ltv = arpu * 3

    // 7. Relación LTV / CAC
    const ltvCacRatio = cac > 0 ? (ltv / cac).toFixed(2).replace('.', ',') : '0'

    // 8. Pipeline Anualizado (12 meses)
    const annualClients = clientsGoal * 12
    const annualLtv = annualClients * ltv
    const annualBudget = monthlyBudget * 12

    // Actualizar pantalla
    this.leadsRequiredTarget.innerText = leadsRequired.toLocaleString('es-CL')
    this.visitsRequiredTarget.innerText = visitsRequired.toLocaleString('es-CL')
    this.monthlyBudgetTarget.innerText = this.formatCLP(monthlyBudget)
    this.cacTarget.innerText = this.formatCLP(cac)
    this.arrProjectedTarget.innerText = this.formatCLP(arrProjected)
    this.ltvTarget.innerText = this.formatCLP(ltv)
    this.ltvCacRatioTarget.innerText = `${ltvCacRatio}x`

    this.annualClientsTarget.innerText = annualClients
    this.annualLtvTarget.innerText = this.formatCLP(annualLtv)
    this.annualBudgetTarget.innerText = this.formatCLP(annualBudget)
  }

  formatCLP(val) {
    return '$' + Math.round(val).toLocaleString('es-CL')
  }
}