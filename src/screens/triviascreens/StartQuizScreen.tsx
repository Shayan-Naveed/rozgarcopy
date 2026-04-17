import React, {useEffect, useState} from 'react';
import {View, Text} from 'react-native';
import {StartQuizScreenProps} from '../../@types/NavigationTypes';
import MainHeader from '../../components/header/MainHeader';
import StartQuiz from '../../components/triviacomponents/StartQuiz';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {IquizQuestion, quizInterface} from '../interface/quizInterface';
import ApiNames from '../../constants/ApiNames';
import {axiosGet} from '../../utils/FetchApi';
import Toast from 'react-native-simple-toast';
import Loading from '../../components/FullScreenLoader';

//let quizData: IquizQuestion[] = [];
let expiryDate = '';
let isExpired = false;
let isAttempted = false;
let quizData: IquizQuestion[] | null = null;

const testingdata: IquizQuestion[] = [
  {
    id: 1,
    title:
      'what is capital of pakistanwhat is capital of pakistan.what is capital of pakistan.what is capital of pakistan.what is capital of pakistan,what is capital of pakistan,what is capital of pakistan',
    choices: [
      {
        id: 1,
        choice: 'Islamabad',
        isCorrect: true,
      },
      {
        id: 2,
        choice: 'Queta',
        isCorrect: false,
      },
      {
        id: 3,
        choice: 'RawalPindi',
        isCorrect: false,
      },
      {
        id: 4,
        choice: 'Gujarkhan',
        isCorrect: false,
      },
    ],
  },
  {
    id: 1,
    title:
      'what is capital of pakistan.what is capital of pakistan,what is capital ',
    choices: [
      {
        id: 1,
        choice: 'Islamabad',
        isCorrect: true,
      },
      {
        id: 2,
        choice: 'Queta',
        isCorrect: false,
      },
      {
        id: 3,
        choice: 'RawalPindi',
        isCorrect: false,
      },
      {
        id: 4,
        choice: 'Gujarkhan',
        isCorrect: false,
      },
    ],
  },
];

const StartQuizScreen = (props: StartQuizScreenProps) => {
  const jobId: number = props.route.params?.jobId!!;
  const title: string = props.route.params.title!!;
  const [isLoading, setIsLoading] = useState(false);

  // const jobID = props.route.jobId;

  useEffect(() => {
    expiryDate = '';
    isExpired = false;
    quizData = null;
    isAttempted = false;
    getQuestions();
  }, []);
  const getQuestions = async () => {
    try {
      setIsLoading(true);
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      const result = await axiosGet<quizInterface>(
        ApiNames.getQuiz +
          '?user_id=' +
          userId +
          '&job_id=' +
          props.route.params.jobId,
      );
      
      const status = result.status;
      if (status === 200) {
        expiryDate = result.results.expiryDate;
        isExpired = result.results.quizExpired;
        if (result.results.question) {
         quizData = result.results.question;
        
        } 
        else {
          quizData = [];
        }
        isAttempted = result.results.alreadyAttempted;
        
        
  setIsLoading(false);
      } 
      else {
        Toast.show('Something went wrong. Please try again.', Toast.LONG);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.error('Error:', error);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };
  const onBackIconPress = () => {
    props.navigation.goBack();
  };
  const onAssessmentInstructionPressed = () => {
    props.navigation.navigate('AssesmentInstructionScreen');
  };
  const onStartQuizPressed = () => {
    if (isAttempted) {
      props.navigation.navigate('LeaderBoardScreen', {
        jobId: props.route.params.jobId,
        title: title,
      });
    } else {
      props.navigation.navigate('AssessmentTestScreen', {
        quizData,
        jobId,
        title,
      });
    }
    // props.navigation.navigate('leaderBoardScreen');
  };  
  const onCancelPressed = () => {
    props.navigation.goBack();
  };
  return (
    <>
      <MainHeader
        title="Assessment Test"
        handHeaderIconClick={onBackIconPress}
      />
      <Loading isLoading={isLoading} />
      <StartQuiz
        onAssessmentInstructionPressed={onAssessmentInstructionPressed}
        onStartQuizPressed={onStartQuizPressed}
        expiryDate={expiryDate}
        isLoading={isLoading}
        isExpired={isExpired}
        onCancelPressed={onCancelPressed}
        isAttempted={isAttempted}
        quizData={quizData}
        //jobItem={jobItem}
      />
    </>
  );
};

export default StartQuizScreen;
