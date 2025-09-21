// src/shared/components/StatsCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface StatsCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  number: string;
  label: string;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ icon, number, label, color }) => {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={32} color={color} />
      <Text style={styles.number}>{number}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  number: {
    fontSize: 24,
    fontFamily: 'Font',
    color: '#20B2AA',
    marginVertical: 8,
  },
  label: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
  },
});

export default StatsCard;









