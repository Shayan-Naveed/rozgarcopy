import React from 'react';
import { View, Text } from 'react-native';
import { JobPreferenceScreenProps } from '../@types/NavigationTypes';
import JobPreferenceComponent from '../components/main/other/profile/JobPreferenceComponent';
import MainHeader from '../components/header/MainHeader';



const JobPreferenceScreen =(props: JobPreferenceScreenProps) => {

  const goBack =()=>{
    props.navigation.goBack();
  }
  return (
    <>
    <MainHeader title='Job Preference' fromScreen='job_preference' handHeaderIconClick={goBack} />

<JobPreferenceComponent/>
    </>
  );
};

export default JobPreferenceScreen;