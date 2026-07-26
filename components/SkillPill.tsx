import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';

interface SkillPillProps {
  skill: string;
}

export const SkillPill: React.FC<SkillPillProps> = ({ skill }) => (
  <View style={pillStyles.container}>
    <Text style={pillStyles.text}>{skill}</Text>
  </View>
);

const pillStyles = StyleSheet.create({
  container: {
    backgroundColor: Colors.pillBackground,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  text: {
    color: Colors.pillText,
    fontSize: 12,
    fontWeight: '600',
  },
});