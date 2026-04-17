import React, { useEffect } from 'react';
import { View, Text, BackHandler } from 'react-native';
import PersonalDetailsComponent from '../components/main/other/profile/PersonalDetailsComponent';
import { HomeeScreenProps, PersonalDetailsScreenProps } from '../@types/NavigationTypes';
import MainHeader from '../components/header/MainHeader';


const PersonalDetailsScreen =(props: PersonalDetailsScreenProps) => {

   

      const goBack =()=>{
        props.navigation.goBack();
      }
    
  
  return (
    <>
    <MainHeader title='Personal Details' fromScreen='job_preference' handHeaderIconClick={goBack} />

    <PersonalDetailsComponent/>
    </>
  );
};

export default PersonalDetailsScreen;