import React, { useEffect, useState, useContext, useCallback } from 'react';
import { View, Text, BackHandler } from 'react-native';
import { BasicInfoScreenProps } from '../../@types/NavigationTypes';
import BasicInfo from '../../components/registration/BasicInfo';
import moment, { Moment } from 'moment';
import Toast from 'react-native-simple-toast';
import Loading from '../../components/FullScreenLoader';
import ApiNames from '../../constants/ApiNames';
import { axiosGet, axiosPost } from '../../utils/FetchApi';
import { GenericMessageResponse } from '../interface/JobInterface';
import {
  ProfileInterface,
  ProfileUpdateInterface,
} from '../interface/ProfileInterface';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IuserInfo, OptionList } from '../../@types/CommonTypes';
import { userContextType } from '../../@types/ContextTypes';
import UserContext from '../../utils/UserContext';
import MainHeader from '../../components/header/MainHeader';
import CustomDropdown from '../../dialognsheet/CustomDropdown';
import { useFocusEffect } from '@react-navigation/native';
import { AxiosError } from 'axios';
import { AppToasts } from '../../utils/AppToasts';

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
const BasicInfoScreen = (props: BasicInfoScreenProps) => {
  const [inputTextName, setInputTextName] = useState('');
  const [inputTextEmail, setInputTextEmail] = useState('');
  const [inputTextNumber, setInputTextNumber] = useState('');
  const [inputTextGender, setInputTextGender] = useState('');
  const [genderId, setGenderId] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dob, setDob] = useState('');
  const userContext = useContext<userContextType>(UserContext);
  const [isOption, setIsOption] = useState(false);
  const [optionList, setOptionList] = useState<OptionList[]>();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('0');
  const [items, setItems] = useState([
    // {label: 'Select gender', value: '-1'},

    { label: 'Male', value: '0' },
    { label: 'Female', value: '1' },
  ]);
  useEffect(() => {
    apiCallForProfileData();
  }, []);

  // useEffect(() => {
  //   props.navigation.addListener('blur', () => {
  //     BackHandler.removeEventListener(
  //       'hardwareBackPress',
  //       handleBackButtonClick,
  //     );
  //   });
  //   return () => {
  //     BackHandler.removeEventListener(
  //       'hardwareBackPress',
  //       handleBackButtonClick,
  //     );
  //   };
  // }, []);

  useFocusEffect(
    useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackButtonClick,
      );

      return () => {
        backHandler.remove();
      };

      //  apiCallForCompanydetails();
    }, []),
  );

  const handleBackButtonClick = () => {
    BackHandler.exitApp();

    return true;
  };

  const onOptions = (index: number, name: string) => {
    setGenderId(index);
    setInputTextGender(name);
    setIsOption(false);
  };

  const formatDate = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice();
    return `${day} - ${month} - ${year}`;
  };

  const onPressGender = () => {
    setOptionList(gender);
    setIsOption(true);
  };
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
  };

  const handleInputChange = (text: string) => {
    setInputTextName(text);
  };

  const handleOnNav = () => {
    const emailRegex = /\S+@\S+\.\S+/;
    const numberRegx = /^3[0-9]*$/;
    const regx = /^[A-Za-z\s]+$/;

    if (!regx.test(inputTextName)) {
      Toast.show(AppToasts.valid_name, Toast.LONG);
      return;
    }

    if (!numberRegx.test(inputTextNumber)) {
      Toast.show(AppToasts.valid_number, Toast.LONG);
      return;
    }

    if (
      inputTextName === '' ||
      inputTextGender === '' ||
      inputTextNumber === '' ||
      dob === ''
    ) {
      Toast.show(AppToasts.all_fields_required, Toast.LONG);
      return;
    }
    if (!inputTextEmail) {
      console.log('Emial is empty =?');
    } else {
      console.log('Email is checking ', inputTextEmail);
      if (!emailRegex.test(inputTextEmail)) {
        Toast.show(AppToasts.valid_email, Toast.LONG);
        return;
      }
    }

    apiCallForUpdateUser();
    // /return;
  };

  const onSelectItem = (item: any) => {
    setValue(item);
    // setValue(item.label);
  };

  const apiCallForProfileData = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      setIsLoading(true);
      const result = await axiosGet<ProfileInterface>(
        ApiNames.profileData + '?user_id=' + userId,
      );

      const status = result.status;

      if (status === 200) {
        if (result.results.name?.length > 0) {
          props.navigation.navigate('InterestsScreen');

          // setIsLoading(false);
          return;
        }
        userContext.updateUserInfo(result.results as IuserInfo);
        setInputTextName(result.results.name);
        setInputTextEmail(result.results.email);
        setInputTextNumber(result.results.msisdn.toString());
        if (result.results.dob) {
          setDob(formatDate(new Date(result.results.dob)));
        } else {
          setDob(formatDate(new Date()));
        }
        setInputTextGender(result.results.gender);
        setValue(
          result.results.gender === 'Male'
            ? '0'
            : result.results.gender === 'Female'
            ? '1'
            : '-1',
        );
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      if (error instanceof AxiosError) {
        // If it's an instance of AxiosError, you can access its properties
        if (error.response) {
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
        Toast.show('An unknown error occurred. Please try again.', Toast.LONG);
      }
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
  const apiCallForUpdateUser = async () => {
    const dateOfBirth = moment(formateDateForApiCall(dob));
    const today = moment();
    const diff = today.diff(dateOfBirth, 'years');
    if (diff < 18) {
      Toast.show('You must be atleast 18 years old to register', Toast.LONG);
      return;
    }

    const emailExp = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    if (inputTextEmail && !emailExp.test(inputTextEmail)) {
      Toast.show(AppToasts.valid_email, Toast.LONG);
      return;
    }
    if (!inputTextName) {
      Toast.show(AppToasts.all_fields_required, Toast.LONG);
      return;
    }

    if (value === '-1') {
      Toast.show(AppToasts.select_gender, Toast.LONG);
      return;
    }

    const formData = new FormData();

    formData.append('name', inputTextName);
    formData.append('email', inputTextEmail || '');
    formData.append('gender_id', value);
    formData.append('dob', formateDateForApiCall(dob));
    formData.append('address', '');
    formData.append('marital_status', '0');

    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      setIsLoading(true);
      const result = await axiosPost<ProfileUpdateInterface>(
        ApiNames.updateUser + '?user_id=' + userId,
        formData,
      );
      const status = result.status;

      setIsLoading(false);
      if (status === 200) {
        props.navigation.navigate('InterestsScreen');
      }
    } catch (error) {
      setIsLoading(false);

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
        Toast.show('An unknown error occurred. Please try again.', Toast.LONG);
      }
    }
  };

  const onInputTextEmail = (input: string) => {
    setInputTextEmail(input);
  };

  const onInputTextGender = (input: string) => {
    setInputTextGender(input);
  };

  // const onInputTextName = (input: string) => {
  //   const regx = /^[A-Za-z\s]+$/;
  //   if (regx.test(input)) {
  //     setInputTextName(input);
  //   }
  // };

  const onInputTextName = useCallback(
    (input: string) => {
      setInputTextName(input);
    },
    [inputTextName],
  );

  const onInputTextNumber = (input: string) => {
    const digitPattern = /^[0-9]*$/;

    if (digitPattern.test(input)) {
      setInputTextNumber(input);
    }
  };

  const goBack = () => {
    BackHandler.exitApp();
  };

  const onClose = () => {};
  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <Loading isLoading={isLoading} background={'white'} />
      <CustomDropdown
        isOption={isOption}
        isVisible={isOption}
        onClose={onClose}
        title="Select Gender"
        onOption={onOptions}
        optionList={optionList}
      />
      {isLoading ? null : (
        <>
          <MainHeader title="Basic Information" handHeaderIconClick={goBack} />

          <BasicInfo
            isLoading={isLoading}
            handleOnNav={handleOnNav}
            handleTextInput={handleInputChange}
            inputTextName={inputTextName}
            inputTextNumber={inputTextNumber}
            inputTextEmail={inputTextEmail}
            inputTextGender={inputTextGender}
            onInputTextName={onInputTextName}
            onInputTextNumber={onInputTextNumber}
            onInputTextEmail={onInputTextEmail}
            onInputTextGender={onInputTextGender}
            onCloseDatePicker={onCloseDatePicker}
            onDateSelected={onDateSelected}
            isDatePickerVisible={isDatePickerVisible}
            dob={dob}
            onShowDataPicker={onShowDataPicker}
            selectedDate={selectedDate}
            onPressGender={onPressGender}
            open={open}
            value={value}
            items={items}
            setOpen={setOpen}
            setValue={setValue}
            setItems={setItems}
            onSelectItem={onSelectItem}
          />
        </>
      )}
    </View>
  );
};

export default BasicInfoScreen;
