import { StyleSheet, Platform } from 'react-native';
import { Colors } from '../constants/Colors';

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.cardBackground,
    width: '85%',
    maxWidth: 380,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  headerPattern: {
    backgroundColor: Colors.primary,
    height: 80,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 12,
  },
  lanyardHole: {
    width: 60,
    height: 12,
    backgroundColor: Colors.background,
    borderRadius: 6,
    opacity: 0.8,
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: -40, // Superposición con el header
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: Colors.cardBackground,
    backgroundColor: Colors.cardBackground,
  },
  infoContainer: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.secondary,
    marginBottom: 2,
  },
  department: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8, // Requiere React Native >= 0.71
    marginBottom: 24,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
  idText: {
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontSize: 12,
    color: Colors.textSecondary,
    letterSpacing: 2,
  },
});