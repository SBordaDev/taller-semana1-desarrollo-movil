import React from 'react';
import { View, StyleSheet, ActivityIndicator, Text, Pressable } from 'react-native';
import { ProfileCard } from '../components/ProfileCard';
import { useProfile } from '../hooks/useProfile';
import { Colors } from '../constants/Colors';
import { Animated } from 'react-native';
import { useCardTilt } from '../hooks/useCardTilt';

export default function App() {
  const { profile, loading } = useProfile();
  const {tiltStyle, toggleInteraction,} = useCardTilt();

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
        <Pressable
            onPress={toggleInteraction}
            style={screenStyles.pressable}
        >
            <Animated.View style={tiltStyle}>
                <ProfileCard profile={profile} />
            </Animated.View>
        </Pressable>
    </View>
);
}

const screenStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  }
});