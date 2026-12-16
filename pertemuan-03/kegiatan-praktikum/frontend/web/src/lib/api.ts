const API_BASE_URL = '/api/v1'

export interface User {
  id: number
  nim: string
  nama: string
  role: 'ADMIN' | 'MAHASISWA'
}

interface LoginResponse {
  status: boolean
  message: string
  data: {
    user: User
    token: string
  }
}

export async function login(nim: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ nim, password }),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Login gagal.')
  }

  return result as LoginResponse
}

export async function getProfile(token: string) {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Gagal mengambil profil.')
  }

  return result.data as User
}
