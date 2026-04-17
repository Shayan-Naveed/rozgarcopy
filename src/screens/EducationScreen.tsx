import React from 'react';
import { View, Text } from 'react-native';
import MainHeader from '../components/header/MainHeader';
import EducationComponent from '../components/main/other/profile/EducationComponent';
import { EducationScreenProps } from '../@types/NavigationTypes';


const EducationScreen =(props: EducationScreenProps) => {
  const goBack = () => {
    props.navigation.goBack();
  }
  return (
    <>
    <MainHeader title='Education' fromScreen='job_preference' handHeaderIconClick={goBack} />

    <EducationComponent />
  </>
  );
};

export default EducationScreen;