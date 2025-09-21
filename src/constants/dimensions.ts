// src/constants/dimensions.ts
// إعادة تصدير من layout.ts لتجنب التكرار
export { wp, hp, normalize, LAYOUT } from './layout';

// للتوافق مع الكود القديم
import { LAYOUT } from './layout';
export const SCREEN_WIDTH = LAYOUT.SCREEN_WIDTH;
export const SCREEN_HEIGHT = LAYOUT.SCREEN_HEIGHT;
