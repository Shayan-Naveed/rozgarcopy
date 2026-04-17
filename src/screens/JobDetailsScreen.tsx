import React, {useEffect, useState, useCallback, useContext} from 'react';
import {View, Text, BackHandler} from 'react-native';
import JobApplyComponent from '../components/main/other/JobApplyComponent';
import {JobDetailScreenProps} from '../@types/NavigationTypes';
import JobDetailsComponent from '../components/main/other/JobDetailsComponent';
import {JobItemList} from './bottomscreens/HomeScreen';
import MainHeader from '../components/header/MainHeader';
import {
  GenericMessageResponse,
  JobInterface,
  Result,
  ResultTypes,
} from './interface/JobInterface';
import {axiosDelete, axiosGet, axiosPost} from '../utils/FetchApi';
import ApiNames from '../constants/ApiNames';
import Loading from '../components/FullScreenLoader';
import CustomActionSheet from '../dialognsheet/CustomActionSheet';
import CustomModal from '../dialognsheet/CustomModal';
import Toast from 'react-native-simple-toast';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import {AxiosError} from 'axios';
import {logFirebaseEvent} from '../utils/FirebaseEvents';
import {userContextType} from '../@types/ContextTypes';
import UserContext from '../utils/UserContext';

interface JobDetailsScreenProps {
  // Define your props here
}
const JobDetailsScreen = (props: JobDetailScreenProps) => {
  const userContext = useContext<userContextType>(UserContext);
  // var jobItem: Result = props.route.params.jobItem!!;

  const [isLoading, setIsLoading] = useState(false);
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isApplied, setIsApplied] = useState(false);
  // const [jobItem, setJobItem] = useState<Result | null>(props.route.params.jobItem!!);
  const [jobItem, setJobItem] = useState<Result | null>(null);
  

  // useFocusEffect(
  //   useCallback(() => {
  //     apiCallJobDetail();
  //     console.warn(props.route.params.jobItem?.isApplied);

  //     // if (
  //     //   props.route.params.isApplied === true ||
  //     //   props.route.params.jobItem?.isApplied
  //     // ) {
  //     //   setIsApplied(true);
  //     // }
  //     // if (props.route.params.jobItem?.isSaved) {
  //     //   setIsSaved(true);
  //     // }
  //   }, []),
  // );

  useEffect(() => {
    apiCallJobDetail();
  }, []);

  useEffect(() => {
    if (props.route.params?.isApplied) {
      setIsApplied(props.route.params.isApplied);
      // Post updated, do something with `route.params.post`
      // For example, send the post to the server
    }

    if (props.route.params.jobItem?.isApplied) {
      setIsApplied(props.route.params.jobItem?.isApplied);
    }
  }, [props.route.params?.isApplied]);

  const handleBackButtonClick = () => {
    props.navigation.goBack();
    return true;
  };

  const onChat = (companyId: number) => {
    logFirebaseEvent('User_View_Company');

    props.navigation.navigate('CompanyDetailScreen', {companyId: companyId});
  };

  const onApplyNow = (companyId: number, isApplied: boolean) => {
    // if(props.route.params.jobItem?.isApplied === true){
    //   Toast.show('You have already applied for this job', Toast.LONG);
    //   return;
    // }
    logFirebaseEvent('User_Apply_Job');

    if (isApplied === true || props.route.params.jobItem?.isApplied === true) {
      setIsApplied(true);
      Toast.show(' already applied for this job', Toast.LONG);
    } else {
      props.navigation.navigate('JobApplyScreen', {
        jobItem: props.route.params?.jobItem,
        companyId: companyId,
        isApplied: isApplied,
      });
    }
  };

  const onSave = () => {
    if (isSaved === true) {
      apiCallDeleteSaveJob();
    } else {
      apiCallForSavingJob();
    }
  };

  const apiCallDeleteSaveJob = async () => {
    const userIdString = await AsyncStorage.getItem('user_id');
    const userId = parseInt(userIdString || '0', 10);
    const saveJob = new FormData();
    //todo: change the user_id=1
    saveJob.append('user_id', userId);
    saveJob.append('job_id', props.route.params.jobItem?.id);

    try {
      setIsLoading(true);
      const result = await axiosDelete<GenericMessageResponse>(
        ApiNames.savedJobs +
          '?user_id=' +
          userId +
          '&job_id=' +
          props.route.params.jobItem?.id,
      );
      const status = result.status;

      if (status === 200) {
        let temp = [...userContext.savedJobs];
        let indexToFind = temp.findIndex(
          item => item.id === props.route.params.jobItem?.id,
        );

        if (indexToFind !== -1) {
          temp.splice(indexToFind, 1);
          userContext.updateSavedJobs(temp);
        }

        logFirebaseEvent('User_Unsave_Job');
        setIsSaved(false);
        Toast.show(result.msg, Toast.LONG);
        // props.navigation.goBack();
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallJobDetail = async () => {
    const userIdString = await AsyncStorage.getItem('user_id');
    const userId = parseInt(userIdString || '0', 10);

    const saveJob = new FormData();
    //todo: change the user_id=1
    saveJob.append('user_id', userId);
    saveJob.append('job_id', props.route.params.jobItem?.id);

    try {
      setIsLoading(true);
      const result = await axiosGet<JobInterface>(
        ApiNames.jobDetail +
          '?user_id=' +
          userId +
          '&job_id=' +
          props.route.params.jobItem?.id,
      );
      const status = result.status;

      if (status === 200) {
        setJobItem(result.results[0]);

        // return;
        if (result.results[0].isApplied) {
          setIsApplied(true);
        } else {
          setIsApplied(false);
        }

        if (result.results[0].isSaved) {
          setIsSaved(true);
        } else {
          setIsSaved(false);
        }

        // jobItem = result.results[0];
        setIsSaved(result.results[0].isSaved);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallForSavingJob = async () => {
    const userIdString = await AsyncStorage.getItem('user_id');
    const userId = parseInt(userIdString || '0', 10);
    const saveJob = new FormData();
    //todo: change the user_id=1
    saveJob.append('user_id', userId);
    saveJob.append('job_id', props.route.params.jobItem?.id);
    try {
      setIsLoading(true);
      const result = await axiosPost<GenericMessageResponse>(
        ApiNames.savedJobs,
        saveJob,
      );
      const status = result.status;

      if (status === 200) {
        logFirebaseEvent('User_Saving_Job');
        if (userContext.savedJobs?.length !== 0) {
          userContext.updateSavedJobs([
            props.route.params.jobItem!!,
            ...userContext.savedJobs,
          ]);
        }

        setIsSaved(true);
        Toast.show(result.msg, Toast.LONG);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const onCloseDialog = () => {
    setIsDialogVisible(false);
    // props.navigation.navigate('MainNav')
  };

  const goBack = () => {
    props.navigation.goBack();
  };

  return (
    <>
      <Loading isLoading={isLoading} />
      <CustomModal
        buttonText="Close"
        isVisible={isDialogVisible}
        onClose={onCloseDialog}
        title="Save Job"
        subtitle="Job have been saved succesfully"
      />
      <MainHeader title="Job Details" handHeaderIconClick={goBack} />

      <JobDetailsComponent
        onSave={onSave}
        jobItem={jobItem}
        onChat={onChat}
        onApplyNow={onApplyNow}
        isSaved={isSaved}
        isApplied={isApplied}
      />
    </>
  );
};

export default JobDetailsScreen;
