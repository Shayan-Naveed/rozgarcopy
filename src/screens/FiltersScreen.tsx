import React, {useEffect, useState, useCallback} from 'react';
import {View, Text, BackHandler} from 'react-native';
import FiltersComponent from '../components/main/other/FiltersComponent';
import {FiltersScreenProps} from '../@types/NavigationTypes';
import {JobItemList} from './bottomscreens/HomeScreen';
import MainHeader from '../components/header/MainHeader';
import {axiosGet, axiosPost} from '../utils/FetchApi';
import {AppImages} from '../utils/AppImages';
import {
  JobInterface,
  JobType,
  Result,
  ResultTypes,
} from './interface/JobInterface';
import ApiNames from '../constants/ApiNames';
import Loading from '../components/FullScreenLoader';
import Toast from 'react-native-simple-toast';
import {AxiosError} from 'axios';
import {AllCitiesInterface, CitiesResult} from '../@types/CommonTypes';
import {Source} from 'react-native-fast-image';
import CustomModal from '../dialognsheet/CustomModal';
import {AppToasts} from '../utils/AppToasts';

export interface JobTypes {
  type: string;
  isChecked: boolean;
}

export interface JobCategory {
  category: string;
  isChecked: boolean;
}

export interface Education {
  name: string;
  isChecked: boolean;
}

const JobCategoryList: JobCategory[] = [
  {
    category: 'Store Keeper',
    isChecked: false,
  },
  {
    category: 'Cook',
    isChecked: false,
  },

  {
    category: 'Mason',
    isChecked: false,
  },

  {
    category: 'Other',
    isChecked: false,
  },
];
const educationList: Education[] = [
  {
    name: 'Doctrate',
    isChecked: false,
  },

  {
    name: 'Post-Graduate',
    isChecked: false,
  },

  {
    name: 'Graduation',
    isChecked: false,
  },

  {
    name: 'Masters',
    isChecked: false,
  },
];

const jobTypesList: JobTypes[] = [
  {
    type: 'Full-Time',
    isChecked: false,
  },

  {
    type: 'Part-Time',
    isChecked: false,
  },
  {
    type: 'Freelance Job',
    isChecked: false,
  },
  {
    type: 'Internship',
    isChecked: false,
  },
];

var searchedItemResult: Result[] = [];
export interface SalaryRange {
  low: number;
  high: number;
}

export interface JobLocation {
  name: string;
  isChecked: boolean;
}

export interface City {
  cityId: number;
  cityName: string;
}

