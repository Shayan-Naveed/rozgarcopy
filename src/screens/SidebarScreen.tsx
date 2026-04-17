import React, {useCallback, useContext, useEffect, useState} from 'react';
import {View, Text, Share, Linking, BackHandler, Platform} from 'react-native';
import MainHeader, {SidebarProps} from '../components/header/MainHeader';
import SidebarComponent from '../components/main/other/SidebarComponent';
import {Colors} from '../utils/Colors';
import CustomModal from '../dialognsheet/CustomModal';
import {AppImages} from '../utils/AppImages';
import {userContextType} from '../@types/ContextTypes';
import UserContext from '../utils/UserContext';
import {SidebarScreenProps} from '../@types/NavigationTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import Toast from 'react-native-simple-toast';
import {baseUrl_Production} from '../utils/Config';
import {Source} from 'react-native-fast-image';
import {logFirebaseEvent} from '../utils/FirebaseEvents';
import DemoVideoPopup from '../components/common/DemoVideoPopup';
import ProfileScreen from './bottomscreens/ProfileScreen';
import {useRoute} from '@react-navigation/native';
import {cleanSingle} from 'react-native-image-crop-picker';
import Loading from '../components/FullScreenLoader';
import ApiNames from '../constants/ApiNames';
import {axiosGet, axiosPost} from '../utils/FetchApi';
import {CheckUserEmail} from './Registration/RegistrationInterface';
import {err} from 'react-native-svg/lib/typescript/xml';

const sidebar: SidebarProps = {
  imgUrl: '',
  name: 'Akmal Javed',
  email: 'akmal331@gmail.com',
};

