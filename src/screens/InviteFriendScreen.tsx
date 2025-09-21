// screens/InviteFriendScreen.tsx
import React, { useState } from 'react';
import { 
  StyleSheet, 
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
  Share,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

const InviteFriendScreen = ({ navigation }: any) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('مرحباً! انضم إلي في تطبيق سند للمساعدة في الأعمال الخيرية والتبرعات. حمل التطبيق الآن:');

  const handleSendSMS = async () => {
    if (!phoneNumber.trim()) {
      Alert.alert('خطأ', 'يرجى إدخال رقم الهاتف');
      return;
    }

    const smsUrl = `sms:${phoneNumber}?body=${encodeURIComponent(message)}`;
    
    try {
      const canOpen = await Linking.canOpenURL(smsUrl);
      if (canOpen) {
        await Linking.openURL(smsUrl);
      } else {
        Alert.alert('خطأ', 'لا يمكن فتح تطبيق الرسائل');
      }
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء إرسال الرسالة');
    }
  };

  const handleSendEmail = async () => {
    if (!email.trim()) {
      Alert.alert('خطأ', 'يرجى إدخال البريد الإلكتروني');
      return;
    }

    const emailUrl = `mailto:${email}?subject=دعوة للانضمام لتطبيق سند&body=${encodeURIComponent(message)}`;
    
    try {
      const canOpen = await Linking.canOpenURL(emailUrl);
      if (canOpen) {
        await Linking.openURL(emailUrl);
      } else {
        Alert.alert('خطأ', 'لا يمكن فتح تطبيق البريد الإلكتروني');
      }
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء إرسال البريد الإلكتروني');
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: message,
        title: 'دعوة للانضمام لتطبيق سند',
      });
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء المشاركة');
    }
  };

  const handleCopyLink = () => {
    // يمكن إضافة وظيفة نسخ الرابط هنا
    Alert.alert('تم', 'تم نسخ الرابط بنجاح');
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
     
      {/* Invitation Card */}
      <View style={styles.invitationCard}>
        <View style={styles.iconContainer}>
          <Ionicons name="people" size={48} color={colors.primary} />
        </View>
        <Text style={styles.invitationTitle}>ادع أصدقاءك للانضمام</Text>
        <Text style={styles.invitationSubtitle}>
          شارك تطبيق سند مع أصدقائك وساعد في نشر الخير والمساعدة
        </Text>
      </View>

      {/* Message Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>رسالة الدعوة</Text>
        <TextInput
          style={styles.messageInput}
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={4}
          placeholder="اكتب رسالة الدعوة هنا..."
          textAlignVertical="top"
        />
      </View>

      {/* Contact Methods */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>طرق الإرسال</Text>
        
        {/* Phone Number */}
        <View style={styles.inputContainer}>
          <View style={styles.inputHeader}>
            <Ionicons name="call" size={20} color={colors.primary} />
            <Text style={styles.inputLabel}>رقم الهاتف</Text>
          </View>
          <TextInput
            style={styles.input}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="أدخل رقم الهاتف"
            keyboardType="phone-pad"
          />
          <TouchableOpacity 
            style={styles.sendButton}
            onPress={handleSendSMS}
          >
            <Ionicons name="send" size={18} color="#fff" />
            <Text style={styles.sendButtonText}>إرسال SMS</Text>
          </TouchableOpacity>
        </View>

        {/* Email */}
        <View style={styles.inputContainer}>
          <View style={styles.inputHeader}>
            <Ionicons name="mail" size={20} color={colors.primary} />
            <Text style={styles.inputLabel}>البريد الإلكتروني</Text>
          </View>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="أدخل البريد الإلكتروني"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TouchableOpacity 
            style={styles.sendButton}
            onPress={handleSendEmail}
          >
            <Ionicons name="mail" size={18} color="#fff" />
            <Text style={styles.sendButtonText}>إرسال إيميل</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Share Options */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>مشاركة أخرى</Text>
        
        <TouchableOpacity style={styles.shareOption} onPress={handleShare}>
          <View style={styles.shareIconContainer}>
            <Ionicons name="share-social" size={24} color={colors.primary} />
          </View>
          <View style={styles.shareContent}>
            <Text style={styles.shareTitle}>مشاركة عامة</Text>
            <Text style={styles.shareSubtitle}>شارك عبر التطبيقات المختلفة</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.shareOption} onPress={handleCopyLink}>
          <View style={styles.shareIconContainer}>
            <Ionicons name="link" size={24} color={colors.primary} />
          </View>
          <View style={styles.shareContent}>
            <Text style={styles.shareTitle}>نسخ الرابط</Text>
            <Text style={styles.shareSubtitle}>انسخ رابط التطبيق</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>إحصائيات الدعوات</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>دعوات مرسلة</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>أصدقاء انضموا</Text>
          </View>
        </View>
      </View>

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f7',
    paddingTop: 30,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 16,
    zIndex: 1,
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  invitationCard: {
    backgroundColor: '#d6ecebff',
    margin: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  invitationTitle: {
    fontSize: 22,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  invitationSubtitle: {
    fontSize: 16,
    fontFamily: 'Font',
    color: colors.primary,
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.8,
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 12,
  },
  messageInput: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: 'Font',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minHeight: 100,
    textAlign: 'right',
  },
  inputContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  inputHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 16,
    fontFamily: 'Font',
    color: colors.primary,
    marginLeft: 8,
  },
  input: {
    fontSize: 16,
    fontFamily: 'Font',
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginBottom: 12,
    textAlign: 'right',
  },
  sendButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  sendButtonText: {
    color: '#fff',
    fontFamily: 'Font',
    fontSize: 16,
    marginLeft: 6,
  },
  shareOption: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  shareIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f0f9ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  shareContent: {
    flex: 1,
  },
  shareTitle: {
    fontSize: 16,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 4,
  },
  shareSubtitle: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#666',
  },
  statsCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Font',
    color: colors.primary,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#666',
    marginTop: 4,
  },
  bottomSpacing: {
    height: 100,
  },
});

export default InviteFriendScreen;
