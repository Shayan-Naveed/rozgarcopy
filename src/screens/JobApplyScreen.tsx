// import React, {useContext, useEffect, useState} from 'react';
// import {View, Text, BackHandler} from 'react-native';
// import JobApplyComponent from '../components/main/other/JobApplyComponent';
// import {
//   JobApplyScreenProps,
//   JobDetailScreenProps,
// } from '../@types/NavigationTypes';
// import MainHeader from '../components/header/MainHeader';
// import CustomModal from '../dialognsheet/CustomModal';
// import DocumentPicker, {
//   DocumentPickerResponse,
// } from 'react-native-document-picker';
// import {userContextType} from '../@types/ContextTypes';
// import UserContext from '../utils/UserContext';
// import {axiosGet, axiosPost} from '../utils/FetchApi';
// import ApiNames from '../constants/ApiNames';
// import {GenericMessageResponse} from './interface/JobInterface';
// import Loading from '../components/FullScreenLoader';
// import {AppImages} from '../utils/AppImages';
// import Toast from 'react-native-simple-toast';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {bytesToMegabytes} from '../utils/UtilityFunctions';
// import {AxiosError} from 'axios';
// import {AppToasts} from '../utils/AppToasts';
// import moment from 'moment';
// import {logFirebaseEvent} from '../utils/FirebaseEvents';
// import {
//   ProfileInterface,
//   ProfileUpdateInterface,
// } from './interface/ProfileInterface';
// import {IuserInfo} from '../@types/CommonTypes';
// import {cleanSingle} from 'react-native-image-crop-picker';

// const JobApplyScreen = (props: JobApplyScreenProps) => {
//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [selectedFiles, setSelectedFiles] = useState<DocumentPickerResponse[]>(
//     [],
//   );
//   const [isPickedResume, setIsPickedResume] = useState(false);
//   const [fileName, setFileName] = useState<string | null>('');
//   const [fileSize, setFileSize] = useState<number | null>(0);
//   const [isLoading, setIsLoading] = useState(false);
//   const [inputTextEmail, setInputTextEmail] = useState('');

//   const userContext = useContext<userContextType>(UserContext);

//   const pickDocument = async () => {
//     try {
//       const result = await DocumentPicker.pick({
//         type: [DocumentPicker.types.pdf],
//       });

//       setSelectedFiles(result);
//       setFileName(result[0].name);
//       const fileSizeInMB = bytesToMegabytes(result[0].size!!);

//       setFileSize(Number(fileSizeInMB.toFixed(2)));
//       setIsPickedResume(true);
//     } catch (err) {
//       if (DocumentPicker.isCancel(err)) {
//         // User cancelled the file picker
//       } else {
//         throw err;
//       }
//     }
//   };

//   const onNewResume = () => {
//     pickDocument();
//   };

//   const toggleModal = () => {
//     setIsModalVisible(!isModalVisible);
//     if (isModalVisible) {
//       // props.navigation.goBack();
//       props.navigation.navigate('JobDetailScreen', {
//         jobItem: props.route.params.jobItem,
//         isApplied: true,
//       });
//     }
//   };

//   const goBack = () => {
//     props.navigation.navigate('JobDetailScreen', {
//       jobItem: props.route.params.jobItem,
//     });
//   };
//   const handleTextInput = (input: string) => {
//     setInputTextEmail(input);

//     if (input === '') {
//       setInputTextEmail('');
//     }
//   };

//   const onSubmit = () => {
//     if (fileSize!! > 5) {
//       Toast.show(AppToasts.resume_size, Toast.LONG);
//       return;
//     }
//     if (props.route.params.isApplied === true) {
//       Toast.show(AppToasts.already_job_applied, Toast.LONG);
//     } else {
//       if (inputTextEmail.length > 0) {
//         console.log('Is not  email saved  =>>>>>>>>>.');
//         apiCallForUpdatingProfileData(selectedFiles[0]);
//       } else {
//         console.log('have  email =>>>>>>>>>.');
//         apiCallForApplying(selectedFiles[0]);
//       }
//     }
//   };

