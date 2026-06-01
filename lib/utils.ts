export function generateId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export function generateReferralCode(name: string): string {
  const prefix = name.replace(/\s+/g, '').substring(0, 3).toUpperCase()
  const digits = Math.floor(1000 + Math.random() * 9000).toString()
  return prefix + digits
}
