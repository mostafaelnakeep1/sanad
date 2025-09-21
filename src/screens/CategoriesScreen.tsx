import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/HomeStack';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

const CARD_WIDTH = (LAYOUT.SCREEN_WIDTH - 48) / 2; // كرتين بعرض الشاشة مع مسافات
const CARD_HEIGHT = 180;

const categories = [
  { id: '1', name: 'مرضى', image: require('../../assets/img/122.jpg') },
  { id: '2', name: 'مستلزمات دراسية', image: require('../../assets/img/123.jpg') },
  { id: '3', name: 'كفالات', image: require('../../assets/img/124.jpg') },
  { id: '4', name: 'عمليات جراحية', image: require('../../assets/img/Rp.jpeg') },
  { id: '11', name: 'تبرع بالدم', image: require('../../assets/img/145.jpg') },
  { id: '9', name: 'فواتير متأخرة', image: require('../../assets/img/130.jpg') },
  { id: '5', name: 'أدوية', image: require('../../assets/img/125.jpeg') },
  { id: '6', name: 'غارمون', image: require('../../assets/img/126.jpg') },
  { id: '7', name: 'وصلات مياه', image: require('../../assets/img/127.jpg') },
  { id: '8', name: 'أجهزة كهربية', image: require('../../assets/img/128.jpg') },
  { id: '10', name: 'أخرى', image: require('../../assets/img/129.jpg') },
];

export default function CategoriesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => {
        navigation.navigate('CategoryList', {
          categoryId: item.id,
          categoryName: item.name,
        });
      }}
    >
      <Image source={item.image} style={styles.image} />
      <View style={styles.overlay}>
        <Text style={styles.categoryName}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>الفئــات</Text>
      </View>
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.row}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f7',
    paddingTop: 60, 
  },
  header: {
    height: 56,
    backgroundColor: colors.primary,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    marginHorizontal: 16,
  },
  title: {
    color: colors.white,
    fontFamily: 'Font',
    fontSize: 18,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100, // المسافة المعتادة تحت آخر كارد
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingVertical: 15,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 18,
    fontFamily: 'Font',
    color: colors.white,
    textAlign: 'center',
  },
  separator: {
    height: 16,
  },
});
