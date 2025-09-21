// screens/AboutScreen.tsx
import React, { useState } from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  FlatList,
  View,
  Text,
  TouchableOpacity,
  Modal,
  Linking,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

// بيانات وهمية للجمعيات
const charitiesData = [
  {
    id: 1,
    name: "جمعية البر الخيرية",
    rating: 4.8,
    phone: "+201234567890",
    address: "شارع التحرير، القاهرة، مصر",
    joinDate: "15 يناير 2020",
    casesCount: 245,
    publishedCases: 189,
  },
  {
    id: 2,
    name: "مؤسسة الأمل للتنمية",
    rating: 4.9,
    phone: "+202345678901",
    address: "شارع النيل، الجيزة، مصر",
    joinDate: "8 مارس 2019",
    casesCount: 312,
    publishedCases: 267,
  },
  {
    id: 3,
    name: "جمعية الرحمة الطبية",
    rating: 4.7,
    phone: "+203456789012",
    address: "شارع المعادي، القاهرة، مصر",
    joinDate: "22 يونيو 2021",
    casesCount: 198,
    publishedCases: 156,
  },
  {
    id: 4,
    name: "مؤسسة نور الأيتام",
    rating: 4.9,
    phone: "+204567890123",
    address: "شارع الزمالك، القاهرة، مصر",
    joinDate: "3 سبتمبر 2018",
    casesCount: 278,
    publishedCases: 234,
  },
  {
    id: 5,
    name: "جمعية الخير البيئي",
    rating: 4.6,
    phone: "+205678901234",
    address: "شارع مصر الجديدة، القاهرة، مصر",
    joinDate: "12 ديسمبر 2020",
    casesCount: 156,
    publishedCases: 123,
  },

];

// بيانات وهمية للمشرفين
const supervisorsData = [
  {
    id: 1,
    name: "د. أحمد محمد",
    rating: 4.9,
    phone: "+201112223333",
    address: "شارع الهرم، الجيزة، مصر",
    joinDate: "7 فبراير 2020",
    casesCount: 89,
    publishedCases: 67,
  },
  {
    id: 2,
    name: "أ. فاطمة علي",
    rating: 4.8,
    phone: "+202223334444",
    address: "شارع الدقي، الجيزة، مصر",
    joinDate: "14 أبريل 2019",
    casesCount: 76,
    publishedCases: 58,
  },
  {
    id: 3,
    name: "د. محمد حسن",
    rating: 4.9,
    phone: "+203334445555",
    address: "شارع العباسية، القاهرة، مصر",
    joinDate: "19 يوليو 2021",
    casesCount: 95,
    publishedCases: 72,
  },
  {
    id: 4,
    name: "أ. نور الدين محمود",
    rating: 4.7,
    phone: "+204445556666",
    address: "شارع شبرا، القاهرة، مصر",
    joinDate: "25 أكتوبر 2018",
    casesCount: 67,
    publishedCases: 51,
  },
  {
    id: 5,
    name: "د. أماني أحمد",
    rating: 4.8,
    phone: "+205556667777",
    address: "شارع المهندسين، الجيزة، مصر",
    joinDate: "11 نوفمبر 2020",
    casesCount: 82,
    publishedCases: 64,
  },
];

