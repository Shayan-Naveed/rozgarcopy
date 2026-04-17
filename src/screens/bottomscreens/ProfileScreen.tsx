import React, {
  useCallback,
  useContext,
  useEffect,
  useId,
  useState,
} from 'react';
import { View, Text, BackHandler, StatusBar, Modal } from 'react-native';
import ProfileComponent from '../../components/main/bottom/ProfileComponent';
import {
  HomeeScreenProps,
  ProfileScreenProps,
  ProfileeScreenProps,
} from '../../@types/NavigationTypes';
import MainHeader from '../../components/header/MainHeader';
import {
  ProfileInterface,
  ProfileUpdateInterface,
  RemoveImageInterface,
} from '../interface/ProfileInterface';
import ApiNames from '../../constants/ApiNames';
import { axiosGet, axiosPost } from '../../utils/FetchApi';
import { useFocusEffect } from '@react-navigation/native';
import { userContextType } from '../../@types/ContextTypes';
import UserContext from '../../utils/UserContext';
import { IuserInfo, OptionList } from '../../@types/CommonTypes';
import Loading from '../../components/FullScreenLoader';
import { Colors } from '../../utils/Colors';
import CustomDropdown from '../../dialognsheet/CustomDropdown';
import CustomModal from '../../dialognsheet/CustomModal';
import Toast from 'react-native-simple-toast';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CameraOptions,
  ImagePickerResponse,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import { GenericMessageResponse } from '../interface/JobInterface';
import moment from 'moment';
import ImageResizer from '@bam.tech/react-native-image-resizer';

import { baseUrl_Production, password, userName } from '../../utils/Config';
import { AppImages } from '../../utils/AppImages';
import { AxiosError } from 'axios';
import CustomBottomSheet from '../../dialognsheet/CustomBottomSheet';
import UploadCameraSVG from '../../assets/svg/upload_camera.svg';
import UploadGallerySVG from '../../assets/svg/upload_gallery.svg';
import DeleteProfilePicSVG from '../../assets/svg/main/deleteboxsvg.svg';
import { BottomSheetItem } from '../../dialognsheet/DialogNSheetInterface';
import { logFirebaseEvent } from '../../utils/FirebaseEvents';
//var ImageCropPicker = require ('react-native-image-crop-picker');
import ImagePicker from 'react-native-image-crop-picker';
import { AppToasts } from '../../utils/AppToasts';
import { refresh } from '@react-native-community/netinfo';
//var ImagePicker = require('react-native-image-picker');
export interface PersonalData {
  title: string;
  leftString: string;
  rightString: string;
}

export const personalDataList: PersonalData[] = [
  {
    title: 'User Experience Designer ( UX )',
    leftString: 'Full Time',
    rightString: 'Islamabad',
  },

  {
    title: 'User Experience Designer ( UX )',
    leftString: 'Full Time',
    rightString: 'Islamabad',
  },

  {
    title: 'User Experience Designer ( UX )',
    leftString: 'Full Time',
    rightString: 'Islamabad',
  },
];

const gender: OptionList[] = [
  {
    id: 1,
    name: 'Male',
  },
  {
    id: 2,
    name: 'Female',
  },
];

const maritalStatus: OptionList[] = [
  {
    id: 1,
    name: 'Single',
  },
  {
    id: 2,
    name: 'Married',
  },
  {
    id: 3,
    name: 'Separated',
  },
  {
    id: 4,
    name: 'Divorced',
  },
];

export interface BottomItems {
  text: string;
  svg: React.ReactNode;
}

