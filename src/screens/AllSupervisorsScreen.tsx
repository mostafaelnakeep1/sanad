// screens/AllSupervisorsScreen.tsx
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
  {
    id: 6,
    name: "د. خالد السيد",
    rating: 4.9,
    phone: "+206667778888",
    address: "شارع المعادي، القاهرة، مصر",
    joinDate: "3 يناير 2021",
    casesCount: 98,
    publishedCases: 76,
  },
  {
    id: 7,
    name: "أ. مريم عبدالله",
    rating: 4.8,
    phone: "+207778889999",
    address: "شارع الزمالك، القاهرة، مصر",
    joinDate: "16 مارس 2019",
    casesCount: 84,
    publishedCases: 69,
  },
  {
    id: 8,
    name: "د. يوسف إبراهيم",
    rating: 4.7,
    phone: "+208889990000",
    address: "شارع مصر الجديدة، القاهرة، مصر",
    joinDate: "28 مايو 2020",
    casesCount: 73,
    publishedCases: 58,
  },
  {
    id: 9,
    name: "د. سارة محمود",
    rating: 4.9,
    phone: "+209990001111",
    address: "شارع الهرم، الجيزة، مصر",
    joinDate: "12 سبتمبر 2021",
    casesCount: 105,
    publishedCases: 89,
  },
  {
    id: 10,
    name: "أ. علي حسن",
    rating: 4.8,
    phone: "+201001112222",
    address: "شارع الدقي، الجيزة، مصر",
    joinDate: "5 يونيو 2019",
    casesCount: 91,
    publishedCases: 73,
  },
  {
    id: 11,
    name: "د. نادية أحمد",
    rating: 4.7,
    phone: "+201112223333",
    address: "شارع العباسية، القاهرة، مصر",
    joinDate: "18 ديسمبر 2020",
    casesCount: 78,
    publishedCases: 62,
  },
  {
    id: 12,
    name: "أ. محمود السيد",
    rating: 4.9,
    phone: "+201223334444",
    address: "شارع شبرا، القاهرة، مصر",
    joinDate: "22 فبراير 2021",
    casesCount: 112,
    publishedCases: 94,
  },
  {
    id: 13,
    name: "د. هالة محمد",
    rating: 4.8,
    phone: "+201334445555",
    address: "شارع المهندسين، الجيزة، مصر",
    joinDate: "8 أغسطس 2019",
    casesCount: 87,
    publishedCases: 71,
  },
  {
    id: 14,
    name: "أ. عمرو إبراهيم",
    rating: 4.7,
    phone: "+201445556666",
    address: "شارع المعادي، القاهرة، مصر",
    joinDate: "15 نوفمبر 2020",
    casesCount: 96,
    publishedCases: 78,
  },
  {
    id: 15,
    name: "د. منى عبدالرحمن",
    rating: 4.9,
    phone: "+201556667777",
    address: "شارع الزمالك، القاهرة، مصر",
    joinDate: "30 مارس 2021",
    casesCount: 118,
    publishedCases: 97,
  },
  {
    id: 16,
    name: "أ. كريم محمود",
    rating: 4.8,
    phone: "+201667778888",
    address: "شارع مصر الجديدة، القاهرة، مصر",
    joinDate: "14 يوليو 2019",
    casesCount: 93,
    publishedCases: 76,
  },
];

const AllSupervisorsScreen = ({ navigation }: any) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const openModal = (item: any) => {
    setSelectedItem(item);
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
    <View style={styles.container}>
      {/* عدد المشرفين */}
      <View style={styles.countSection}>
        <Text style={styles.countText}>إجمالي المشرفين: {supervisorsData.length}</Text>
      </View>

      {/* قائمة المشرفين */}
      <FlatList
        data={supervisorsData}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.itemCard}
            onPress={() => openModal(item)}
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
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* مودال تفاصيل المشرف */}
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
                  <Text style={styles.modalTitle}>تفاصيل المشرف</Text>
                  <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                    <Ionicons name="close" size={24} color="#666" />
                  </TouchableOpacity>
                </View>

                {/* محتوى المودال */}
                <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                  {/* اسم المشرف */}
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f7',
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    //paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: 'Font',
    color: colors.primary,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  countSection: {
    backgroundColor: colors.primary,
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 22,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  countText: {
    fontSize: 22,
    fontFamily: 'Font',
    color: colors.white,
    textAlign: 'center',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 94,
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
  // أنماط المودال
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.white,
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
    color: colors.white,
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

export default AllSupervisorsScreen;
