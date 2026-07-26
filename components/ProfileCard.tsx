import React from 'react';
import { View, Text } from 'react-native';
import { Profile } from '../types';
import { Avatar } from './Avatar';
import { SkillPill } from './SkillPill';
import { styles } from '../styles/ProfileCard.styles';

interface ProfileCardProps {
  profile: Profile;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  return (
    <View style={styles.cardContainer}>
      {/* Header tipo Gafete con ranura para cordón */}
      <View style={styles.headerPattern}>
        <View style={styles.lanyardHole} />
      </View>

      <Avatar url={profile.avatarUrl} />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.role}>{profile.role}</Text>
        <Text style={styles.department}>{profile.department}</Text>

        <View style={styles.skillsContainer}>
          {profile.skills.map((skill, index) => (
            <SkillPill key={`${skill}-${index}`} skill={skill} />
          ))}
        </View>
      </View>

      {/* Footer tipo código de barras/ID */}
      <View style={styles.footer}>
        <Text style={styles.idText}>{profile.id}</Text>
      </View>
    </View>
  );
};