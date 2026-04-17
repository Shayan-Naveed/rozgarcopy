import React from 'react';
import {View, Text} from 'react-native';
import MainHeader from '../components/header/MainHeader';
import {TrainingAndCoursesVideoScreenProps} from '../@types/NavigationTypes';
import TrainingAndCoursesVideoComponent from '../components/main/other/TrainingAndCoursesVideoComponent';
import {AppImages} from '../utils/AppImages';
import {TrainingAndCoursesItems} from './bottomscreens/HomeScreen';

const TrainingAndCoursesVideoScreen = (
  props: TrainingAndCoursesVideoScreenProps,
) => {
  // const trainingAndCoursesvideosList = props.route.params.trainingAndCourses;
  const trainingAndCoursesList: TrainingAndCoursesItems[] = [
    {
      imageUrl: AppImages.training1,
      title: 'UIUX',
      subtitle: 'Human Computer Interaction ( HCI )',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },
    {
      imageUrl: AppImages.training2,
      title: 'Development',
      subtitle: 'Execuation Language Course',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },

    {
      imageUrl: AppImages.training3,
      title: 'Development',
      subtitle: 'Angular 6.0 Developer Course',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },

    {
      imageUrl: AppImages.training4,
      title: 'UIUX',
      subtitle: 'Human Computer Interaction ( HCI )',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },
  ];
  const goBack = () => {
    props.navigation.goBack();
  };

  const onPlayClick = () => {};
  return (
    <>
      <MainHeader
        fromScreen="training_and_courses_videos"
        handHeaderIconClick={goBack}
      />
      <TrainingAndCoursesVideoComponent
        onPlayClick={onPlayClick}
        trainingAndCoursesList={trainingAndCoursesList}
      />
    </>
  );
};

export default TrainingAndCoursesVideoScreen;