//   const apiCallForApplying = async (file: DocumentPickerResponse | null) => {
//     if (!file) {
//       Toast.show(AppToasts.select_resume, Toast.LONG);

//       return;
//     }
//     // if (!userContext.userInfo.email) {
//     //   Toast.show('Please Add Email Address', Toast.LONG);
//     //   return;
//     // }
//     try {
//       const userIdString = await AsyncStorage.getItem('user_id');
//       const userId = parseInt(userIdString || '0', 10);
//       setIsLoading(true);
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('job_id', props.route.params.jobItem?.id);
//       formData.append('cv', {
//         uri: file.uri,
//         type: file.type,
//         name: file.name,
//       });

//       const result = await axiosPost<GenericMessageResponse>(
//         ApiNames.jobapply,
//         formData,
//       );

//       const status = result.status;
//       setIsLoading(false);
//       if (status === 200) {
//         toggleModal();
//         if (userContext.appliedJob?.length !== 0) {
//           let itemToSave = {
//             ...props.route.params.jobItem!!,
//             AppliedDate: moment().format('YYYY-MM-DD HH:MM:SS'),
//             appliedDays: 0,
//             status: 0,
//           };
//           userContext.updateAppliedJobs([
//             itemToSave,
//             ...userContext.appliedJob,
//           ]);
//         }
//         // props.navigation.navigate('InterestsScreen')
//       } else {
//         Toast.show('Something went wrong!', Toast.LONG);
//         setIsLoading(false);
//       }
//     } catch (error) {
//       setIsLoading(false);
//       Toast.show('Something went wrong. Please try again.', Toast.LONG);
//     }
//   };

//   const apiCallForUpdatingProfileData = async (
//     file: DocumentPickerResponse | null,
//   ) => {
//     if (!file) {
//       Toast.show(AppToasts.select_resume, Toast.LONG);

//       return;
//     }

//     const formData = new FormData();

//     formData.append('email', inputTextEmail || '');

//     try {
//       setIsLoading(true);
//       const userIdString = await AsyncStorage.getItem('user_id');
//       const userId = parseInt(userIdString || '0', 10);
//       console.log(userId);
//       const result = await axiosPost<ProfileUpdateInterface>(
//         ApiNames.updateUser + '?user_id=' + userId,
//         formData,
//       );

//       const status = result.status;
//       // console.warn('status' + result.message);
//       if (status === 200) {
//         if (result.results.desc === 'Email already exists in the database.') {
//           Toast.show(AppToasts.email_exists, Toast.LONG);
//         } else {
//           // Toast.show(AppToasts.profile_saved, Toast.LONG);
//           apiCallForApplying(selectedFiles[0]);
//           logFirebaseEvent('User_Profile_Updated');
//           apiCallForProfileData();
//         }
//       }
//       setIsLoading(false);
//     } catch (error) {
//       setIsLoading(false);
//       Toast.show('Something went wrong. Please try again.', Toast.LONG);
//     }
//   };
//   const apiCallForProfileData = async () => {
//     try {
//       // setIsLoading(true);
//       const userIdString = await AsyncStorage.getItem('user_id');
//       const userId = parseInt(userIdString || '0', 10);
//       const result = await axiosGet<ProfileInterface>(
//         ApiNames.profileData + '?user_id=' + userId,
//       );

//       console.log('profileeeeeeeeee emaillll', result);
//       const status = result.status;
//       if (status === 200) {
//         updateProfileData(result);
//       }
//       // setIsLoading(false);
//     } catch (error) {
//       // setIsLoading(false);
//       // Toast.show('Something went wrong. Please try again.', Toast.LONG);
//     }
//   };

//   const updateProfileData = (profile_data: any) => {
//     try {
//       userContext.updateUserInfo(profile_data.results as IuserInfo);
//       setInputTextEmail(profile_data.results.email || '');
//     } catch (e) {}
//   };

