// src/pages/professor/home/index.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../routes';

type Nav = NativeStackNavigationProp<RootStackParamList, 'HomeProfessor'>;

export default function HomeProfessor() {
  const navigation = useNavigation<Nav>();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Olá, professor 👨‍🏫</Text>
        <Text style={styles.subtitle}>
          Bem-vindo(a) ao sistema de aulas. Aqui você acompanha suas turmas e agenda.
        </Text>
      </View>

      <View style={styles.row}>
        <View style={[styles.summaryCard, styles.cardBlue]}>
          <Text style={styles.summaryLabel}>Próxima aula</Text>
          <Text style={styles.summaryValue}>Hoje, 19:00</Text>
          <Text style={styles.summaryDetail}>Inglês A2 · Sala 3</Text>
        </View>

        <View style={[styles.summaryCard, styles.cardPurple]}>
          <Text style={styles.summaryLabel}>Alunos ativos</Text>
          <Text style={styles.summaryValue}>32</Text>
          <Text style={styles.summaryDetail}>em 3 turmas</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={[styles.summaryCard, styles.cardOrange]}>
          <Text style={styles.summaryLabel}>Pendências</Text>
          <Text style={styles.summaryValue}>4</Text>
          <Text style={styles.summaryDetail}>atividades para corrigir</Text>
        </View>

        <View style={[styles.summaryCard, styles.cardGreen]}>
          <Text style={styles.summaryLabel}>Mensagens</Text>
          <Text style={styles.summaryValue}>7</Text>
          <Text style={styles.summaryDetail}>novas desde ontem</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Atalhos rápidos</Text>

      <TouchableOpacity
        style={styles.actionButton}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('PerfilProfessor')}
      >
        <Ionicons name="person-outline" size={22} color="#111827" />
        <View style={styles.actionTextWrapper}>
          <Text style={styles.actionTitle}>Ver meu perfil</Text>
          <Text style={styles.actionSubtitle}>Atualize seus dados pessoais.</Text>
        </View>
        <MaterialIcons name="chevron-right" size={24} color="#6b7280" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionButton} activeOpacity={0.85}>
        <Ionicons name="calendar-outline" size={22} color="#111827" />
        <View style={styles.actionTextWrapper}>
          <Text style={styles.actionTitle}>Agenda de hoje</Text>
          <Text style={styles.actionSubtitle}>Visualize todas as aulas do dia.</Text>
        </View>
        <MaterialIcons name="chevron-right" size={24} color="#6b7280" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionButton} activeOpacity={0.85}>
        <Ionicons name="chatbubble-ellipses-outline" size={22} color="#111827" />
        <View style={styles.actionTextWrapper}>
          <Text style={styles.actionTitle}>Mensagens dos alunos</Text>
          <Text style={styles.actionSubtitle}>Responda dúvidas rapidamente.</Text>
        </View>
        <MaterialIcons name="chevron-right" size={24} color="#6b7280" />
      </TouchableOpacity>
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
    paddingBottom: 32,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    marginTop: 8,
    color: '#6b7280',
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
    backgroundColor: '#e5e7eb',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#111827',
    opacity: 0.8,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginTop: 4,
  },
  summaryDetail: {
    fontSize: 12,
    color: '#111827',
    opacity: 0.8,
    marginTop: 4,
  },
  cardBlue: {
    backgroundColor: '#dbeafe',
  },
  cardPurple: {
    backgroundColor: '#ede9fe',
  },
  cardOrange: {
    backgroundColor: '#ffedd5',
  },
  cardGreen: {
    backgroundColor: '#dcfce7',
  },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  actionTextWrapper: {
    flex: 1,
    marginHorizontal: 12,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
});
