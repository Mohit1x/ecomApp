import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Header from '../components/Header';
import TabNavigator from './TabNavigator';
import SignInScreen from '../screens/SIgnInScreen';

const Stack = createNativeStackNavigator();

function MainWithHeader() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={TabNavigator}
        options={{
          header: () => <Header />, // show custom header above all tabs
        }}
      />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Auth Screen */}
      <Stack.Screen name="SignIn" component={SignInScreen} />
      {/* Main App */}
      <Stack.Screen name="MainTabs" component={MainWithHeader} />
    </Stack.Navigator>
  );
}
