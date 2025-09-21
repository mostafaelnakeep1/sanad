// navigation/AboutStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AboutScreen, AllCharitiesScreen, AllSupervisorsScreen, PersonalDetailsScreen } from '../screens';

export type AboutStackParamList = {
  AboutMain: undefined;
  AllCharities: undefined;
  AllSupervisors: undefined;
  PersonalDetails: undefined;
};

const Stack = createNativeStackNavigator<AboutStackParamList>();

export default function AboutStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AboutMain" component={AboutScreen} />
      <Stack.Screen name="AllCharities" component={AllCharitiesScreen} />
      <Stack.Screen name="AllSupervisors" component={AllSupervisorsScreen} />
      <Stack.Screen name="PersonalDetails" component={PersonalDetailsScreen} />
    </Stack.Navigator>
  );
}

