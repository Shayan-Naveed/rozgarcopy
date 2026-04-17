import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useContext,
} from 'react';
import {
  View,
  Text,
  StatusBar,
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
  BackHandler,
  PermissionsAndroid,
  Platform,
  Linking,
} from 'react-native';
import HomeComponent from '../../components/main/bottom/HomeComponent';
import {HomeeScreenProps} from '../../@types/NavigationTypes';
import MainHeader from '../../components/header/MainHeader';
import {Source} from 'react-native-fast-image';
import {axiosGet, axiosPost} from '../../utils/FetchApi';
import {JobInterface, Result} from '../interface/JobInterface';
import ApiNames from '../../constants/ApiNames';
import Loading from '../../components/FullScreenLoader';
import {useFocusEffect} from '@react-navigation/native';
import Toast from 'react-native-simple-toast';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomModal from '../../dialognsheet/CustomModal';
import {AxiosError} from 'axios';
import {userContextType} from '../../@types/ContextTypes';
import UserContext from '../../utils/UserContext';
import {ScrollView} from 'react-native-gesture-handler';
import {logFirebaseEvent} from '../../utils/FirebaseEvents';
import {IuserInfo} from '../../@types/CommonTypes';
import {ProfileInterface} from '../interface/ProfileInterface';
import {AppImages} from '../../utils/AppImages';
import DemoVideoPopup from '../../components/common/DemoVideoPopup';
import {AppToasts} from '../../utils/AppToasts';
import {IAppUpdateResponse} from '../Registration/RegistrationInterface';
import DeviceInfo from 'react-native-device-info';
export interface TrainingAndCoursesItems {
  imageUrl: Source;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  btnText: string;
}
export interface JobItemList {
  img: string;
  title: string;
  subtitle: string;
  city: string;
  experience: string;
  timeDuration: string;
  description: string;
  postedOn: string;
  salaryRange: string;
}
export interface CategoryList {
  name: string;
  isChecked: boolean;
}
export interface RenderJobItemProps {
  item: Result;
  onViewJob: (item: Result) => void;
}
const categoryList: CategoryList[] = [
  {
    name: 'Recent Jobs',
    isChecked: true,
  },
  {
    name: 'Recommendations',
    isChecked: false,
  },
  {
    name: 'Popular Jobs',
    isChecked: false,
  },
];
var jobPopularItemResult: Result[] = [];
var jobRecommendedItemResult: Result[] = [];
var jobRecentItemResult: Result[] = [];
var searchedItemResult: Result[] = [];
const trainingAndCoursesList: TrainingAndCoursesItems[] = [
  {
    imageUrl: require('../../assets/images/getting_started1.webp'),
    title: 'UIUX',
    name: 'Don Norman',
    subtitle: 'BootCamp Training',
    description: '50+ courses',
    btnText: 'Start Journey',
  },
  // {
  //   imageUrl: require('../../assets/images/getting_started2.webp'),
  //   title: 'Development',
  //   subtitle: 'Web Training',
  //   name: 'John Delphi',
  //   description: '50+ courses',
  //   btnText: 'Start Journey',
  // },
];
const HomeScreen = (props: HomeeScreenProps) => {
  const [isWatchNowModalVisible, setWatchNowModalVisible] = useState(false);
  const [profileImage, setProfileImage] = useState('');
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogSubTitle, setDialogSubTitle] = useState('');
  const [dialogbtn1Text, setDialogbtn1Text] = useState('');
  const [dialogbtn2Text, setDialogbtn2Text] = useState('');
  const [dialogIsYesOrNo, setDialogIsYesOrNo] = useState(false);
  const [dialogImageUrl, setDialogImageUrl] = useState<Source>();
  const [activeSlide, setActiveSlide] = useState(0);
  const [textInput, setTextInput] = useState('');
  const [category, setCategory] = useState('');
  const [catList, setCategoryList] = useState(categoryList);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [jobItemResult, setJobItemResult] = useState<Result[]>([]);
  const [isSearchOn, setIsSearchOn] = useState(false);
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const [stickCategoriesUp, setStickCategoriesUp] = useState(false);
  const [showAppUpdatePopup, setShowAppUpdatePopup] = useState(false);
  const [forceUpdate, setForceUpdate] = useState(false);
  const userContext = useContext<userContextType>(UserContext);
  const flatListRef = useRef<FlatList>();
  const scrollViewRef = useRef<ScrollView>();

  const abc = (num: number) => {
    let res = num * 100;
    res = res / 932;
    console.warn('percentage : ', res);
  };

  useEffect(() => {
    requestNotificationPermission();
    abc(119.12);
    checkVideoDemoVisibility();
    // apiCallForPopularJobs();
    apiCallForRecentJobs();
    apiCallForProfileData();
    checkAppUpdate();
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (category === 'Recommendations' && userContext.isIntereestChange) {
        apiCallForRecommendationJobs();
      }
    }, [userContext.isIntereestChange, category]),
  );

  useEffect(() => {
    const focusListener = props.navigation.addListener('focus', () => {
      BackHandler.addEventListener('hardwareBackPress', backHandlerCallback);
    });

    const blurListener = props.navigation.addListener('blur', () => {
      BackHandler.removeEventListener('hardwareBackPress', backHandlerCallback);
      setIsDialogVisible(false);

      return () => {
        focusListener;
        blurListener;
      };
    });
  }, []);

  const checkAppUpdate = async () => {
    try {
      let appVersion = parseInt(DeviceInfo.getBuildNumber());
      let endpoint = `${ApiNames.appVersion}?os=${Platform.OS}`;
      const response: IAppUpdateResponse = await axiosGet(endpoint);
      console.log('App update rsposne ::::', response);
      if (response.status === 200) {
        if (parseInt(response.results.force_version) > appVersion) {
          setIsLoading(false);
          setTimeout(() => {
            setShowAppUpdatePopup(true);
            setForceUpdate(true);
          }, 500);
          logFirebaseEvent('App_Update_Popup_Force');
        } else if (parseInt(response.results.version) > appVersion) {
          setIsLoading(false);
          setTimeout(() => {
            setShowAppUpdatePopup(true);
          }, 500);
          logFirebaseEvent('App_Update_Popup');
        }
      } else {
      }
    } catch (error) {
      console.log('checkAppUpdate error :', error);
    }
  };

  const requestNotificationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('notifications enabled_________________');
      } else {
        console.log('Notification permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const backHandlerCallback = () => {
    setDialogImageUrl(AppImages.logout);
    setDialogTitle('Exit');
    setDialogSubTitle('Are you sure you want to exit JobUp?');
    setDialogIsYesOrNo(true);
    setDialogbtn1Text('Cancel');
    setDialogbtn2Text('Yes');
    setIsDialogVisible(true);
    setDialogIsYesOrNo(true);
    return true;
  };

  const checkVideoDemoVisibility = async () => {
    try {
      let visibilty = await AsyncStorage.getItem('videoDemoVisibilityStatus');
      if (!visibilty) {
        await AsyncStorage.setItem('videoDemoVisibilityStatus', '1');
        setDialogImageUrl(AppImages.watch_logoo);
        setDialogTitle('How it Works');
        setDialogSubTitle(
          'Watch tutorial to get an idea about how this app works',
        );
        setDialogIsYesOrNo(true);
        setDialogbtn1Text('Cancel');
        setDialogbtn2Text('Watch Now');
        setIsDialogVisible(true);
      }
    } catch (e) {}
  };
  const onYes = async () => {
    if (dialogbtn2Text === 'Watch Now') {
      setWatchNowModalVisible(true);
      setIsDialogVisible(false);
    } else if (dialogbtn2Text === 'Yes') {
      BackHandler.exitApp();
    }
  };
  const onCloseVideoPopup = () => {
    setWatchNowModalVisible(false);
  };

  const apiCallForProfileData = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      // setIsLoading(true);
      const result = await axiosGet<ProfileInterface>(
        ApiNames.profileData + '?user_id=' + userId,
      );
      const status = result.status;

      if (status === 200) {
        userContext.updateUserInfo(result.results as IuserInfo);
      }
      // setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallForPopularJobs = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      setIsLoading(true);
      const result = await axiosGet<JobInterface>(
        ApiNames.popularJobs + '?user_id=' + userId,
      );
      const status = result.status;

      if (status === 200) {
        jobPopularItemResult = [];
        jobPopularItemResult = result.results;
        setJobItemResult(jobPopularItemResult);
        scrollToIndex(0);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const formatSalary = (salary: number): string => {
    if (salary >= 1000) {
      return (salary / 1000).toFixed(0) + 'k';
    } else {
      return salary.toString();
    }
  };
  const apiCallForRecommendationJobs = async () => {
    try {
      setIsLoading(true);
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      const result = await axiosGet<JobInterface>(
        ApiNames.recommendedJobs + '?user_id=' + userId,
      );
      const status = result.status;
      if (status === 200) {
        console.log(userContext.isIntereestChange);
        userContext.updateIsInterestChanged(false);
        console.log(userContext.isIntereestChange);
        jobRecommendedItemResult = result.results;
        if (category === 'Popular Jobs') {
          setJobItemResult(jobPopularItemResult);
        }
        if (category === 'Recent Jobs') {
          setJobItemResult(jobPopularItemResult);
        }

        if (category === 'Recommendations') {
          setJobItemResult(jobRecommendedItemResult);
        }
      }
      setIsLoading(false);
      if (status === 204) {
        setJobItemResult([]);
        // Toast.show(AppToasts.choose_intrest, Toast.LONG);
        //props.navigation.navigate('InterestScreenSettings');
      }
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };
  const apiCallForRecentJobs = async () => {
    try {
      setIsLoading(true);
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      const result = await axiosGet<JobInterface>(
        ApiNames.recentJobs + '?user_id=' + userId,
      );
      const status = result.status;
      if (status === 200) {
        // setRecentJobItemResult(result.results)
        jobRecentItemResult = result.results;
        setJobItemResult(jobRecentItemResult);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };
  const onFilters = () => {
    logFirebaseEvent('Filter_Search_Start');
    props.navigation.navigate('FiltersScreen');
  };
  const onSeeAllCoursesAndTraining = () => {
    props.navigation.navigate('TrainingAndCoursesScreen');
  };
  const onViewJob = (item: Result) => {
    props.navigation.navigate('JobDetailScreen', {jobItem: item});
  };
  const scrollToIndex = (index: number) => {
    flatListRef.current?.scrollToIndex({index, animated: true});
  };
  const handlCategoryClick = (category: string, index: number) => {
    scrollViewRef.current?.scrollTo({y: 0, animated: true});
    setCategory(category);
    // console.warn(category)
    if (category === 'Recent Jobs') {
      if (jobRecentItemResult.length === 0) {
        apiCallForRecentJobs();
      } else {
        setJobItemResult(jobRecentItemResult);
      }
    }
    if (category === 'Popular Jobs') {
      if (jobPopularItemResult.length === 0) {
        apiCallForPopularJobs();
      } else {
        setJobItemResult(jobPopularItemResult);
      }
    }
    if (category === 'Recommendations') {
      if (
        jobRecommendedItemResult.length === 0 ||
        userContext.isIntereestChange
      ) {
        apiCallForRecommendationJobs();
      } else {
        setJobItemResult(jobRecommendedItemResult);
      }
    }

    setCategoryList(prevInterestList => {
      const updatedInterestList = prevInterestList.map((item, i) => {
        if (i === index) {
          return {
            ...item,
            isChecked: true,
          };
        } else {
          return {
            ...item,
            isChecked: false,
          };
        }
      });
      return updatedInterestList;
    });
  };
  const handleTextInput = (input: string) => {
    setTextInput(input);
    // const wordCount = input.split(' ').filter(word => word !== '').length;
    // if (input === '') {
    //   setIsSearchOn(false);
    //   setTextInput('');
    //   // setJobItemResult(jobPopularItemResult);
    // }
    // if (wordCount % 5 === 0) {
    //   apiCallForSearch(input);
    // }
    // setTimeout(() => {
    //   apiCallForSearch(input);
    // }, 2000);
    // apiCallForSearch(input);
  };

  const apiCallForSearch = async (input: string) => {
    const userIdString = await AsyncStorage.getItem('user_id');
    const userId = parseInt(userIdString || '0', 10);
    const formData = new FormData();
    formData.append('user_id', userId);
    formData.append('job_id', 1);
    try {
      setIsSearchOn(true);
      setIsLoading(true);
      const result = await axiosPost<JobInterface>(
        ApiNames.simpleSearch + '?title=' + input,
        formData,
      );
      const status = result.status;

      if (status === 200) {
        // setRecentJobItemResult(result.results)
        searchedItemResult = result.results;
        setJobItemResult(result.results);
      }

      if (status === 204) {
        setDialogImageUrl(AppImages.megaphone);
        setDialogTitle('No Results');
        setDialogSubTitle(
          'We regret to inform you that the requested jobs are currently unavailable. Please check back soon for the latest job opportunities.',
        );
        setDialogIsYesOrNo(false);
        setDialogbtn1Text('Okay');
        setDialogbtn2Text('Watch Now');
        setIsDialogVisible(true);

        searchedItemResult = result.results;
        setJobItemResult(searchedItemResult);

        setIsLoading(false);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const onSearchCross = () => {
    logFirebaseEvent('Search_End');

    setIsSearchOn(false);
    setTextInput('');
    // apiCallForPopularJobs();
    handlCategoryClick('Popular Jobs', 0);
    // setJobItemResult(jobPopularItemResult);
  };

  const updateActiveSlide = (val: number): void => {
    // setActiveSlide(val);
    setActiveSlide(val);
  };

  const handleHeaderLeftIconClick = () => {
    props.navigation.navigate('SidebarScreen', {isShowPopUp: false});
  };

  const onBanner = () => {
    setDialogImageUrl(AppImages.megaphone);
    setDialogTitle('Coming Soon !');
    setDialogSubTitle("Training & courses are on it's way. Check back soon!");
    setDialogIsYesOrNo(false);
    setDialogbtn1Text('Close');
    setIsDialogVisible(true);
  };

  const onClose = () => {
    setIsDialogVisible(false);
  };

  const onKeyBoardDone = () => {
    if (textInput === '') {
      setIsSearchOn(false);
      setTextInput('');
      // setJobItemResult(jobPopularItemResult);
    }
    apiCallForSearch(textInput);
  };

  const onSearch = () => {
    if (textInput === '') {
      setIsSearchOn(false);
      setTextInput('');
      // setJobItemResult(jobPopularItemResult);
    } else {
      logFirebaseEvent('Search_Start');

      setJobItemResult([]);
      apiCallForSearch(textInput);
    }
  };
  // const onFindJobPress = () => {
  //   props.navigation.navigate('StartQuizScreen');
  // };

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (event.nativeEvent.contentOffset.y >= 24) {
      setStickCategoriesUp(true);
    } else {
      setStickCategoriesUp(false);
    }
  };

  const onGoToInterestsPressed = () => {
    props.navigation.navigate('InterestScreenSettings');
  };
  const onHideAppUpdatePopup = useCallback(() => {
    logFirebaseEvent('App_Update_Later');
    setShowAppUpdatePopup(false);
  }, []);
  const onAppUpdate = useCallback(() => {
    logFirebaseEvent('App_Update_Clicked');
    Linking.openURL('market://details?id=com.jazzjobup.android');
  }, []);

  return (
    <>
      <StatusBar backgroundColor={'white'} barStyle="dark-content" />
      <CustomModal
        buttonText={dialogbtn1Text}
        title={dialogTitle}
        imageUrl={dialogImageUrl}
        subtitle={dialogSubTitle}
        buttonText2={dialogbtn2Text}
        isYesOrNo={dialogIsYesOrNo}
        onClose={onClose}
        isVisible={isDialogVisible}
        onYes={onYes}
      />
      <Loading isLoading={isLoading} />
      <MainHeader
        fromScreen="main"
        statusBarColor="white"
        handHeaderIconClick={handleHeaderLeftIconClick}
        isSearchOn={isSearchOn}
        useProfile={userContext.userInfo}
      />
      <DemoVideoPopup
        isWatchNowModalVisible={isWatchNowModalVisible}
        onClose={onCloseVideoPopup}
      />

      <HomeComponent
        isLoading={isLoading}
        activeSlide={activeSlide}
        forceUpdate={forceUpdate}
        showAppUpdatePopup={showAppUpdatePopup}
        trainingAndCoursesItem={trainingAndCoursesList}
        handleTextInput={handleTextInput}
        updateActiveSlide={updateActiveSlide}
        inputText={textInput}
        categoryList={catList}
        handlCategoryClick={handlCategoryClick}
        jobItemList={jobItemResult}
        category={category}
        onViewJob={onViewJob}
        onSeeAllCoursesAndTraining={onSeeAllCoursesAndTraining}
        onFilters={onFilters}
        onSearchCross={onSearchCross}
        isSearchOn={isSearchOn}
        onBanner={onBanner}
        onKeyBoardDone={onKeyBoardDone}
        flatListRef={flatListRef}
        formatSalary={formatSalary}
        onScroll={onScroll}
        stickCategoriesUp={stickCategoriesUp}
        onSearch={onSearch}
        scrollViewRef={scrollViewRef}
        onGoToInterestsPressed={onGoToInterestsPressed}
        onHideAppUpdatePopup={onHideAppUpdatePopup}
        onAppUpdate={onAppUpdate}

        // onFindJobPress={onFindJobPress}
      />
    </>
  );
};

export default HomeScreen;
