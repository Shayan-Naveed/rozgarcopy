import {
  SafeAreaProvider,
  // initialWindowMetrics,
} from 'react-native-safe-area-context';
import UserContext from '../utils/UserContext';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WalkThroughScreen from '../screens/walkthrough/WalkThroughScreen';
// import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import { useCallback, useState } from 'react';
// import BottomNav from './BottomNav';
import RegistrationNav from './RegistrationNav';
import { IuserInfo } from '../@types/CommonTypes';
import { JobInterestInterface } from '../screens/Registration/RegistrationInterface';
import SplashScreen from '../screens/SplashScreen';
import {
  RegistrationStackParams,
  WalkThroughParams,
} from '../@types/NavigationTypes';
import MainNav from './MainNav';
import GettingStartedScreen from '../screens/Registration/GettingStartedScreen';
import { Result } from '../screens/interface/JobInterface';
import InterestsScreen from '../screens/Registration/InterestsScreen';
import BasicInfoScreen from '../screens/Registration/BasicInfoScreen';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const WalkthroughStack = createNativeStackNavigator<WalkThroughParams>();
const Stack = createNativeStackNavigator<RegistrationStackParams>();
// const LoginStack = createNativeStackNavigator();

const WalkthroughNavigation = () => {
  return (
    <WalkthroughStack.Navigator
      screenOptions={{ headerShown: false, gestureEnabled: false }}
    >
      <WalkthroughStack.Screen
        name="WalkThroughScreen"
        component={WalkThroughScreen}
      />
      <WalkthroughStack.Screen name="SplashScreen" component={SplashScreen} />
      <WalkthroughStack.Screen
        name="GettingStartedScreen"
        component={GettingStartedScreen}
      />
    </WalkthroughStack.Navigator>
  );
};

const BasicInfoNav = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, gestureEnabled: false }}
    >
      <Stack.Screen name="BasicInfoScreen" component={BasicInfoScreen} />
      <Stack.Screen name="InterestsScreen" component={InterestsScreen} />
    </Stack.Navigator>
  );
};

function Routes() {
  const [screenState, setScreenState] = useState(0);
  const [isInternetConnected, setIsInternetConnected] = useState<
    boolean | null
  >(true);
  const [isIntereestChange, setIsIntereestChange] = useState<boolean | null>(
    true,
  );
  const [jobInterest, setIsJobInterest] = useState<JobInterestInterface | null>(
    null,
  );
  const [userInfo, setUserInfo] = useState<IuserInfo>({
    id: 0,
    name: '',
    email: '',
    msisdn: 0,
    dob: '',
    address: '',
    martial_status: '',
    gender: '',
    picture: '',
    channel: null,
    email_verified: false,
  });

  const [savedJobs, setSavedJobs] = useState<Result[]>([]);
  const [appliedJob, setAppliedJob] = useState<Result[]>([]);
  const [isEnabledNotification, setIsEnabledNotification] = useState(false);
  const updateScreenState = (val: number) => {
    setScreenState(val);
  };

  //Updaters
  const updateIsInternetConnected = useCallback(
    (_isInternetConnected: boolean | null) => {
      setIsInternetConnected(_isInternetConnected);
    },
    [],
  );

  const updateIsInterestChanged = useCallback(
    (_isIntereestChange: boolean | null) => {
      setIsIntereestChange(_isIntereestChange);
    },
    [],
  );
  const updateJobInterests = useCallback(
    (_jobInterests: JobInterestInterface | null) => {
      setIsJobInterest(_jobInterests);
    },
    [],
  );
  const updateIsEnabledNotification = useCallback((_isEnabled: boolean) => {
    setIsEnabledNotification(_isEnabled);
  }, []);
  const updateUserInfo = useCallback((_userInfo: IuserInfo) => {
    setUserInfo(_userInfo);
  }, []);

  const updateSavedJobs = useCallback((_savedJobs: Result[]) => {
    setSavedJobs(_savedJobs);
  }, []);

  const updateAppliedJobs = useCallback((_appliedJob: Result[]) => {
    setAppliedJob(_appliedJob);
  }, []);

  return (
    <UserContext.Provider
      value={{
        screenState,
        isInternetConnected,
        userInfo,
        jobInterest,
        isEnabledNotification,
        isIntereestChange,
        savedJobs,
        appliedJob,
        updateAppliedJobs,
        updateScreenState,
        updateIsInternetConnected,
        updateUserInfo,
        updateSavedJobs,
        updateJobInterests,
        updateIsEnabledNotification,
        updateIsInterestChanged,
      }}
    >
      <GestureHandlerRootView>
        <SafeAreaProvider>
          <NavigationContainer>
            {screenState === 0 ? (
              <WalkthroughNavigation />
            ) : screenState === 1 ? (
              <RegistrationNav />
            ) : screenState === 2 ? (
              <BasicInfoNav />
            ) : screenState === 3 ? (
              <>
                <MainNav />
              </>
            ) : (
              <WalkthroughNavigation />
            )}
          </NavigationContainer>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </UserContext.Provider>
  );
}

export default Routes;
