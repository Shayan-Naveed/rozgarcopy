import React, {useEffect, useState, useContext} from 'react';
import {View, Text, BackHandler, AppState} from 'react-native';
import {GettingStartedScreenProps} from '../../@types/NavigationTypes';
import GettingStarted from '../../components/registration/GettingStarted';
import MainHeader from '../../components/header/MainHeader';
import UserContext from '../../utils/UserContext';
import {userContextType} from '../../@types/ContextTypes';

export interface CarouselItem {
  id: number;
  imageUrl: string;
  title: string;
  btnString: string;
}

const GettingStartedScreen = (props: GettingStartedScreenProps) => {
  const [currComponent, setCurrComponent] = useState('number');
  const [activeSlide, setActiveSlide] = useState(0);
  const [hideEndText, sethideEndText] = useState(false);
  const userContext = useContext<userContextType>(UserContext);

  const goBack = () => {
    props.navigation.goBack();
  };

  const onSkip = () => {
    // props.navigation.navigate('BasicInfoScreen');
    userContext.updateScreenState(1);
  };
  //not using this
  const gettingStartedList: CarouselItem[] = [
    {
      id: 0,
      imageUrl: require('../../assets/images/getting_started1.webp'),
      title: 'Your search for the next dream job is over with Job Up',
      btnString: 'Next',
    },
    {
      id: 1,
      imageUrl: require('../../assets/images/getting_started2.webp'),
      title: "Find your success with Job Up. Let's begin",
      btnString: 'Get Started',
    },
  ];

  const updateActiveSlide = (val: number): void => {
    if (val === 0) {
      sethideEndText(false);
    }
    if (val === 1) {
      sethideEndText(true);
    }
    if (val === 2) {
      userContext.updateScreenState(1);
    } else {
      setActiveSlide(val);
    }
  };

  const handleBackButtonClick = () => {
    if (activeSlide === 0) {
      BackHandler.exitApp();
    } else {
      sethideEndText(false);
      setActiveSlide(0);
    }

    return true;
  };
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      BackHandler.removeEventListener(
        'hardwareBackPress',
        handleBackButtonClick,
      );
    };
  }, [activeSlide]);

  return (
    <>
      <MainHeader
        handHeaderIconClick={goBack}
        hideBackArrow={true}
        hideEndText={hideEndText}
        onSkip={onSkip}
      />
      <GettingStarted
        updateActiveSlide={updateActiveSlide}
        carousalItem={gettingStartedList}
        activeSlide={activeSlide}
      />
    </>
  );
};

export default GettingStartedScreen;
