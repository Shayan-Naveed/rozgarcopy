import React from 'react';
import {View, Text} from 'react-native';
import MainHeader from '../components/header/MainHeader';
import {ProjectScreenProps} from '../@types/NavigationTypes';
import ProjectComponent from '../components/main/other/profile/ProjectComponent';

const ProjectScreen = (props: ProjectScreenProps) => {
  const goBack = () => {
    props.navigation.goBack();
  };
  return (
    <>
      <MainHeader
        title="Project"
        fromScreen="job_preference"
        handHeaderIconClick={goBack}
      />
      <ProjectComponent />
    </>
  );
};

export default ProjectScreen;
