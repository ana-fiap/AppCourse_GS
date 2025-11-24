// src/pages/aluno/home/index.tsx
import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../routes';

const MODULES = [
  {
    id: 'english',
    title: 'Inglês',
    description: 'Conversação, gramática e preparação.',
    color: '#dbeafe',
    icon: 'language-outline',
  },
  {
    id: 'music',
    title: 'Música',
    description: 'Teoria musical e prática guiada.',
    color: '#fce7f3',
    icon: 'musical-notes-outline',
  },
  {
    id: 'math',
    title: 'Matemática',
    description: 'Reforço, ENEM e vestibulares.',
    color: '#fee2e2',
    icon: 'calculator-outline',
  },
  {
    id: 'languages',
    title: 'Linguagens',
    description: 'Leitura, redação e interpretação.',
    color: '#fef3c7',
    icon: 'book-outline',
  },
  {
    id: 'tech',
    title: 'Tecnologia',
    description: 'Lógica e pensamento computacional.',
    color: '#dcfce7',
    icon: 'laptop-outline',
  },
];

type Nav = NativeStackNavigationProp<RootStackParamList, 'HomeAluno'>;

export default function HomeAluno() {
  const navigation = useNavigation<Nav>();

  function openModule(id: string) {
    console.log('Módulo clicado:', id);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Olá, aluno 👩‍🎓</Text>
      <Text style={styles.subtitle}>
        Escolha um módulo para continuar estudando.
      </Text>

      {/* Botão de perfil -> CRUD de aluno */}
      <TouchableOpacity
        style={styles.profileButton}
        onPress={() => navigation.navigate('AlunoForm')}
        activeOpacity={0.9}
      >
        <Ionicons name="person-circle-outline" size={22} color="#064e3b" />
        <Text style={styles.profileButtonText}>Ver meu perfil</Text>
      </TouchableOpacity>

      <View style={{ height: 20 }} />

      {MODULES.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={[styles.card, { backgroundColor: item.color }]}
          onPress={() => openModule(item.id)}
          activeOpacity={0.9}
        >
          <View style={styles.cardHeader}>
            <Ionicons name={item.icon as any} size={26} color="#111827" />
            <Text style={styles.cardTitle}>{item.title}</Text>
          </View>
          <Text style={styles.cardDescription}>{item.description}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  content: {
    padding: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#6b7280',
  },
  profileButton: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#bbf7d0',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  profileButtonText: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '600',
    color: '#064e3b',
  },
  card: {
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  cardDescription: {
    fontSize: 13,
    color: '#374151',
  },
});
