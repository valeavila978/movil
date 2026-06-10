import AsyncStorage from '@react-native-async-storage/async-storage'
import { CreateProjectRequest, PendingAction, Project } from '../types'

const TOKEN_KEY = 'EMPRENDERIA_TOKEN'
const PROJECTS_KEY = 'EMPRENDERIA_PROJECTS'
const PENDING_ACTIONS_KEY = 'EMPRENDERIA_PENDING_ACTIONS'

export async function saveToken(token: string) {
  await AsyncStorage.setItem(TOKEN_KEY, token)
}

export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem(TOKEN_KEY)
}

export async function clearToken() {
  await AsyncStorage.removeItem(TOKEN_KEY)
}

export async function saveProjects(projects: Project[]) {
  await AsyncStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
}

export async function getStoredProjects(): Promise<Project[]> {
  const raw = await AsyncStorage.getItem(PROJECTS_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export async function enqueuePendingAction(action: PendingAction) {
  const current = await getPendingActions()
  current.push(action)
  await savePendingActions(current)
}

export async function getPendingActions(): Promise<PendingAction[]> {
  const raw = await AsyncStorage.getItem(PENDING_ACTIONS_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export async function savePendingActions(actions: PendingAction[]) {
  await AsyncStorage.setItem(PENDING_ACTIONS_KEY, JSON.stringify(actions))
}
