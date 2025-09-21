// src/config/theme.ts
import { MD3DarkTheme as DefaultTheme } from 'react-native-paper';

export const ACCENT_GOLD = '#FFD700';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: ACCENT_GOLD,            // اللون المعتمد
    secondary: '#F0C234',           // نسخة أهدى من الذهبي للـ accents الفرعية
    background: '#000000',           // خلفية رئيسية سوداء
    surface: '#1C1C1E',              // كروت / سطح
    text: '#F5F5F7',                 // نص أساسي
    disabled: '#555555',             // عناصر معطلة
    error: '#CF6679',                // أخطاء
    outline: '#444444',              // حدود خفيفة
    onPrimary: '#000000',            // نص على الزر الذهبي يكون أسود
  },
};
