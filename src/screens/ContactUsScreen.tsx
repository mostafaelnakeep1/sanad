// screens/ContactUsScreen.tsx
import React, { useState } from 'react';
import { 
  StyleSheet, 
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Linking,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

const ContactUsScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('خطأ', 'يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    Alert.alert(
      'تم الإرسال',
      'شكراً لك على تواصلك معنا!\nسيتم الرد عليك في أقرب وقت ممكن.',
      [{ text: 'موافق' }]
    );

    // إعادة تعيين النماذج
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  const handleCall = () => {
    const phoneNumber = '+201234567890';
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('خطأ', 'لا يمكن فتح تطبيق الهاتف');
    });
  };

  const handleEmail = () => {
    const emailAddress = 'support@sanad.com';
    const url = `mailto:${emailAddress}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('خطأ', 'لا يمكن فتح تطبيق البريد الإلكتروني');
    });
  };

  const handleWhatsApp = () => {
    const phoneNumber = '201234567890';
    const message = 'مرحباً، أريد التواصل مع فريق سند';
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    
    Linking.openURL(url).catch(() => {
      Alert.alert('خطأ', 'لا يمكن فتح تطبيق واتساب');
    });
  };

  const handleShareApp = async () => {
    try {
      await Share.share({
        message: 'انضم إلى تطبيق سند للمساعدة في الأعمال الخيرية والتبرعات',
        title: 'تطبيق سند',
      });
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء المشاركة');
    }
  };

  const ContactMethod = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    color = colors.primary 
  }: any) => (
    <TouchableOpacity style={styles.contactMethod} onPress={onPress}>
      <View style={[styles.contactIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.contactText}>
        <Text style={styles.contactTitle}>{title}</Text>
        <Text style={styles.contactSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    </TouchableOpacity>
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>تواصل معنا</Text>
        <Text style={styles.headerSubtitle}>
          نحن هنا لمساعدتك! تواصل معنا بأي وسيلة تناسبك
        </Text>
      </View>

      {/* Contact Methods */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>طرق التواصل</Text>
        
        <ContactMethod
          icon="call"
          title="اتصل بنا"
          subtitle="+20 123 456 7890"
          onPress={handleCall}
          color="#27ae60"
        />

        <ContactMethod
          icon="mail"
          title="البريد الإلكتروني"
          subtitle="support@sanad.com"
          onPress={handleEmail}
          color="#3498db"
        />

        <ContactMethod
          icon="logo-whatsapp"
          title="واتساب"
          subtitle="تواصل مباشر عبر واتساب"
          onPress={handleWhatsApp}
          color="#25d366"
        />

      </View>

      {/* Contact Form */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>أرسل لنا رسالة</Text>
        
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>الاسم *</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="أدخل اسمك الكامل"
              textAlign="right"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>البريد الإلكتروني *</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="أدخل بريدك الإلكتروني"
              keyboardType="email-address"
              autoCapitalize="none"
              textAlign="right"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>رقم الهاتف</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="أدخل رقم هاتفك"
              keyboardType="phone-pad"
              textAlign="right"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>الموضوع</Text>
            <TextInput
              style={styles.input}
              value={subject}
              onChangeText={setSubject}
              placeholder="موضوع الرسالة"
              textAlign="right"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>الرسالة *</Text>
            <TextInput
              style={styles.messageInput}
              value={message}
              onChangeText={setMessage}
              placeholder="اكتب رسالتك هنا..."
              multiline
              numberOfLines={5}
              textAlign="right"
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
            <Ionicons name="send" size={20} color="#fff" />
            <Text style={styles.sendButtonText}>إرسال الرسالة</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Social Media */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>تابعنا على وسائل التواصل</Text>
        
        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialButton}>
            <Ionicons name="logo-facebook" size={24} color="#1877f2" />
            <Text style={styles.socialText}>فيسبوك</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialButton}>
            <Ionicons name="logo-twitter" size={24} color="#1da1f2" />
            <Text style={styles.socialText}>تويتر</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialButton}>
            <Ionicons name="logo-instagram" size={24} color="#e4405f" />
            <Text style={styles.socialText}>إنستغرام</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialButton}>
            <Ionicons name="logo-linkedin" size={24} color="#0077b5" />
            <Text style={styles.socialText}>لينكد إن</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* FAQ */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الأسئلة الشائعة</Text>
        
        <TouchableOpacity style={styles.faqItem}>
          <View style={styles.faqContent}>
            <Text style={styles.faqQuestion}>كيف يمكنني التبرع؟</Text>
            <Text style={styles.faqAnswer}>
              يمكنك التبرع بسهولة من خلال اختيار الحالة المناسبة والضغط على زر التبرع...
            </Text>
          </View>
          <Ionicons name="chevron-down" size={20} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.faqItem}>
          <View style={styles.faqContent}>
            <Text style={styles.faqQuestion}>هل التبرعات آمنة؟</Text>
            <Text style={styles.faqAnswer}>
              نعم، جميع التبرعات محمية بأعلى معايير الأمان والشفافية...
            </Text>
          </View>
          <Ionicons name="chevron-down" size={20} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.faqItem}>
          <View style={styles.faqContent}>
            <Text style={styles.faqQuestion}>كيف أتأكد من وصول تبرعي؟</Text>
            <Text style={styles.faqAnswer}>
              يمكنك متابعة حالة تبرعك من خلال سجل التبرعات في حسابك...
            </Text>
          </View>
          <Ionicons name="chevron-down" size={20} color="#ccc" />
        </TouchableOpacity>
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
  header: {
    backgroundColor: '#d6ecebff',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Font',
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    marginTop: 20,
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 12,
  },
  contactMethod: {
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
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contactText: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 2,
  },
  contactSubtitle: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#666',
  },
  formContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: 'Font',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  messageInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: 'Font',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minHeight: 120,
  },
  sendButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  sendButtonText: {
    color: '#fff',
    fontFamily: 'Font',
    fontSize: 18,
    marginLeft: 8,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  socialButton: {
    alignItems: 'center',
  },
  socialText: {
    fontSize: 12,
    fontFamily: 'Font',
    color: '#666',
    marginTop: 4,
  },
  faqItem: {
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
  faqContent: {
    flex: 1,
  },
  faqQuestion: {
    fontSize: 16,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 4,
  },
  faqAnswer: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#666',
    lineHeight: 20,
  },
  shareButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  shareButtonText: {
    color: '#fff',
    fontFamily: 'Font',
    fontSize: 16,
    marginLeft: 8,
    fontWeight: 'bold',
  },
  bottomSpacing: {
    height: 120,
  },
});

export default ContactUsScreen;
