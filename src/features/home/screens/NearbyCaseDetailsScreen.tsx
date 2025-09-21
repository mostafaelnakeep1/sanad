import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Modal } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../navigation/HomeStack';
import { Ionicons } from '@expo/vector-icons';

import { LAYOUT, wp, hp, normalize } from '../../../constants/layout';
import colors from '../../../constants/colors';
import sizes from '../../../constants/sizes';

type Props = NativeStackScreenProps<HomeStackParamList, 'NearbyCaseDetails'>;

function formatNumber(n: number): string {
  return n.toLocaleString('ar-EG');
}

export default function NearbyCaseDetailsScreen({ route, navigation }: Props) {
  const {
    name,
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
    distance,
  } = route.params;

  const [selectedImage, setSelectedImage] = useState<any>(null);
  const progress = Math.min(100, Math.max(0, Math.round((collectedAmount / totalAmount) * 100)));

  return (
    <>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{name}</Text>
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
            <Text style={styles.actionValue}>{name}</Text>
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
          <Ionicons name="business-outline" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>اسم الجمعية أو المشرف</Text>
            <Text style={styles.actionValue}>{organizationName}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="location" size={24} color="teal" />
          <View style={styles.actionContent}>
            <Text style={styles.actionLabel}>المسافة</Text>
            <Text style={styles.actionValue}>{distance}</Text>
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
    padding: LAYOUT.horizontal,
    backgroundColor: colors.lightGray,
    paddingTop: LAYOUT.paddingTop,
  },
  header: {
    height: hp(7),
    backgroundColor: colors.primary,
    borderRadius: LAYOUT.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: LAYOUT.spacing.md,
  },
  title: {
    color: colors.white,
    fontFamily: 'Font',
    fontSize: sizes.fontLarge,
  },
  // Donation Card Styles
  donationCard: {
    backgroundColor: colors.secondary,
    padding: LAYOUT.spacing.xl,
    borderRadius: LAYOUT.borderRadius.lg,
    width: '100%',
    marginBottom: LAYOUT.spacing.xl,
    alignItems: 'center',
  },
  donationLabel: {
    fontSize: sizes.fontLarge,
    color: colors.primary,
    marginBottom: LAYOUT.spacing.sm,
    fontFamily: 'Font',
  },
  donationAmount: {
    fontSize: sizes.fontXL,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: LAYOUT.spacing.sm,
  },
  remainingAmount: {
    fontSize: sizes.font,
    color: colors.gray,
    fontFamily: 'Font',
    marginBottom: LAYOUT.spacing.md,
  },
  progressBarBackground: {
    height: LAYOUT.spacing.sm,
    backgroundColor: colors.lightGray,
    borderRadius: sizes.radiusSmall,
    width: '100%',
    marginBottom: LAYOUT.spacing.sm,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: sizes.radiusSmall,
  },
  progressText: {
    fontSize: sizes.fontSmall,
    color: colors.primary,
    fontFamily: 'Font',
  },
  // Action Cards Styles
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: LAYOUT.spacing.md,
    borderRadius: sizes.radius,
    marginBottom: LAYOUT.spacing.sm,
    width: '100%',
    shadowColor: colors.black,
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionContent: {
    flex: 1,
    marginLeft: LAYOUT.spacing.sm,
  },
  actionLabel: {
    fontSize: sizes.fontSmall,
    color: colors.gray,
    fontFamily: 'Font',
    marginBottom: LAYOUT.spacing.xs,
  },
  actionValue: {
    fontSize: sizes.font,
    color: colors.black,
    fontFamily: 'Font',
  },
  // Phone Actions Styles
  phoneActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
  },
  phoneIcon: {
    padding: LAYOUT.spacing.sm,
    borderRadius: LAYOUT.spacing.xl,
    backgroundColor: colors.lightGray,
  },
  // Location Icon Style
  locationIcon: {
    padding: LAYOUT.spacing.sm,
    borderRadius: LAYOUT.spacing.xl,
    backgroundColor: colors.lightGray,
  },
  // Attachments Section
  attachmentsSection: {
    marginTop: LAYOUT.spacing.md,
    marginBottom: LAYOUT.spacing.md,
  },
  attachmentsTitle: {
    fontSize: sizes.fontLarge,
    color: colors.primary,
    fontFamily: 'Font',
    marginBottom: LAYOUT.spacing.sm,
  },
  imagesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: LAYOUT.spacing.sm,
  },
  attachment: {
    width: wp(25),
    height: wp(25),
    borderRadius: sizes.radiusSmall,
  },
  bottomPadding: {
    height: LAYOUT.paddingBottom,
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
    top: hp(6),
    right: LAYOUT.spacing.xl,
    zIndex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: LAYOUT.spacing.xl,
    padding: LAYOUT.spacing.sm,
  },
  fullScreenImage: {
    width: LAYOUT.SCREEN_WIDTH,
    height: LAYOUT.SCREEN_HEIGHT,
  },
});














