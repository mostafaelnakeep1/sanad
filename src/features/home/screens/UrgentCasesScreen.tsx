import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../../navigation/HomeStack';
import colors from '../../../constants/colors';
import { LAYOUT } from '../../../constants/layout';
import sizes from '../../../constants/sizes';

const CARD_WIDTH = LAYOUT.SCREEN_WIDTH * 0.65;
const CARD_HEIGHT = 160;

const urgentCases = [
  { 
    id: '1', 
    title: 'عملية قلب مفتوح', 
    remaining: '3 أيام', 
    progress: 70, 
    city: 'القاهرة', 
    code: '235478', 
    image: require('../../../../assets/img/Rp.jpeg'),
    categoryName: 'عمليات جراحية',
    description: 'مريض يحتاج لعملية قلب مفتوح عاجلة',
    phone: '01234567890',
    address: 'شارع التحرير، القاهرة',
    collectedAmount: 70000,
    totalAmount: 100000,
    paymentMethods: ['حساب بنكي', 'فودافون كاش'],
    publishedAt: '2024-01-15',
    attachments: [require('../../../../assets/img/Rp.jpeg')],
    organizationName: 'جمعية الخير للتنمية'
  },
  { 
    id: '2', 
    title: 'فاتورة كهرباء متأخرة', 
    remaining: '5 أيام', 
    progress: 40, 
    city: 'الإسكندرية', 
    code: '235479', 
    image: require('../../../../assets/img/130.jpg'),
    categoryName: 'فواتير متأخرة',
    description: 'فاتورة كهرباء متأخرة تحتاج سداد عاجل',
    phone: '01234567891',
    address: 'شارع سعد زغلول، الإسكندرية',
    collectedAmount: 4000,
    totalAmount: 10000,
    paymentMethods: ['إنستاباي', 'فودافون كاش'],
    publishedAt: '2024-01-14',
    attachments: [require('../../../../assets/img/130.jpg')],
    organizationName: 'مؤسسة الإحسان الخيرية'
  },
  { 
    id: '3', 
    title: 'مريض رعاية مركزة', 
    remaining: '2 أيام', 
    progress: 80, 
    city: 'القاهرة', 
    code: '235480', 
    image: require('../../../../assets/img/122.jpg'),
    categoryName: 'مرضى',
    description: 'مريض في الرعاية المركزة يحتاج مساعدة عاجلة',
    phone: '01234567892',
    address: 'مستشفى القصر العيني، القاهرة',
    collectedAmount: 80000,
    totalAmount: 100000,
    paymentMethods: ['حساب بنكي'],
    publishedAt: '2024-01-13',
    attachments: [require('../../../../assets/img/122.jpg')],
    organizationName: 'جمعية الرحمة الطبية'
  },
  { 
    id: '4', 
    title: 'دواء السكري', 
    remaining: '7 أيام', 
    progress: 55, 
    city: 'الجيزة', 
    code: '235481', 
    image: require('../../../../assets/img/125.jpeg'),
    categoryName: 'أدوية',
    description: 'شراء دواء السكري لمريض محتاج',
    phone: '01234567893',
    address: 'شارع الهرم، الجيزة',
    collectedAmount: 5500,
    totalAmount: 10000,
    paymentMethods: ['فودافون كاش', 'إنستاباي'],
    publishedAt: '2024-01-12',
    attachments: [require('../../../../assets/img/125.jpeg')],
    organizationName: 'مؤسسة العطاء للخدمات الطبية'
  },
  { 
    id: '5', 
    title: 'كرسي طبي متحرك', 
    remaining: '2 أيام', 
    progress: 75, 
    city: 'الإسكندرية', 
    code: '235486', 
    image: require('../../../../assets/img/133.jpg'),
    categoryName: 'أجهزة طبية',
    description: 'كرسي طبي متحرك لمريض محتاج',
    phone: '01234567894',
    address: 'شارع فؤاد، الإسكندرية',
    collectedAmount: 7500,
    totalAmount: 10000,
    paymentMethods: ['حساب بنكي', 'فودافون كاش'],
    publishedAt: '2024-01-11',
    attachments: [require('../../../../assets/img/133.jpg')],
    organizationName: 'جمعية الإغاثة الطبية'
  },
  { 
    id: '6', 
    title: 'عملية بتر ساق', 
    remaining: '1 أيام', 
    progress: 90, 
    city: 'القاهرة', 
    code: '235482', 
    image: require('../../../../assets/img/Rp.jpeg'),
    categoryName: 'عمليات جراحية',
    description: 'عملية بتر ساق عاجلة لمريض',
    phone: '01234567895',
    address: 'مستشفى النيل، القاهرة',
    collectedAmount: 90000,
    totalAmount: 100000,
    paymentMethods: ['حساب بنكي'],
    publishedAt: '2024-01-10',
    attachments: [require('../../../../assets/img/Rp.jpeg')],
    organizationName: 'جمعية الأمل الطبية'
  },
  { 
    id: '7', 
    title: 'كفالة عاجلة جداً', 
    remaining: '4 أيام', 
    progress: 60, 
    city: 'الإسكندرية', 
    code: '235483', 
    image: require('../../../../assets/img/124.jpg'),
    categoryName: 'كفالات',
    description: 'كفالة عاجلة لأسرة محتاجة',
    phone: '01234567896',
    address: 'شارع رشيد، الإسكندرية',
    collectedAmount: 6000,
    totalAmount: 10000,
    paymentMethods: ['فودافون كاش'],
    publishedAt: '2024-01-09',
    attachments: [require('../../../../assets/img/124.jpg')],
    organizationName: 'مؤسسة الكفالة الخيرية'
  },
  { 
    id: '8', 
    title: 'سرير لأم ضريرة', 
    remaining: '3 أيام', 
    progress: 50, 
    city: 'الجيزة', 
    code: '235484', 
    image: require('../../../../assets/img/129.jpg'),
    categoryName: 'أجهزة طبية',
    description: 'سرير طبي لأم ضريرة محتاجة',
    phone: '01234567897',
    address: 'شارع الهرم، الجيزة',
    collectedAmount: 5000,
    totalAmount: 10000,
    paymentMethods: ['إنستاباي', 'حساب بنكي'],
    publishedAt: '2024-01-08',
    attachments: [require('../../../../assets/img/129.jpg')],
    organizationName: 'جمعية الرعاية الطبية'
  },
  { 
    id: '9', 
    title: 'كرسي متحرك', 
    remaining: '6 أيام', 
    progress: 30, 
    city: 'القاهرة', 
    code: '235485', 
    image: require('../../../../assets/img/132.jpg'),
    categoryName: 'أجهزة طبية',
    description: 'كرسي متحرك لمريض محتاج',
    phone: '01234567898',
    address: 'شارع التحرير، القاهرة',
    collectedAmount: 3000,
    totalAmount: 10000,
    paymentMethods: ['فودافون كاش', 'إنستاباي'],
    publishedAt: '2024-01-07',
    attachments: [require('../../../../assets/img/132.jpg')],
    organizationName: 'مؤسسة المساعدة الطبية'
  },
  { 
    id: '10', 
    title: 'احتياجات منزلية', 
    remaining: '5 أيام', 
    progress: 65, 
    city: 'الجيزة', 
    code: '235487', 
    image: require('../../../../assets/img/134.jpg'),
    categoryName: 'أخرى',
    description: 'احتياجات منزلية عاجلة لأسرة محتاجة',
    phone: '01234567899',
    address: 'شارع الهرم، الجيزة',
    collectedAmount: 6500,
    totalAmount: 10000,
    paymentMethods: ['حساب بنكي', 'فودافون كاش'],
    publishedAt: '2024-01-06',
    attachments: [require('../../../../assets/img/134.jpg')],
    organizationName: 'جمعية العون الاجتماعي'
  },
];

