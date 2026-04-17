import React, {useCallback, useEffect, useState} from 'react';
import InboxComponent from '../../components/main/bottom/InboxComponent';
import {AppImages} from '../../utils/AppImages';
import {InboxScreenProps} from '../../@types/NavigationTypes';
import {StatusBar} from 'react-native';
import MainHeader from '../../components/header/MainHeader';
import Toast from 'react-native-simple-toast';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AxiosError} from 'axios';
import ApiNames from '../../constants/ApiNames';

import {quizInterface, ResultsQuiz} from '../interface/quizInterface';
import {ResultsInbox, inboxInterface} from '../interface/inboxInterface';
import Loading from '../../components/FullScreenLoader';
import {axiosGet, axiosPost} from '../../utils/FetchApi';
import {useFocusEffect, useRoute} from '@react-navigation/native';
import {cleanSingle} from 'react-native-image-crop-picker';

let prevData: number[] = [];
const InboxScreen = (props: InboxScreenProps) => {
  const [isSearchOn, setIsSearchOn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [inboxData, setInboxData] = useState<ResultsInbox[]>([]);

  useFocusEffect(
    useCallback(() => {
      if (prevData.length === 0) {
        setIsLoading(true);
      }
      getQuizNotifications();
    }, []),
  );
  const getQuizNotifications = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      const result = await axiosGet<inboxInterface>(
        ApiNames.getInbox + '?user_id=' + userId,
      );
      const status = result.status;
      if (status === 200) {
        let filteredData = result.results.filter(
          item => !prevData.includes(item.id),
        );
        prevData = [];
        result.results.forEach(item => {
          prevData.push(item.id);
        });
        setInboxData(prevData => {
          return [...filteredData.reverse(), ...prevData];
        });
      }

      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
      setIsLoading(false);
    }
  };

  const quizPress = (item: ResultsInbox) => {
    if (item.type === 'Interview') {
      props.navigation.navigate('StartQuizScreen', {
        jobId: item.job_id,
        title: item.title,
      });
    }
    let temp = [...inboxData];
    let indexToFind = inboxData.findIndex(val => val.id === item.id);
    temp[indexToFind].is_read = true;
    setInboxData(temp);
    readInboxMessage(item.id);
  };

  const readInboxMessage = async (messageId: number) => {
    try {
      const result = await axiosPost<inboxInterface>(
        ApiNames.readInbox + '?message_id=' + messageId,
        {},
      );
    } catch (error) {}
  };

  const onSearchCross = () => {
    setIsSearchOn(false);
  };
  const handleBackIconPress = () => {
    props.navigation.goBack();
  };
  return (
    <>
      <MainHeader
        title="Inbox"
        handHeaderIconClick={handleBackIconPress}
        hideBackArrow={true}
      />
      <StatusBar backgroundColor={'white'} barStyle="dark-content" />
      <Loading isLoading={isLoading} />
      <InboxComponent
        isSearchOn={isSearchOn}
        onSearchCross={onSearchCross}
        inboxData={inboxData}
        quizPress={quizPress}
        // handleBackIconPress={handleBackIconPress}
      />
    </>
  );
};

export default InboxScreen;
