import { z } from 'zod'
import { PAN_REGEX, AADHAAR_REGEX, GST_REGEX, PINCODE_REGEX, PHONE_REGEX } from '../utils/validators'

export const loanTypeSchema = z.object({
  loanType: z.enum(['personal', 'home', 'business'], { message: 'Please select a loan type to continue' }),
})

export const personalDetailsSchema = z.object({
  fullName: z.string().trim().min(3, 'Full name must be at least 3 characters').max(80),
  dob: z.string().min(1, 'Date of birth is required').refine((val) => {
    const d = new Date(val)
    const age = (new Date() - d) / (1000 * 60 * 60 * 24 * 365.25)
    return age >= 18
  }, 'You must be at least 18 years old to apply'),
  gender: z.string().min(1, 'Please select a gender'),
  email: z.string().trim().email('Enter a valid email address'),
  phone: z.string().regex(PHONE_REGEX, 'Enter a valid 10-digit Indian mobile number'),
  maritalStatus: z.string().min(1, 'Please select marital status'),
})

export const identitySchema = z.object({
  pan: z.string().regex(PAN_REGEX, 'Format: ABCDE1234F'),
  aadhaar: z.string().regex(AADHAAR_REGEX, 'Aadhaar must be exactly 12 digits'),
  panVerified: z.boolean().refine((v) => v === true, 'PAN must be verified before continuing'),
  aadhaarVerified: z.boolean().refine((v) => v === true, 'Aadhaar must be verified before continuing'),
})

const addressPartSchema = z.object({
  line1: z.string().trim().min(5, 'Enter a complete address'),
  state: z.string().min(1, 'Select a state'),
  district: z.string().min(1, 'Select a district'),
  city: z.string().trim().min(2, 'Enter a city'),
  pincode: z.string().regex(PINCODE_REGEX, 'Pincode must be 6 digits'),
})

export const addressSchema = z.object({
  current: addressPartSchema,
  permanent: addressPartSchema,
  sameAsCurrent: z.boolean().optional(),
})

export function getEmploymentSchema(loanType) {
  if (loanType === 'home') {
    return z.object({
      employer: z.string().trim().min(2, 'Employer name is required'),
      monthlySalary: z.coerce.number().positive('Enter a valid monthly salary'),
      propertyType: z.string().min(1, 'Select property type'),
      propertyAddress: z.string().trim().min(5, 'Enter property address'),
      propertyValue: z.coerce.number().positive('Enter property value'),
      downPayment: z.coerce.number().min(0, 'Enter down payment amount'),
    })
  }
  if (loanType === 'business') {
    return z.object({
      businessName: z.string().trim().min(2, 'Business name is required'),
      gstNumber: z.string().regex(GST_REGEX, 'Enter a valid 15-character GSTIN'),
      businessPan: z.string().regex(PAN_REGEX, 'Format: ABCDE1234F'),
      yearsInBusiness: z.coerce.number().min(0, 'Enter years in business'),
      annualRevenue: z.coerce.number().positive('Enter annual revenue'),
      monthlyProfit: z.coerce.number().positive('Enter monthly profit'),
      businessAddress: z.string().trim().min(5, 'Enter business address'),
    })
  }
  // personal
  return z.object({
    employer: z.string().trim().min(2, 'Employer name is required'),
    jobTitle: z.string().trim().min(2, 'Job title is required'),
    monthlySalary: z.coerce.number().positive('Enter a valid monthly salary'),
    yearsExperience: z.coerce.number().min(0, 'Enter years of experience'),
  })
}

export const financialSchema = z.object({
  monthlyIncome: z.coerce.number().positive('Enter monthly income'),
  monthlyExpenses: z.coerce.number().min(0, 'Enter monthly expenses'),
  existingEMIs: z.coerce.number().min(0, 'Enter 0 if none'),
  bankName: z.string().min(1, 'Select your bank'),
  accountType: z.string().min(1, 'Select account type'),
  creditScore: z.coerce.number().min(300, 'Minimum score is 300').max(900, 'Maximum score is 900'),
})

export const loanDetailsSchema = z.object({
  loanAmount: z.coerce.number().positive('Enter loan amount'),
  tenureMonths: z.coerce.number().int().min(6, 'Minimum tenure is 6 months').max(360, 'Maximum tenure is 360 months'),
  interestRate: z.coerce.number().positive('Enter interest rate'),
  purpose: z.string().min(1, 'Select a purpose'),
})
