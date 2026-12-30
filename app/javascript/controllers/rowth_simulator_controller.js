import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [
    // Inputs
    "targetClients",
    "cpc",
    "webCr",
    "extraMarketingCost",
    "leadToMeeting",
    "meetingToProposal",
    "proposalToClient",
    "contractValue",
    "directCost",
    "mrr",
    "mrrCost",
    "retentionMonths",

    // Outputs
    "adBudget",
    "requiredVisits",
    "requiredLeads",
    "costPerLead",
    "requiredMeetings",
    "requiredProposals",
    "adCac",
    "totalCac",
    "economicLtv",
    "ltvCacRatio",
    "initialMarginPct",
    "proposalsValue",
    "expectedRevenue",
    "roas",
    "cacPayback",

    // Sugerencias de optimización
    "webCrOptSavings",
    "proposalOptSavings",
    "cpcOptSavings",
    "diagnosisText"
  ]

  connect() {
    this.calculate()
  }

  calculate() {
    // 1. Obtención de valores de entrada con valores por defecto de PymIA V2
    const targetClients = parseInt(this.targetClientsTarget.value) || 4
    const cpc = parseFloat(this.cpcTarget.value) || 550
    const webCr = (parseFloat(this.webCrTarget.value) || 4.7) / 100
    const extraMarketingCost = parseFloat(this.extraMarketingCostTarget.value) || 150000

    const leadToMeeting = (parseFloat(this.leadToMeetingTarget.value) || 40) / 100
    const meetingToProposal = (parseFloat(this.meetingToProposalTarget.value) || 70) / 100
    const proposalToClient = (parseFloat(this.proposalToClientTarget.value) || 30) / 100

    const contractValue = parseFloat(this.contractValueTarget.value) || 1500000
    const directCost = parseFloat(this.directCostTarget.value) || 900000
    const mrr = parseFloat(this.mrrTarget.value) || 0
    const mrrCost = parseFloat(this.mrrCostTarget.value) || 0
    const retentionMonths = parseInt(this.retentionMonthsTarget.value) || 1

    // 2. Embudo comercial inverso (De Meta a Leads)
    const requiredProposals = targetClients / (proposalToClient || 0.01)
    const requiredMeetings = requiredProposals / (meetingToProposal || 0.01)
    const requiredLeads = requiredMeetings / (leadToMeeting || 0.01)
    const requiredVisits = requiredLeads / (webCr || 0.001)

    // 3. Cálculos de inversión de marketing y publicidad
    const adBudget = requiredVisits * cpc
    const costPerLead = requiredLeads > 0 ? adBudget / requiredLeads : 0
    const adCac = targetClients > 0 ? adBudget / targetClients : 0
    const totalCac = targetClients > 0 ? (adBudget + extraMarketingCost) / targetClients : 0

    // 4. Valor económico del cliente (LTV y Margen)
    const initialMargin = contractValue - directCost
    const initialMarginPct = contractValue > 0 ? (initialMargin / contractValue) * 100 : 0
    const recurringMarginPerMonth = mrr - mrrCost
    const economicLtv = initialMargin + (recurringMarginPerMonth * retentionMonths)

    // 5. Ratios financieros
    const ltvCacRatio = totalCac > 0 ? economicLtv / totalCac : 0
    const proposalsValue = requiredProposals * contractValue
    const expectedRevenue = targetClients * contractValue
    const roas = adBudget > 0 ? expectedRevenue / adBudget : 0

    // 6. Actualizar UI en pantalla
    this.adBudgetTarget.innerText = this.formatCLP(adBudget)
    this.requiredVisitsTarget.innerText = this.formatNumber(requiredVisits, 1)
    this.requiredLeadsTarget.innerText = this.formatNumber(requiredLeads, 1)
    this.costPerLeadTarget.innerText = this.formatCLP(costPerLead)

    this.requiredMeetingsTarget.innerText = this.formatNumber(requiredMeetings, 0)
    this.requiredProposalsTarget.innerText = this.formatNumber(requiredProposals, 1)

    this.adCacTarget.innerText = this.formatCLP(adCac)
    this.totalCacTarget.innerText = this.formatCLP(totalCac)
    this.economicLtvTarget.innerText = this.formatCLP(economicLtv)
    this.ltvCacRatioTarget.innerText = `${ltvCacRatio.toFixed(1).replace('.', ',')}x`
    this.initialMarginPctTarget.innerText = `${Math.round(initialMarginPct)}%`

    this.proposalsValueTarget.innerText = this.formatCLP(proposalsValue)
    this.expectedRevenueTarget.innerText = this.formatCLP(expectedRevenue)
    this.roasTarget.innerText = `${roas.toFixed(1).replace('.', ',')}x`
    this.cacPaybackTarget.innerText = totalCac <= initialMargin ? "Inmediata" : `${(totalCac / (initialMargin || 1)).toFixed(1)} meses`

    // 7. Simulación de optimizaciones y ahorro potencial
    // Optimización 1: Mejorar conversión web en un +50%
    const optWebCr = webCr * 1.5
    const optVisitsWeb = requiredLeads / optWebCr
    const optAdBudgetWeb = optVisitsWeb * cpc
    const webCrSavings = adBudget - optAdBudgetWeb

    // Optimización 2: Mejorar cierre de propuestas en un +35%
    const optProposalToClient = proposalToClient * 1.35
    const optProposals = targetClients / optProposalToClient
    const optMeetings = optProposals / (meetingToProposal || 0.01)
    const optLeads = optMeetings / (leadToMeeting || 0.01)
    const optVisitsProp = optLeads / (webCr || 0.001)
    const optAdBudgetProp = optVisitsProp * cpc
    const proposalSavings = adBudget - optAdBudgetProp

    // Optimización 3: Reducir CPC en un 20%
    const cpcSavings = adBudget * 0.20

    this.webCrOptSavingsTarget.innerText = this.formatCLP(webCrSavings)
    this.proposalOptSavingsTarget.innerText = this.formatCLP(proposalSavings)
    this.cpcOptSavingsTarget.innerText = this.formatCLP(cpcSavings)

    // Diagnóstico
    if (this.hasDiagnosisTextTarget) {
      if (ltvCacRatio >= 3) {
        this.diagnosisTextTarget.innerText = "Modelo saludable: La relación LTV/CAC es favorable. Existe base sólida para escalar la inversión."
      } else if (ltvCacRatio >= 1.5) {
        this.diagnosisTextTarget.innerText = "Modelo moderado: El margen cubre el costo de adquisición, pero se recomienda optimizar la conversión del embudo."
      } else {
        this.diagnosisTextTarget.innerText = "Atención requerida: El costo de adquisición (CAC) supera o iguala el margen por cliente. Ajusta la conversión o el ticket promedio."
      }
    }
  }

  formatCLP(val) {
    return '$' + Math.round(val).toLocaleString('es-CL')
  }

  formatNumber(val, decimals = 0) {
    return val.toLocaleString('es-CL', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })
  }

  reset() {
    this.targetClientsTarget.value = 4
    this.cpcTarget.value = 550
    this.webCrTarget.value = 4.7
    this.extraMarketingCostTarget.value = 150000
    this.leadToMeetingTarget.value = 40
    this.meetingToProposalTarget.value = 70
    this.proposalToClientTarget.value = 30
    this.contractValueTarget.value = 1500000
    this.directCostTarget.value = 900000
    this.mrrTarget.value = 0
    this.mrrCostTarget.value = 0
    this.retentionMonthsTarget.value = 1
    this.calculate()
  }
}