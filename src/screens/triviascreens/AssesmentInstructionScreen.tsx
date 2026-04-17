import React, {useEffect, useState} from 'react';
import {View, Text} from 'react-native';
import {AssesmentInstructionScreenProps} from '../../@types/NavigationTypes';
import MainHeader from '../../components/header/MainHeader';
import AssessmentInstruction from '../../components/triviacomponents/AssessmentInstruction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiNames from '../../constants/ApiNames';
import {axiosGet} from '../../utils/FetchApi';
import {inboxInterface} from '../interface/inboxInterface';
import {
  instructionsInterface,
  instructionsResult,
} from '../interface/InstructionsInterface';
import Loading from '../../components/FullScreenLoader';
let instructions: string[] = [];
const AssesmentInstructionScreen = (props: AssesmentInstructionScreenProps) => {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (instructions?.length === 0) {
      getQuizNotifications();
    }
  }, []);

  const getQuizNotifications = async () => {
    try {
      setIsLoading(true);
      const result = await axiosGet<instructionsInterface>(
        ApiNames.quizInstructions,
      );

      const status = result.status;
      if (status === 200) {
        let data = result.results;
        let instructionsItem = data.find(
          item => item.name === 'triviaInstructions',
        );
        if (instructionsItem && instructionsItem.enabled) {
          instructions = instructionsItem.value.split('/br');
        }
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  };

  const handleBackIconPress = () => {
    props.navigation.goBack();
  };
  return (
    <>
      <MainHeader
        title="Assessment Instructions"
        handHeaderIconClick={handleBackIconPress}
      />
      <Loading isLoading={isLoading} />
      <AssessmentInstruction instructions={instructions} />
    </>
  );
};

export default AssesmentInstructionScreen;
