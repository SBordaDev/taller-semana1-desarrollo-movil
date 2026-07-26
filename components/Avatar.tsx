import React from 'react';
import { Image, View } from 'react-native';
import { styles } from '../styles/ProfileCard.styles';

interface AvatarProps {
  url: string;
}

export const Avatar: React.FC<AvatarProps> = ({ url }) => (
  <View style={styles.avatarContainer}>
    <Image 
      source={{ uri: url }} 
      style={styles.avatar}
      accessibilityLabel="Avatar del usuario"
    />
  </View>
);