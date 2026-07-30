import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STEPS } from '../constants/loanTypes'

const initialState = {
  currentStep: 1,
  completedSteps: [],
  loanType: null,

  personal: {
    fullName: '',
    dob: '',
    gender: '',
    email: '',
    phone: '',
    maritalStatus: '',
  },

  identity: {
    pan: '',
    aadhaar: '',
    panVerified: false,
    aadhaarVerified: false,
  },

  address: {
    current: { line1: '', state: '', district: '', city: '', pincode: '' },
    permanent: { line1: '', state: '', district: '', city: '', pincode: '' },
    sameAsCurrent: false,
  },

  employment: {
    employer: '',
    jobTitle: '',
    monthlySalary: '',
    yearsExperience: '',
    propertyType: '',
    propertyAddress: '',
    propertyValue: '',
    downPayment: '',
    businessName: '',
    gstNumber: '',
    businessPan: '',
    yearsInBusiness: '',
    annualRevenue: '',
    monthlyProfit: '',
    businessAddress: '',
  },

  financial: {
    monthlyIncome: '',
    monthlyExpenses: '',
    existingEMIs: '0',
    bankName: '',
    accountType: '',
    creditScore: '',
  },

  loanDetails: {
    loanAmount: '',
    tenureMonths: '',
    interestRate: '',
    purpose: '',
  },

  documents: {},

  signature: null,

  submitted: false,
  applicationId: null,
  submittedAt: null,
}

export const useLoanStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      setStep: (step) => set({ currentStep: step }),

      nextStep: () =>
        set((state) => {
          const idx = STEPS.findIndex((s) => s.id === state.currentStep)
          const completed = new Set(state.completedSteps)
          completed.add(state.currentStep)
          const next = Math.min(state.currentStep + 1, STEPS.length)
          return { currentStep: next, completedSteps: Array.from(completed) }
        }),

      prevStep: () =>
        set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),

      goToStep: (step) => set({ currentStep: step }),

      setLoanType: (loanType) => set({ loanType }),

      updateSection: (section, data) =>
        set((state) => ({
          [section]: { ...state[section], ...data },
        })),

      setIdentityVerification: (field, verified) =>
        set((state) => ({
          identity: { ...state.identity, [field]: verified },
        })),

      addDocument: (key, doc) =>
        set((state) => ({
          documents: { ...state.documents, [key]: doc },
        })),

      removeDocument: (key) =>
        set((state) => {
          const next = { ...state.documents }
          delete next[key]
          return { documents: next }
        }),

      setSignature: (dataUrl) => set({ signature: dataUrl }),

      markSubmitted: (applicationId, submittedAt) =>
        set({ submitted: true, applicationId, submittedAt }),

      resetApplication: () => set({ ...initialState, documents: {} }),
    }),
    {
      name: 'loan-application-storage',
      partialize: (state) => {
        // Exclude large base64 document payloads' raw preview data beyond what's needed is kept;
        // in production this would be uploaded to blob storage instead of localStorage.
        const { documents, ...rest } = state
        return { ...rest, documents }
      },
    }
  )
)

export const selectLoanType = (state) => state.loanType
