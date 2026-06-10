import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useAuth } from '../context/AuthContext'
import { ProjectService } from '../services/api'
import { Project } from '../types'
import { RootStackParamList } from '../../types'

type Props = NativeStackScreenProps<RootStackParamList, 'Projects'>

export default function ProjectListScreen({ navigation }: Props) {
  const { token, logout } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!token) return
    const unsubscribe = navigation.addListener('focus', loadProjects)
    loadProjects()
    return unsubscribe
  }, [navigation, token])

  async function loadProjects() {
    if (!token) return
    try {
      setLoading(true)
      const result = await ProjectService.getProjects(token)
      setProjects(result)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Error al cargar proyectos'
      Alert.alert('Atención', message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis proyectos</Text>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('CreateProject')}>
          <Text style={styles.actionText}>Nuevo</Text>
        </TouchableOpacity>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color="#2563eb" />
      ) : (
        <FlatList
          data={projects}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No hay proyectos aún.</Text>}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.projectCard} onPress={() => navigation.navigate('ProjectDetail', { projectId: item.id })}>
              <Text style={styles.projectName}>{item.title}</Text>
              <Text style={styles.projectDescription}>{item.description}</Text>
            </TouchableOpacity>
          )}
        />
      )}
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
  },
  actionButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  actionText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  list: {
    paddingBottom: 24,
  },
  projectCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  projectName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  projectDescription: {
    color: '#475569',
  },
  empty: {
    marginTop: 80,
    textAlign: 'center',
    color: '#64748b',
  },
  logoutButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  logoutText: {
    color: '#ffffff',
    fontWeight: '700',
  },
})