const SidebarScreen = (props: SidebarScreenProps) => {
  const [isWatchNowModalVisible, setWatchNowModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const userContext = useContext<userContextType>(UserContext);
  const [profileImage, setProfileImage] = useState('');
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogSubTitle, setDialogSubTitle] = useState('');
  const [dialogbtn1Text, setDialogbtn1Text] = useState('');
  const [dialogbtn2Text, setDialogbtn2Text] = useState('');
  const [dialogIsYesOrNo, setDialogIsYesOrNo] = useState(false);
  const [dialogImageUrl, setDialogImageUrl] = useState<Source>();
  const [inputText, setInputText] = useState('');
  const route = useRoute();
  const {isShowPopUp} = route.params;
  const [modalVisible, setModalVisible] = useState(isShowPopUp);

  useFocusEffect(
    useCallback(() => {
      tempProfileImage();
    }, []),
  );

  useEffect(() => {
    if (isShowPopUp) {
      setModalVisible(true);
      setTimeout(() => {
        setModalVisible(false);
      }, 4000);
    }
  }, [isShowPopUp]);
  const closeModal = () => {
    setModalVisible(false);
  };

  const tempProfileImage = async () => {
    const imageUri = userContext.userInfo.picture;

    if (userContext.userInfo.picture) {
      const modifiedImageUri = imageUri.substring(1);
      setProfileImage(
        baseUrl_Production + modifiedImageUri + `?${new Date().getTime()}`,
      );
    }
  };

  const goBack = () => {
    props.navigation.goBack();
  };

  const onSetting = () => {
    props.navigation.navigate('SettingScreen');
  };

  const onYes = async () => {
    if (dialogbtn2Text === 'Watch Now') {
      setWatchNowModalVisible(true);
      setIsDialogVisible(false);
    } else if (dialogbtn2Text === 'Send Email') {
      setIsDialogVisible(false);
      apiCallSendOTP();
    } else {
      handleLogout();
    }
  };

  const onLogout = () => {
    setDialogImageUrl(AppImages.logout);
    setDialogTitle('Logout');
    setDialogSubTitle('Are you sure you want to logout?');
    setDialogIsYesOrNo(true);
    setDialogbtn1Text('Cancel');
    setDialogbtn2Text('Logout');
    setIsDialogVisible(true);
  };

  const onClose = () => {
    // if (dialogbtn2Text === 'Send Email') {
    // }
    // props.navigation.navigate('EmailOtpVerifyScreen');
    setIsDialogVisible(false);
    // apiCallSendOTP();
  };

  const onCloseVideoPopup = () => {
    setWatchNowModalVisible(false);
  };

  const onInterest = () => {
    //todo: go to interest
    props.navigation.navigate('InterestScreenSettings');
  };

  const onAddEmail = () => {
    props.navigation.navigate('ProfileScreen');
  };

  const onShareApp = () => {
    logFirebaseEvent('User_Share_App');
    Share.share({
      title: 'JobUp',
      message: `Hey, I recently stumbled upon this fantastic job-seeking app that could be a game-changer in our job search. 
      Download Link : \n ${'https://play.google.com/store/apps/details?id=com.jazzjobup.android'}`,
    });
  };

  const onHowitWorksPressed = () => {
    setWatchNowModalVisible(true);
  };

  const onVerifyEmail = () => {
    setDialogImageUrl(AppImages.verify_email);
    setDialogTitle('Email Verification');
    setDialogSubTitle(
      'To start receiving job alerts, please verify your email address.',
    );
    setDialogIsYesOrNo(true);
    setDialogbtn2Text('Send Email');
    setDialogbtn1Text('Close');
    setIsDialogVisible(true);
  };

  const onPrivacyPolicy = () => {
    Linking.openURL('https://jazzjobup.com.pk/privacy-policy');
  };

  const onTermsAndConditions = () => {
    Linking.openURL('https://jazzjobup.com.pk/terms');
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
      setIsLoading(false);
      if (status === 200) {
        logFirebaseEvent('Send_Otp_Email');
        setIsLoading(false);
        props.navigation.navigate('EmailOtpVerifyScreen');
      } else {
        Toast.show('Something went wrong! ', Toast.LONG);
      }
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };
  const handleLogout = async () => {
    try {
      setIsLoading(true);
      const resposne: any = await axiosGet(
        ApiNames.logout + '?msisdn=' + userContext.userInfo.msisdn,
      );
      console.log('Repsosne of logout :::::::;;', resposne);
      // {"message": "User Logged out Successfully", "status": 200}
      if (resposne.status === 200) {
        removeUserData();
      } else {
        setIsLoading(false);
        Toast.show('Something went wrong. Please try again.', Toast.LONG);
      }
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
      console.log('Error arises on logout :::', error);
    }
  };
  const removeUserData = async () => {
    try {
      logFirebaseEvent('User_Logout');
      global.sessionId = '';
      await AsyncStorage.removeItem('sessionId');
      await AsyncStorage.removeItem('user_id');
      await AsyncStorage.removeItem('msisdn');
      userContext.updateAppliedJobs([]);
      userContext.updateSavedJobs([]);
      setIsLoading(false);
      userContext.updateScreenState(1);
    } catch (error) {}
  };

  return (
    <>
      <CustomModal
        onClose={onClose}
        isVisible={isDialogVisible}
        title={dialogTitle}
        imageUrl={dialogImageUrl}
        subtitle={dialogSubTitle}
        buttonText={dialogbtn1Text}
        buttonText2={dialogbtn2Text}
        isYesOrNo={dialogIsYesOrNo}
        onYes={onYes}
      />

      <DemoVideoPopup
        isWatchNowModalVisible={isWatchNowModalVisible}
        onClose={onCloseVideoPopup}
      />
      <MainHeader
        fromScreen="sidebar"
        sideBarProps={sidebar}
        statusBarColor={Colors.viewJobBackground}
        handHeaderIconClick={goBack}
        useProfile={userContext.userInfo}
        profileImage={profileImage}
      />
      <Loading isLoading={isLoading} />
      <SidebarComponent
        onLogout={onLogout}
        onSetting={onSetting}
        useProfile={userContext.userInfo}
        onInterest={onInterest}
        onShareApp={onShareApp}
        onVerifyEmail={onVerifyEmail}
        onPrivacyPolicy={onPrivacyPolicy}
        onTermsAndConditions={onTermsAndConditions}
        onHowitWorksPressed={onHowitWorksPressed}
        onAddEmail={onAddEmail}
        modalVisible={modalVisible}
      />
    </>
  );
};

export default SidebarScreen;
