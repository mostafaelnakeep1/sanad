// src/shared/components/SectionHeader.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SectionHeaderProps {
  title: string;
  showAllButton?: boolean;
  showAll?: boolean;
  onToggleShowAll?: () => void;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  showAllButton = false, 
  showAll = false, 
  onToggleShowAll 
}) => {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {showAllButton && (
        <TouchableOpacity 
          onPress={onToggleShowAll}
          style={styles.showAllButton}
        >
          <Text style={styles.showAllText}>
            {showAll ? 'عرض أقل' : 'عرض الكل'}
          </Text>
          <Ionicons 
            name={showAll ? "chevron-up" : "chevron-down"} 
            size={20} 
            color="#20B2AA" 
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Font',
    color: '#20B2AA',
    textAlign: 'center',
  },
  showAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0f8f7',
    borderRadius: 20,
  },
  showAllText: {
    fontSize: 14,
    color: '#20B2AA',
    marginRight: 4,
    fontFamily: 'Font',
  },
});

export default SectionHeader;









