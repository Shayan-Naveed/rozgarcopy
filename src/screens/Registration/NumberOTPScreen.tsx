import React, { useEffect, useState } from 'react';
import { Platform, Linking } from 'react-native';
import { NumberOTPScreenProps } from '../../@types/NavigationTypes';
import NumberOTP from '../../components/registration/NumberOTP';
import { axiosGet } from '../../utils/FetchApi';
import ApiNames from '../../constants/ApiNames';
import Loading from '../../components/FullScreenLoader';
import Toast from 'react-native-simple-toast';
import {
  CheckOperatorInterface,
  CheckUserInterface,
  HeaderEnrichmentInterface,
} from './RegistrationInterface';
import CustomModal from '../../dialognsheet/CustomModal';
import { AppImages } from '../../utils/AppImages';
import { logFirebaseEvent } from '../../utils/FirebaseEvents';

const numInputs = 4;

const NumberOTPScreen = (props: NumberOTPScreenProps) => {
  let subPackage: string;

  const [currComponent, setCurrComponent] = useState('number');
  const [numberOrOtp, setNumberOrOtp] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogSubTitle, setDialogSubTitle] = useState('');

  useEffect(() => {
    apiCallHE();
    //  getHashStrrng();
  }, []);

  // const getHashStrrng = async () => {
  //   try {
  //     let hash = await getHash();
  //     console.warn('hash', hash);
  //     setInputText(hash[0]);
  //   } catch (e) {}
  // };

  const handleInputChange = (text: string) => {
    const digitPattern = /^[0-9]*$/;

    if (digitPattern.test(text)) {
      if (!text.startsWith('0')) {
        setInputText(text);
      }
    }
  };

  const apiCallSendOTP = async () => {
    try {
      const platform = Platform.OS;
      setIsLoading(true);
      const result = await axiosGet<CheckUserInterface>(
        ApiNames.sendOtp + '?msisdn=' + inputText + '&os=' + platform,
      );
      console.log('Send otp resp::::', result);
      const status = result.status;

      setIsLoading(false);

      if (status === 200) {
        logFirebaseEvent('Send_Otp');
        props.navigation.navigate('OtpScreen', {
          subPackage: subPackage,
          number: inputText,
          uuid: result.results.uuid,
        });
      } else {
        Toast.show('Something went wrong! ', Toast.LONG);
      }
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallCheckUser = async () => {
    try {
      setIsLoading(true);
      const result = await axiosGet<CheckUserInterface>(
        ApiNames.checkUser + '?msisdn=' + inputText,
      );
      console.log('Check user resp::::', result);
      const status = result.status;

      setIsLoading(false);

      if (status === 200) {
        let desc = result.results.desc;
        // console.log('mssdnid hereeeeeeeeeeeeeeeeeeeeeeee', desc);
        if (
          desc.toLocaleLowerCase() === 'active' ||
          desc.toLocaleLowerCase() === 'Subscription Still in process.'
        ) {
          console.log('number is active and send otp called');
          apiCallSendOTP();
        } else {
          // apiCallSubscription();
          Toast.show('Check User Inactive. Navigate to Webview', Toast.LONG);
          props.navigation.navigate('JazzCashPaymentScreen', {
            msisdn: inputText,
          });
          return;
        }

        // // logFirebaseEvent('Send_Otp');
        // props.navigation.navigate('OtpScreen', {
        //   subPackage: subPackage,
        //   number: inputText,
        //   uuid: result.results.uuid,
        // });
      } else {
        Toast.show('Something went wrong! ', Toast.LONG);
      }
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallCheckOperator = async () => {
    try {
      setIsLoading(true);
      const result = await axiosGet<CheckOperatorInterface>(
        ApiNames.checkOperator + '?msisdn=' + inputText,
      );
      const status = result.status;

      if (status === 200) {
        // setIsLoading(false);
        let operator = result.results.operator;

        if (operator.toLocaleLowerCase() === 'other') {
          logFirebaseEvent('Other_Network_User');
          setIsLoading(false);
          setDialogTitle('Operator');
          setDialogSubTitle('Service is only available for Jazz users');

          setIsVisible(true);
        } else {
          logFirebaseEvent('Jazz_User');
          subPackage = result.results.package;

          apiCallCheckUser();
        }
        // setIsLoading(false);
      } else {
        Toast.show('Something went wrong! ', Toast.LONG);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallHE = async () => {
    try {
      const platform = Platform.OS;
      setIsLoading(true);
      const result = await axiosGet<HeaderEnrichmentInterface>(
        ApiNames.headerEnrichment + '?os=' + platform,
      );
      const status = result.status;

      setIsLoading(false);
      if (status === 200) {
        setInputText(result.results.msisdn.toString().slice(-10));
        logFirebaseEvent('Mobile_Data_User');
      } else {
        logFirebaseEvent('Wifi_User');
      }
    } catch (error) {
      setIsLoading(false);
      logFirebaseEvent('Wifi_User');
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const onSendOtp = () => {
    apiCallCheckOperator();
  };

  const onClose = () => {
    // onNextViewHandle('otp');
    setIsVisible(false);
  };

  const onPrivacyPolicy = () => {
    Linking.openURL('https://jazzjobup.com.pk/privacy-policy');
  };

  const onUserAgreement = () => {
    Linking.openURL('https://jazzjobup.com.pk/terms');
  };

  return (
    <>
      <CustomModal
        buttonText="Okay"
        isVisible={isVisible}
        title={dialogTitle}
        imageUrl={AppImages.job1}
        onClose={onClose}
        subtitle={dialogSubTitle}
      />
      <Loading isLoading={isLoading} />
      <NumberOTP
        currComponent={currComponent}
        numberOrOtp={numberOrOtp}
        handleTextInput={handleInputChange}
        inputText={inputText}
        onSendOtp={onSendOtp}
        onPrivacyPolicy={onPrivacyPolicy}
        onUserAgreement={onUserAgreement}
      />
    </>
  );
};

export default NumberOTPScreen;
