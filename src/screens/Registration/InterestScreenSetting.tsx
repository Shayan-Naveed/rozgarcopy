import React, {useContext, useEffect, useState} from 'react';
import {
  InterestScreenSettingsProps,
  InterestsScreenProps,
} from '../../@types/NavigationTypes';
import Interests from '../../components/registration/Interests';
import CheckedSVG from '../../assets/svg/checked_svg.svg';
import UnCheckedSVG from '../../assets/svg/unchecked_svg.svg';
import {axiosGet, axiosPost} from '../../utils/FetchApi';
import ApiNames from '../../constants/ApiNames';
import {
  ECollarJob,
  JobInterestInterface,
  SaveStatus,
} from './RegistrationInterface';
import UserContext from '../../utils/UserContext';
import Loading from '../../components/FullScreenLoader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomModal from '../../dialognsheet/CustomModal';
import Toast from 'react-native-simple-toast';
import MainHeader from '../../components/header/MainHeader';
import InterestsSettings from '../../components/registration/InterestsSettings';
import {AxiosError} from 'axios';
import {AppToasts} from '../../utils/AppToasts';

export interface InterestList {
  svg: React.ReactNode;
  title: string;
  isChecked: boolean;
}

const InitialInterestList: InterestList[] = [
  {
    svg: CheckedSVG,
    title: 'Engineering',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'Health Care',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'ICT',
    isChecked: false,
  },
  {
    svg: CheckedSVG,
    title: 'Administrator',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'Design',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'Marketing',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'Mechanic',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'ICT',
    isChecked: false,
  },
  {
    svg: CheckedSVG,
    title: 'Administrator',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'Design',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'Marketing',
    isChecked: false,
  },
  {
    svg: CheckedSVG,
    title: 'Programming',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'ICT',
    isChecked: false,
  },
  {
    svg: CheckedSVG,
    title: 'Administrator',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'Design',
    isChecked: false,
  },
  {
    svg: UnCheckedSVG,
    title: 'Marketing',
    isChecked: false,
  },
];

const InterestScreenSettings = (props: InterestScreenSettingsProps) => {
  var selectedInterests: Array<ECollarJob> = [];
  var selectedInterestsIndex: number[] = [];
  const [interestList, setInterestList] = useState<ECollarJob[] | undefined>(
    [],
  );
  const [whiteCollorInterest, setWhiteCollarInterests] = useState<
    ECollarJob[] | undefined
  >([]);
  const [blueCollorInterest, setBlueCollarInterests] = useState<
    ECollarJob[] | undefined
  >([]);
  const [whiteOrBlueCollar, setwhiteOrBlueCollar] = useState(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const userContext = useContext(UserContext);
  const [isDialogVisible, setIsDialogVisible] = useState(false);

  const handleBackButtonClick = () => {
    props.navigation.goBack();
    return true;
  };

  useEffect(() => {
    AsyncStorage.getItem('user_id');
    apiCallForInterests();
  }, []);

  const onWhiteOrBlueCollar = (num: number) => {
    if (num === 0) {
      setwhiteOrBlueCollar(1);
      setInterestList(blueCollorInterest);
    } else {
      setwhiteOrBlueCollar(0);
      setInterestList(whiteCollorInterest);
    }
  };

  const apiCallForInterests = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      setIsLoading(true);
      const result = await axiosGet<JobInterestInterface>(
        ApiNames.interest + '?user_id=' + userId,
      );
      const status = result.status;

      if (status === 200) {
        userContext.updateJobInterests(result);
        setWhiteCollarInterests(result.results.whiteCollarJob);
        setBlueCollarInterests(result.results.blueCollarJob);
        const whiteCI = result.results.whiteCollarJob;
        setInterestList(whiteCI);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallSaveInterests = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      const data = {};
      setIsLoading(true);
      const result = await axiosPost<SaveStatus>(
        ApiNames.saveInterest +
          '?user_id=' +
          userId +
          '&user_interest=' +
          '[' +
          selectedInterestsIndex +
          ']',
        data,
      );
      const status = result.status;
      setIsLoading(false);

      if (status === 200) {
        props.navigation.goBack();
        userContext.updateIsInterestChanged(true);
      } else {
      }
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const onCloseDialog = () => {
    setIsDialogVisible(false);
    // props.navigation.navigate('MainNav');
  };

  const handleOnNav = () => {
    if (whiteCollorInterest !== undefined && blueCollorInterest !== undefined) {
      const whiteCollarInterests =
        whiteCollorInterest.filter(job => job.user_has_interest) || [];
      const blueCollarInterests =
        blueCollorInterest.filter(job => job.user_has_interest) || [];
      selectedInterests.push(...blueCollarInterests, ...whiteCollarInterests);
      // selectedInterestsIndex = selectedInterests.map((_, index) => index);
      selectedInterests.forEach((interest, index) => {
        if (interest.user_has_interest) {
          selectedInterestsIndex.push(interest.id);
        }
      });
    }

    const allInterestsFalse = selectedInterests.every(
      job => !job.user_has_interest,
    );

    if (allInterestsFalse) {
      // Show a toast here
      Toast.show(AppToasts.select_interest, Toast.LONG);
    } else {
      apiCallSaveInterests();
    }
  };

  const handleIsChecked = (index: number) => {
    if (whiteOrBlueCollar === 0) {
      setWhiteCollarInterests(prevInterestList => {
        if (prevInterestList) {
          const updatedInterestList = [...prevInterestList];
          updatedInterestList[index] = {
            ...updatedInterestList[index],
            user_has_interest: !updatedInterestList[index].user_has_interest,
          };
          setInterestList(updatedInterestList);
          return updatedInterestList;
        }
      });
    } else {
      setBlueCollarInterests(prevInterestList => {
        if (prevInterestList) {
          const updatedInterestList = [...prevInterestList];
          updatedInterestList[index] = {
            ...updatedInterestList[index],
            user_has_interest: !updatedInterestList[index].user_has_interest,
          };
          setInterestList(updatedInterestList);
          return updatedInterestList;
        }
      });
    }
  };

  return (
    <>
      <CustomModal
        buttonText="Close"
        title="Job Interests"
        subtitle="Interests have been added successfully!"
        isVisible={isDialogVisible}
        onClose={onCloseDialog}
      />

      <MainHeader
        title="Choose your interest"
        handHeaderIconClick={handleBackButtonClick}
      />

      <Loading isLoading={isLoading} />
      <InterestsSettings
        interestsList={interestList}
        handleIsChecked={handleIsChecked}
        handleOnNav={handleOnNav}
        whiteOrBlueCollar={whiteOrBlueCollar}
        onWhiteOrBlueCollar={onWhiteOrBlueCollar}
      />
    </>
  );
};

export default InterestScreenSettings;
