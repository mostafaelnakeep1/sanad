// src/shared/components/CharityCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CharityCardProps {
  charity: {
    id: number;
    name: string;
    description: string;
    rating: number;
    donations: number;
    image: string;
    category: string;
  };
  onPress?: () => void;
}

const CharityCard: React.FC<CharityCardProps> = ({ charity, onPress }) => {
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
      <Image source={{ uri: charity.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{charity.name}</Text>
        <Text style={styles.description}>{charity.description}</Text>
        <Text style={styles.category}>{charity.category}</Text>
        <View style={styles.ratingContainer}>
          <View style={styles.starsContainer}>
            {renderStars(charity.rating)}
          </View>
          <Text style={styles.ratingText}>{charity.rating}</Text>
        </View>
        <View style={styles.donationsContainer}>
          <Ionicons name="heart" size={16} color="#e74c3c" />
          <Text style={styles.donationsText}>{charity.donations} تبرع</Text>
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
  description: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  category: {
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
  donationsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  donationsText: {
    fontSize: 12,
    color: '#e74c3c',
    marginLeft: 4,
  },
});

export default CharityCard;









