// components/Header.tsx
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LAYOUT, wp, hp } from '../../../constants/layout';
import colors from '../../../constants/colors';
import sizes from '../../../constants/sizes';

export default function Header() {
  return (
    <View style={styles.container}>
      {/* الجزء بتاع النصوص */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>سنــد</Text>
        <Text style={styles.slogan}>سند للخير ... عطاء للغير</Text>
      </View>

      {/* اللوجو على الشمال */}
      <Image
        source={require('../../../../assets/img/logo2.jpg')}
        style={styles.logo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: LAYOUT.spacing.md,
    paddingHorizontal: LAYOUT.horizontal,
    backgroundColor: colors.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
    borderRadius: LAYOUT.borderRadius.lg,
    width: LAYOUT.SCREEN_WIDTH * LAYOUT.headerWidth,
    alignSelf: 'center',
  },
  textContainer: {
    flexDirection: 'column',
  },
  title: {
    fontSize: sizes.fontXL + 12,
    color: colors.white,
    textAlign: 'right',
    alignSelf: 'flex-start',
    fontFamily: 'Font',
  },
  slogan: {
    fontSize: sizes.fontLarge,
    fontFamily: 'Font',
    color: colors.secondary,
    marginTop: LAYOUT.spacing.xs,
    textAlign: 'right',
  },
  logo: {
    width: wp(30),
    height: hp(10),
    resizeMode: 'cover',
    borderRadius: LAYOUT.borderRadius.lg,
  },
});














