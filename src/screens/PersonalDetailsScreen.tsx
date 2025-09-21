// screens/PersonalDetailsScreen.tsx
import React from 'react';
import { 
  StyleSheet, 
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

// بيانات شخصية وهمية
const personalData = {
  name: "أحمد محمد السيد",
  address: "شارع النيل، المعادي، القاهرة، مصر",
  category: "متبرع",
  phone: "+201234567890",
  email: "ahmed.mohamed@example.com",
};

const PersonalDetailsScreen = ({ navigation }: any) => {
  const handlePhoneCall = (phoneNumber: string) => {
    // يمكن إضافة وظيفة الاتصال هنا
    console.log('Calling:', phoneNumber);
  };

  const handleEmail = (email: string) => {
    // يمكن إضافة وظيفة الإيميل هنا
    console.log('Emailing:', email);
  };

  const handleLocation = (address: string) => {
    // يمكن إضافة وظيفة الخرائط هنا
    console.log('Location:', address);
  };

  return (
    <View style={styles.container}>
      {/* صورة المستخدم */}
      <View style={styles.userHeader}>
        <Image source={{ uri: 'https://i.pravatar.cc/102' }} style={styles.avatar} />
        
      </View>

      {/* قسم المعلومات الشخصية */}
      <View style={styles.infoSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>معلومات شخصية</Text>
          <TouchableOpacity style={styles.editButton}>
            <Ionicons name="create-outline" size={18} color={colors.primary} />
            <Text style={styles.editButtonText}>تعديل</Text>
          </TouchableOpacity>
        </View>
        
        {/* الاسم */}
        <View style={styles.itemCard}>
          <View style={styles.itemHeader}>
            <Ionicons name="person" size={18} color={colors.primary} />
            <Text style={styles.itemLabel}>الاسم</Text>
          </View>
          <Text style={styles.itemValue}>{personalData.name}</Text>
        </View>

        {/* العنوان */}
        <View style={styles.itemCard}>
          <View style={styles.itemHeader}>
            <Ionicons name="location" size={18} color={colors.primary} />
            <Text style={styles.itemLabel}>العنوان</Text>
          </View>
          <View style={styles.locationRow}>
            <Text style={styles.itemValue}>{personalData.address}</Text>
            <TouchableOpacity 
              style={[styles.actionButton, styles.locationButton]}
              onPress={() => handleLocation(personalData.address)}
            >
              <Ionicons name="location" size={14} color="#fff" />
              <Text style={styles.actionButtonText}>الموقع</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* الفئة */}
        <View style={styles.itemCard}>
          <View style={styles.itemHeader}>
            <Ionicons name="people" size={18} color={colors.primary} />
            <Text style={styles.itemLabel}>الفئة</Text>
          </View>
          <View style={styles.categoryContainer}>
            <Text style={styles.categoryText}>{personalData.category}</Text>
            <View style={styles.categoryBadge}>
              <Ionicons name="star" size={14} color="#FFD700" />
            </View>
          </View>
        </View>

        {/* رقم الهاتف */}
        <View style={styles.itemCard}>
          <View style={styles.itemHeader}>
            <Ionicons name="call" size={18} color={colors.primary} />
            <Text style={styles.itemLabel}>رقم الهاتف</Text>
          </View>
          <View style={styles.contactRow}>
            <Text style={styles.itemValue}>{personalData.phone}</Text>
            <TouchableOpacity 
              style={[styles.actionButton, styles.callButton]}
              onPress={() => handlePhoneCall(personalData.phone)}
            >
              <Ionicons name="call" size={14} color="#fff" />
              <Text style={styles.actionButtonText}>اتصال</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* الإيميل */}
        <View style={styles.itemCard}>
          <View style={styles.itemHeader}>
            <Ionicons name="mail" size={18} color={colors.primary} />
            <Text style={styles.itemLabel}>البريد الإلكتروني</Text>
          </View>
          <View style={styles.contactRow}>
            <Text style={styles.itemValue}>{personalData.email}</Text>
            <TouchableOpacity 
              style={[styles.actionButton, styles.emailButton]}
              onPress={() => handleEmail(personalData.email)}
            >
              <Ionicons name="mail" size={14} color="#fff" />
              <Text style={styles.actionButtonText}>إرسال</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f7',
    paddingTop: 60,
  },
  userHeader: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 40,
    marginBottom: 12,
  },
  userName: {
    fontSize: 20,
    fontFamily: 'Font',
    color: colors.primary,
    textAlign: 'center',
  },
  infoSection: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Font',
    color: colors.primary,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  editButtonText: {
    fontSize: 14,
    fontFamily: 'Font',
    color: colors.primary,
    marginLeft: 4,
  },
  itemCard: {
    backgroundColor: colors.secondary,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemLabel: {
    fontSize: 18,
    fontFamily: 'Font',
    color: colors.primary,
    marginLeft: 6,
  },
  itemValue: {
    fontSize: 16,
    fontFamily: 'Font',
    color: '#333',
    lineHeight: 22,
    flex: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryText: {
    fontSize: 16,
    color: '#333',
    fontFamily: 'Font',
  },
  categoryBadge: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 60,
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontFamily: 'Font',
    fontSize: 14,
    marginLeft: 3,
  },
  callButton: {
    backgroundColor: colors.primary,
  },
  locationButton: {
    backgroundColor: '#e74c3c',
  },
  emailButton: {
    backgroundColor: '#3498db',
  },
});

export default PersonalDetailsScreen;
