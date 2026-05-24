import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator }  from '@react-navigation/native-stack';
import { createBottomTabNavigator }    from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useAuth } from '../hooks/useAuth';

import SplashScreen     from '../screens/SplashScreen';
import LoginScreen      from '../screens/LoginScreen';
import DashboardScreen  from '../screens/DashboardScreen';
import BookListScreen   from '../screens/BookListScreen';
import BookDetailScreen from '../screens/BookDetailScreen';
import AddBookScreen    from '../screens/AddBookScreen';
import EditBookScreen   from '../screens/EditBookScreen';
import SearchScreen     from '../screens/SearchScreen';
import RegisterScreen       from '../screens/RegisterScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarStyle: { height: 60, paddingBottom: 8 } }}>
      <Tab.Screen name="Home"     component={DashboardScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text> }} />
      <Tab.Screen name="BookList" component={BookListScreen}
        options={{ title: 'Books', tabBarIcon: () => <Text style={{ fontSize: 20 }}>📚</Text> }} />
      <Tab.Screen name="AddBook"  component={AddBookScreen}
        options={{ title: 'Add',   tabBarIcon: () => <Text style={{ fontSize: 20 }}>➕</Text> }} />
      <Tab.Screen name="Search"   component={SearchScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>🔍</Text> }} />
      <Tab.Screen name="Profile"  component={ProfileScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>👤</Text> }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <SplashScreen />;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
        <>
            <Stack.Screen name="Main"       component={MainTabs} />
            <Stack.Screen name="BookDetail" component={BookDetailScreen}
            options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="EditBook"   component={EditBookScreen}
            options={{ animation: 'slide_from_bottom' }} />
        </>
        ) : (
        <>
            <Stack.Screen name="Login"          component={LoginScreen} />
            <Stack.Screen name="Register"       component={RegisterScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}