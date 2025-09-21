import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/HomeStack';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

type BottomTabParamList = {
  الرئيسية: undefined;
  الفئات: undefined;
  بحث: undefined;
  عنا: undefined;
  حسابي: undefined;
};

type CategoriesTabNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<BottomTabParamList>,
  NativeStackNavigationProp<HomeStackParamList>
>;

const CARD_WIDTH = (LAYOUT.SCREEN_WIDTH - 48) / 2; // كرتين بعرض الشاشة مع مسافات
const CARD_HEIGHT = 180;

const categories = [
  { id: '1', name: 'مرضى', image: require('../../assets/img/122.jpg'), count: 45 },
  { id: '2', name: 'مستلزمات دراسية', image: require('../../assets/img/123.jpg'), count: 23 },
  { id: '3', name: 'كفالات', image: require('../../assets/img/124.jpg'), count: 67 },
  { id: '4', name: 'عمليات جراحية', image: require('../../assets/img/Rp.jpeg'), count: 12 },
  { id: '11', name: 'تبرع بالدم', image: require('../../assets/img/145.jpg'), count: 89 },
  { id: '9', name: 'فواتير متأخرة', image: require('../../assets/img/130.jpg'), count: 34 },
  { id: '5', name: 'أدوية', image: require('../../assets/img/125.jpeg'), count: 56 },
  { id: '6', name: 'غارمون', image: require('../../assets/img/126.jpg'), count: 78 },
  { id: '7', name: 'وصلات مياه', image: require('../../assets/img/127.jpg'), count: 29 },
  { id: '8', name: 'أجهزة كهربية', image: require('../../assets/img/128.jpg'), count: 41 },
  { id: '10', name: 'أخرى', image: require('../../assets/img/129.jpg'), count: 15 },
];

export default function CategoriesTabScreen() {
  const navigation = useNavigation<CategoriesTabNavigationProp>();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => {
        // الانتقال إلى الرئيسية أولاً ثم إلى CategoryList
        navigation.navigate('الرئيسية' as any, {
          screen: 'CategoryList',
          params: {
            categoryId: item.id,
            categoryName: item.name,
          }
        });
      }}
    >
      <Image source={item.image} style={styles.image} />
      <View style={styles.overlay}>
        <View style={styles.categoryInfo}>
          <Text style={styles.categoryName}>{item.name}</Text>
          <Text style={styles.categoryCount}>{item.count} حالة</Text>
        </View>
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
    backgroundColor: colors.lightGray,
    paddingTop: LAYOUT.paddingTop,
  },
  header: {
    height: hp(7),
    backgroundColor: colors.primary,
    borderRadius: LAYOUT.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: LAYOUT.spacing.md,
    marginHorizontal: LAYOUT.horizontal,
  },
  title: {
    color: colors.white,
    fontFamily: 'Font',
    fontSize: sizes.fontLarge,
  },
  listContainer: {
    paddingHorizontal: LAYOUT.horizontal,
    paddingBottom: LAYOUT.paddingBottom,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: LAYOUT.borderRadius.lg,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: colors.black,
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
    paddingVertical: LAYOUT.spacing.md,
    paddingHorizontal: LAYOUT.spacing.sm,
    alignItems: 'center',
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  categoryName: {
    fontSize: sizes.fontLarge,
    fontFamily: 'Font',
    color: colors.white,
    flex: 1,
  },
  categoryCount: {
    fontSize: sizes.fontSmall,
    fontFamily: 'Font',
    color: colors.white,
    opacity: 0.9,
  },
  separator: {
    height: LAYOUT.spacing.md,
  },
});