let _valueMartial: string;
let _valueGender: string;
let profileData: any = [];
const ProfileScreen = (props: ProfileeScreenProps) => {
  var bottomItemss: BottomItems[] = [{ text: '', svg: null }];

  const [inputTextName, setInputTextName] = useState('');
  const [inputTextEmail, setInputTextEmail] = useState('');
  const [inputTextNumber, setInputTextNumber] = useState('');
  const [inputTextGender, setInputTextGender] = useState('');
  const [inputMaritalStatus, setInputMaritalStatus] = useState('');
  const [inputTextPermanentAddress, setInputTextPermanentAddress] =
    useState('');
  const [genderId, setGenderId] = useState(0);
  const [maritalStatuss, setMaritalStatuss] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dob, setDob] = useState('');
  const [isOption, setIsOption] = useState(false);
  const [optionList, setOptionList] = useState<OptionList[]>();
  const userContext = useContext<userContextType>(UserContext);
  const [profileImage, setProfileImage] = useState('');
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [items, setItems] = useState([
    // {label: 'Select gender', value: '-1'},

    { label: 'Male', value: '0' },
    { label: 'Female', value: '1' },
  ]);
  const [saveEditAllow, setSaveEditAllow] = useState(false);
  const [openMartial, setOpenMartial] = useState(false);
  const [valueMartial, setValueMartial] = useState('');
  const [itemsMartial, setItemsMartial] = useState([
    // {label: 'Select Marital Status', value: '-1'},
    { label: 'Single', value: '0' },
    { label: 'Married', value: '1' },
    // {label: 'Divorced', value: '2'},
    // {label: 'Separated', value: '3'},
  ]);
  const [isBottomVisible, setIsBottomVisible] = useState(false);
  const [bottomItems, setBottomItems] = useState(bottomItemss);
  const [permanentAddress, setpermanentAddress] = useState();
  var result: ImagePickerResponse;

  useFocusEffect(
    useCallback(() => {
      setInputTextEmail(userContext.userInfo?.email || '');
    }, [userContext.userInfo?.email]),
  );

  useEffect(() => {
    apiCallForProfileData();

    const blurListener = props.navigation.addListener('blur', () => {
      updateProfileData(profileData);
      setSaveEditAllow(false);
    });
    return () => {
      blurListener;
    };
  }, []);

  const updateProfileData = (profile_data: any) => {
    try {
      const maritalStatus = itemsMartial.find(item => {
        return item.label === profile_data.results.martial_status;
      })?.value;

      userContext.updateUserInfo(profile_data.results as IuserInfo);

      profile_data.results.martial_status.toString();
      setInputTextName(profile_data.results.name);
      setInputTextEmail(profile_data.results.email || '');
      setInputTextNumber(profile_data.results.msisdn.toString());
      setInputMaritalStatus(profile_data.results.martial_status.toString());
      const date = new Date(profile_data.results.dob);
      setDob(formatDate(date));
      setInputTextGender(profile_data.results.gender);
      _valueGender = profile_data.results.gender === 'Male' ? '0' : '1';
      setValue(profile_data.results.gender === 'Male' ? '0' : '1');
      // setValueMartial(result.results.martial_status === 'Single' ? 0 : result.results.);
      setValueMartial(maritalStatus!!);
      _valueMartial = maritalStatus!!;
      setInputTextPermanentAddress(profile_data.results.address);
      console.log(userContext.userInfo.picture);
      if (userContext.userInfo.picture) {
        if (profile_data.results?.picture) {
          const imageUri = profile_data.results?.picture;

          // Remove the first '/'
          const modifiedImageUri = imageUri.substring(1);

          setProfileImage(
            baseUrl_Production + modifiedImageUri + `?${new Date().getTime()}`,
          );
        } else {
          setProfileImage('');
        }
      }
    } catch (e) {}
  };
  const onSelection = (selection: string) => {
    if (selection === 'personal_detail') {
      //api call
      props.navigation.navigate('ProfileGenericScreen', {
        personalData: personalDataList,
        from: 'Personal Detail',
      });
    }

    if (selection === 'job_preference') {
      //api call
      props.navigation.navigate('ProfileGenericScreen', {
        personalData: personalDataList,
        from: 'Job Preference',
      });
    }
    if (selection === 'work_experience') {
      //api call
      props.navigation.navigate('ProfileGenericScreen', {
        personalData: personalDataList,
        from: 'Work Experience',
      });
    }
    if (selection === 'skills_experties') {
      //api call
      props.navigation.navigate('ProfileGenericScreen', {
        personalData: personalDataList,
        from: 'Skills & Expertise',
      });
    }
    if (selection === 'education') {
      //api call

      props.navigation.navigate('ProfileGenericScreen', {
        personalData: personalDataList,
        from: 'Education',
      });
    }
    if (selection === 'project') {
      //api call

      props.navigation.navigate('ProfileGenericScreen', {
        personalData: personalDataList,
        from: 'Project',
      });
    }
    if (selection === 'certification') {
      //api call

      props.navigation.navigate('ProfileGenericScreen', {
        personalData: personalDataList,
        from: 'Certification',
      });
    }
    if (selection === 'resume') {
    }
  };
  const handleInputChange = (text: string) => {};

  const onInputTextEmail = useCallback((input: string) => {
    setInputTextEmail(input);
    setSaveEditAllow(true);
    if (input === '') {
      setInputTextEmail('');
    }
  }, []);

  const onInputTextGender = (input: string) => {
    setInputTextGender(input);
    setSaveEditAllow(true);
  };
  const onInputTextName = useCallback(
    (input: string) => {
      setInputTextName(input);
      setSaveEditAllow(true);
    },
    [inputTextName],
  );

  const onInputTextNumber = useCallback(
    (input: string) => {
      setInputTextNumber(input);
      setSaveEditAllow(true);
    },
    [inputTextNumber],
  );
  const onInputTextPermanentAddress = useCallback(
    (input: string) => {
      setInputTextPermanentAddress(input);
      setSaveEditAllow(true);
    },
    [inputTextPermanentAddress],
  );
  const onCloseDatePicker = () => {
    setDatePickerVisible(false);
  };

  const onShowDataPicker = () => {
    setDatePickerVisible(true);
  };

  const onDateSelected = (date: Date) => {
    setSelectedDate(date);
    setDob(formatDate(date));
    setDatePickerVisible(false);
    setSaveEditAllow(true);
  };

  const onEditOrSave = async () => {
    const dateOfBirth = moment(formateDateForApiCall(dob));
    console.log(dob);
    const today = moment();
    const diff = today.diff(dateOfBirth, 'years');

    if (!inputTextName) {
      Toast.show(AppToasts.enter_name, Toast.LONG);
      return;
    }
    const regx = /^[A-Za-z\s]+$/;
    if (!regx.test(inputTextName)) {
      Toast.show(AppToasts.valid_name, Toast.LONG);
      return;
    }
    if (diff < 18) {
      Toast.show('You must be atleast 18 years old to register', Toast.LONG);
      return;
    }
    const emailRegex = /\S+@\S+\.\S+/;
    if (!inputTextEmail) {
      console.log('Emial is empty =?');
    } else {
      console.log('Email is checking ', inputTextEmail);
      if (!emailRegex.test(inputTextEmail)) {
        Toast.show(AppToasts.valid_email, Toast.LONG);
        return;
      }
    }
    const numbeRegx = /^3[0-9]*$/;
    if (!numbeRegx.test(inputTextNumber)) {
      Toast.show(AppToasts.valid_number, Toast.LONG);
      return;
    }
    if (value === '-1') {
      Toast.show(AppToasts.select_gender, Toast.LONG);
      return;
    }
    if (valueMartial === '-1') {
      Toast.show(AppToasts.martial_status, Toast.LONG);
      return;
    }

    apiCallForUpdatingProfileData();

    // Toast.show('Profile Saved', Toast.LONG)
  };
  const onGenderOptions = () => {
    setOptionList(gender);
    setIsOption(true);
  };
  const onMaritalOptions = () => {
    setOptionList(maritalStatus);
    setIsOption(true);
  };
  const formatDate = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice();
    return `${day} - ${month} - ${year}`;
  };

  const onOptions = (index: number, name: string) => {
    if (name === 'Male' || name === 'Female') {
      setInputTextGender(name);
      console.log(index);
      setGenderId(index);
      setInputTextGender(name);
      setIsOption(false);
    } else {
      console.log(index);
      setInputMaritalStatus(name);
      setMaritalStatuss(index);
      setIsOption(false);
    }
  };
  const apiCallForUpdatingProfileData = async () => {
    const formData = new FormData();
    formData.append('name', inputTextName);
    formData.append('email', inputTextEmail || '');
    formData.append('gender_id', value);
    formData.append('dob', formateDateForApiCall(dob));
    formData.append('address', inputTextPermanentAddress);
    formData.append('martial_status', valueMartial);
    console.log(valueMartial);
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      console.log(userId);
      setIsLoading(true);
      const result = await axiosPost<ProfileUpdateInterface>(
        ApiNames.updateUser + '?user_id=' + userId,
        formData,
      );
      console.log('ddddddddddddddddddddggggggggggg', result);
      const status = result.status;
      // console.warn('status' + result.message);
      if (status === 200) {
        if (result.results.desc === 'Email already exists in the database.') {
          Toast.show(AppToasts.email_exists, Toast.LONG);
        } else {
          Toast.show(AppToasts.profile_saved, Toast.LONG);
          logFirebaseEvent('User_Profile_Updated');
          apiCallForProfileData();
        }
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallForProfileData = async () => {
    try {
      setIsLoading(true);
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      const result = await axiosGet<ProfileInterface>(
        ApiNames.profileData + '?user_id=' + userId,
      );

      console.log('profileeeeeeeeee emaillll', result);
      const status = result.status;
      if (status === 200) {
        profileData = result;
        setSaveEditAllow(false);
        updateProfileData(result);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };
  const apiCallRemoveImage = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      setIsLoading(true);
      const result = await axiosGet<RemoveImageInterface>(
        ApiNames.removeProfilePic + '?user_id=' + userId,
      );
      const status = result.status;

      if (status === 200 && result.results.code === 0) {
        logFirebaseEvent('Profile_Pic_Removed');
        // setRecentJobItemResult(result.results)
        Toast.show(result.results.msg, Toast.LONG);
        userContext.userInfo.picture = '';
        setProfileImage('');
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };
  const formateDateForApiCall = (date: string) => {
    const dateArray = date.split('-').map(part => part.trim());
    const day = dateArray[0];
    const month = dateArray[1];
    const year = parseInt(dateArray[2], 10);

    if (!isNaN(year)) {
      const formattedYear =
        year > 50 ? '19' + year : '20' + (year === 0 ? '00' : year);
      const formattedDate = `${year}-${month}-${day}`;
      return formattedDate;
    }
  };

  const goBack = () => {
    props.navigation.goBack();
  };
  const onClose = () => {
    setIsOption(false);
  };
  const apiCallForUploadingProfilePic = async (file: string | null) => {
    if (!file) {
      Toast.show(AppToasts.select_profile_picture, Toast.LONG);
      return;
    }
    setIsBottomVisible(false);
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      console.log(file);
      setIsLoading(true);
      const formData = new FormData();
      formData.append('user_id', userId);
      formData.append('image', {
        uri: file,
        type: 'image/webp',
        name: 'photo',
      });
      const result = await axiosPost<GenericMessageResponse>(
        ApiNames.updateProfilePic,
        formData,
      );
      const status = result.status;
      console.log(status);
      setIsLoading(false);
      if (status === 200) {
        const imageUri = result.results?.image;
        logFirebaseEvent('Profile_Pic_Changed');
        const modifiedImageUri = imageUri.substring(1);
        setProfileImage(
          baseUrl_Production + modifiedImageUri + `?${new Date().getTime()}`,
        );
        Toast.show(AppToasts.profile_updated, Toast.LONG);
        apiCallForProfileData();
      } else {
        logFirebaseEvent('Profile_Pic_Changed_Failed');

        Toast.show('Something went wrong!', Toast.LONG);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };
  const resizeAndConvertToWebp = async (uri: any, width: any, height: any) => {
    const resizedImage = await ImageResizer.createResizedImage(
      uri,
      width,
      height,
      'WEBP',
      70,
      0,
    );
    return resizedImage.uri;
  };

  const toggleModal = () => {
    !profileImage
      ? [
          {
            text: 'Upload from camera',
            svg: <UploadCameraSVG />,
          },
          {
            text: 'Upload from gallery',
            svg: <UploadGallerySVG />,
          },
        ]
      : [
          {
            text: 'Upload New Profile Picture',
            svg: <UploadCameraSVG />,
          },
          {
            text: 'Remove Profile Picture',
            svg: <DeleteProfilePicSVG />,
          },
        ];

    if (!profileImage) {
      setBottomItems([
        {
          text: 'Upload from camera',
          svg: <UploadCameraSVG />,
        },
        {
          text: 'Upload from gallery',
          svg: <UploadGallerySVG />,
        },
      ]);
    } else {
      setBottomItems([
        {
          text: 'Upload New Profile Picture',
          svg: <UploadCameraSVG />,
        },
        {
          text: 'Remove Profile Picture',
          svg: <DeleteProfilePicSVG />,
        },
      ]);
    }
    console.log('toggle:::', isBottomVisible);
    if (isBottomVisible) {
      setIsBottomVisible(false);
    } else {
      setIsBottomVisible(true);
    }
  };
  const onPressImage = async () => {
    logFirebaseEvent('On_Profile_Pic_Press');
    if (!profileImage) {
      setBottomItems([
        {
          text: 'Upload from camera',
          svg: <UploadCameraSVG />,
        },
        {
          text: 'Upload from gallery',
          svg: <UploadGallerySVG />,
        },
      ]);
    } else {
      setBottomItems([
        {
          text: 'Upload New Profile Picture',
          svg: <UploadCameraSVG />,
        },
        {
          text: 'Remove Profile Picture',
          svg: <DeleteProfilePicSVG />,
        },
      ]);
    }
    console.log(isBottomVisible);
    setIsBottomVisible(true);
  };
  const onClickItem = async (item: BottomSheetItem) => {
    console.log(item.text);
    if (item.text === 'Upload New Profile Picture') {
      setBottomItems([
        {
          text: 'Upload from camera',
          svg: <UploadCameraSVG />,
        },
        {
          text: 'Upload from gallery',
          svg: <UploadGallerySVG />,
        },
      ]);
    }
    if (item.text === 'Upload from gallery') {
      const options = {
        mediaType: 'photo',
        includeBase64: false,
        height: 100,
        width: 100,
      };
      const minWidth = 1000;
      const minHeight = 1000;
      result = await ImagePicker.openPicker({
        mediaType: 'photo',
        includeBase64: false,
        height: minHeight,
        width: minWidth,
        cropping: false,
        hideBottomControls: true,
        freeStyleCropEnabled: true,
      }).then(image => {
        return image;
      });
      if (!result.didCancel) {
        console.log('check in  if condition');
        const res = await resizeAndConvertToWebp(
          result?.path,
          result?.width,
          result?.height,
        );
        setProfileImage(result?.uri);
        apiCallForUploadingProfilePic(res);
        setIsBottomVisible(false);
      }
    } else if (item.text.toLocaleLowerCase() === 'remove profile picture') {
      apiCallRemoveImage();
      setIsBottomVisible(false);
    } else if (item.text.toLocaleLowerCase() === 'upload from camera') {
      const minWidth = 100;
      const minHeight = 100;
      const options = {
        mediaType: 'photo',
        cropping: false,
        height: minHeight,
        width: minWidth,
        hideBottomControls: true,
        freeStyleCropEnabled: true,
      };
      try {
        const image = await ImagePicker.openCamera(options);
        if (image.path) {
          const res = await resizeAndConvertToWebp(
            image.path,
            image.width,
            image.height,
          );
          console.log('Selected image By user:', res);
          apiCallForUploadingProfilePic(res);
        }
      } catch (error) {}
    }
  };
  const onMainPress = () => {
    console.log('called');
    setIsBottomVisible(false);
  };
  const onGenderValueChange = (valuee: string) => {
    console.log('xxxxx ' + _valueGender + 'and ' + valuee);
    if (_valueGender !== valuee) {
      setSaveEditAllow(true);
    }
    setOpenMartial(false);
  };
  const onMaritalValueChange = (valuee: string) => {
    console.log('yyyy ' + _valueMartial + 'and ' + valuee);
    if (_valueMartial !== valuee) {
      setSaveEditAllow(true);
    }
    setOpen(false);
  };
  return (
    <>
      <CustomBottomSheet
        isVisible={isBottomVisible}
        toggleModal={toggleModal}
        bottomSheetItems={bottomItems}
        onMainPress={onMainPress}
        onItemClick={onClickItem}
      />
      <CustomDropdown
        isOption={isOption}
        isVisible={isOption}
        onClose={onClose}
        title="Select Gender"
        onOption={onOptions}
        optionList={optionList}
      />
      {/* <StatusBar backgroundColor={Colors.viewJobBackground} barStyle="dark-content" /> */}
      <Loading isLoading={isLoading} />
      <MainHeader
        title="Profile"
        handHeaderIconClick={goBack}
        fromScreen="profile"
        statusBarColor={Colors.viewJobBackground}
        onEditProfile={onEditOrSave}
        hideBackArrow={true}
      />
      <ProfileComponent
        name={inputTextName}
        title=""
        onSelection={onSelection}
        handleTextInput={handleInputChange}
        inputTextName={inputTextName}
        inputTextNumber={inputTextNumber}
        inputTextEmail={inputTextEmail}
        inputTextGender={inputTextGender}
        inputTextPermanentAddress={inputTextPermanentAddress}
        onInputTextName={onInputTextName}
        onInputTextNumber={onInputTextNumber}
        onInputTextEmail={onInputTextEmail}
        onInputTextGender={onInputTextGender}
        onInputTextPermanentAddress={onInputTextPermanentAddress}
        onCloseDatePicker={onCloseDatePicker}
        onDateSelected={onDateSelected}
        isDatePickerVisible={isDatePickerVisible}
        dob={dob}
        onShowDataPicker={onShowDataPicker}
        selectedDate={selectedDate}
        onEditOrSave={onEditOrSave}
        onGenderOptions={onGenderOptions}
        onMaritalOptions={onMaritalOptions}
        inputMaritalStatus={inputMaritalStatus}
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        openMartial={openMartial}
        valueMartial={valueMartial}
        itemsMartial={itemsMartial}
        setOpenMartial={setOpenMartial}
        setValueMartial={setValueMartial}
        setItemsMartial={setItemsMartial}
        onPressImage={onPressImage}
        profileImage={profileImage}
        onGenderValueChange={onGenderValueChange}
        onMaritalValueChange={onMaritalValueChange}
        saveEditAllow={saveEditAllow}
      />
    </>
  );
};

export default ProfileScreen;
