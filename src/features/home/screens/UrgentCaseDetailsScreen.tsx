import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Modal } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../navigation/HomeStack';
import { Ionicons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../../../constants/layout';
import colors from '../../../constants/colors';
import sizes from '../../../constants/sizes';

type Props = NativeStackScreenProps<HomeStackParamList, 'UrgentCaseDetails'>;

function formatNumber(n: number): string {
  return n.toLocaleString('ar-EG');
}

export default function UrgentCaseDetailsScreen({ route, navigation }: Props) {
  const {
    title,
    remaining,
    progress,
    city,
    code,
    image,
    categoryName,
    description,
    phone,
    address,
    collectedAmount,
    totalAmount,
    paymentMethods,
    publishedAt,
    attachments,
    organizationName,
  } = route.params;

  const [selectedImage, setSelectedImage] = useState<any>(null);

  return (
    <>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
        </View>

        {/* Donation Card - المبلغ المتجمع والمتبقي */}
        <View style={styles.donationCard}>
          <Text style={styles.donationLabel}>المبلغ المُجمّع</Text>
          <Text style={styles.donationAmount}>{formatNumber(collectedAmount)} ج.م</Text>
          <Text style={styles.remainingAmount}>المتبقي: {formatNumber(totalAmount - collectedAmount)} ج.م</Text>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{progress}% مكتمل</Text>
        </View>

        {/* Action Cards للتفاصيل */}
        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="folder-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>الفئة</Text>
            <Text style={styles.actionValue}>{categoryName}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="person-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>اسم الحالة</Text>
            <Text style={styles.actionValue}>{title}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="call-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>رقم الموبايل</Text>
            <Text style={styles.actionValue}>{phone}</Text>
          </View>
          <View style={styles.phoneActions}>
            <TouchableOpacity style={styles.phoneIcon}>
              <Ionicons name="logo-whatsapp" size={24} color="#25D366" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.phoneIcon}>
              <Ionicons name="call" size={24} color="teal" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="location-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>العنوان</Text>
            <Text style={styles.actionValue}>{address}</Text>
          </View>
          <TouchableOpacity style={styles.locationIcon}>
            <Ionicons name="navigate" size={24} color="teal" />
          </TouchableOpacity>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="document-text-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>وصف الحالة</Text>
            <Text style={styles.actionValue}>{description}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="card-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>وسيلة استلام التبرع</Text>
            <Text style={styles.actionValue}>{paymentMethods.join(' / ')}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="calendar-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>تاريخ نشر الحالة</Text>
            <Text style={styles.actionValue}>{publishedAt}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="time-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>باقي من الزمن</Text>
            <Text style={styles.actionValue}>{remaining}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="business-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>اسم الجمعية أو المشرف</Text>
            <Text style={styles.actionValue}>{organizationName}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="barcode-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>رقم الحالة</Text>
            <Text style={styles.actionValue}>{code}</Text>
          </View>
        </TouchableOpacity>

        {/* صور كشوفات وتحاليل */}
        <View style={styles.attachmentsSection}>
          <Text style={styles.attachmentsTitle}>صور كشوفات وتحاليل</Text>
          <View style={styles.imagesRow}>
            {attachments.map((src, idx) => (
              <TouchableOpacity key={idx} onPress={() => setSelectedImage(src)}>
                <Image source={src} style={styles.attachment} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* إضافة مساحة في النهاية للحفاظ على البادينج */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Modal لتكبير الصور */}
      <Modal
        visible={selectedImage !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => setSelectedImage(null)}
          >
            <Ionicons name="close" size={30} color="#fff" />
          </TouchableOpacity>
          <Image 
            source={selectedImage} 
            style={styles.fullScreenImage}
            resizeMode="contain"
          />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f4f6f7',
    paddingTop: 60, // إضافة البادينج فوق المعتمد
  },
  header: {
    height: 56,
    backgroundColor: 'teal',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    color: '#fff',
    fontFamily: 'Font',
    fontSize: 18,
  },
  // Donation Card Styles - نفس ستايل ProfileScreen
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
    marginBottom: 8,
  },
  remainingAmount: {
    fontSize: 16,
    color: '#666',
    fontFamily: 'Font',
    marginBottom: 16,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#eee',
    borderRadius: 4,
    width: '100%',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: 'teal',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: 'teal',
    fontFamily: 'Font',
  },
  // Action Cards Styles - نفس ستايل ProfileScreen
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
  actionContent: {
    flex: 1,
    marginLeft: 12,
  },
  actionLabel: {
    fontSize: 14,
    color: '#666',
    fontFamily: 'Font',
    marginBottom: 4,
  },
  actionValue: {
    fontSize: 16,
    color: '#111',
    fontFamily: 'Font',
  },
  // Phone Actions Styles
  phoneActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  phoneIcon: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  // Location Icon Style
  locationIcon: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  // Attachments Section
  attachmentsSection: {
    marginTop: 16,
    marginBottom: 16,
  },
  attachmentsTitle: {
    fontSize: 18,
    color: 'teal',
    fontFamily: 'Font',
    marginBottom: 12,
  },
  imagesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  attachment: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  bottomPadding: {
    height: 100, // مساحة إضافية في النهاية للحفاظ على البادينج
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 10,
  },
  fullScreenImage: {
    width: LAYOUT.SCREEN_WIDTH,
    height: LAYOUT.SCREEN_HEIGHT,
  },
});
