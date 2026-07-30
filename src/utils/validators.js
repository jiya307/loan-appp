export const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/
export const AADHAAR_REGEX = /^\d{12}$/
export const GST_REGEX = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/
export const PINCODE_REGEX = /^\d{6}$/
export const PHONE_REGEX = /^[6-9]\d{9}$/

export function isAdult(dob) {
  if (!dob) return false
  const birthDate = new Date(dob)
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const m = today.getMonth() - birthDate.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age -= 1
  return age >= 18
}

export function luhnLikeAadhaarCheck(value) {
  // Simplified structural check (not real Verhoeff) used purely for the demo verification flow.
  return AADHAAR_REGEX.test(value)
}
