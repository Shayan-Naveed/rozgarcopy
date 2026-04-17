import React, {
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from 'react';
import { TextInput, BackHandler, Platform, Linking } from 'react-native';
import { OtpScreenProps } from '../../@types/NavigationTypes';
import { axiosGet } from '../../utils/FetchApi';
import ApiNames from '../../constants/ApiNames';
import { userContextType } from '../../@types/ContextTypes';
import UserContext from '../../utils/UserContext';
import Loading from '../../components/FullScreenLoader';
import Toast from 'react-native-simple-toast';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CheckUserInterface } from './RegistrationInterface';
import OtpComponent from '../../components/registration/OtpComponent';
import { logFirebaseEvent } from '../../utils/FirebaseEvents';
import DeviceInfo from 'react-native-device-info';
import { removeListener, startOtpListener } from 'react-native-otp-verify';

const numInputs = 4;

const OtpScreen = (props: OtpScreenProps) => {
  const [formatedOTPString, setFormatedOTPString] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [uuid, setUuid] = useState(props.route?.params?.uuid);
  const userContext = useContext<userContextType>(UserContext);

  const formatTime = (time: number): string => {
    const minutes = Math.floor(time / 60);
    const remainingSeconds = time % 60;
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = remainingSeconds.toString().padStart(2, '0');
    return `${formattedMinutes}:${formattedSeconds}`;
  };
  const getSourceInfo = async (): Promise<string> => {
    let deviceId = await DeviceInfo.getUniqueId();
    let deviceName = await DeviceInfo.getDeviceName();
    let deviceModal = DeviceInfo.getModel();
    let deviceManufacture = DeviceInfo.getBrand();
    let deviceOs = DeviceInfo.getSystemName();
    let deviceOsVersion = DeviceInfo.getSystemVersion();
    let deviceType = DeviceInfo.getDeviceType();
    let appVersionName = DeviceInfo.getVersion();
    let appVersionCode = DeviceInfo.getBuildNumber();
    let ipAddress = await DeviceInfo.getIpAddress();
    let carrier = await DeviceInfo.getCarrier();

    return `${deviceId},${deviceName},${deviceModal},${deviceManufacture},${deviceOs},${deviceOsVersion},${deviceType},${appVersionName},${appVersionCode},${ipAddress},${carrier}`;
  };

  useFocusEffect(
    useCallback(() => {
      setSeconds(30);
    }, []),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds >= 0) {
        setSeconds(prevSeconds => prevSeconds - 1);
        setFormatedOTPString(formatTime(seconds));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds]);

  useEffect(() => {
    const handleBackButton = () => {
      props.navigation.goBack();
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackButton,
    );
    return () => {
      backHandler.remove();
      // BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
    };
  }, []);
  useEffect(() => {
    otpListener();
    return () => {
      removeListener();
    };
  });

  const otpListener = async () => {
    try {
      startOtpListener((sms: string) => {
        if (sms) {
          extractOTP(sms);
          removeListener();
        }
      });
    } catch (error) {
      console.error('Error in OTP Listener:', error);
    }
  };

  const extractOTP = (text: any) => {
    let newtext = text.toLowerCase();
    if (newtext.includes(' pin ')) {
      let startIndex = newtext.lastIndexOf(' is');
      startIndex += 4;
      let endIndex = startIndex + 4;
      let otp = newtext.substring(startIndex, endIndex);
      if (otp.length === 4) {
        let splitOtp = otp.split('');
        setOtpValues(splitOtp);
      }
    }
  };

  const [otpValues, setOtpValues] = useState<string[]>(
    Array(numInputs).fill(''),
  );
  const otpInputs = useRef<TextInput[]>(Array(numInputs).fill(null));
  const handleOtpVerification = (otp: string) => {};
  const handleOtpChange = (index: number, value: string) => {
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);
    // Automatically move focus to the next input box, if available
    if (index < numInputs - 1 && value) {
      otpInputs.current[index + 1]?.focus();
    }
  };
  const apiCallResendOTP = async () => {
    const number = props.route.params.number;

    try {
      const platform = Platform.OS;
      setIsLoading(true);
      const result = await axiosGet<CheckUserInterface>(
        ApiNames.sendOtp + '?msisdn=' + number + '&os=' + platform,
      );
      const status = result.status;

      setIsLoading(false);
      if (status === 200) {
        setOtpValues([]);
        removeListener();
        otpListener();
        console.log('otp::: ' + result.results.desc);
        setSeconds(30);
        setUuid(result.results?.uuid);

        // props.navigation.navigate('OtpScreen');
      } else {
        setUuid('');
        Toast.show('Something went wrong! ', Toast.LONG);
      }
    } catch (error) {
      setUuid('');
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallSubscription = async () => {
    // const number = await AsyncStorage.getItem('number');

    try {
      const number = props.route.params.number;
      setIsLoading(true);
      const result = await axiosGet<CheckUserInterface>(
        ApiNames.subscribe +
          '?msisdn=' +
          number +
          '&otp=' +
          otpValues.join('') +
          '&subPackage=' +
          props.route.params.subPackage +
          '&uuid=' +
          uuid +
          '&sourceInfo=' +
          (await getSourceInfo()),
      );
      const status = result.status;
      console.log('repsonse of subscribe:::', result);
      if (status === 200) {
        if (result.results.code === '0' || result.results.code === '-1') {
          await AsyncStorage.setItem('msisdn', number!!);
          await AsyncStorage.setItem(
            'user_id',
            result.results.user_id.toString(),
          );
          // saving session Id
          console.log(
            'Session id ::::::::++++++++++',
            result.results.session_id,
          );
          const sessionId = result.results.session_id;
          await AsyncStorage.setItem('sessionId', sessionId);
          globalThis.sessionId = sessionId;
          //
          logFirebaseEvent('User_Subscribed');

          userContext.updateScreenState(2);
        } else if (result?.results?.code == '1') {
          logFirebaseEvent('Otp_Failed');
          if (props.route.params.number === '3000466611') {
            apiCallChecKUser();
          } else {
            Toast.show('Invalid OTP Entered ', Toast.LONG);
          }
          // status----> {"error": false, "message": "Verify OTP ", "results": {"desc": "Invalid", "result": 1}, "returnCode": 200, "status": 200}
        } else {
          Toast.show(
            'User is unable to subscribe! please try again later.',
            Toast.LONG,
          );
        }
        setIsLoading(false);
      } else if (result.status === 204) {
        if (result.message === 'Subscribe ') {
          await AsyncStorage.setItem('msisdn', number!!);
          await AsyncStorage.setItem(
            'user_id',
            result.results.user_id.toString(),
          );
          userContext.updateScreenState(3);
        }
      } else {
        Toast.show('Something went wrong! ', Toast.LONG);
        setIsLoading(false);
      }
    } catch (error) {
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallLogin = async () => {
    try {
      const result = await axiosGet<CheckUserInterface>(
        ApiNames.login +
          '?msisdn=' +
          props.route.params.number +
          '&otp=' +
          otpValues.join(''),
      );
      const status = result.status;
      console.log('repsonse of login:::', result);

      if (status === 200 && result?.results?.result == '0') {
        logFirebaseEvent('Otp_Verified');
        await AsyncStorage.setItem('msisdn', props.route.params.number);
        await AsyncStorage.setItem(
          'user_id',
          result.results.user_id.toString(),
        );
        console.log('Session id ::::::::++++++++++', result.results.session_id);
        const sessionId = result.results.session_id;

        await AsyncStorage.setItem('sessionId', sessionId);
        globalThis.sessionId = sessionId;
        userContext.updateScreenState(2);
        logFirebaseEvent('User_Already_Subscribed');
      } else if (result.status === 200 && result?.results?.code == '1') {
        logFirebaseEvent('Otp_Failed');
        if (props.route.params.number === '3000466611') {
          apiCallChecKUser();
        } else {
          Toast.show('Invalid OTP Entered ', Toast.LONG);
        }
        // status----> {"error": false, "message": "Verify OTP ", "results": {"desc": "Invalid", "result": 1}, "returnCode": 200, "status": 200}
      } else {
        Toast.show(
          'Something went wronjhvhjhjg. Please try again.',
          Toast.LONG,
        );
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallChecKUser = async () => {
    try {
      setIsLoading(true);

      const result = await axiosGet<CheckUserInterface>(
        ApiNames.checkUser + '?msisdn=' + props.route.params.number,
      );
      const status = result.status;
      if (status === 200) {
        let desc = result.results.desc;
        // console.log('mssdnid hereeeeeeeeeeeeeeeeeeeeeeee', desc);
        if (
          desc.toLocaleLowerCase() === 'active' ||
          desc.toLocaleLowerCase() === 'Subscription Still in process.'
        ) {
          apiCallLogin();
        } else {
          apiCallSubscription();
        }
        // setIsLoading(false);
      } else {
        Toast.show('Something went wrong. Please try again.', Toast.LONG);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const handleResetOTP = () => {
    if (formatedOTPString === '00:00') {
      apiCallResendOTP();
    }
  };

  const onVerifyOtp = () => {
    // apiCallVerifyOTP();
    // apiCallChecKUser();
    apiCallLogin();
  };

  const onPrivacyPolicy = () => {
    Linking.openURL('https://jazzjobup.com.pk/privacy-policy');
  };

  const onUserAgreement = () => {
    Linking.openURL('https://jazzjobup.com.pk/terms');
  };

  return (
    <>
      <Loading isLoading={isLoading} />
      <OtpComponent
        otpValues={otpValues}
        otpInputs={otpInputs}
        numInputs={numInputs}
        handleOtpChange={handleOtpChange}
        handleOtpVerification={handleOtpVerification}
        formatedOTPString={formatedOTPString}
        handleResetOTP={handleResetOTP}
        onVerifyOtp={onVerifyOtp}
        onPrivacyPolicy={onPrivacyPolicy}
        onUserAgreement={onUserAgreement}
      />
    </>
  );
};

export default OtpScreen;
