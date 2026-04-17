import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { NavigationContainer } from '@react-navigation/native';
import { RegistrationStackParams } from '../@types/NavigationTypes';
import { StatusBar } from 'react-native';
import NumberOTPScreen from '../screens/Registration/NumberOTPScreen';
import GettingStartedScreen from '../screens/Registration/GettingStartedScreen';
import InterestsScreen from '../screens/Registration/InterestsScreen';
import BasicInfoScreen from '../screens/Registration/BasicInfoScreen';
import MainNav from './MainNav';
import OtpScreen from '../screens/Registration/OtpScreen';
import JazzCashPaymentScreen from '../screens/JazzCashPaymentScreen';

const Stack = createNativeStackNavigator<RegistrationStackParams>();

const RegistrationNav: React.FC = () => {
  return (
    <>
      <StatusBar backgroundColor="white" barStyle="dark-content" />
      <Stack.Navigator
        initialRouteName="NumberOTPScreen"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="NumberOTPScreen" component={NumberOTPScreen} />
        <Stack.Screen name="OtpScreen" component={OtpScreen} />
        <Stack.Screen
          name="JazzCashPaymentScreen"
          component={JazzCashPaymentScreen}
        />
        {/* <Stack.Screen name="MainNav" component={MainNav} /> */}
      </Stack.Navigator>
    </>
  );
};

export default RegistrationNav;
