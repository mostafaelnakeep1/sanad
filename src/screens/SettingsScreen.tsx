// screens/SettingsScreen.tsx
import React, { useState } from 'react';
import { 
  StyleSheet, 
  View,
  Text,
  TouchableOpacity,
  Switch,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

const SettingsScreen = ({ navigation }: any) => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [locationServices, setLocationServices] = useState(false);
  const [biometricAuth, setBiometricAuth] = useState(false);

  const handleLanguageChange = () => {
    Alert.alert(
      'تغيير اللغة',
      'اللغة الحالية: العربية\nهل تريد تغيير اللغة؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'تغيير', onPress: () => console.log('تغيير اللغة') }
      ]
    );
  };

  const handleClearCache = () => {
    Alert.alert(
      'مسح الذاكرة المؤقتة',
      'هل تريد مسح الذاكرة المؤقتة؟\nهذا سيحسن أداء التطبيق.',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'مسح', onPress: () => console.log('تم مسح الذاكرة') }
      ]
    );
  };

  const handleExportData = () => {
    Alert.alert(
      'تصدير البيانات',
      'سيتم تصدير بياناتك الشخصية وسجل التبرعات.',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'تصدير', onPress: () => console.log('تصدير البيانات') }
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'حذف الحساب',
      'تحذير: هذا الإجراء لا يمكن التراجع عنه!\nسيتم حذف جميع بياناتك نهائياً.',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'حذف', style: 'destructive', onPress: () => console.log('حذف الحساب') }
      ]
    );
  };

  const handleAbout = () => {
    Alert.alert(
      'حول التطبيق',
      'سند - تطبيق الأعمال الخيرية\nالإصدار: 1.0.0\nتم التطوير بواسطة فريق سند',
      [{ text: 'موافق' }]
    );
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    rightComponent, 
    isDestructive = false 
  }: any) => (
    <TouchableOpacity 
      style={styles.settingItem} 
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.iconContainer, isDestructive && styles.destructiveIcon]}>
          <Ionicons 
            name={icon} 
            size={24} 
            color={isDestructive ? '#e74c3c' : colors.primary} 
          />
        </View>
        <View style={styles.settingText}>
          <Text style={[styles.settingTitle, isDestructive && styles.destructiveText]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={styles.settingSubtitle}>{subtitle}</Text>
          )}
        </View>
      </View>
      {rightComponent || (
        <Ionicons name="chevron-forward" size={20} color="#ccc" />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      {/* Back Button */}
      

      {/* Appearance Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>المظهر</Text>
        
        <SettingItem
          icon="moon"
          title="الوضع الداكن"
          subtitle="توفير الطاقة وحماية العين"
          rightComponent={
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#e0e0e0', true: colors.primary }}
              thumbColor={darkMode ? '#fff' : '#f4f3f4'}
            />
          }
        />

      </View>

      {/* Notifications Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الإشعارات</Text>
        
        <SettingItem
          icon="notifications"
          title="الإشعارات العامة"
          subtitle="تلقي إشعارات عن الحالات الجديدة"
          rightComponent={
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#e0e0e0', true: colors.primary }}
              thumbColor={notifications ? '#fff' : '#f4f3f4'}
            />
          }
        />

        <SettingItem
          icon="volume-high"
          title="الصوت"
          subtitle="تشغيل صوت الإشعارات"
          rightComponent={
            <Switch
              value={soundEnabled}
              onValueChange={setSoundEnabled}
              trackColor={{ false: '#e0e0e0', true: colors.primary }}
              thumbColor={soundEnabled ? '#fff' : '#f4f3f4'}
            />
          }
        />

        <SettingItem
          icon="phone-portrait"
          title="الاهتزاز"
          subtitle="اهتزاز عند تلقي الإشعارات"
          rightComponent={
            <Switch
              value={vibrationEnabled}
              onValueChange={setVibrationEnabled}
              trackColor={{ false: '#e0e0e0', true: colors.primary }}
              thumbColor={vibrationEnabled ? '#fff' : '#f4f3f4'}
            />
          }
        />
      </View>

      {/* Privacy & Security Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الخصوصية والأمان</Text>
        
        <SettingItem
          icon="location"
          title="خدمات الموقع"
          subtitle="العثور على الحالات القريبة"
          rightComponent={
            <Switch
              value={locationServices}
              onValueChange={setLocationServices}
              trackColor={{ false: '#e0e0e0', true: colors.primary }}
              thumbColor={locationServices ? '#fff' : '#f4f3f4'}
            />
          }
        />

        <SettingItem
          icon="finger-print"
          title="المصادقة البيومترية"
          subtitle="استخدام البصمة أو الوجه للدخول"
          rightComponent={
            <Switch
              value={biometricAuth}
              onValueChange={setBiometricAuth}
              trackColor={{ false: '#e0e0e0', true: colors.primary }}
              thumbColor={biometricAuth ? '#fff' : '#f4f3f4'}
            />
          }
        />

        <SettingItem
          icon="shield-checkmark"
          title="تغيير كلمة المرور"
          subtitle="تحديث كلمة المرور الحالية"
          onPress={() => console.log('تغيير كلمة المرور')}
        />
      </View>

      {/* App Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>إعدادات التطبيق</Text>
        
        <SettingItem
          icon="refresh"
          title="التحديث التلقائي"
          subtitle="تحديث البيانات تلقائياً"
          rightComponent={
            <Switch
              value={autoUpdate}
              onValueChange={setAutoUpdate}
              trackColor={{ false: '#e0e0e0', true: colors.primary }}
              thumbColor={autoUpdate ? '#fff' : '#f4f3f4'}
            />
          }
        />

        <SettingItem
          icon="trash"
          title="مسح الذاكرة المؤقتة"
          subtitle="تحسين أداء التطبيق"
          onPress={handleClearCache}
        />

        <SettingItem
          icon="download"
          title="تصدير البيانات"
          subtitle="حفظ بياناتك الشخصية"
          onPress={handleExportData}
        />
      </View>

      {/* Support Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الدعم والمساعدة</Text>
        
        <SettingItem
          icon="help-circle"
          title="مركز المساعدة"
          subtitle="الأسئلة الشائعة والدعم"
          onPress={() => console.log('مركز المساعدة')}
        />

        <SettingItem
          icon="mail"
          title="تواصل معنا"
          subtitle="إرسال ملاحظات أو اقتراحات"
          onPress={() => console.log('تواصل معنا')}
        />

        <SettingItem
          icon="star"
          title="تقييم التطبيق"
          subtitle="ساعدنا في تحسين التطبيق"
          onPress={() => console.log('تقييم التطبيق')}
        />

        <SettingItem
          icon="information-circle"
          title="حول التطبيق"
          subtitle="معلومات الإصدار والمطورين"
          onPress={handleAbout}
        />
      </View>

      {/* Danger Zone */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>منطقة الخطر</Text>
        

        <SettingItem
          icon="trash"
          title="حذف الحساب"
          subtitle="حذف الحساب نهائياً"
          onPress={handleDeleteAccount}
          isDestructive={true}
        />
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
    top: 30,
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
  header: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Font',
    color: colors.primary,
    fontWeight: 'bold',
    marginTop: 20,
  },
  section: {
    marginTop: 20,
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 12,
  },
  settingItem: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f0f9ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  destructiveIcon: {
    backgroundColor: '#fdf2f2',
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 2,
  },
  destructiveText: {
    color: '#e74c3c',
  },
  settingSubtitle: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#666',
  },
  bottomSpacing: {
    height: 120,
  },
});

export default SettingsScreen;