let _internationalId: boolean;
const FiltersScreen = (props: FiltersScreenProps) => {
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogSubTitle, setDialogSubTitle] = useState('');
  const [dialogbtn1Text, setDialogbtn1Text] = useState('');
  const [dialogbtn2Text, setDialogbtn2Text] = useState('');
  const [dialogIsYesOrNo, setDialogIsYesOrNo] = useState(false);
  const [dialogImageUrl, setDialogImageUrl] = useState<Source>();
  const [isDialogVisible, setIsDialogVisible] = useState(false);

  const cities: City[] = [];
  const [jobTypeList, setJobTypeList] = useState<ResultTypes[]>();
  const [educationListt, setJobEducationList] = useState(educationList);
  const [jobLocation, setJobLocation] = useState([
    {name: 'Onsite', isChecked: false},
    {name: 'Remote', isChecked: false},
    {name: 'Hybrid', isChecked: false},
  ]);
  const [country, setCountry] = useState([
    {name: 'Pakistan', isChecked: true},
    {name: 'International', isChecked: false},
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [inputTextExperience, setInputTextExperience] = useState('');
  const [inputTextSalary, setInputTextSalary] = useState('');
  const [isSearchOn, setIsSearchOn] = useState(false);
  const [jobItemResult, setJobItemResult] = useState<Result[]>([]);
  const [selectedJobType, setSelectedJobType] = useState<number | null>(-1);
  const [selectedEducation, setSelectedEducation] = useState<number | null>(-1);
  const [openDropSalary, setOpenDropSalary] = useState(false);
  const [openDropExp, setOpenDropExp] = useState(false);
  const [valueDropSalary, setValueDropSalary] = useState('');
  const [valueDropExp, setValueDropExp] = useState('');
  const [salaryRange, setAgeRange] = useState<SalaryRange>({
    low: 5000,
    high: 3000000,
  });

  const [itemsDropSalary, setItemsDropSalary] = useState([
    {label: 'Islamabad', value: '1'},
  ]);

  // const [citiess, setcities] = useState<any>();
  const [citiess, setCities] = useState([{label: 'string', value: 0}]);

  const [itemsDropExp, setItemsDropExp] = useState([
    {label: 'Fresh', value: '0'},
    {label: 'Less than 1 Year', value: '1'},
    {label: '1 Year', value: '1'},
    {label: '2 Years', value: '2'},
    {label: '3 Years', value: '3'},
    {label: '4 Years', value: '4'},
    {label: '5 Years', value: '5'},
    {label: '6 Years', value: '6'},
    {label: '7 Years', value: '7'},
    {label: '8 Years', value: '8'},
    {label: '9 Years', value: '9'},
    {label: '10 Years', value: '10'},
    {label: 'More than 10 Years', value: '11'},
  ]);

  const onViewJob = (item: Result) => {
    props.navigation.navigate('JobDetailScreen', {jobItem: item});
  };

  useEffect(() => {
    apiCallForJobTypes();
  }, []);

  const onClose = () => {
    setIsDialogVisible(false);
  };

  const handleTextInputExperience = (text: string) => {
    if (/^\d+$/.test(text) || text === '') {
      setInputTextExperience(text);
    } else {
      Toast.show(AppToasts.valid_experience, Toast.SHORT);
    }
  };

  const handleTextInputSalary = (text: string) => {
    if (/^\d+$/.test(text) || text === '') {
      setInputTextSalary(text);
    } else {
      Toast.show(AppToasts.valid_salary, Toast.SHORT);
    }
  };
  const apiCallForJobTypes = async () => {
    try {
      setIsLoading(true);
      const result = await axiosGet<JobType>(ApiNames.jobType);
      const status = result.status;
      if (status === 200) {
        // setPopularJobItemResult(result.results)
        setJobTypeList(result.results);
        apiCallCitiesList();
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const apiCallCitiesList = async () => {
    try {
      setIsLoading(true);
      const result = await axiosGet<AllCitiesInterface>(ApiNames.cities);
      const status = result.status;
      if (status === 200) {
        const temporaryArray = result.results.map(city => ({
          label: city.cityName,
          value: city.cityId,
        }));

        // Remove items with label "international"
        const filteredArray = temporaryArray.filter(
          city => city.label !== 'International',
        );

        setCities(filteredArray);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };
  const apiCallForSearch = async () => {
    const formData = new FormData();
    const selectedJobTyp = selectedJobType!! + 1;
    formData.append('job_type', selectedJobTyp?.toString());
    formData.append('experience', valueDropExp);
    formData.append('min_salary', salaryRange.low);
    formData.append('max_salary', salaryRange.high);
    if (_internationalId) {
      formData.append('city_id', 28);
    } else {
      formData.append('city_id', valueDropSalary);
    }

    try {
      setIsLoading(true);
      const result = await axiosPost<JobInterface>(
        ApiNames.jobFilter,
        formData,
      );
      const status = result.status;

      if (status === 200) {
        searchedItemResult = result.results;

        setJobItemResult(searchedItemResult);
        setIsSearchOn(true);
      }
      setIsLoading(false);
      if (status === 204) {
        setIsLoading(false);
        setDialogImageUrl(AppImages.megaphone);
        setDialogTitle('No Results');
        setDialogSubTitle(
          'We regret to inform you that the requested jobs are currently unavailable. Please check back soon for the latest job opportunities.',
        );
        setDialogIsYesOrNo(false);
        setDialogbtn1Text('Okay');
        setDialogbtn2Text('Watch Now');
        setIsDialogVisible(true);
      }
    } catch (error) {
      setIsLoading(false);

      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const handleBackButtonClick = () => {
    props.navigation.goBack();
    return true;
  };

  const onJobApply = () => {
    apiCallForSearch();
  };

  const onReset = () => {
    setJobEducationList(educationList);
    apiCallForJobTypes();
    setJobLocation([
      {name: 'Onsite', isChecked: false},
      {name: 'Remote', isChecked: false},
      {name: 'Hybrid', isChecked: false},
    ]);
    setCountry([
      {name: 'Pakistan', isChecked: true},
      {name: 'International', isChecked: false},
    ]);
    setInputTextExperience('');
    setInputTextSalary('');
    setValueDropSalary('');
    setValueDropExp('');
    salaryRange.low = 5000;
    salaryRange.high = 3000000;
  };

  const onJobType = (index: number, filterType: string) => {
    if (filterType === 'type') {
      setJobTypeList(prevInterestList => {
        if (prevInterestList) {
          const updatedInterestList = prevInterestList.map((item, i) => {
            return {
              ...item,
              isChecked: i === index ? !item.isChecked : false,
            };
          });
          const isSelected = updatedInterestList[index].isChecked;

          setSelectedJobType(isSelected ? index : -1);
          return updatedInterestList;
        }
      });
    }

    if (filterType === 'education') {
      setJobEducationList(prevEducationList => {
        const updatedEducationList = prevEducationList.map((item, i) => {
          return {
            ...item,
            isChecked: i === index ? !item.isChecked : false,
          };
        });

        const isSelected = updatedEducationList[index].isChecked;

        // Set SelectedEducation only if the item at the specified index is checked
        setSelectedEducation(isSelected ? index : -1);

        return updatedEducationList;
      });
    }

    if (filterType === 'joblocation') {
      setJobLocation(prevEducationList => {
        const updatedEducationList = prevEducationList.map((item, i) => {
          return {
            ...item,
            isChecked: i === index ? !item.isChecked : false,
          };
        });

        const isSelected = updatedEducationList[index].isChecked;

        // Set SelectedEducation only if the item at the specified index is checked
        setSelectedEducation(isSelected ? index : -1);

        return updatedEducationList;
      });
    }

    if (filterType === 'country') {
      setCountry(prevEducationList => {
        const updatedEducationList = prevEducationList.map((item, i) => {
          return {
            ...item,
            isChecked: i === index ? !item.isChecked : false,
          };
        });

        const isSelected = updatedEducationList[index].isChecked;

        // Set SelectedEducation only if the item at the specified index is checked
        setSelectedEducation(isSelected ? index : -1);
        if (index === 1) {
          _internationalId = updatedEducationList[index].isChecked;
        } else {
          _internationalId = false;
        }
        return updatedEducationList;
      });
    }
  };

  const goBack = () => {
    if (!isSearchOn) {
      props.navigation.goBack();
    } else {
      setIsSearchOn(false);
    }
  };

  const onExpDropPress = () => {
    setOpenDropSalary(false);
  };

  const onSalaryDropPress = () => {
    setOpenDropExp(false);
  };

  const onSliderValueChange = useCallback((values: number[]) => {
    console.log(values[1]);
    setAgeRange({low: values[0], high: values[1]});
    // setHeightRange({low: values[0]?.toFixed(1), high: values[1]?.toFixed(1)});
  }, []);

  return (
    <>
      <Loading isLoading={isLoading} />
      <MainHeader title="Filters" handHeaderIconClick={goBack} />

      <FiltersComponent
        jobTypesList={jobTypeList}
        // inputTextExperience={inputTextExperience}
        // inputTextSalary={inputTextSalary}
        handleTextInputExperience={handleTextInputExperience}
        handleTextInputSalary={handleTextInputSalary}
        onJobType={onJobType}
        educationList={educationListt}
        onJobApply={onJobApply}
        onReset={onReset}
        onViewJob={onViewJob}
        isSearchOn={isSearchOn}
        jobItemList={searchedItemResult}
        openDropSalary={openDropSalary}
        valueDropSalary={valueDropSalary}
        itemsDropSalary={citiess}
        setOpenDropSalary={setOpenDropSalary}
        onExpDropPress={onExpDropPress}
        onSalaryDropPress={onSalaryDropPress}
        setValueDropSalary={setValueDropSalary}
        setItemsDropSalary={setItemsDropSalary}
        openDropExp={openDropExp}
        valueDropExp={valueDropExp}
        itemsDropExp={itemsDropExp}
        setOpenDropExp={setOpenDropExp}
        setValueDropExp={setValueDropExp}
        setItemsDropExp={setItemsDropExp}
        onSliderValueChange={onSliderValueChange}
        salaryRange={salaryRange}
        jobLocation={jobLocation}
        country={country}
      />
      <CustomModal
        buttonText={dialogbtn1Text}
        isVisible={isDialogVisible}
        title={dialogTitle}
        onClose={onClose}
        imageUrl={dialogImageUrl}
        subtitle={dialogSubTitle}
        buttonText2={dialogbtn2Text}
        isYesOrNo={dialogIsYesOrNo}
        // onYes={onYes}
      />
    </>
  );
};

export default FiltersScreen;
