// screens/ProfileScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, I18nManager, Image } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

const ProfileScreen = ({ navigation }: any) => {
  const user = {
    name: "أحمد محمد عبدالسلام",
    email: "ahmed@example.com",
    donations: 1250,
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: 'https://i.pravatar.cc/102' }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      {/* Donation Card */}
      <View style={styles.donationCard}>
        <Text style={styles.donationLabel}>إجمالي التبرعات</Text>
        <Text style={styles.donationAmount}>{user.donations} ج.م</Text>
      </View>

      {/* Action Cards */}
      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => navigation.navigate('PersonalDetails')}
      >
        <Ionicons name="person-outline" size={24} color="teal" />
        <Text style={styles.actionText}>البيانات الشخصية</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => navigation.navigate('DonationHistory')}
      >
        <Ionicons name="time-outline" size={24} color="teal" />
        <Text style={styles.actionText}>سجل التبرعات</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => navigation.navigate('ContactUs')}
      >
        <Ionicons name="mail-outline" size={24} color="teal" />
        <Text style={styles.actionText}>تواصل معنا</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => navigation.navigate('Settings')}
      >
        <Ionicons name="settings-outline" size={24} color="teal" />
        <Text style={styles.actionText}>الإعدادات</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => navigation.navigate('InviteFriend')}
      >
        <MaterialIcons name="person-add-alt" size={24} color="teal" />
        <Text style={styles.actionText}>دعوة صديق</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#f8d7da' }]}>
        <Ionicons name="log-out-outline" size={24} color="#721c24" />
        <Text style={[styles.actionText, { color: '#721c24' }]}>تسجيل الخروج</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f4f6f7',
    alignItems: 'center',
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontFamily: "Font",
    color: 'teal',
  },
  email: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  donationCard: {
    backgroundColor: '#d6ecebff',
    padding: 20,
    borderRadius: 16,
    width: '100%',
    marginBottom: 24,
    alignItems: 'center',
  },
  donationLabel: {
    fontSize: 22,
    color: 'teal',
    marginBottom: 8,
    fontFamily: 'Font',
  },
  donationAmount: {
    fontSize: 30,
    fontFamily: 'Font',
    color: 'teal',
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionText: {
    fontSize: 20,
    marginHorizontal: 10,
    color: 'teal',
    fontFamily: "Font"
  },
});

export default ProfileScreen;
