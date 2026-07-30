/**
 * Calculates age (in completed years) from a date-of-birth string.
 */
export function calculateAge(dob) {
  if (!dob) return null
  const birthDate = new Date(dob)
  if (Number.isNaN(birthDate.getTime())) return null
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1
  }
  return age
}

/**
 * Standard reducing-balance EMI formula.
 * P = principal, annualRate = % per annum, tenureMonths = loan tenure in months
 */
export function calculateEMI(principal, annualRate, tenureMonths) {
  if (!principal || !annualRate || !tenureMonths) return 0
  const monthlyRate = annualRate / 12 / 100
  if (monthlyRate === 0) return principal / tenureMonths
  const factor = Math.pow(1 + monthlyRate, tenureMonths)
  const emi = (principal * monthlyRate * factor) / (factor - 1)
  return Math.round(emi)
}

export function calculateTotalPayment(emi, tenureMonths) {
  return Math.round(emi * tenureMonths)
}

export function calculateTotalInterest(emi, tenureMonths, principal) {
  return Math.round(emi * tenureMonths - principal)
}

/**
 * Debt-to-Income ratio as a percentage.
 */
export function calculateDTI({ monthlyIncome, existingEMIs = 0, proposedEMI = 0 }) {
  if (!monthlyIncome) return 0
  const ratio = ((Number(existingEMIs) + Number(proposedEMI)) / Number(monthlyIncome)) * 100
  return Math.round(ratio * 10) / 10
}

/**
 * Heuristic approval-probability score (0-100) combining several signals.
 * This purely simulates a real underwriting engine for demo purposes.
 */
export function calculateApprovalScore({
  creditScore = 650,
  dti = 40,
  age = 30,
  monthlyIncome = 0,
  monthlyExpenses = 0,
  yearsExperience = 1,
  loanAmount = 0,
  maxEligibleAmount = 0,
}) {
  let score = 0

  // Credit score contributes up to 40 points
  score += Math.max(0, Math.min(40, ((creditScore - 300) / (900 - 300)) * 40))

  // DTI contributes up to 25 points (lower DTI = higher score)
  score += Math.max(0, 25 - (dti / 100) * 25)

  // Income surplus contributes up to 15 points
  const surplus = monthlyIncome - monthlyExpenses
  const surplusRatio = monthlyIncome ? surplus / monthlyIncome : 0
  score += Math.max(0, Math.min(15, surplusRatio * 20))

  // Experience / stability contributes up to 10 points
  score += Math.max(0, Math.min(10, (yearsExperience / 10) * 10))

  // Age band contributes up to 5 points (25-50 is prime band)
  score += age >= 23 && age <= 55 ? 5 : 2

  // Loan-to-eligibility contributes up to 5 points
  if (maxEligibleAmount > 0) {
    const ltv = loanAmount / maxEligibleAmount
    score += ltv <= 1 ? 5 : Math.max(0, 5 - (ltv - 1) * 10)
  } else {
    score += 3
  }

  return Math.max(2, Math.min(98, Math.round(score)))
}

/**
 * Maximum loan amount a borrower is eligible for, based on income and DTI cap.
 */
export function calculateMaxEligibleAmount({ monthlyIncome, existingEMIs = 0, annualRate = 12, tenureMonths = 60 }) {
  if (!monthlyIncome) return 0
  const maxAllowedEMI = monthlyIncome * 0.5 - Number(existingEMIs)
  if (maxAllowedEMI <= 0) return 0
  const monthlyRate = annualRate / 12 / 100
  if (monthlyRate === 0) return Math.round(maxAllowedEMI * tenureMonths)
  const factor = Math.pow(1 + monthlyRate, tenureMonths)
  const principal = (maxAllowedEMI * (factor - 1)) / (monthlyRate * factor)
  return Math.round(principal)
}

export function formatCurrency(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return '₹0'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function riskLabel(score) {
  if (score >= 70) return { label: 'Low Risk', tone: 'emerald' }
  if (score >= 45) return { label: 'Moderate Risk', tone: 'amber' }
  return { label: 'High Risk', tone: 'red' }
}
