import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../../navigation/HomeStack';
import colors from '../../../constants/colors';
import { LAYOUT } from '../../../constants/layout';
import sizes from '../../../constants/sizes';



const categories = [
  { 
    id: '1', 
    name: 'مرضى', 
    image: require('../../../../assets/img/313.jpg'),
    categoryName: 'مرضى',
    description: 'حالة مرضية تحتاج مساعدة عاجلة',
    phone: '01234567890',
    address: 'شارع التحرير، القاهرة',
    collectedAmount: 5000,
    totalAmount: 10000,
    paymentMethods: ['حساب بنكي', 'فودافون كاش'] as Array<'حساب بنكي' | 'فودافون كاش' | 'إنستاباي'>,
    publishedAt: '2024-01-15',
    attachments: [require('../../../../assets/img/313.jpg')],
    organizationName: 'جمعية الرحمة الطبية',
    distance: '2.5 كم'
  },
  { 
    id: '2', 
    name: 'وصلة مياه', 
    image: require('../../../../assets/img/127.jpg'),
    categoryName: 'وصلات مياه',
    description: 'وصلة مياه منزلية تحتاج إصلاح',
    phone: '01234567891',
    address: 'شارع الهرم، الجيزة',
    collectedAmount: 3000,
    totalAmount: 5000,
    paymentMethods: ['إنستاباي', 'فودافون كاش'] as Array<'حساب بنكي' | 'فودافون كاش' | 'إنستاباي'>,
    publishedAt: '2024-01-14',
    attachments: [require('../../../../assets/img/127.jpg')],
    organizationName: 'مؤسسة المياه الخيرية',
    distance: '1.8 كم'
  },
  { 
    id: '3', 
    name: 'مرضى', 
    image: require('../../../../assets/img/132.jpg'),
    categoryName: 'مرضى',
    description: 'مريض يحتاج علاج طارئ',
    phone: '01234567892',
    address: 'شارع سعد زغلول، الإسكندرية',
    collectedAmount: 7500,
    totalAmount: 12000,
    paymentMethods: ['حساب بنكي'] as Array<'حساب بنكي' | 'فودافون كاش' | 'إنستاباي'>,
    publishedAt: '2024-01-13',
    attachments: [require('../../../../assets/img/132.jpg')],
    organizationName: 'جمعية الإغاثة الطبية',
    distance: '3.2 كم'
  },
];

export default function NearbyCasesSection() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  
  return (
    <View style={[styles.container, { height: LAYOUT.SCREEN_HEIGHT * 0.3 }]}>
      <Text style={styles.title}>بالقــــرب منك</Text>
      <FlatList
        data={categories}
        horizontal
        scrollEnabled={false}
        initialNumToRender={1}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('NearbyCaseDetails', item)}
          >
            <Image source={ item.image } style={[styles.image, { height: LAYOUT.SCREEN_HEIGHT * 0.22 }]} />
          </TouchableOpacity>
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 0, paddingRight: 0 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    //marginVertical: 10,
  //  paddingRight: 4,
  },
  title: {
    fontSize: 30,
    fontFamily: 'Font',
    color: colors.primary,
  },
  card: {
    width: LAYOUT.SCREEN_WIDTH * 0.273,
    marginLeft: LAYOUT.spacing.md,
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: sizes.radius,
    padding: sizes.paddingSmall,
    elevation: 2,
    marginVertical: LAYOUT.spacing.xs,
  },
  image: {
    width: '100%',
    borderRadius: sizes.radius,
    marginBottom: 6,
  },
  text: {
    fontSize: 20,
    fontFamily: 'Font',
    color: colors.primary,
    textAlign: 'center',
  },
});



