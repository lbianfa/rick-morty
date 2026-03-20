import axios from 'axios'

const api = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
})

export async function getCharacters(page = 1, filters = {}) {
  const params = { page, ...filters }
  const { data } = await api.get('/character', { params })
  return data
}

export async function getCharacter(id) {
  const { data } = await api.get(`/character/${id}`)
  return data
}

export async function getLocations(page = 1, filters = {}) {
  const params = { page, ...filters }
  const { data } = await api.get('/location', { params })
  return data
}

export async function getEpisodes(page = 1, filters = {}) {
  const params = { page, ...filters }
  const { data } = await api.get('/episode', { params })
  return data
}

export async function getEpisode(url) {
  const { data } = await axios.get(url)
  return data
}
