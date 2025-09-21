// src/shared/components/SupervisorCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SupervisorCardProps {
  supervisor: {
    id: number;
    name: string;
    title: string;
    rating: number;
    experience: string;
    image: string;
    specialization: string;
  };
  onPress?: () => void;
}

const SupervisorCard: React.FC<SupervisorCardProps> = ({ supervisor, onPress }) => {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons key={i} name="star" size={16} color="#FFD700" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={16} color="#FFD700" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons key={`empty-${i}`} name="star-outline" size={16} color="#FFD700" />
      );
    }

    return stars;
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: supervisor.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{supervisor.name}</Text>
        <Text style={styles.title}>{supervisor.title}</Text>
        <Text style={styles.specialization}>{supervisor.specialization}</Text>
        <View style={styles.ratingContainer}>
          <View style={styles.starsContainer}>
            {renderStars(supervisor.rating)}
          </View>
          <Text style={styles.ratingText}>{supervisor.rating}</Text>
        </View>
        <View style={styles.experienceContainer}>
          <Ionicons name="time" size={16} color="#20B2AA" />
          <Text style={styles.experienceText}>{supervisor.experience}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontFamily: 'Font',
    color: '#20B2AA',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  specialization: {
    fontSize: 12,
    color: '#95a5a6',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: 8,
  },
  ratingText: {
    fontSize: 14,
    color: '#20B2AA',
    fontFamily: 'Font',
  },
  experienceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  experienceText: {
    fontSize: 12,
    color: '#20B2AA',
    marginLeft: 4,
  },
});

export default SupervisorCard;









