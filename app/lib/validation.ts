import { AsYouType, isValidPhoneNumber } from 'libphonenumber-js'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim())
}

export function normalizeUrl(value: string): string {
  const v = value.trim()
  if (!v) return v
  if (/^https?:\/\//i.test(v)) return v
  return `https://${v}`
}

export function isValidUrl(value: string): boolean {
  const v = value.trim()
  if (!v) return false
  try {
    new URL(normalizeUrl(v))
    return true
  } catch {
    return false
  }
}

const DRIVE_RE = /^https?:\/\/(drive|docs)\.google\.com\//i

export function isValidDriveLink(value: string): boolean {
  if (!value.trim()) return false
  return DRIVE_RE.test(normalizeUrl(value))
}

export function formatPhoneInput(value: string): string {
  let v = value
  if (v.trim() && !v.startsWith('+') && !v.startsWith('0')) {
    v = `+212 ${v}`
  }
  const formatter = new AsYouType('MA')
  return formatter.input(v)
}

export function isValidPhone(value: string): boolean {
  try {
    return isValidPhoneNumber(value, 'MA')
  } catch {
    return false
  }
}
