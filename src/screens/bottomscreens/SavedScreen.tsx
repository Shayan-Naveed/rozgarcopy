import React, {useCallback, useContext, useEffect, useState} from 'react';
import {View, Text} from 'react-native';
import SavedComponent from '../../components/main/bottom/SavedComponent';
import {JobItemList} from './HomeScreen';
import MainHeader from '../../components/header/MainHeader';
import {JobInterface, Result} from '../interface/JobInterface';
import {axiosGet} from '../../utils/FetchApi';
import ApiNames from '../../constants/ApiNames';
import {useFocusEffect} from '@react-navigation/native';
import Loading from '../../components/FullScreenLoader';
import Toast from 'react-native-simple-toast';
import {SaveddScreenProps} from '../../@types/NavigationTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AxiosError} from 'axios';
import {userContextType} from '../../@types/ContextTypes';
import UserContext from '../../utils/UserContext';
import {cleanSingle} from 'react-native-image-crop-picker';

const SavedScreen = (props: SaveddScreenProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const userContext = useContext<userContextType>(UserContext);
  useFocusEffect(
    useCallback(() => {
      if (userContext.savedJobs?.length === 0) {
        apiCallForSavedJobs();
      }
    }, [userContext.savedJobs]),
  );

  const apiCallForSavedJobs = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      setIsLoading(true);
      const result = await axiosGet<JobInterface>(
        ApiNames.savedJobs + '?user_id=' + userId,
      );
      console.log('message if no job saved ' + result.msg);
      const status = result.status;
      setIsLoading(false);
      if (status === 200) {
        userContext.updateSavedJobs([...result.results]);
      }
    } catch (error) {
      setIsLoading(false);

      Toast.show('No jobs found.', Toast.LONG);
    }
    setIsLoading(false);
  };

  const onViewJob = (item: Result) => {
    console.log(item);
    props.navigation.navigate('JobDetailScreen', {jobItem: item});
  };

  const goBack = () => {
    props.navigation.goBack();
  };
  return (
    <>
      <Loading isLoading={isLoading} />
      <MainHeader
        title="Saved"
        handHeaderIconClick={goBack}
        hideBackArrow={true}
      />
      <SavedComponent
        jobItemList={userContext.savedJobs}
        onViewJob={onViewJob}
      />
    </>
  );
};
export default SavedScreen;
