import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, ScrollView, Platform } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useAuth } from '../context/AuthContext'
import { ProjectService } from '../services/api'
import { Project } from '../types'
import { RootStackParamList } from '../../types'

type Props = NativeStackScreenProps<RootStackParamList, 'ProjectDetail'>

export default function ProjectDetailScreen({ route }: Props) {
  const { projectId } = route.params
  const { token } = useAuth()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(false)
  const [bmc, setBmc] = useState<string | null>(null)

  useEffect(() => {
    if (!token) return
    loadProject()
  }, [token])

  async function loadProject() {
    if (!token) return
    try {
      setLoading(true)
      const result = await ProjectService.getProjectById(projectId, token)
      setProject(result)
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'No se pudo cargar el proyecto')
    } finally {
      setLoading(false)
    }
  }

  async function handleGenerateBmc() {
    if (!token) return
    try {
      setLoading(true)
      const result = await ProjectService.generateBmc(projectId, token)
      setBmc(JSON.stringify(result, null, 2))
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'No se pudo generar el BMC')
    } finally {
      setLoading(false)
    }
  }

  if (!project) {
    return (
      <View style={styles.centered}>
        {loading ? <ActivityIndicator size="large" color="#2563eb" /> : <Text style={styles.empty}>Proyecto no encontrado.</Text>}
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>{project.title}</Text>
      <Text style={styles.subtitle}>Descripción</Text>
      <Text style={styles.text}>{project.description}</Text>
      <TouchableOpacity style={styles.button} onPress={handleGenerateBmc} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Generando...' : 'Generar BMC'}</Text>
      </TouchableOpacity>
      {bmc ? (
        <View style={styles.bmcContainer}>
          <Text style={styles.subtitle}>BMC generado</Text>
          <Text style={styles.bmcText}>{bmc}</Text>
        </View>
      ) : null}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  text: {
    color: '#475569',
    lineHeight: 22,
  },
  button: {
    marginTop: 24,
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  bmcContainer: {
    marginTop: 24,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  bmcText: {
    color: '#1f2937',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  empty: {
    color: '#64748b',
  },
})
