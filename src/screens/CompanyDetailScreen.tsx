import React, {useCallback, useState} from 'react';
import {View, Text} from 'react-native';
import MainHeader from '../components/header/MainHeader';
import CompanyAboutComponent from '../components/main/other/companydetail/CompanyAboutComponent';
import {CategoryList, JobItemList} from './bottomscreens/HomeScreen';
import {CompanyDetailScreenProps} from '../@types/NavigationTypes';
import {useFocusEffect} from '@react-navigation/native';
import {axiosGet, axiosPost} from '../utils/FetchApi';
import {CompanyDetailsInterface} from './interface/CompanyInterface';
import ApiNames from '../constants/ApiNames';
import Loading from '../components/FullScreenLoader';
import Toast from 'react-native-simple-toast';
import {GenericMessageResponse, Result} from './interface/JobInterface';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AxiosError} from 'axios';
import {logFirebaseEvent} from '../utils/FirebaseEvents';
import {AppToasts} from '../utils/AppToasts';

export interface CompanyDetail {
  imgUrl: string;
  companyTitle: string;
  companySubtitle: string;
  headquarter: string;
  rating: number;
  about: string;
  jobItem: JobItemList[];
}

const categoryList: CategoryList[] = [
  {
    name: 'About',
    isChecked: true,
  },
  {
    name: 'Jobs',
    isChecked: false,
  },
  {
    name: 'Reviews',
    isChecked: false,
  },
];

const CompanyDetailScreen = (props: CompanyDetailScreenProps) => {
  const companyId = props.route.params.companyId;
  const [catList, setCategoryList] = useState(categoryList);
  const [companydetail, setCompanyDetail] = useState<CompanyDetailsInterface>();
  const [isLoading, setIsLoading] = useState(false);
  const [about, setAbout] = useState(true);
  const [jobs, setJobs] = useState(false);
  const [reviews, setReviews] = useState(false);
  const [rating, setRating] = useState(0);
  const [companyRating, setCompanyRating] = useState(0);
  const [inputTextReview, setInputTextReview] = useState('');
  const [isRated, setIsRated] = useState(true);

  useFocusEffect(() => {});

  useFocusEffect(
    useCallback(() => {
      apiCallForCompanydetails();
    }, []),
  );

  const apiCallForCompanydetails = async () => {
    try {
      setIsLoading(true);
      const result = await axiosGet<CompanyDetailsInterface>(
        ApiNames.companyDetails + '?company_id=' + companyId,
      );
      const status = result.status;

      setIsLoading(false);
      if (status === 200) {
        setCompanyDetail(result);

        setCompanyRating(result.results.rating);
        // setAppliedJobList(result.results)
      }
    } catch (error) {
      setIsLoading(false);

      if (error instanceof AxiosError) {
        // If it's an instance of AxiosError, you can access its properties
        if (error.response) {
          console.error('Server Error:', error.response.data);
          console.error('Status Code:', error.response.status);
          Toast.show('Server error. Please try again later.', Toast.LONG);
        } else if (error.request) {
          console.error('Network Error:', error.request);
          Toast.show(
            'Network error. Please check your internet connection.',
            Toast.LONG,
          );
        } else {
          console.error('Error:', error.message);
          Toast.show('Something went wrong. Please try again.', Toast.LONG);
        }
      } else {
        console.error('Unknown error:', error);
        Toast.show('An unknown error occurred. Please try again.', Toast.LONG);
      }
    }
  };

  const onFollow = () => {};

  const handlCategoryClick = (category: string, index: number) => {
    setCategoryList(prevInterestList => {
      const updatedInterestList = prevInterestList.map((item, i) => {
        if (i === index) {
          return {
            ...item,
            isChecked: !item.isChecked,
          };
        } else {
          // Uncheck all other items
          return {
            ...item,
            isChecked: false,
          };
        }
      });
      return updatedInterestList;
    });

    if (category === 'About') {
      setJobs(false);
      setReviews(false);

      setAbout(true);
    }
    if (category === 'Jobs') {
      setAbout(false);
      setReviews(false);

      setJobs(true);
    }
    if (category === 'Reviews') {
      setAbout(false);

      setJobs(false);

      setReviews(true);
    }
  };

  const setRatingg = (rating: number) => {
    if (rating > 0) {
      setIsRated(false);
    } else {
      setIsRated(true);
    }
    setRating(rating);
  };

  const onInputTextReview = (input: string) => {
    setInputTextReview(input);
  };

  const onSubmit = () => {
    if (rating === 0) {
      Toast.show(AppToasts.rating, Toast.LONG);
    } else {
      apiCallForCompanyRating();
    }
  };

  const apiCallForCompanyRating = async () => {
    //todo: change the user_id=1
    const userIdString = await AsyncStorage.getItem('user_id');
    const userId = parseInt(userIdString || '0', 10);
    const formData = new FormData();
    formData.append('company_id', companyId);
    formData.append('rating', rating);
    formData.append('review', inputTextReview);
    formData.append('user_id', userId);

    try {
      setIsLoading(true);
      const result = await axiosPost<GenericMessageResponse>(
        ApiNames.rating,
        formData,
      );
      const status = result.status;
      //console.log('status' + result.rating);
      setIsLoading(false);
      if (status === 200) {
        logFirebaseEvent('User_Review_Submit');
        setRating(0);
        setInputTextReview('');
        setCompanyRating(result.rating);
        Toast.show(result.msg, Toast.LONG);
      }
      if (status === 400) {
        Toast.show(AppToasts.already_rated, Toast.LONG);
      }
    } catch (error) {
      setIsLoading(false);
      Toast.show(AppToasts.already_rated, Toast.LONG);
    }
  };

  const goBack = () => {
    props.navigation.goBack();
  };

  const onViewJob = (item: Result) => {
    // console.log(item);
    props.navigation.push('JobDetailScreen', {jobItem: item});
  };

  return (
    <>
      <Loading isLoading={isLoading} />
      <MainHeader title="Company Detail" handHeaderIconClick={goBack} />

      <CompanyAboutComponent
        companyDetail={companydetail}
        onFollow={onFollow}
        categoryList={catList}
        handlCategoryClick={handlCategoryClick}
        about={about}
        jobs={jobs}
        reviews={reviews}
        rating={rating}
        setRatingg={setRatingg}
        companyRating={companyRating}
        inputTextReview={inputTextReview}
        onInputTextReview={onInputTextReview}
        onSubmit={onSubmit}
        onJobView={onViewJob}
        isRated={isRated}
      />
    </>
  );
};

export default CompanyDetailScreen;
