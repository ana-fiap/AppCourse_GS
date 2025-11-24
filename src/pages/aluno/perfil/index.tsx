// src/pages/aluno/perfil/index.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

function PerfilAluno() {
  const [nome, setNome] = useState('Aluno Exemplo');
  const [email, setEmail] = useState('aluno@example.com');

  function handleSave() {
    console.log('Salvar perfil do aluno (apenas local):', { nome, email });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil do Aluno</Text>
      <Text style={styles.subtitle}>
        Suas informações básicas para os professores te conhecerem.
      </Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Seu nome"
        placeholderTextColor="#9CA3AF"
      />

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="seuemail@exemplo.com"
        placeholderTextColor="#9CA3AF"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={styles.saveButton}
        activeOpacity={0.9}
        onPress={handleSave}
      >
        <Text style={styles.saveButtonText}>Salvar alterações</Text>
      </TouchableOpacity>
    </View>
  );
}

export default PerfilAluno;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5FF',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 20,
  },
  label: {
    marginTop: 16,
    marginBottom: 4,
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
  },
  saveButton: {
    marginTop: 24,
    backgroundColor: '#8B5CF6',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#F9FAFB',
    fontWeight: '700',
    fontSize: 15,
  },
});
