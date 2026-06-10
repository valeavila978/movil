import { CreateProjectRequest, LoginRequest, LoginResponse, Project, RegisterRequest } from '../types'

const API_URL = 'http://10.0.2.2:5246/api'

function parseResponse(response: Response) {
  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`)
  }
  return response.json()
}

export const AuthService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    })
    return parseResponse(response)
  },

  register: async (data: RegisterRequest) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    return parseResponse(response)
  },

  getMe: async (token: string) => {
    const response = await fetch(`${API_URL}/auth/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return parseResponse(response)
  },

  refreshToken: async (refreshToken: string) => {
    const response = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    })
    return parseResponse(response)
  },
}

export const ProjectService = {
  getProjects: async (token: string): Promise<Project[]> => {
    const response = await fetch(`${API_URL}/projects`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return parseResponse(response)
  },

  getProjectById: async (id: string, token: string): Promise<Project> => {
    const response = await fetch(`${API_URL}/projects/${id}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return parseResponse(response)
  },

  createProject: async (token: string, payload: CreateProjectRequest): Promise<{ id: string }> => {
    const response = await fetch(`${API_URL}/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    })
    return parseResponse(response)
  },

  generateBmc: async (id: string, token: string): Promise<any> => {
    const response = await fetch(`${API_URL}/projects/${id}/generate-bmc`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return parseResponse(response)
  },
}
