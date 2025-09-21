import React from 'react';
import { Animated, StyleSheet } from 'react-native';

type Props = {
  scrollY: Animated.Value;
  title: string;
  color?: string;
  fontFamily?: string;
  largeSize?: number;
  smallSize?: number;
};

export default function CollapsibleTitle({
  scrollY,
  title,
  color = 'teal',
  fontFamily = 'Font',
  largeSize = 30,
  smallSize = 20,
}: Props) {
  const fontSize = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [largeSize, smallSize],
    extrapolate: 'clamp',
  });

  return (
    <Animated.Text style={[styles.title, { color, fontFamily, fontSize }]}>
      {title}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  title: {
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
});














