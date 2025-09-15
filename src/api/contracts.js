export async function fetchContracts() {
  const res = await fetch('/contracts.json')
  if (!res.ok) throw new Error('Failed to load contracts')
  return res.json()
}

export async function fetchContractById(id) {
  const list = await fetchContracts()
  const found = list.find((c) => c.id === id)
  if (!found) throw new Error('Contract not found')

  if (found.id === 'c1') {
    return {
      ...found,
      start: '2023-01-01',
      clauses: [
        { title: 'Termination', summary: '90 days notice period.', confidence: 0.82 },
        { title: 'Liability Cap', summary: "12 months’ fees limit.", confidence: 0.87 }
      ],
      insights: [
        { risk: 'High', message: 'Liability cap excludes data breach costs.' },
        { risk: 'Medium', message: 'Renewal auto-renews unless cancelled 60 days before expiry.' }
      ],
      evidence: [
        { source: 'Section 12.2', snippet: "Total liability limited to 12 months’ fees.", relevance: 0.91 }
      ]
    }
  }

  if (found.id === 'c2') {
    return {
      ...found,
      start: '2024-01-01',
      clauses: [
        { title: 'SLA', summary: '99.9% uptime guarantee.', confidence: 0.78 }
      ],
      insights: [
        { risk: 'High', message: 'No penalty for repeated downtime.' }
      ],
      evidence: [
        { source: 'Section 4.1', snippet: 'Uptime measured monthly.', relevance: 0.8 }
      ]
    }
  }

  return { ...found, clauses: [], insights: [], evidence: [] }
}
