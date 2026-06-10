export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
}

export interface RegisterRequest {
  email: string
  password: string
  role?: string
}

export interface User {
  userId: string
  email: string
  role: string
}

export interface Project {
  id: string
  title: string
  description: string
  createdAt?: string
  ownerId?: string
}

export interface CreateProjectRequest {
  Title: string
  Description: string
}

export interface PendingAction {
  type: 'createProject'
  payload: CreateProjectRequest
  createdAt: number
}

export type RootStackParamList = {
  Login: undefined
  Register: undefined
  Projects: undefined
  CreateProject: undefined
  ProjectDetail: { projectId: string }
}
