// screens/HomeScreen.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ScreenContainer } from '../../../shared/components';
import DonationCategories from './DonationCategories';
import Header from './Header';
import UrgentCasesScreen from './UrgentCasesScreen';
import NearCompletionCasesScreen from './NearCompletionCasesScreen';
import NearbyCasesSection from './NearbyCasesSection';
import { LAYOUT } from '../../../constants/layout';
import colors from '../../../constants/colors';


export default function HomeScreen() {
  return (
    <ScreenContainer>
      <Header/>
      <DonationCategories />
      <UrgentCasesScreen/>
      <NearCompletionCasesScreen/>
      <NearbyCasesSection/>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    paddingTop: LAYOUT.paddingTop,
    paddingBottom: LAYOUT.paddingBottom,
    paddingHorizontal: LAYOUT.horizontal,
    backgroundColor: colors.white,
  },
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  placeholder: {
    backgroundColor: colors.lightGray,
  },
});


