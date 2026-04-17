import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, BackHandler} from 'react-native';
import Loading from '../../components/FullScreenLoader';
import MainHeader from '../../components/header/MainHeader';
import {LeaderBoardScreenProps} from '../../@types/NavigationTypes';
import LeaderBoard from '../../components/triviacomponents/LeaderBoard';
import {QuizResult, QuizLeaderBoard} from '../interface/LeaderBoardInterface';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AxiosError} from 'axios';
import ApiNames from '../../constants/ApiNames';
import {axiosGet} from '../../utils/FetchApi';
import {quizInterface} from '../interface/quizInterface';
import Toast from 'react-native-simple-toast';
import {useFocusEffect} from '@react-navigation/native';

const LeaderBoardScreen = (props: LeaderBoardScreenProps) => {
  const [leaderBoardData, setleaderBoardData] = useState<QuizResult | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButton);
    getLeaderBoard();
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
    };
  }, []);

  const handleBackButton = () => {
    props.navigation.navigate('InboxScreen');
    return true;
  };
  const getLeaderBoard = async () => {
    try {
      setIsLoading(true);
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      const result = await axiosGet<QuizLeaderBoard>(
        ApiNames.leaderBoard +
          '?user_id=' +
          userId +
          '&job_id=' +
          props.route.params.jobId,
      );
      const status = result.status;
      if (status === 200) {
        setleaderBoardData(result.results);
      } else {
        Toast.show('Something went wrong. Please try again.', Toast.LONG);
      }
      setIsLoading(false);
    } catch (error) {
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
      setIsLoading(false);
    }
  };
  const handleBackIconPress = () => {
    props.navigation.navigate('InboxScreen');
  };
  return (
    <>
      <MainHeader
        title="Assessment Results"
        handHeaderIconClick={handleBackIconPress}
        fromScreen="LeaderBoard"
      />
      <Loading isLoading={isLoading} />
      <LeaderBoard
        handleBackIconPress={handleBackIconPress}
        leaderBoardData={leaderBoardData}
        title={props.route.params.title}
      />
    </>
  );
};

export default LeaderBoardScreen;
