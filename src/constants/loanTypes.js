import { User, Home, Briefcase } from 'lucide-react'

export const LOAN_TYPES = {
  PERSONAL: 'personal',
  HOME: 'home',
  BUSINESS: 'business',
}

export const LOAN_TYPE_OPTIONS = [
  {
    value: LOAN_TYPES.PERSONAL,
    title: 'Personal Loan',
    description: 'For weddings, travel, medical needs or any personal expense.',
    icon: User,
    rate: '10.5% – 16%',
    maxAmount: 2500000,
  },
  {
    value: LOAN_TYPES.HOME,
    title: 'Home Loan',
    description: 'Buy, build or renovate your home with long tenure options.',
    icon: Home,
    rate: '8.4% – 10.2%',
    maxAmount: 20000000,
  },
  {
    value: LOAN_TYPES.BUSINESS,
    title: 'Business Loan',
    description: 'Fuel working capital, expansion or new equipment purchases.',
    icon: Briefcase,
    rate: '11% – 18%',
    maxAmount: 10000000,
  },
]

export const STEPS = [
  { id: 1, key: 'loanType', label: 'Loan Type' },
  { id: 2, key: 'personal', label: 'Personal Details' },
  { id: 3, key: 'identity', label: 'Identity Verification' },
  { id: 4, key: 'address', label: 'Address' },
  { id: 5, key: 'employment', label: 'Employment' },
  { id: 6, key: 'financial', label: 'Financial Details' },
  { id: 7, key: 'loanDetails', label: 'Loan Details' },
  { id: 8, key: 'documents', label: 'Documents' },
  { id: 9, key: 'signature', label: 'E-Signature' },
  { id: 10, key: 'review', label: 'Review & Submit' },
]

export const DOCUMENT_TYPES = {
  PAN: 'pan',
  AADHAAR: 'aadhaar',
  SALARY_SLIP: 'salarySlip',
  BANK_STATEMENT: 'bankStatement',
  PROPERTY_DOCS: 'propertyDocs',
  BUSINESS_REG: 'businessReg',
}

export const DOCUMENT_CONFIG = [
  { key: DOCUMENT_TYPES.PAN, label: 'PAN Card', required: true, loanTypes: ['personal', 'home', 'business'] },
  { key: DOCUMENT_TYPES.AADHAAR, label: 'Aadhaar Card', required: true, loanTypes: ['personal', 'home', 'business'] },
  { key: DOCUMENT_TYPES.SALARY_SLIP, label: 'Latest Salary Slip', required: true, loanTypes: ['personal', 'home'] },
  { key: DOCUMENT_TYPES.BANK_STATEMENT, label: 'Bank Statement (6 months)', required: true, loanTypes: ['personal', 'home', 'business'] },
  { key: DOCUMENT_TYPES.PROPERTY_DOCS, label: 'Property Documents', required: true, loanTypes: ['home'] },
  { key: DOCUMENT_TYPES.BUSINESS_REG, label: 'Business Registration Certificate', required: true, loanTypes: ['business'] },
]
