import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../../navigation/HomeStack';
import colors from '../../../constants/colors';
import { LAYOUT } from '../../../constants/layout';
import sizes from '../../../constants/sizes';

const CARD_WIDTH = LAYOUT.SCREEN_WIDTH * 0.8;
const CARD_HEIGHT = 180;

const urgentCases = [
  { 
    id: '1', 
    title: 'سقف منزل مهدم', 
    remaining: '1085 جنيه', 
    progress: 90, 
    city: 'القاهرة', 
    image: require('../../../../assets/img/124.jpg'),
    categoryName: 'إصلاحات منزلية',
    description: 'سقف منزل مهدم يحتاج إصلاح عاجل',
    phone: '01234567890',
    address: 'شارع التحرير، القاهرة',
    collectedAmount: 8915,
    totalAmount: 10000,
    paymentMethods: ['حساب بنكي', 'فودافون كاش'],
    publishedAt: '2024-01-15',
    attachments: [require('../../../../assets/img/124.jpg')],
    organizationName: 'جمعية الإصلاح المنزلي'
  },
  { 
    id: '2', 
    title: 'كهرباء مقطوعة', 
    remaining: '237 جنيه', 
    progress: 95, 
    city: 'الإسكندرية', 
    image: require('../../../../assets/img/130.jpg'),
    categoryName: 'فواتير متأخرة',
    description: 'فاتورة كهرباء مقطوعة تحتاج سداد عاجل',
    phone: '01234567891',
    address: 'شارع سعد زغلول، الإسكندرية',
    collectedAmount: 4763,
    totalAmount: 5000,
    paymentMethods: ['إنستاباي', 'فودافون كاش'],
    publishedAt: '2024-01-14',
    attachments: [require('../../../../assets/img/130.jpg')],
    organizationName: 'مؤسسة الكهرباء الخيرية'
  },
  { 
    id: '3', 
    title: 'مريض رعاية مركزة', 
    remaining: '115 جنيه', 
    progress: 98, 
    city: 'القاهرة', 
    image: require('../../../../assets/img/122.jpg'),
    categoryName: 'مرضى',
    description: 'مريض في الرعاية المركزة يحتاج مساعدة عاجلة',
    phone: '01234567892',
    address: 'مستشفى القصر العيني، القاهرة',
    collectedAmount: 5885,
    totalAmount: 6000,
    paymentMethods: ['حساب بنكي'],
    publishedAt: '2024-01-13',
    attachments: [require('../../../../assets/img/122.jpg')],
    organizationName: 'جمعية الرعاية الطبية المتخصصة'
  },
  { 
    id: '4', 
    title: 'دواء السكري', 
    remaining: '730 جنيه', 
    progress: 92, 
    city: 'الجيزة', 
    image: require('../../../../assets/img/125.jpeg'),
    categoryName: 'أدوية',
    description: 'شراء دواء السكري لمريض محتاج',
    phone: '01234567893',
    address: 'شارع الهرم، الجيزة',
    collectedAmount: 9270,
    totalAmount: 10000,
    paymentMethods: ['فودافون كاش', 'إنستاباي'],
    publishedAt: '2024-01-12',
    attachments: [require('../../../../assets/img/125.jpeg')],
    organizationName: 'مؤسسة الدواء الخيرية'
  },
  { 
    id: '5', 
    title: 'عملية بتر ساق', 
    remaining: '805 جنيه', 
    progress: 90, 
    city: 'القاهرة', 
    image: require('../../../../assets/img/Rp.jpeg'),
    categoryName: 'عمليات جراحية',
    description: 'عملية بتر ساق عاجلة لمريض',
    phone: '01234567894',
    address: 'مستشفى النيل، القاهرة',
    collectedAmount: 9195,
    totalAmount: 10000,
    paymentMethods: ['حساب بنكي'],
    publishedAt: '2024-01-11',
    attachments: [require('../../../../assets/img/Rp.jpeg')],
    organizationName: 'جمعية الجراحة المتقدمة'
  },
];

export default function UrgentCasesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  
  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.title}>{item.title}</Text>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${item.progress}%` }]} />
        </View>
        <Text style={styles.detailText}>المحافظة: {item.city}</Text>
        <Text style={styles.detailText}>باقي من المبلغ: {item.remaining}</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('NearCompletionCaseDetails', item)}
        >
          <Text style={styles.buttonText}>عرض التفاصيل</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>حالات قاربت على التمام</Text>
      <FlatList
        data={urgentCases}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 0, paddingRight: 0 }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 30,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 10,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: sizes.radius,
    overflow: 'hidden',
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  image: {
    width: '35%',
    height: '100%',
    resizeMode: 'cover',
  },
  details: {
    width: '65%',
    padding: 10,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontFamily: 'Font',
  },
  detailText: {
    fontSize: 14,
    fontFamily: 'Font',
    color: colors.gray,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: colors.secondary,
    borderRadius: 4,
    marginVertical: 5,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  button: {
    marginTop: 5,
    backgroundColor: colors.primary,
    paddingVertical: 5,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontFamily: 'Font',
  },
});



