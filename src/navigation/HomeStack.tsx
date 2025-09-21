import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen, CategoryListScreen, CaseDetailsScreen, UrgentCaseDetailsScreen, NearCompletionCaseDetailsScreen, NearbyCaseDetailsScreen } from '../features/home/screens';
import { CategoriesScreen } from '../screens';

export type HomeStackParamList = {
  HomeMain: undefined;
  Categories: undefined;
  CategoryList: { categoryId: string; categoryName: string };
  CaseDetails: {
    patientName: string;
    phone: string;
    address: string;
    description: string;
    collectedAmount: number;
    totalAmount: number;
    paymentMethods: Array<'حساب بنكي' | 'فودافون كاش' | 'إنستاباي'>;
    publishedAt: string;
    attachments: any[];
    categoryName: string;
    organizationName: string;
  };
  UrgentCaseDetails: {
    title: string;
    remaining: string;
    progress: number;
    city: string;
    code: string;
    image: any;
    categoryName: string;
    description: string;
    phone: string;
    address: string;
    collectedAmount: number;
    totalAmount: number;
    paymentMethods: Array<'حساب بنكي' | 'فودافون كاش' | 'إنستاباي'>;
    publishedAt: string;
    attachments: any[];
    organizationName: string;
  };
  NearCompletionCaseDetails: {
    title: string;
    remaining: string;
    progress: number;
    city: string;
    image: any;
    categoryName: string;
    description: string;
    phone: string;
    address: string;
    collectedAmount: number;
    totalAmount: number;
    paymentMethods: Array<'حساب بنكي' | 'فودافون كاش' | 'إنستاباي'>;
    publishedAt: string;
    attachments: any[];
    organizationName: string;
  };
  NearbyCaseDetails: {
    name: string;
    image: any;
    categoryName: string;
    description: string;
    phone: string;
    address: string;
    collectedAmount: number;
    totalAmount: number;
    paymentMethods: Array<'حساب بنكي' | 'فودافون كاش' | 'إنستاباي'>;
    publishedAt: string;
    attachments: any[];
    organizationName: string;
    distance: string;
  };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="Categories" component={CategoriesScreen} />
      <Stack.Screen name="CategoryList" component={CategoryListScreen} />
      <Stack.Screen name="CaseDetails" component={CaseDetailsScreen} />
      <Stack.Screen name="UrgentCaseDetails" component={UrgentCaseDetailsScreen} />
      <Stack.Screen name="NearCompletionCaseDetails" component={NearCompletionCaseDetailsScreen} />
      <Stack.Screen name="NearbyCaseDetails" component={NearbyCaseDetailsScreen} />
    </Stack.Navigator>
  );
}
