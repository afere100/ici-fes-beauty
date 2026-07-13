'use client'

import { formatPhoneInput } from '../lib/validation'

export function PhoneField({
  value,
  onChange,
  className,
}: {
  value: string
  onChange: (v: string) => void
  className: string
}) {
  return (
    <input
      type="tel"
      dir="ltr"
      value={value}
      onChange={e => onChange(formatPhoneInput(e.target.value))}
      className={className}
      placeholder="+212 6XX XXXXXX"
    />
  )
}
