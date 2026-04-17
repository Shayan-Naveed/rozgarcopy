import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import EmailOtpVerify from '../components/main/EmailOtpVerify';
import MainHeader from '../components/header/MainHeader';
import {EmailOtpVerifyScreenProps} from '../@types/NavigationTypes';
import {useFocusEffect} from '@react-navigation/native';
import {BackHandler, TextInput} from 'react-native';
import {Source} from 'react-native-fast-image';
import {AppImages} from '../utils/AppImages';
import CustomModal from '../dialognsheet/CustomModal';
import UserContext from '../utils/UserContext';
import {userContextType} from '../@types/ContextTypes';
import Loading from '../components/FullScreenLoader';
import ApiNames from '../constants/ApiNames';
import {axiosGet, axiosPost} from '../utils/FetchApi';
import Toast from 'react-native-simple-toast';
import {
  CheckUserEmail,
  CheckUserInterface,
} from './Registration/RegistrationInterface';
import {logFirebaseEvent} from '../utils/FirebaseEvents';
import {removeListener, startOtpListener} from 'react-native-otp-verify';

//import UserContext from '../utils/UserContext';
const numInputs = 6;
const EmailOtpVerifyScreen = (props: EmailOtpVerifyScreenProps) => {
  const [otpValues, setOtpValues] = useState<string[]>(
    Array(numInputs).fill(''),
  );
  const userContext = useContext<userContextType>(UserContext);
  const [formatedOTPString, setFormatedOTPString] = useState('');
  const [seconds, setSeconds] = useState(0);
  const otpInputs = useRef<TextInput[]>(Array(numInputs).fill(null));
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogSubTitle, setDialogSubTitle] = useState('');
  const [dialogbtn1Text, setDialogbtn1Text] = useState('');
  const [dialogbtn2Text, setDialogbtn2Text] = useState('');
  const [dialogIsYesOrNo, setDialogIsYesOrNo] = useState(false);
  const [dialogImageUrl, setDialogImageUrl] = useState<Source>();
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    otpListener();
    return () => {
      removeListener();
    };
  });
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
    BackHandler.addEventListener('hardwareBackPress', handleBackButton);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
    };
  }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds >= 0) {
        setSeconds(prevSeconds => prevSeconds - 1);
        setFormatedOTPString(formatTime(seconds));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds]);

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

  const formatTime = (time: number): string => {
    const minutes = Math.floor(time / 60);
    const remainingSeconds = time % 60;
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = remainingSeconds.toString().padStart(2, '0');
    return `${formattedMinutes}:${formattedSeconds}`;
  };
  const handleOtpVerification = (otp: string) => {};

  const onBackIconPress = () => {
    props.navigation.goBack();
  };
  const onVerifyOtp = () => {
    // apiCallVerifyOTP();
  };
  const handleOtpChange = (index: number, value: string) => {
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);
    if (index < numInputs - 1 && value) {
      otpInputs.current[index + 1]?.focus();
    }
  };
  const onSubmitPressed = () => {
    apiVerifyOtp();
  };
  const onClose = () => {
    props.navigation.navigate('SidebarScreen', {isShowPopUp: true});
  };

  const handleResetOTP = () => {
    if (formatedOTPString === '00:00') {
      // apiCallResendOTP();
    }
  };
  const apiVerifyOtp = async () => {
    try {
      const formData = {
        user_id: userContext.userInfo.id,
        otp: otpValues.join(''),
      };
      setIsLoading(true);
      const result = await axiosPost<CheckUserEmail>(
        ApiNames.verifyEmailOtp,
        formData,
      );
      console.log('Result ->>>>>>>>>>>>>>>>>.', result);
      const status = result.status;
      setIsLoading(false);
      const msg = result.msg;
      if (result.status === 200) {
        logFirebaseEvent('Otp_Verified');
        userContext.userInfo.email_verified = true;
        props.navigation.navigate('SidebarScreen', {isShowPopUp: true});
      } else {
        logFirebaseEvent('Otp_Failed');
        Toast.show('Invalid OPT entered', Toast.LONG);
        // props.navigation.navigate('SidebarScreen', {isShowPopUp: true});
      }
    } catch (error) {
      console.log('Error on api cal =>>>>>>>>>>>>>>>>>>');
    }
  };
  const apiCallSendOTP = async () => {
    //console.log('ddddddddddddddd', userContext.userInfo.email);
    try {
      setIsLoading(true);
      const data = {
        user_id: userContext.userInfo.id,
      };

      const result = await axiosPost<CheckUserEmail>(
        ApiNames.sendEmailOtp,
        data,
      );

      console.log('ressssssssponse for emailotp', result);
      const status = result.status;
      //setIsLoading(false);
      if (status === 200) {
        logFirebaseEvent('Send_Otp_Email');
        setIsLoading(false);
        setSeconds(30);
      } else {
        Toast.show('Something went wrong! ', Toast.LONG);
      }
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };
  const onResendPressed = () => {
    if (formatedOTPString === '00:00') {
      apiCallSendOTP();
    }
  };

  return (
    <>
      <MainHeader
        title="Email Verification"
        handHeaderIconClick={onBackIconPress}
      />
      <EmailOtpVerify
        otpValues={otpValues}
        otpInputs={otpInputs}
        numInputs={numInputs}
        handleOtpChange={handleOtpChange}
        handleOtpVerification={handleOtpVerification}
        formatedOTPString={formatedOTPString}
        onVerifyOtp={onVerifyOtp}
        onSubmitPressed={onSubmitPressed}
        handleResetOTP={handleResetOTP}
        onResendPressed={onResendPressed}
      />
      <Loading isLoading={isLoading} />
      <CustomModal
        onClose={onClose}
        isVisible={isDialogVisible}
        title={dialogTitle}
        imageUrl={dialogImageUrl}
        subtitle={dialogSubTitle}
        buttonText={dialogbtn1Text}
        buttonText2={dialogbtn2Text}
        isYesOrNo={dialogIsYesOrNo}
      />
    </>
  );
};
export default EmailOtpVerifyScreen;