//   return (
//     <>
//       <Loading isLoading={isLoading} />
//       <MainHeader title="Job Apply" handHeaderIconClick={goBack} />
//       <CustomModal
//         isVisible={isModalVisible}
//         onClose={toggleModal}
//         title="Application Submitted"
//         imageUrl={AppImages.dialog_done}
//         subtitle="Your Application has been submitted successfully"
//         buttonText="Close"
//       />
//       <JobApplyComponent
//         onSubmit={onSubmit}
//         onNewResume={onNewResume}
//         isPickedResume={isPickedResume}
//         fileName={fileName}
//         size={fileSize}
//         userProfile={userContext.userInfo}
//         handleTextInput={handleTextInput}
//       />
//     </>
//   );
// };

// export default JobApplyScreen;

import React, { useContext, useEffect, useState } from 'react';

import { View, Text, BackHandler } from 'react-native';

import JobApplyComponent from '../components/main/other/JobApplyComponent';

import {
  JobApplyScreenProps,
  JobDetailScreenProps,
} from '../@types/NavigationTypes';

import MainHeader from '../components/header/MainHeader';

import CustomModal from '../dialognsheet/CustomModal';

// --- NEW IMPORTS ---

import {
  pick,
  types,
  isErrorWithCode,
  errorCodes,
  DocumentPickerResponse,
} from '@react-native-documents/picker';

import { userContextType } from '../@types/ContextTypes';

import UserContext from '../utils/UserContext';

import { axiosGet, axiosPost } from '../utils/FetchApi';

import ApiNames from '../constants/ApiNames';

import { GenericMessageResponse } from './interface/JobInterface';

import Loading from '../components/FullScreenLoader';

import { AppImages } from '../utils/AppImages';

import Toast from 'react-native-simple-toast';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { bytesToMegabytes } from '../utils/UtilityFunctions';

import { AxiosError } from 'axios';

import { AppToasts } from '../utils/AppToasts';

import moment from 'moment';

import { logFirebaseEvent } from '../utils/FirebaseEvents';

import {
  ProfileInterface,
  ProfileUpdateInterface,
} from './interface/ProfileInterface';

import { IuserInfo } from '../@types/CommonTypes';

// import { cleanSingle } from 'react-native-image-crop-picker';

