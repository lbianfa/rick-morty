const BASE_URL = 'https://rickandmortyapi.com/api'

export async function fetchCharacters({ page = 1, name = '', status = '' } = {}) {
  const params = new URLSearchParams({ page })
  if (name) params.set('name', name)
  if (status) params.set('status', status)

  const res = await fetch(`${BASE_URL}/character?${params}`)
  if (!res.ok) {
    if (res.status === 404) return { results: [], info: { pages: 0, count: 0 } }
    throw new Error('Error fetching characters')
  }
  return res.json()
}

export async function fetchEpisodeName(url) {
  const res = await fetch(url)
  if (!res.ok) return 'Unknown'
  const data = await res.json()
  return data.name
}
