// src/shared/components/StatsSection.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import StatsCard from './StatsCard';

const StatsSection: React.FC = () => {
  return (
    <View style={styles.statsSection}>
      <Text style={styles.sectionTitle}>إحصائيات التبرعات</Text>
      <View style={styles.statsGrid}>
        <StatsCard 
          icon="heart" 
          number="15,420" 
          label="إجمالي التبرعات" 
          color="#e74c3c" 
        />
        <StatsCard 
          icon="people" 
          number="8,750" 
          label="المتبرعين" 
          color="#20B2AA" 
        />
        <StatsCard 
          icon="business" 
          number="156" 
          label="الجمعيات" 
          color="#f39c12" 
        />
        <StatsCard 
          icon="cash" 
          number="2.5M" 
          label="ريال سعودي" 
          color="#27ae60" 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  statsSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Font',
    color: '#20B2AA',
    marginBottom: 12,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

export default StatsSection;
