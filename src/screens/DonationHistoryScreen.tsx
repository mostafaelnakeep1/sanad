// screens/DonationHistoryScreen.tsx
import React from 'react';
import { 
  StyleSheet, 
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

// بيانات وهمية لحالات التبرع
const donationHistoryData = [
  {
    id: 1,
    caseName: "علاج طفل مصاب بسرطان الدم",
    donationDate: "15 ديسمبر 2023",
    caseCategory: "طبي",
    donationAmount: 500,
    paymentMethod: "تحويل بنكي",
    governorate: "القاهرة",
  },
  {
    id: 2,
    caseName: "مساعدة أسرة متعففة",
    donationDate: "12 ديسمبر 2023",
    caseCategory: "اجتماعي",
    donationAmount: 300,
    paymentMethod: "كاش",
    governorate: "الجيزة",
  },
  {
    id: 3,
    caseName: "بناء مدرسة في قرية نائية",
    donationDate: "8 ديسمبر 2023",
    caseCategory: "تعليمي",
    donationAmount: 1000,
    paymentMethod: "انستاباي",
    governorate: "الفيوم",
  },
  {
    id: 4,
    caseName: "توفير وجبات لطلاب المدارس",
    donationDate: "5 ديسمبر 2023",
    caseCategory: "اجتماعي",
    donationAmount: 200,
    paymentMethod: "تحويل بنكي",
    governorate: "الإسكندرية",
  },
  {
    id: 5,
    caseName: "شراء أجهزة طبية لمستشفى",
    donationDate: "1 ديسمبر 2023",
    caseCategory: "طبي",
    donationAmount: 750,
    paymentMethod: "انستاباي",
    governorate: "القاهرة",
  },
  {
    id: 6,
    caseName: "دعم مشروع زراعي صغير",
    donationDate: "28 نوفمبر 2023",
    caseCategory: "تنموي",
    donationAmount: 400,
    paymentMethod: "كاش",
    governorate: "المنيا",
  },
  {
    id: 7,
    caseName: "تأهيل مركز رعاية أيتام",
    donationDate: "25 نوفمبر 2023",
    caseCategory: "اجتماعي",
    donationAmount: 600,
    paymentMethod: "تحويل بنكي",
    governorate: "أسيوط",
  },
  {
    id: 8,
    caseName: "علاج كبار السن",
    donationDate: "22 نوفمبر 2023",
    caseCategory: "طبي",
    donationAmount: 350,
    paymentMethod: "انستاباي",
    governorate: "المنصورة",
  },
  {
    id: 9,
    caseName: "دعم مشروع تعليمي للبنات",
    donationDate: "18 نوفمبر 2023",
    caseCategory: "تعليمي",
    donationAmount: 800,
    paymentMethod: "تحويل بنكي",
    governorate: "الأقصر",
  },
  {
    id: 10,
    caseName: "مساعدة ضحايا الكوارث الطبيعية",
    donationDate: "15 نوفمبر 2023",
    caseCategory: "إنساني",
    donationAmount: 450,
    paymentMethod: "كاش",
    governorate: "أسوان",
  },
];

const DonationHistoryScreen = ({ navigation }: any) => {
  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'تحويل بنكي':
        return 'card';
      case 'كاش':
        return 'cash';
      case 'انستاباي':
        return 'phone-portrait';
      default:
        return 'card';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'طبي':
        return '#e74c3c';
      case 'اجتماعي':
        return '#3498db';
      case 'تعليمي':
        return '#2ecc71';
      case 'تنموي':
        return '#f39c12';
      case 'إنساني':
        return '#9b59b6';
      default:
        return colors.primary;
    }
  };

  const renderDonationCard = ({ item }: { item: any }) => (
    <View style={styles.donationCard}>
      {/* رأس البطاقة - اسم الحالة وتاريخ التبرع */}
      <View style={styles.cardHeader}>
        <Text style={styles.caseName}>{item.caseName}</Text>
        <Text style={styles.donationDate}>{item.donationDate}</Text>
      </View>

      {/* تفاصيل التبرع */}
      <View style={styles.cardContent}>
        {/* فئة الحالة وقيمة التبرع */}
        <View style={styles.detailRow}>
          <View style={styles.categoryContainer}>
            <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.caseCategory) }]}>
              <Text style={styles.categoryText}>{item.caseCategory}</Text>
            </View>
          </View>
          <View style={styles.amountContainer}>
            <Text style={styles.amountText}>{item.donationAmount} ج.م</Text>
          </View>
        </View>

        {/* وسيلة التبرع والمحافظة */}
        <View style={styles.detailRow}>
          <View style={styles.paymentContainer}>
            <Ionicons 
              name={getPaymentMethodIcon(item.paymentMethod)} 
              size={16} 
              color={colors.primary} 
            />
            <Text style={styles.paymentText}>{item.paymentMethod}</Text>
          </View>
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={16} color="#666" />
            <Text style={styles.locationText}>{item.governorate}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* قسم العدد */}
      <View style={styles.countSection}>
        <Text style={styles.countText}>إجمالي حالات التبرع: {donationHistoryData.length}</Text>
      </View>

      {/* قائمة التبرعات */}
      <FlatList
        data={donationHistoryData}
        renderItem={renderDonationCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f7',
    paddingTop: 50,
  },
  countSection: {
    backgroundColor: colors.primary,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  countText: {
    fontSize: 18,
    fontFamily: 'Font',
    color: '#fff',
    textAlign: 'center',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  donationCard: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
    overflow: 'hidden',
  },
  cardHeader: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  caseName: {
    fontSize: 18,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 4,
    lineHeight: 24,
  },
  donationDate: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#666',
  },
  cardContent: {
    padding: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryContainer: {
    flex: 1,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  categoryText: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#fff',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 20,
    fontFamily: 'Font',
    color: '#27ae60',
  },
  paymentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentText: {
    fontSize: 14,
    fontFamily: 'Font',
    color: colors.primary,
    marginLeft: 6,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#666',
    marginLeft: 4,
  },
});

export default DonationHistoryScreen;
