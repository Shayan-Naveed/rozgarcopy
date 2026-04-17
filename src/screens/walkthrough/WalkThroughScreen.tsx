import React, { useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-simple-toast';
import { axiosGet, axiosPost } from '../../utils/FetchApi';
import ApiNames from '../../constants/ApiNames';
import NetInfo from '@react-native-community/netinfo';
import UserContext from '../../utils/UserContext';
import WalkThrough from '../../components/WalkThrough';
import { userContextType } from '../../@types/ContextTypes';
import axios, { AxiosError, AxiosResponse } from 'axios';
import { AuthToken, GenerateToken } from './WalkThoughInterface';
import { WalkThroughScreenProps } from '../../@types/NavigationTypes';
import CustomModal from '../../dialognsheet/CustomModal';
import { AppImages } from '../../utils/AppImages';
import { baseUrl_Production, password, userName } from '../../utils/Config';
import { initializeAppsflyer } from '../../utils/AppFlyer';
import NoInternetFound from '../../components/common/NoInternetFound';
import { widthPercentageToDP } from 'react-native-responsive-screen';
let apiFailCount = 0;

const WalkThroughScreen = (props: WalkThroughScreenProps) => {
  const userContextx = useContext<userContextType>(UserContext);
  const [isLoading, setIsLoading] = useState<any>(true);
  useEffect(() => {
    initializeAppsflyer();
  }, []);

  useEffect(() => {
    NetInfo.addEventListener(state => {
      userContextx.updateIsInternetConnected(state.isConnected);
    });

    global.sessionId = '';

    if (userContextx.isInternetConnected) {
      handleInitialiZation();
    }
    return () => {
      apiFailCount = 0;
    };
  }, [userContextx.isInternetConnected]);
  const handleInitialiZation = async () => {
    try {
      const token = await AsyncStorage.getItem('AuthToken');
      if (token) {
        global.authToken = token;
        authenticateToken();
      } else {
        initializeToken();
      }
    } catch (error) {}
  };

  const authenticateToken = async (): Promise<void> => {
    try {
      const response: AxiosResponse<AuthToken> = await axios.get(
        `${baseUrl_Production}${ApiNames.authToken}`,

        {
          headers: {
            Authorization: `Bearer ${global.authToken}`,
          },
        },
      );
      const jsonResponse: AuthToken = response.data;
      if (jsonResponse.status === 200) {
        const msisdn = await AsyncStorage.getItem('msisdn');
        const sessionId = await AsyncStorage.getItem('sessionId');
        if (msisdn && sessionId) {
          global.sessionId = sessionId;
          verifySession(msisdn);
        } else {
          removeUserData();
        }
      } else {
        initializeToken();
      }
    } catch (error) {
      console.log('error', error);
      initializeToken();
    }
  };

  const initializeToken = async () => {
    try {
      const formData = new FormData();
      formData.append('username', userName);
      formData.append('password', password);
      (global as any).authToken = null;
      console.log(formData);
      const result: AxiosResponse<GenerateToken> = await axios.post(
        `${baseUrl_Production}${ApiNames.generateToken}`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } },
      );
      const status: number = result.status;
      console.log('response of initalization token :::', result);
      if (status === 200) {
        AsyncStorage.setItem('AuthToken', result.data.access_token);
        global.authToken = result.data.access_token;
        removeUserData();
      } else {
        setIsLoading(false);
        Toast.show('Something went wrong. Please try again.', Toast.LONG);
      }
    } catch (error) {
      if (apiFailCount === 3) {
        if (error instanceof AxiosError) {
          // If it's an instance of AxiosError, you can access its properties
          if (error.response) {
            console.error('Server Error:', error.response.data);
            console.error('Status Code:', error.response.status);
            Toast.show('Server error. Please try again later.', Toast.LONG);
          } else if (error.request) {
            console.error('Network Error:', error.request);
            Toast.show(
              'Network error. Please check your internet connection.',
              Toast.LONG,
            );
          } else {
            console.error('Error:', error.message);
            Toast.show('Something went wrong. Please try again.', Toast.LONG);
          }
        } else {
          console.error('Unknown error:', error);
          Toast.show(
            'An unknown error occurred. Please try again.',
            Toast.LONG,
          );
        }
        setIsLoading(false);
      } else {
        apiFailCount += 1;
        initializeToken();
      }
    }
  };

  const verifySession = async (msisdn: string) => {
    try {
      const response: any = await axiosGet(
        ApiNames.checkSession + '?msisdn=' + msisdn,
      );

      console.log('resposne of session ++++++::::+++++', response);

      if (response.status === 200) {
        props.navigation.navigate('SplashScreen');
      } else if (response.status === 401) {
        removeUserData();
      } else {
        setIsLoading(false);
        props.navigation.navigate('SplashScreen');
      }
    } catch (error: any) {
      const status = error.response ? error.response.status : null;
      if (status === 401) {
        removeUserData();
      } else {
        setIsLoading(false);
        props.navigation.navigate('SplashScreen');
      }

      console.log('Error arises on verfiying session id ', error);
    }
  };

  const removeUserData = async () => {
    try {
      global.sessionId = '';
      await AsyncStorage.removeItem('sessionId');
      await AsyncStorage.removeItem('user_id');
      await AsyncStorage.removeItem('msisdn');
      setIsLoading(false);
      props.navigation.navigate('SplashScreen');
      // userContextx.updateScreenState(1);
    } catch (error) {}
  };

  const onRetry = () => {};

  return userContextx.isInternetConnected ? (
    <WalkThrough isLoading={isLoading} />
  ) : (
    <>
      {/* <NoInternetFound
      height={widthPercentageToDP(90)}
      width={widthPercentageToDP(70)}
    /> */}
      <CustomModal
        imageUrl={AppImages.no_internet}
        buttonText="Try Again"
        isVisible={true}
        title="No Internet Connection!"
        subtitle="Please check your internet connection"
        onClose={onRetry}
      />
    </>
  );
};

export default WalkThroughScreen;
