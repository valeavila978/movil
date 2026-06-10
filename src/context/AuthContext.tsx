import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { AuthService, ProjectService } from '../services/api'
import {
  clearToken,
  enqueuePendingAction,
  getPendingActions,
  getToken,
  getStoredProjects,
  saveProjects,
  saveToken,
  savePendingActions,
} from '../storage/localStore'
import { CreateProjectRequest, LoginRequest, RegisterRequest, User } from '../types'

interface AuthContextData {
  token: string | null
  user: User | null
  isLoading: boolean
  login: (credentials: LoginRequest) => Promise<void>
  logout: () => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  refreshSession: () => Promise<void>
}

const AuthContext = createContext<AuthContextData | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    restoreSession()
  }, [])

  async function restoreSession() {
    const savedToken = await getToken()
    if (!savedToken) {
      setIsLoading(false)
      return
    }

    try {
      const profile = await AuthService.getMe(savedToken)
      setToken(savedToken)
      setUser(profile)
      await synchronizeOfflineActions(savedToken)
      const localProjects = await getStoredProjects()
      if (localProjects.length > 0) {
        await saveProjects(localProjects)
      }
    } catch {
      await clearToken()
    } finally {
      setIsLoading(false)
    }
  }

  async function synchronizeOfflineActions(currentToken: string) {
    const pending = await getPendingActions()
    if (pending.length === 0) return

    const remainingActions = []
    for (const action of pending) {
      try {
        if (action.type === 'createProject') {
          await ProjectService.createProject(currentToken, action.payload)
        }
      } catch {
        remainingActions.push(action)
      }
    }

    if (remainingActions.length === 0) {
      await savePendingActions([])
    } else {
      await savePendingActions(remainingActions)
    }
  }

  async function login(credentials: LoginRequest) {
    const response = await AuthService.login(credentials)
    await saveToken(response.token)
    setToken(response.token)
    const profile = await AuthService.getMe(response.token)
    setUser(profile)
    await synchronizeOfflineActions(response.token)
  }

  async function logout() {
    await clearToken()
    setToken(null)
    setUser(null)
  }

  async function register(data: RegisterRequest) {
    await AuthService.register(data)
    await login({ email: data.email, password: data.password })
  }

  async function refreshSession() {
    if (!token) return
    try {
      const profile = await AuthService.getMe(token)
      setUser(profile)
    } catch {
      await logout()
    }
  }

  return (
    <AuthContext.Provider value={{ token, user, isLoading, login, logout, register, refreshSession }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}
