import React, {useCallback, useEffect, useState, useContext} from 'react';
import {View, Text} from 'react-native';
import AppliesComponent from '../../components/main/bottom/AppliesComponent';
import {
  ApplieScreenProps,
  HomeScreenProps,
  HomeeScreenProps,
} from '../../@types/NavigationTypes';
import {JobItemList} from './HomeScreen';
import {JobInterestInterface} from '../Registration/RegistrationInterface';
import {JobInterface, Result} from '../interface/JobInterface';
import ApiNames from '../../constants/ApiNames';
import {axiosGet} from '../../utils/FetchApi';
import Loading from '../../components/FullScreenLoader';
import {useFocusEffect} from '@react-navigation/native';
import Toast from 'react-native-simple-toast';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AxiosError} from 'axios';
import {logFirebaseEvent} from '../../utils/FirebaseEvents';
import UserContext from '../../utils/UserContext';
import {userContextType} from '../../@types/ContextTypes';

const AppliesScreen = (props: ApplieScreenProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const userContext = useContext<userContextType>(UserContext);
  useFocusEffect(
    useCallback(() => {
      if (userContext.appliedJob?.length === 0) {
        apiCallForAppliesJobs();
      }
    }, [userContext.appliedJob]),
  );

  const apiCallForAppliesJobs = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      setIsLoading(true);
      const result = await axiosGet<JobInterface>(
        ApiNames.appliedJobs + '?user_id=' + userId,
      );
      const status = result.status;

      setIsLoading(false);
      if (status === 200) {
        userContext.updateAppliedJobs([...result.results]);
      }
    } catch (error) {
      setIsLoading(false);
    }
    setIsLoading(false);
  };

  const onStatusJob = (item: Result) => {
    logFirebaseEvent('View_Job_Status');
    props.navigation.navigate('ApplicationStatusScreen', {jobItem: item});
  };
  return (
    <>
      <Loading isLoading={isLoading} />
      <AppliesComponent
        jobItemList={userContext.appliedJob}
        onStatusJob={onStatusJob}
      />
    </>
  );
};

export default AppliesScreen;
