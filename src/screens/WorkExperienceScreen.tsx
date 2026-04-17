import React from 'react';
import {View, Text} from 'react-native';
import WorkExperienceComponent from '../components/main/other/profile/WorkExperienceComponent';
import MainHeader from '../components/header/MainHeader';
import {WorkExperienceScreenProps} from '../@types/NavigationTypes';

const WorkExperienceScreen = (props: WorkExperienceScreenProps) => {
  const goBack = () => {
    props.navigation.goBack();
  };
  return (
    <>
      <MainHeader
        title="Job Preference"
        fromScreen="job_preference"
        handHeaderIconClick={goBack}
      />

      <WorkExperienceComponent />
    </>
  );
};

export default WorkExperienceScreen;
