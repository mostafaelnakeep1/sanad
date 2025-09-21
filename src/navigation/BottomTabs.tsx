import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';

import HomeStack from './HomeStack';
import AboutStack from './AboutStack';
import ProfileStack from './ProfileStack';
import { CategoriesTabScreen, SearchScreen } from '../screens';

const Tab = createBottomTabNavigator();

// شاشة افتراضية بسيطة
function PlaceholderScreen({ title }: { title: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {  
          backgroundColor: 'teal',
          position: 'absolute',
          bottom: 10, 
          marginHorizontal: '3.5%',
          width: '93%',
          borderRadius: 20,
          height: 60,
          alignSelf: 'center',
          paddingTop: 3,
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#000',
        tabBarLabelStyle: {
          fontFamily: 'Font', // نوع الخط
          fontSize: 12,       // حجم مناسب
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'الرئيسية') {
            iconName = 'home';
          } else if (route.name === 'الفئات') {
            iconName = 'grid';
          } else if (route.name === 'بحث') {
            iconName = 'search';
          } else if (route.name === 'عنا') {
            iconName = 'information-circle';
          } else if (route.name === 'حسابي') {
            iconName = 'person';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="الرئيسية" component={HomeStack} />
      <Tab.Screen name="الفئات" component={CategoriesTabScreen} />
      <Tab.Screen name="بحث" component={SearchScreen} />
      <Tab.Screen name="عنا" component={AboutStack} />
      <Tab.Screen name="حسابي" component={ProfileStack} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 30,
    fontFamily: 'Font',
    color: 'teal',
  },
});