const AboutScreen = ({ navigation }: any) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [itemType, setItemType] = useState<'charity' | 'supervisor'>('charity');

  const displayedCharities = charitiesData.slice(0, 6);
  const displayedSupervisors = supervisorsData.slice(0, 6);

  const openModal = (item: any, type: 'charity' | 'supervisor') => {
    setSelectedItem(item);
    setItemType(type);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedItem(null);
  };

  const handlePhoneCall = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`).catch(() => {
      Alert.alert('خطأ', 'لا يمكن فتح تطبيق الهاتف');
    });
  };

  const handleWhatsApp = (phoneNumber: string) => {
    Linking.openURL(`whatsapp://send?phone=${phoneNumber}`).catch(() => {
      Alert.alert('خطأ', 'لا يمكن فتح تطبيق واتساب');
    });
  };

  const handleLocation = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    Linking.openURL(`https://maps.google.com/maps?q=${encodedAddress}`).catch(() => {
      Alert.alert('خطأ', 'لا يمكن فتح تطبيق الخرائط');
    });
  };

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
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* إحصائيات التبرعات */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>إحصائيات التبرعات</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="heart" size={32} color="#e74c3c" />
            <Text style={styles.statNumber}>15,420</Text>
            <Text style={styles.statLabel}>إجمالي التبرعات</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="people" size={32} color={colors.primary} />
            <Text style={styles.statNumber}>8,750</Text>
            <Text style={styles.statLabel}>المتبرعين</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="business" size={32} color="#f39c12" />
            <Text style={styles.statNumber}>156</Text>
            <Text style={styles.statLabel}>الجمعيات</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="cash" size={32} color="#27ae60" />
            <Text style={styles.statNumber}>2.5 مليون</Text>
            <Text style={styles.statLabel}>جنيه مصري</Text>
          </View>
        </View>
      </View>
      
      {/* قائمة الجمعيات */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>الجمعيات الخيرية</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AllCharities')}>
            <Text style={styles.showAllText}>عرض الكل</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={displayedCharities}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.itemCard}
              onPress={() => openModal(item, 'charity')}
            >
              <Text style={styles.itemName}>{item.name}</Text>
              <View style={styles.ratingContainer}>
                <View style={styles.starsContainer}>
                  {renderStars(item.rating)}
                </View>
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
      
      {/* قائمة المشرفين */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>المشرفون والمديرون</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AllSupervisors')}>
            <Text style={styles.showAllText}>عرض الكل</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={displayedSupervisors}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.itemCard}
              onPress={() => openModal(item, 'supervisor')}
            >
              <Text style={styles.itemName}>{item.name}</Text>
              <View style={styles.ratingContainer}>
                <View style={styles.starsContainer}>
                  {renderStars(item.rating)}
                </View>
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
      
      {/* معلومات إضافية */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>عن التطبيق</Text>
        <View style={styles.infoCard}>
          <Text style={styles.disclaimerText}>
            سنـــد ... لا يتلقى التبرعات بأي شكل كــان ولن يقبل التبرعات مستقبلاً أبداً
          </Text>
          <Text style={styles.disclaimerText}>
            سنـــد ... مجرد منصة لتجميع حالات تستحق المســـاعدة من وجهة نظــر الجمـــعية أو المشرف
          </Text>
          <Text style={styles.disclaimerText}>
            التأكد من أحقية الحــالة مسئــولية الأطراف المعنية ، وليس على التطبيق أدنى مسئولية قانونية
          </Text>
          <Text style={styles.disclaimerText}>
            سند للخير ... عطاء للغير
          </Text>
        </View>
      </View>

      {/* مودال تفاصيل الجمعية أو المشرف */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={closeModal}
        >
          <TouchableOpacity 
            style={styles.modalContent}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {selectedItem && (
              <>
                {/* رأس المودال */}
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>
                    {itemType === 'charity' ? 'تفاصيل الجمعية' : 'تفاصيل المشرف'}
                  </Text>
                  <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                    <Ionicons name="close" size={24} color="#666" />
                  </TouchableOpacity>
                </View>

                {/* محتوى المودال */}
                <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                  {/* اسم الجمعية/المشرف */}
                  <View style={styles.modalItemCard}>
                    <View style={styles.modalItemHeader}>
                      <Text style={styles.modalItemName}>{selectedItem.name}</Text>
                      <View style={styles.modalRatingContainer}>
                        <View style={styles.modalStarsContainer}>
                          {renderStars(selectedItem.rating)}
                        </View>
                        <Text style={styles.modalRatingText}>{selectedItem.rating}</Text>
                      </View>
                    </View>
                  </View>

                  {/* رقم التواصل */}
                  <View style={styles.modalItemCard}>
                    <View style={styles.modalItemHeader}>
                      <Ionicons name="call" size={18} color={colors.primary} />
                      <Text style={styles.modalItemLabel}>رقم التواصل</Text>
                    </View>
                    <View style={styles.contactRow}>
                      <Text style={styles.modalPhoneNumber}>{selectedItem.phone}</Text>
                      <View style={styles.contactButtons}>
                        <TouchableOpacity 
                          style={styles.contactButton}
                          onPress={() => handlePhoneCall(selectedItem.phone)}
                        >
                          <Ionicons name="call" size={14} color="#fff" />
                          <Text style={styles.contactButtonText}>اتصال</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                          style={[styles.contactButton, styles.whatsappButton]}
                          onPress={() => handleWhatsApp(selectedItem.phone)}
                        >
                          <Ionicons name="logo-whatsapp" size={14} color="#fff" />
                          <Text style={styles.contactButtonText}>واتساب</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>

                  {/* العنوان */}
                  <View style={styles.modalItemCard}>
                    <View style={styles.modalItemHeader}>
                      <Ionicons name="location" size={18} color={colors.primary} />
                      <Text style={styles.modalItemLabel}>العنوان</Text>
                    </View>
                    <View style={styles.locationRow}>
                      <Text style={styles.modalItemValue}>{selectedItem.address}</Text>
                      <TouchableOpacity 
                        style={[styles.contactButton, styles.locationButton]}
                        onPress={() => handleLocation(selectedItem.address)}
                      >
                        <Ionicons name="location" size={14} color="#fff" />
                        <Text style={styles.contactButtonText}>الموقع</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* تاريخ الانضمام */}
                  <View style={styles.modalItemCard}>
                    <View style={styles.modalItemHeader}>
                      <Ionicons name="calendar" size={18} color={colors.primary} />
                      <Text style={styles.modalItemLabel}>تاريخ الانضمام</Text>
                    </View>
                    <Text style={styles.modalItemValue}>انضم في {selectedItem.joinDate}</Text>
                  </View>

                  {/* إحصائيات الحالات */}
                  <View style={styles.modalItemCard}>
                    <View style={styles.modalItemHeader}>
                      <Ionicons name="stats-chart" size={18} color={colors.primary} />
                      <Text style={styles.modalItemLabel}>إحصائيات الحالات</Text>
                    </View>
                    <View style={styles.casesStatsContainer}>
                      <View style={styles.caseStatItem}>
                        <Ionicons name="document-text" size={18} color={colors.primary} />
                        <Text style={styles.caseStatNumber}>{selectedItem.casesCount}</Text>
                        <Text style={styles.caseStatLabel}>إجمالي الحالات</Text>
                      </View>
                      <View style={styles.caseStatItem}>
                        <Ionicons name="eye" size={18} color="#27ae60" />
                        <Text style={styles.caseStatNumber}>{selectedItem.publishedCases}</Text>
                        <Text style={styles.caseStatLabel}>الحالات المنشورة</Text>
                      </View>
                    </View>
                  </View>
                </ScrollView>
              </>
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f7',
  },
  contentContainer: {
    padding: 16,
    paddingTop: 50,
    paddingBottom: 80,
  },
  statsSection: {
    backgroundColor: '#fff',
    marginBottom: 24,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: (LAYOUT.SCREEN_WIDTH - 80) / 2,
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.secondary,
    borderRadius: 12,
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Font',
    color: colors.primary,
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 16,
    fontFamily: 'Font',
    color: '#7f8c8d',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 24,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  showAllText: {
    fontSize: 14,
    color: colors.primary,
    fontFamily: 'Font',
  },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  itemName: {
    fontSize: 16,
    fontFamily: 'Font',
    color: colors.primary,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: 8,
  },
  ratingText: {
    fontSize: 14,
    color: colors.primary,
    fontFamily: 'Font',
  },
  infoSection: {
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  infoCard: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 16,
  },
  disclaimerText: {
    fontSize: 22,
    color: colors.primary,
    fontFamily: 'Font',
    lineHeight: 28,
    marginBottom: 16,
    textAlign: 'center',
  },
  // أنماط المودال
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '100%',
    maxHeight: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalTitle: {
    fontSize: 24,
    fontFamily: 'Font',
    color: colors.primary,
    textAlign: 'center',
  },
  closeButton: {
    padding: 5,
  },
  modalBody: {
    padding: 16,
    paddingBottom: 20,
  },
  modalItemCard: {
    backgroundColor: colors.secondary,
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  modalItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  modalItemName: {
    fontSize: 20,
    fontFamily: 'Font',
    color: colors.primary,
    flex: 1,
  },
  modalItemLabel: {
    fontSize: 18,
    fontFamily: 'Font',
    color: colors.primary,
    marginLeft: 6,
  },
  modalItemValue: {
    fontSize: 19,
    fontFamily: 'Font',
    color: '#333',
    lineHeight: 24,
  },
  modalRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalStarsContainer: {
    flexDirection: 'row',
    marginRight: 6,
  },
  modalRatingText: {
    fontSize: 18,
    color: colors.primary,
    fontFamily: 'Font',
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalPhoneNumber: {
    fontSize: 19,
    fontFamily: 'Font',
    color: colors.primary,
    flex: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  contactButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 60,
    justifyContent: 'center',
  },
  whatsappButton: {
    backgroundColor: '#25D366',
  },
  contactButtonText: {
    color: '#fff',
    fontFamily: 'Font',
    fontSize: 15,
    marginLeft: 3,
  },
  locationButton: {
    backgroundColor: '#e74c3c',
  },
  casesStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  caseStatItem: {
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 8,
    minWidth: 90,
  },
  caseStatNumber: {
    fontSize: 22,
    fontFamily: 'Font',
    color: colors.primary,
    marginVertical: 3,
  },
  caseStatLabel: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    fontFamily: 'Font',
  },
});

export default AboutScreen;
