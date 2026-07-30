import { PAN_REGEX, AADHAAR_REGEX } from '../utils/validators'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Simulates a PAN verification call to a KYC provider.
 */
export async function verifyPAN(pan) {
  await delay(1400 + Math.random() * 800)
  const valid = PAN_REGEX.test(pan)
  if (!valid) {
    return { success: false, message: 'PAN format is invalid. Expected format: ABCDE1234F' }
  }
  // Simulate rare provider rejection for realism
  const rejected = pan.startsWith('AAAA')
  if (rejected) {
    return { success: false, message: 'PAN could not be verified with the Income Tax database.' }
  }
  return { success: true, message: 'PAN verified successfully', name: null }
}

/**
 * Simulates an Aadhaar verification call.
 */
export async function verifyAadhaar(aadhaar) {
  await delay(1600 + Math.random() * 900)
  const valid = AADHAAR_REGEX.test(aadhaar)
  if (!valid) {
    return { success: false, message: 'Aadhaar number must be exactly 12 digits.' }
  }
  if (aadhaar.startsWith('000000')) {
    return { success: false, message: 'Aadhaar could not be verified with UIDAI records.' }
  }
  return { success: true, message: 'Aadhaar verified successfully' }
}

/**
 * Simulates final submission of the loan application to a backend.
 */
export async function submitLoanApplication(payload) {
  await delay(2000 + Math.random() * 1000)
  const applicationId = `LN${Date.now().toString().slice(-8)}`
  return {
    success: true,
    applicationId,
    submittedAt: new Date().toISOString(),
    message: 'Application submitted successfully',
  }
}
