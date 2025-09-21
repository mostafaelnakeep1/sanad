import React, { useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Animated, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../../../constants/layout';
import colors from '../../../constants/colors';
import sizes from '../../../constants/sizes';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../navigation/HomeStack';
import { CollapsibleTitle } from '../../../shared/components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HEADER_BAR_HEIGHT = hp(7);
const BOTTOM_OFFSET = hp(6); // +6%
const TOP_REDUCTION = hp(3); // -3% from initial top space

type Props = NativeStackScreenProps<HomeStackParamList, 'CategoryList'>;

const mockItems = [
  { id: '1', title: 'حالة مساعدة عاجلة', progress: 70, city: 'القاهرة', remaining: '3 أيام', image: require('../../../../assets/img/122.jpg') },
  { id: '2', title: 'دواء مزمن', progress: 40, city: 'الإسكندرية', remaining: '5 أيام', image: require('../../../../assets/img/125.jpeg') },
  { id: '3', title: 'فاتورة كهرباء', progress: 55, city: 'الجيزة', remaining: '7 أيام', image: require('../../../../assets/img/130.jpg') },
  { id: '4', title: 'جراحة بسيطة', progress: 80, city: 'القاهرة', remaining: '2 أيام', image: require('../../../../assets/img/R.jpeg') },
  { id: '5', title: 'كفالة يتيم', progress: 65, city: 'القاهرة', remaining: '6 أيام', image: require('../../../../assets/img/124.jpg') },
  { id: '6', title: 'كرسي متحرك', progress: 30, city: 'الإسكندرية', remaining: '4 أيام', image: require('../../../../assets/img/133.jpg') },
  { id: '7', title: 'مستلزمات دراسية', progress: 45, city: 'الجيزة', remaining: '8 أيام', image: require('../../../../assets/img/123.jpg') },
  { id: '8', title: 'تبرع بالدم', progress: 25, city: 'القاهرة', remaining: '1 يوم', image: require('../../../../assets/img/145.jpg') },
  { id: '9', title: 'أجهزة كهربائية', progress: 50, city: 'الإسكندرية', remaining: '9 أيام', image: require('../../../../assets/img/128.jpg') },
  { id: '10', title: 'وصلات مياه', progress: 35, city: 'الجيزة', remaining: '10 أيام', image: require('../../../../assets/img/127.jpg') },
  { id: '11', title: 'عمليات جراحية', progress: 60, city: 'القاهرة', remaining: '5 أيام', image: require('../../../../assets/img/Rp.jpeg') },
  { id: '12', title: 'حالة أخرى', progress: 20, city: 'القاهرة', remaining: '12 يوم', image: require('../../../../assets/img/129.jpg') },
];

export default function CategoryListScreen({ route, navigation }: Props) {
  const { categoryId } = route.params;
  const listRef = useRef<FlatList<any> | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();

  const categoryImage = useMemo(() => {
    switch (categoryId) {
      case '1':
        return require('../../../../assets/img/122.jpg');
      case '2':
        return require('../../../../assets/img/123.jpg');
      case '3':
        return require('../../../../assets/img/124.jpg');
      case '4':
        return require('../../../../assets/img/Rp.jpeg');
      case '11':
        return require('../../../../assets/img/145.jpg');
      case '9':
        return require('../../../../assets/img/130.jpg');
      case '5':
        return require('../../../../assets/img/125.jpeg');
      case '6':
        return require('../../../../assets/img/126.jpg');
      case '7':
        return require('../../../../assets/img/127.jpg');
      case '8':
        return require('../../../../assets/img/128.jpg');
      case '10':
        return require('../../../../assets/img/129.jpg');
      default:
        return require('../../../../assets/img/122.jpg');
    }
  }, [categoryId]);

  const getCategoryTotal = (id: string): number => {
    switch (id) {
      case '1': return 5000; // مرضى
      case '2': return 1500; // مستلزمات دراسية
      case '3': return 3000; // كفالات
      case '4': return 12000; // عمليات
      case '5': return 1800; // أدوية
      case '6': return 4000; // غارمون
      case '7': return 3500; // وصلات مياه
      case '8': return 4500; // أجهزة كهربية
      case '9': return 2200; // فواتير
      case '10': return 2000; // أخرى
      case '11': return 800; // تبرع بالدم
      default: return 1200;
    }
  };

  const data = useMemo(() => {
    // توحيد صورة الكارت وجعل اسم الحالة مناسب لنوع الباب
    const totalForCategory = getCategoryTotal(categoryId);
    return mockItems.map((item) => ({
      ...item,
      image: categoryImage,
      title: route.params.categoryName,
      totalAmount: totalForCategory,
      collectedAmount: Math.round(totalForCategory * (item.progress / 100)),
    }));
  }, [categoryId, categoryImage, route.params.categoryName]);

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.title}>{item.title}</Text>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${item.progress}%` }]} />
        </View>
        <Text style={styles.cityText}>المحافظة: {item.city}</Text>
        <Text style={styles.amountText}>
          تم تجميع مبلغ {item.collectedAmount.toLocaleString('ar-EG')} من إجمالي {item.totalAmount.toLocaleString('ar-EG')}
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            const patientName = `${route.params.categoryName} - مريض مثال`;
            const phone = '01012345678';
            const address = 'القاهرة، مدينة نصر، الحي العاشر، شارع مثال 12';
            const description = 'وصف مختصر للحالة في سطرين كحد أقصى. هذا النص للتجربة فقط.';
            const paymentMethods = ['حساب بنكي', 'فودافون كاش', 'إنستاباي'] as Array<'حساب بنكي' | 'فودافون كاش' | 'إنستاباي'>;
            const publishedAt = new Date().toLocaleDateString('ar-EG');
            const attachments = [
              require('../../../../assets/img/30.jpeg'),
              require('../../../../assets/img/31.jpeg'),
              require('../../../../assets/img/32.jpeg'),
            ];
            navigation.navigate('CaseDetails', {
              patientName,
              phone,
              address,
              description,
              collectedAmount: item.collectedAmount,
              totalAmount: item.totalAmount,
              paymentMethods,
              publishedAt,
              attachments,
              categoryName: route.params.categoryName,
              organizationName: 'جمعية الخير والبركة',
            });
          }}
        >
          <Text style={styles.buttonText}>عرض التفاصيل</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={[styles.headerWrapper, { paddingTop: insets.top }] }>
        <View style={styles.headerBar}>
        <CollapsibleTitle
          scrollY={scrollY}
          title={`${route.params.categoryName} (${data.length} حالة)`}
          color="#fff"
        />
        </View>
      </View>
      <Animated.FlatList
        ref={listRef}
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: false,
          listener: (e: NativeSyntheticEvent<NativeScrollEvent>) => {
            const offsetY = e.nativeEvent.contentOffset.y;
            setShowScrollTop(offsetY > 200);
          },
        })}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingTop: LAYOUT.paddingTop + insets.top + HEADER_BAR_HEIGHT + 8 - TOP_REDUCTION, paddingBottom: LAYOUT.paddingBottom, paddingHorizontal: 10 }}
        showsVerticalScrollIndicator={false}
      />

      {showScrollTop && (
        <TouchableOpacity
          style={[styles.scrollTop, { bottom: 20 + BOTTOM_OFFSET }]}
          onPress={() => listRef.current?.scrollToOffset({ offset: 0, animated: true })}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-up" size={22} color="#fff" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const CARD_WIDTH = LAYOUT.SCREEN_WIDTH - LAYOUT.horizontal * 2;
const CARD_HEIGHT = hp(20);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  headerWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  headerBar: {
    height: HEADER_BAR_HEIGHT,
    backgroundColor: colors.primary,
    justifyContent: 'flex-end',
    width: wp(93),
    borderRadius: LAYOUT.borderRadius.xl,
    paddingHorizontal: LAYOUT.spacing.lg,
    paddingBottom: LAYOUT.spacing.xs,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    alignSelf: 'center',
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: sizes.radius,
    overflow: 'hidden',
    marginBottom: LAYOUT.spacing.md,
    elevation: 3,
    shadowColor: colors.black,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  image: {
    width: '35%',
    height: '100%',
    resizeMode: 'cover',
  },
  details: {
    width: '65%',
    padding: LAYOUT.spacing.sm,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: sizes.font,
    fontFamily: 'Font',
  },
  progressBarBackground: {
    height: LAYOUT.spacing.xs,
    backgroundColor: colors.lightGray,
    borderRadius: LAYOUT.spacing.xs,
    marginVertical: LAYOUT.spacing.xs,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: LAYOUT.spacing.xs,
  },
  button: {
    marginTop: LAYOUT.spacing.xs,
    backgroundColor: colors.primary,
    paddingVertical: LAYOUT.spacing.xs,
    borderRadius: sizes.radiusSmall,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontFamily: 'Font',
  },
  cityText: {
    fontSize: sizes.fontSmall,
    fontFamily: 'Font',
    color: colors.gray,
    marginVertical: LAYOUT.spacing.xs,
  },
  amountText: {
    fontSize: sizes.fontSmall,
    fontFamily: 'Font',
    color: colors.black,
    marginVertical: LAYOUT.spacing.xs,
  },
  scrollTop: {
    position: 'absolute',
    bottom: LAYOUT.spacing.xl,
    right: LAYOUT.spacing.xl,
    width: wp(11),
    height: wp(11),
    borderRadius: wp(5.5),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  scrollTopText: {
    color: colors.white,
    fontSize: sizes.fontLarge,
    lineHeight: sizes.fontLarge,
    fontWeight: 'bold',
  },
});



