import React, {useEffect, useState, useContext} from 'react';
import {View, Text} from 'react-native';
import ApplicationStatusComponent from '../components/main/other/ApplicationStatusComponent';
import {JobItemList} from './bottomscreens/HomeScreen';
import {ApplicationStatusScreenProps} from '../@types/NavigationTypes';
import {Result} from './interface/JobInterface';
import MainHeader from '../components/header/MainHeader';
import {axiosDelete, axiosGet, axiosPost} from '../utils/FetchApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {userContextType} from '../@types/ContextTypes';
import UserContext from '../utils/UserContext';
import Toast from 'react-native-simple-toast';
import {AxiosError} from 'axios';
import ApiNames from '../constants/ApiNames';
import Loading from '../components/FullScreenLoader';
import {
  GenericMessageResponse,
  JobInterface,
  ResultTypes,
} from './interface/JobInterface';
const ApplicationStatusScreen = (props: ApplicationStatusScreenProps) => {
  const userContext = useContext<userContextType>(UserContext);
  // var jobItem: Result = props.route.params.jobItem!!;
  const [isLoading, setIsLoading] = useState(false);
  const [jobItem, setJobItem] = useState<Result | null>(null);

  useEffect(() => {
    getJobStatusDetails();
  }, []);

  //const jobItem: Result = props.route.params.jobItem;

  const goBack = () => {
    props.navigation.goBack();
  };

  const getJobStatusDetails = async () => {
    try {
      setIsLoading(true);

      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      const result = await axiosGet<JobInterface>(
        ApiNames.getJobStatus +
          '?user_id=' +
          userId +
          '&job_id=' +
          props.route.params.jobItem?.id,
      );

      const status = result.status;

      if (status === 200) {
        //result.results[0].view_date = formatDate("2023-10-25 13:08:28")
        setJobItem(result.results[0]);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      if (error instanceof AxiosError) {
        {
          Toast.show('Something went wrong. Please try again.', Toast.LONG);
        }
      }
    }
  };
  return (
    <>
      <MainHeader title="Application Status" handHeaderIconClick={goBack} />
      <Loading isLoading={isLoading} />
      <ApplicationStatusComponent jobItem={jobItem} />
    </>
  );
};

export default ApplicationStatusScreen;
