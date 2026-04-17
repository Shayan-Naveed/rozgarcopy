import React, {useContext, useEffect} from 'react';
import {ImageBackground} from 'react-native';
import {AppImages} from '../utils/AppImages';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {SplashScreenProps} from '../@types/NavigationTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {userContextType} from '../@types/ContextTypes';
import UserContext from '../utils/UserContext';
import Toast from 'react-native-simple-toast';
import {IuserInfo} from '../@types/CommonTypes';
import {ProfileInterface} from './interface/ProfileInterface';
import {axiosGet} from '../utils/FetchApi';
import ApiNames from '../constants/ApiNames';
import Lottie from 'lottie-react-native';

const SplashScreen = (props: SplashScreenProps) => {
  const userContext = useContext<userContextType>(UserContext);
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      test();
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {}, []);

  const test = async () => {
    const userid = await AsyncStorage.getItem('user_id');
    const msisdn = await AsyncStorage.getItem('msisdn');
    const sessionId = await AsyncStorage.getItem('sessionId');
    console.warn(userid);
    if (userid && msisdn && sessionId) {
      global.sessionId = sessionId;
      apiCallForProfileData();
      userContext.updateScreenState(2);
    } else {
      removeUserData();
      // userContext.updateScreenState(1);
    }
  };
  const removeUserData = async () => {
    try {
      global.sessionId = '';
      await AsyncStorage.removeItem('sessionId');
      await AsyncStorage.removeItem('user_id');
      await AsyncStorage.removeItem('msisdn');
      userContext.updateScreenState(1);
    } catch (error) {}
  };

  const apiCallForProfileData = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      const result = await axiosGet<ProfileInterface>(
        ApiNames.profileData + '?user_id=' + userId,
      );
      const status = result.status;

      if (status === 200) {
        userContext.updateUserInfo(result.results as IuserInfo);
      }
    } catch (error) {
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  return (
    // <ImageBackground
    //   style={{
    //     flex: 1,
    //     backgroundColor: '#FFFFFF',
    //     alignItems: 'center',
    //     alignContent: 'center',
    //     justifyContent: 'center',
    //   }}>
    <ImageBackground
      source={AppImages.splash_background}
      resizeMode="stretch"
      style={{
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      {/* <FastImage
        source={AppImages.splash}
        resizeMode="contain"
        style={{
          height: hp(26.67),
          width: hp(23.81),
          borderRadius: 50,
        }}
      /> */}
      <Lottie
        source={require('../assets/animation/splash_loader.json')}
        autoPlay
        style={{height: hp(29.6), width: '55%'}}
      />
    </ImageBackground>
  );
};

export default SplashScreen;