const groupByTwo = (array: any[]) => {
  const grouped = [];
  for (let i = 0; i < array.length; i += 2) {
    grouped.push(array.slice(i, i + 2));
  }
  return grouped;
};

export default function UrgentCasesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  
  const renderItem = ({ item }: any) => (
    <View style={styles.row}>
      {item.map((caseItem: any) => (
        <View style={styles.card} key={caseItem.id}>
          <Image source={caseItem.image} style={styles.image} />
          <View style={styles.details}>
            <Text style={styles.title}>{caseItem.title}</Text>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: `${caseItem.progress}%` }]} />
            </View>
            <Text style={styles.detailText}>المحافظة: {caseItem.city}</Text>
            <Text style={styles.detailText}>باقي من الزمن: {caseItem.remaining}</Text>
            <TouchableOpacity 
              style={styles.button}
              onPress={() => navigation.navigate('UrgentCaseDetails', caseItem)}
            >
              <Text style={styles.buttonText}>عرض التفاصيل</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>حالات عاجلة</Text>
      <FlatList
        data={groupByTwo(urgentCases)}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 0, paddingRight: 0 }}
        ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    //paddingVertical: 20,
    //backgroundColor: '#f12424ff',
  },
  sectionTitle: {
    fontSize: 30,
    fontFamily: 'Font',
    color: colors.primary,
    //marginHorizontal: 20,
    //marginBottom: 15,
  },
  row: {
    flexDirection: 'column',
    justifyContent: 'space-between',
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
    color: '#666',
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: colors.secondary,
    borderRadius: sizes.radius,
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



