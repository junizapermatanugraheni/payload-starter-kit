export const isValidHexColor = (value?: string | null): boolean => {
  if (!value) return true
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value.trim())
}

export const validateHexField = (exampleHex = '#2563EB') => {
  return (val: unknown): true | string => {
    const strVal = typeof val === 'string' ? val : null
    return isValidHexColor(strVal) ? true : `Masukkan kode hex valid, misal ${exampleHex}`
  }
}
