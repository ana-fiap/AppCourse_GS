// src/routes.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Telas
import HomeAluno from './pages/aluno/home';
import PerfilAluno from './pages/aluno/perfil';
import HomeProfessor from './pages/professor/home';
import PerfilProfessor from './pages/professor/perfil';
import AlunoForm from './pages/aluno/perfil/alunoForm';

export type RootStackParamList = {
  HomeAluno: undefined;
  PerfilAluno: undefined;
  HomeProfessor: undefined;
  PerfilProfessor: undefined;
  AlunoForm: { id?: number } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppRoutes({ role }: { role: 'aluno' | 'professor' }) {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={role === 'aluno' ? 'HomeAluno' : 'HomeProfessor'}
        screenOptions={{
          headerShown: true,
          headerStyle: { backgroundColor: '#F5F5FF' },
          headerTintColor: '#111827',
          headerTitleStyle: { fontWeight: '600' },
        }}
      >
        <Stack.Screen
          name="HomeAluno"
          component={HomeAluno}
          options={{ title: 'Início - Aluno' }}
        />

        <Stack.Screen
          name="PerfilAluno"
          component={PerfilAluno}
          options={{ title: 'Perfil do Aluno' }}
        />

        <Stack.Screen
          name="HomeProfessor"
          component={HomeProfessor}
          options={{ title: 'Início - Professor' }}
        />

        <Stack.Screen
          name="PerfilProfessor"
          component={PerfilProfessor}
          options={{ title: 'Perfil do Professor' }}
        />

        <Stack.Screen
          name="AlunoForm"
          component={AlunoForm}
          options={{ title: 'Cadastro de Aluno' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
