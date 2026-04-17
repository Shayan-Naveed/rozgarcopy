import React, {useCallback, useContext, useState} from 'react';
import {View, Text} from 'react-native';
import {SettingScreenProps} from '../@types/NavigationTypes';
import SettingComponent from '../components/main/SettingComponent';
import MainHeader from '../components/header/MainHeader';
import CustomModal from '../dialognsheet/CustomModal';
import {AppImages} from '../utils/AppImages';
import {userContextType} from '../@types/ContextTypes';
import UserContext from '../utils/UserContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import Loading from '../components/FullScreenLoader';
import {axiosGet} from '../utils/FetchApi';
import {RemoveImageInterface} from './interface/ProfileInterface';
import ApiNames from '../constants/ApiNames';
import {AxiosError} from 'axios';
import Toast from 'react-native-simple-toast';
import {logFirebaseEvent} from '../utils/FirebaseEvents';

const SettingScreen = (props: SettingScreenProps) => {
  const [isUnSub, setIsUnSub] = useState(false);
  const [inputTextUnsub, setInputTextUnsub] = useState('');
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const [isDialogVisible2, setIsDialogVisible2] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const userContext = useContext<userContextType>(UserContext);
  const [isLoading, setIsLoading] = useState(false);

  const apiCallUnsub = async () => {
    try {
      const msisdn = await AsyncStorage.getItem('msisdn');
      setIsLoading(true);
      const result = await axiosGet<RemoveImageInterface>(
        ApiNames.unsub + '?msisdn=' + msisdn,
      );
      const status = result.status;

      if (status === 200) {
        logFirebaseEvent('User_Unsubscribed');
        global.sessionId = '';
        await AsyncStorage.removeItem('sessionId');
        await AsyncStorage.removeItem('user_id');
        await AsyncStorage.removeItem('msisdn');
        userContext.updateAppliedJobs([]);
        userContext.updateSavedJobs([]);
        userContext.updateScreenState(1);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const toggleSwitch = async (isEnabled: boolean) => {
    userContext.updateIsEnabledNotification(isEnabled);
    if (isEnabled) {
      await AsyncStorage.setItem('is_notification', '1');
    } else {
      await AsyncStorage.setItem('is_notification', '0');
    }
  };

  const updateNotification = async () => {
    const noti = await AsyncStorage.getItem('is_notification');
    if (noti === '0') {
      userContext.updateIsEnabledNotification(false);
    } else {
      userContext.updateIsEnabledNotification(true);
    }
  };

  useFocusEffect(
    useCallback(() => {
      updateNotification();
      // apiCallForCompanydetails();
    }, []),
  );

  const onInterest = () => {
    //todo: go to interest
    props.navigation.navigate('InterestScreenSettings');
  };

  const onBackArrow = () => {
    if (isUnSub === true) {
      setIsUnSub(false);
    } else {
      props.navigation.goBack();
    }
  };

  const onUnsub = () => {
    // setIsUnSub(true)
    setIsDialogVisible2(true);
  };

  const onUnsubBtn = () => {
    setIsDialogVisible2(true);
  };

  const handleTextInputUnsub = (input: string) => {};

  const onClose = () => {
    setIsDialogVisible(false);
  };

  const onUnsubscribe = () => {
    setIsDialogVisible2(false);
  };

  const onConfirm = () => {
    setIsDialogVisible2(false);
    apiCallUnsub();
  };

  return (
    <>
      <Loading isLoading={isLoading} />

      <CustomModal
        onClose={onClose}
        isVisible={isDialogVisible}
        title={isUnSub === true ? 'Unsubscribe' : 'Logout'}
        imageUrl={isUnSub === true ? AppImages.unsub : AppImages.logout}
        subtitle={
          isUnSub === true
            ? 'Are you sure you want to Unsubscribe?'
            : 'Are you sure you want to Logout?'
        }
        buttonText={isUnSub === true ? 'Cancel' : 'Cancel'}
        buttonText2={isUnSub === true ? 'Unsubscribe' : 'Logout'}
        isYesOrNo={true}
      />

      <CustomModal
        onClose={onUnsubscribe}
        isVisible={isDialogVisible2}
        title={'Delete My Account'}
        imageUrl={AppImages.unSub}
        subtitle={'Are you sure you want to delete your account?'}
        buttonText={'Cancel'}
        buttonText2={'Confirm'}
        isYesOrNo={true}
        onYes={onConfirm}
      />
      <MainHeader
        title={isUnSub === false ? 'Settings' : 'Unsubcribe'}
        statusBarColor="transparent"
        handHeaderIconClick={onBackArrow}
      />
      <SettingComponent
        onInterest={onInterest}
        isUnsub={isUnSub}
        onUnsub={onUnsub}
        handleTextInputUnsub={handleTextInputUnsub}
        inputTextUnsub={inputTextUnsub}
        onUnsubBtn={onUnsubBtn}
        isEnabled={userContext.isEnabledNotification}
        setIsEnabled={toggleSwitch}
      />
    </>
  );
};

export default SettingScreen;