const JobApplyScreen = (props: JobApplyScreenProps) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [selectedFiles, setSelectedFiles] = useState<DocumentPickerResponse[]>(
    [],
  );

  const [isPickedResume, setIsPickedResume] = useState(false);

  const [fileName, setFileName] = useState<string | null>('');

  const [fileSize, setFileSize] = useState<number | null>(0);

  const [isLoading, setIsLoading] = useState(false);

  const [inputTextEmail, setInputTextEmail] = useState('');

  const userContext = useContext<userContextType>(UserContext);

  const pickDocument = async () => {
    try {
      const result = await pick({
        type: [types.pdf],
      });

      setSelectedFiles(result);

      setFileName(result[0].name);

      // Keep existing logic safe if size is undefined

      const fileSizeInMB = bytesToMegabytes(result[0].size || 0);

      setFileSize(Number(fileSizeInMB.toFixed(2)));

      setIsPickedResume(true);
    } catch (err) {
      if (isErrorWithCode(err) && err.code === errorCodes.OPERATION_CANCELED) {
        // User cancelled the file picker

        console.log('User cancelled document picker');
      } else {
        throw err;
      }
    }
  };

  const onNewResume = () => {
    pickDocument();
  };

  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);

    if (isModalVisible) {
      props.navigation.navigate('JobDetailScreen', {
        jobItem: props.route.params.jobItem,

        isApplied: true,
      });
    }
  };

  const goBack = () => {
    props.navigation.navigate('JobDetailScreen', {
      jobItem: props.route.params.jobItem,
    });
  };

  const handleTextInput = (input: string) => {
    setInputTextEmail(input);

    if (input === '') {
      setInputTextEmail('');
    }
  };

  const onSubmit = () => {
    if (fileSize!! > 5) {
      Toast.show(AppToasts.resume_size, Toast.LONG);

      return;
    }

    if (props.route.params.isApplied === true) {
      Toast.show(AppToasts.already_job_applied, Toast.LONG);
    } else {
      if (inputTextEmail.length > 0) {
        console.log('Is not  email saved  =>>>>>>>>>.');

        apiCallForUpdatingProfileData(selectedFiles[0]);
      } else {
        console.log('have  email =>>>>>>>>>.');

        apiCallForApplying(selectedFiles[0]);
      }
    }
  };

  const apiCallForApplying = async (file: DocumentPickerResponse | null) => {
    if (!file) {
      Toast.show(AppToasts.select_resume, Toast.LONG);

      return;
    }

    try {
      const userIdString = await AsyncStorage.getItem('user_id');

      const userId = parseInt(userIdString || '0', 10);

      setIsLoading(true);

      const formData = new FormData();

      formData.append('user_id', userId);

      formData.append('job_id', props.route.params.jobItem?.id);

      formData.append('cv', {
        uri: file.uri,

        type: file.type,

        name: file.name,
      });

      const result = await axiosPost<GenericMessageResponse>(
        ApiNames.jobapply,

        formData,
      );

      const status = result.status;

      setIsLoading(false);

      if (status === 200) {
        toggleModal();

        if (userContext.appliedJob?.length !== 0) {
          let itemToSave = {
            ...props.route.params.jobItem!!,

            AppliedDate: moment().format('YYYY-MM-DD HH:MM:SS'),

            appliedDays: 0,

            status: 0,
          };

          userContext.updateAppliedJobs([
            itemToSave,

            ...userContext.appliedJob,
          ]);
        }
      } else {
        Toast.show('Something went wrong!', Toast.LONG);

        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallForUpdatingProfileData = async (
    file: DocumentPickerResponse | null,
  ) => {
    if (!file) {
      Toast.show(AppToasts.select_resume, Toast.LONG);

      return;
    }

    const formData = new FormData();

    formData.append('email', inputTextEmail || '');

    try {
      setIsLoading(true);

      const userIdString = await AsyncStorage.getItem('user_id');

      const userId = parseInt(userIdString || '0', 10);

      console.log(userId);

      const result = await axiosPost<ProfileUpdateInterface>(
        ApiNames.updateUser + '?user_id=' + userId,

        formData,
      );

      const status = result.status;

      if (status === 200) {
        if (result.results.desc === 'Email already exists in the database.') {
          Toast.show(AppToasts.email_exists, Toast.LONG);
        } else {
          apiCallForApplying(selectedFiles[0]);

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
      const userIdString = await AsyncStorage.getItem('user_id');

      const userId = parseInt(userIdString || '0', 10);

      const result = await axiosGet<ProfileInterface>(
        ApiNames.profileData + '?user_id=' + userId,
      );

      console.log('profileeeeeeeeee emaillll', result);

      const status = result.status;

      if (status === 200) {
        updateProfileData(result);
      }
    } catch (error) {}
  };

  const updateProfileData = (profile_data: any) => {
    try {
      userContext.updateUserInfo(profile_data.results as IuserInfo);

      setInputTextEmail(profile_data.results.email || '');
    } catch (e) {}
  };

  return (
    <>
      <Loading isLoading={isLoading} />
      <MainHeader title="Job Apply" handHeaderIconClick={goBack} />
      <CustomModal
        isVisible={isModalVisible}
        onClose={toggleModal}
        title="Application Submitted"
        imageUrl={AppImages.dialog_done}
        subtitle="Your Application has been submitted successfully"
        buttonText="Close"
      />
      <JobApplyComponent
        onSubmit={onSubmit}
        onNewResume={onNewResume}
        isPickedResume={isPickedResume}
        fileName={fileName}
        size={fileSize}
        userProfile={userContext.userInfo}
        handleTextInput={handleTextInput}
      />
    </>
  );
};

export default JobApplyScreen;
