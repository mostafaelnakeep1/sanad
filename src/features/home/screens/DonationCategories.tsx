import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../../navigation/HomeStack';

import colors from '../../../constants/colors';
import { LAYOUT } from '../../../constants/layout';
import sizes from '../../../constants/sizes';

const categories = [
  { id: '1', name: 'مرضى', image: require('../../../../assets/img/122.jpg') },
  { id: '2', name: 'مستلزمات دراسية', image: require('../../../../assets/img/123.jpg') },
  { id: '3', name: 'كفالات', image: require('../../../../assets/img/124.jpg') },
  { id: '4', name: 'عمليات جراحية', image: require('../../../../assets/img/Rp.jpeg') },
  { id: '11', name: 'تبرع بالدم', image: require('../../../../assets/img/145.jpg') },
  { id: '9', name: 'فواتير متأخرة', image: require('../../../../assets/img/130.jpg') },
  { id: '5', name: 'أدوية', image: require('../../../../assets/img/125.jpeg') },
  { id: '6', name: 'غارمون', image: require('../../../../assets/img/126.jpg') },
  { id: '7', name: 'وصلات مياه', image: require('../../../../assets/img/127.jpg') },
  { id: '8', name: 'أجهزة كهربية', image: require('../../../../assets/img/128.jpg') },
  { id: '10', name: 'أخرى', image: require('../../../../assets/img/129.jpg') },
];

export default function DonationCategories() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  return (
    <View style={[styles.container, { height: LAYOUT.SCREEN_HEIGHT * 0.3 }]}>
      <Text style={styles.title}>الفئــات</Text>
      <FlatList
        data={categories}
        horizontal
        initialNumToRender={1}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('CategoryList', { categoryId: item.id, categoryName: item.name })}
          >
            <Image source={ item.image } style={[styles.image, { height: LAYOUT.SCREEN_HEIGHT * 0.18 }]} />
            <Text style={styles.text}>{item.name}</Text>
          </TouchableOpacity>
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 0, paddingRight: 0 }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  title: {
    fontSize: 30,
    fontFamily: 'Font',
    color: colors.primary,
  },
  card: {
    width: LAYOUT.SCREEN_WIDTH * 0.4,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: sizes.paddingSmall,
    elevation: 2,
    marginVertical: 4,
    
  },
  image: {
    width: '100%',
    borderRadius: 10,
    marginBottom: 6,
  },
  text: {
    fontSize: 20,
    fontFamily: 'Font',
    color: colors.primary,
    textAlign: 'center',
  },
});



