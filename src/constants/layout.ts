import { Dimensions, PixelRatio } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// دوال حساب الأبعاد النسبية
export const wp = (percentage: number) => {
  return PixelRatio.roundToNearestPixel((SCREEN_WIDTH * percentage) / 100);
};

export const hp = (percentage: number) => {
  return PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * percentage) / 100);
};

// تصغير/تكبير النصوص حسب الشاشة
const guidelineBaseWidth = 375;  // iPhone X width
export const normalize = (size: number) => {
  return PixelRatio.roundToNearestPixel((SCREEN_WIDTH / guidelineBaseWidth) * size);
};

// مقاسات التطبيق الموحدة
export const LAYOUT = {
  // أبعاد الشاشة
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  
  // المسافات والـ Padding
  paddingTop: 50,
  paddingBottom: 80,
  horizontal: 20,
  
  // الأبعاد النسبية للعناصر الرئيسية
  headerWidth: 0.93, // 93% من عرض الشاشة
  cardWidth: 0.38,   // 38% من عرض الشاشة للكاردز الصغيرة
  cardWidthLarge: 0.65, // 65% من عرض الشاشة للكاردز الكبيرة
  cardWidthXLarge: 0.8, // 80% من عرض الشاشة للكاردز الأكبر
  
  // المسافات بين العناصر
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
  },
  
  // أحجام الحدود
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
  },
};



