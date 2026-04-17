import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

import HomeSVG from '../assets/svg/main/home_svg.svg';
import HomeSelectedSVG from '../assets/svg/main/home_selected.svg';
import SavedSVG from '../assets/svg/main/saved_svg.svg';
import SavedSelectedSVG from '../assets/svg/main/saved_selected.svg';
import AppliesSVG from '../assets/svg/main/applies_svg.svg';
import AppliesSelectedSVG from '../assets/svg/main/applies_selected.svg';
import InboxSVG from '../assets/svg/main/inbox_svg.svg';
import InboxSelectedSVG from '../assets/svg/main/inbox_selected.svg';
import ProfileSVG from '../assets/svg/main/profile_svg.svg';
import ProfileSelectedSVG from '../assets/svg/main/profile_selected.svg';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { StatusBar } from 'react-native';

import { BottomTabParams } from '../@types/NavigationTypes';
import { Colors } from '../utils/Colors';
import HomeScreen from '../screens/bottomscreens/HomeScreen';
import SavedScreen from '../screens/bottomscreens/SavedScreen';
import AppliesScreen from '../screens/bottomscreens/AppliesScreen';
import InboxScreen from '../screens/bottomscreens/InboxScreen';
import ProfileScreen from '../screens/bottomscreens/ProfileScreen';
import MainNav from './MainNav';
import { logFirebaseEvent } from '../utils/FirebaseEvents';
const Tab = createBottomTabNavigator<BottomTabParams>();

export default function BottomNav() {
  return (
    <>
      <StatusBar backgroundColor="white" barStyle="dark-content" />

      <Tab.Navigator
        initialRouteName="HomeScreen"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let rn = route.name;

            if (rn === 'HomeScreen') {
              logFirebaseEvent('Home_Screen');
              return focused ? <HomeSelectedSVG /> : <HomeSVG />;
            } else if (rn === 'SavedScreen') {
              logFirebaseEvent('Saved_Screen');

              return focused ? <SavedSelectedSVG /> : <SavedSVG />;
            } else if (rn === 'AppliesScreen') {
              logFirebaseEvent('Applies_Screen');
              return focused ? <AppliesSelectedSVG /> : <AppliesSVG />;
            } else if (rn === 'InboxScreen') {
              logFirebaseEvent('Inbox_Screen');
              return focused ? <InboxSelectedSVG /> : <InboxSVG />;
            } else if (rn === 'ProfileScreen') {
              logFirebaseEvent('Profile_Screen');
              return focused ? <ProfileSelectedSVG /> : <ProfileSVG />;
            }
          },

          tabBarActiveTintColor: Colors.blue,
          tabBarLabelStyle: {
            paddingBottom: hp(1.5),
            fontSize: hp(1.5),
            fontFamily: 'Satoshi-Bold',
          },
          tabBarShowLabel: true,
          tabBarStyle: {
            height: hp(8.58),
            paddingVertical: hp(1.4),
            // backgroundColor: Colors.bottomTabBackground,
            borderColor: '#FFFFFF',
            elevation: 4,
          },
        })}
      >
        <Tab.Screen
          name={'HomeScreen'}
          component={HomeScreen}
          options={{
            tabBarLabel: 'Home', // Custom name for Home tab
            tabBarAccessibilityLabel: 'Home', // Custom name for Home tab accessibility label
          }}
        />

        <Tab.Screen
          name={'SavedScreen'}
          component={SavedScreen}
          options={{
            tabBarLabel: 'Saved', // Custom name for Home tab
            tabBarAccessibilityLabel: 'Saved', // Custom name for Home tab accessibility label
          }}
        />

        <Tab.Screen
          name={'AppliesScreen'}
          component={AppliesScreen}
          options={{
            tabBarLabel: 'Applies', // Custom name for Home tab
            tabBarAccessibilityLabel: 'Applies', // Custom name for Home tab accessibility label
          }}
        />

        <Tab.Screen
          name={'InboxScreen'}
          component={InboxScreen}
          options={{
            tabBarLabel: 'Inbox', // Custom name for Home tab
            tabBarAccessibilityLabel: 'Inbox', // Custom name for Home tab accessibility label
          }}
        />

        <Tab.Screen
          name={'ProfileScreen'}
          component={ProfileScreen}
          options={{
            tabBarLabel: 'Profile', // Custom name for Home tab
            tabBarAccessibilityLabel: 'Profile', // Custom name for Home tab accessibility label
          }}
        />
      </Tab.Navigator>
    </>
  );
}
