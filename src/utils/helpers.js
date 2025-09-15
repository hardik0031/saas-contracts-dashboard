export function formatDate(d) {
  if (!d) return '-'
  const dt = new Date(d)
  return dt.toLocaleDateString()
}

export function riskToColor(risk) {
  if (!risk) return 'gray'
  if (risk.toLowerCase() === 'high') return 'red'
  if (risk.toLowerCase() === 'medium') return 'yellow'
  return 'green'
}
