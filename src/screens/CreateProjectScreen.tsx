import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useAuth } from '../context/AuthContext'
import { ProjectService } from '../services/api'
import { enqueuePendingAction } from '../storage/localStore'
import { CreateProjectRequest } from '../types'
import { RootStackParamList } from '../../types'

type Props = NativeStackScreenProps<RootStackParamList, 'CreateProject'>

export default function CreateProjectScreen({ navigation }: Props) {
  const { token } = useAuth()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleCreate() {
    if (!title || !description) {
      Alert.alert('Error', 'Completa título y descripción')
      return
    }

    const payload: CreateProjectRequest = {
      Title: title,
      Description: description,
    }

    if (!token) {
      Alert.alert('Error', 'No estás autenticado')
      return
    }

    try {
      setLoading(true)
      await ProjectService.createProject(token, payload)
      Alert.alert('Éxito', 'Proyecto creado correctamente')
      navigation.goBack()
    } catch (error) {
      await enqueuePendingAction({ type: 'createProject', payload, createdAt: Date.now() })
      Alert.alert('Offline', 'No se pudo crear en el servidor. El proyecto se guardó para sincronizar cuando vuelvas a estar en línea.')
      navigation.goBack()
    } finally {
      setLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <Text style={styles.title}>Nuevo proyecto</Text>
      <TextInput
        style={styles.input}
        placeholder="Título"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Descripción"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />
      <TouchableOpacity style={styles.button} onPress={handleCreate} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Guardando...' : 'Crear proyecto'}</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 28,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 16,
  },
  multiline: {
    height: 120,
    textAlignVertical: 'top',
    paddingTop: 16,
  },
  button: {
    backgroundColor: '#2563eb',
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
})
