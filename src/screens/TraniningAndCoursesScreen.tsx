import React, {useEffect} from 'react';
import {View, Text, BackHandler} from 'react-native';
import {TrainingAndCoursesScreenProps} from '../@types/NavigationTypes';
import TraniningAndCoursesComponent from '../components/main/other/TraniningAndCoursesComponent';
import {TrainingAndCoursesItems} from './bottomscreens/HomeScreen';
import MainHeader from '../components/header/MainHeader';
import {AppImages} from '../utils/AppImages';

const TraniningAndCoursesScreen = (props: TrainingAndCoursesScreenProps) => {
  const trainingAndCoursesList: TrainingAndCoursesItems[] = [
    {
      imageUrl: AppImages.job1,
      title: 'UIUX',
      subtitle: 'Human Computer Interaction ( HCI )',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },
    {
      imageUrl: AppImages.job2,
      title: 'Development',
      subtitle: 'Execuation Language Course',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },

    {
      imageUrl: AppImages.job3,
      title: 'Development',
      subtitle: 'Angular 6.0 Developer Course',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },

    {
      imageUrl: AppImages.job1,
      title: 'UIUX',
      subtitle: 'Human Computer Interaction ( HCI )',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },
    {
      imageUrl: AppImages.job1,
      title: 'Development',
      subtitle: 'Execuation Language Course',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },

    {
      imageUrl: AppImages.job2,
      title: 'Development',
      subtitle: 'Angular 6.0 Developer Course',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },

    {
      imageUrl: AppImages.job3,
      title: 'UIUX',
      subtitle: 'Human Computer Interaction ( HCI )',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },
    {
      imageUrl: AppImages.job1,
      title: 'Development',
      subtitle: 'Execuation Language Course',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },

    {
      imageUrl: AppImages.job2,
      title: 'Development',
      subtitle: 'Angular 6.0 Developer Course',
      name: 'Don Norman',

      description: '50+ courses',
      btnText: 'Start Journey',
    },
  ];

  // useEffect(() => {
  //     BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
  //     return () => {
  //         BackHandler.removeEventListener(
  //             'hardwareBackPress',
  //             handleBackButtonClick,
  //         );
  //     };
  // }, []);

  // const handleBackButtonClick = () => {
  //     props.navigation.goBack();
  //     return true;
  // };

  const onCardClick = () => {
    props.navigation.navigate('TrainingAndCoursesVideoScreen', {
      trainingAndCourses: trainingAndCoursesList,
    });
  };

  const goBack = () => {
    props.navigation.goBack();
  };

  return (
    <>
      <MainHeader title="Training & Courses" handHeaderIconClick={goBack} />

      <TraniningAndCoursesComponent
        trainingAndCoursesList={trainingAndCoursesList}
        onCardClick={onCardClick}
      />
    </>
  );
};

export default TraniningAndCoursesScreen;
