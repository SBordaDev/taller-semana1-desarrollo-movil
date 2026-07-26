import React from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { ProfileCard } from '../components/ProfileCard';
import { useProfile } from '../hooks/useProfile';
import { Colors } from '../constants/Colors';

export default function App() {
  const { profile, loading } = useProfile();

  if (loading) {
    return (
      <View style={screenStyles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={screenStyles.centered}>
        <Text>Error al cargar el perfil.</Text>
      </View>
    );
  }

  return (
    <View style={screenStyles.container}>
      <ProfileCard profile={profile} />
    </View>
  );
}

const screenStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  }
});