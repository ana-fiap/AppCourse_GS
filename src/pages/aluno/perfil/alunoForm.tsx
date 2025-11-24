// src/pages/aluno/perfil/alunoForm.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../routes';

type Props = NativeStackScreenProps<RootStackParamList, 'AlunoForm'>;

export default function AlunoForm({ route, navigation }: Props) {
  const id = route.params?.id;

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [telefone, setTelefone] = useState('');

  const [loading, setLoading] = useState(false);
  const [loadingInicial, setLoadingInicial] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  // IMPORTANTE: em dispositivo físico, "localhost" vira IP da máquina
  const API = 'http://localhost:8080/api/alunos';

  // Buscar aluno para edição
  useEffect(() => {
    if (!id) return;

    async function carregar() {
      setLoadingInicial(true);
      setErro(null);

      try {
        const resp = await fetch(`${API}/${id}`);

        if (!resp.ok) {
          const body = await resp.json().catch(() => null);
          const msg = body?.message || 'Erro ao carregar aluno.';
          setErro(msg);
          Alert.alert('Erro', msg);
          return;
        }

        const data = await resp.json();
        setNome(data.nome);
        setEmail(data.email);
        setTelefone(data.telefone || '');
        // senha normalmente não volta da API
      } catch (err) {
        setErro('Falha ao conectar ao servidor.');
      } finally {
        setLoadingInicial(false);
      }
    }

    carregar();
  }, [id]);

  // Salvar aluno (POST ou PUT)
  async function salvar() {
    if (!nome.trim() || !email.trim() || !senha.trim()) {
      Alert.alert('Campos obrigatórios', 'Nome, email e senha são obrigatórios.');
      return;
    }

    setLoading(true);
    setErro(null);

    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `${API}/${id}` : API;

    try {
      const resp = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha, telefone }),
      });

      if (!resp.ok) {
        const body = await resp.json().catch(() => null);
        const msg = body?.message || 'Erro ao salvar aluno.';
        setErro(msg);
        Alert.alert('Erro', msg);
        return;
      }

      Alert.alert('Sucesso', id ? 'Aluno atualizado!' : 'Aluno cadastrado!');
      navigation.goBack();
    } catch (err) {
      const msg = 'Não foi possível conectar ao servidor.';
      setErro(msg);
      Alert.alert('Erro de conexão', msg);
    } finally {
      setLoading(false);
    }
  }

  // Deletar aluno
  async function deletar() {
    if (!id) return;

    Alert.alert('Excluir aluno', 'Tem certeza que deseja excluir?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            const resp = await fetch(`${API}/${id}`, { method: 'DELETE' });

            if (!resp.ok) {
              const body = await resp.json().catch(() => null);
              const msg = body?.message || 'Erro ao excluir aluno.';
              Alert.alert('Erro', msg);
              return;
            }

            Alert.alert('Sucesso', 'Aluno excluído!');
            navigation.goBack();
          } catch {
            Alert.alert('Erro', 'Falha ao conectar ao servidor.');
          }
        },
      },
    ]);
  }

  if (loadingInicial) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 10 }}>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{id ? 'Editar aluno' : 'Cadastrar aluno'}</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput value={nome} onChangeText={setNome} style={styles.input} />

      <Text style={styles.label}>Email</Text>
      <TextInput value={email} onChangeText={setEmail} style={styles.input} />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        value={senha}
        onChangeText={setSenha}
        style={styles.input}
        secureTextEntry
      />

      <Text style={styles.label}>Telefone</Text>
      <TextInput
        value={telefone}
        onChangeText={setTelefone}
        style={styles.input}
      />

      {erro && <Text style={styles.error}>{erro}</Text>}

      <TouchableOpacity style={styles.button} onPress={salvar} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{id ? 'Atualizar' : 'Salvar'}</Text>
        )}
      </TouchableOpacity>

      {id && (
        <TouchableOpacity style={styles.deleteButton} onPress={deletar}>
          <Text style={styles.deleteText}>Excluir aluno</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', padding: 16 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 16, color: '#111827' },
  label: { marginTop: 10, color: '#111827', fontWeight: '600' },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
  deleteButton: {
    backgroundColor: '#ef4444',
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
  },
  deleteText: { color: '#fff', fontWeight: '700' },
  error: { color: '#b91c1c', marginTop: 10 },
});
