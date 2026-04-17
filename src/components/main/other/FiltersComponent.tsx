import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Touchable,
  TouchableOpacity,
  ScrollView,
  TextInput,
  FlatList,
  ImageBackground,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {Colors} from '../../../utils/Colors';
import MainHeader from '../../header/MainHeader';
import DropDownsVG from '../../../assets/svg/main/dropdownsvg.svg';
import CheckedSVG from '../../../assets/svg/checked_svg.svg';
import UncheckedSVG from '../../../assets/svg/unchecked_svg.svg';
import ViewSVG from '../../../assets/svg/main/view_svg.svg';
import LocationSVG from '../../../assets/svg/main/location_svg.svg';
import TimeDurationSVG from '../../../assets/svg/main/time_duration_svg.svg';
import PostedSVG from '../../../assets/svg/main/posted_ago_svg.svg';
import CountryChecked from '../../../assets/svg/country_checked.svg';
import CountryUnchecked from '../../../assets/svg/country_unchecked.svg';

import {
  Education,
  JobCategory,
  JobTypes,
  SalaryRange,
} from '../../../screens/FiltersScreen';
import {Result, ResultTypes} from '../../../screens/interface/JobInterface';
import FastImage from 'react-native-fast-image';
import {AppImages} from '../../../utils/AppImages';
import {formatSalary} from '../../../utils/UtilityFunctions';
import DropDownPicker from 'react-native-dropdown-picker';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import {AllCitiesInterface} from '../../../@types/CommonTypes';

interface RenderJobItemProps {
  item: Result;
  onViewJob: (item: Result) => void;
}

interface FiltersComponentProps {
  // Define your props here
  jobTypesList: ResultTypes[] | undefined;
  jobItemList: Result[];

  onJobType: (index: number, text: string) => void;
  handleTextInputExperience: (input: string) => void;
  handleTextInputSalary: (input: string) => void;
  // inputTextExperience: string;
  // inputTextSalary: string;
  educationList: Education[];
  onJobApply: () => void;
  onReset: () => void;
  isSearchOn: boolean;
  onViewJob: (item: Result) => void;
  openDropSalary: boolean;
  valueDropSalary: string;
  itemsDropSalary: any;
  setOpenDropSalary: any;
  setValueDropSalary: any;
  setItemsDropSalary: any;
  openDropExp: boolean;
  valueDropExp: string;
  itemsDropExp: any;
  setOpenDropExp: any;
  setValueDropExp: any;
  setItemsDropExp: any;
  onSliderValueChange: (values: number[]) => void;
  salaryRange: any;
  onExpDropPress: () => void;
  onSalaryDropPress: () => void;
  jobLocation: any;
  country: any;
}

const RenderJobItem = (props: RenderJobItemProps) => {
  console.log(props);
  let item = props.item;
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          marginTop: hp(1),
        }}>
        <ImageBackground
          source={AppImages.jobcontainer1}
          resizeMode="stretch"
          style={{
            width: '95%',
            marginLeft: hp(2.48),
            marginBottom: hp(2),
          }}>
          <View
            style={{
              flexDirection: 'row',
              marginTop: hp(1),
              marginLeft: hp(1.5),
            }}>
            <FastImage
              source={{uri: item.logo}}
              resizeMode="contain"
              style={{
                height: hp(5.1),
                width: hp(5.1),
                borderRadius: 10,
              }}
            />
            <View
              style={{
                marginLeft: hp(1.3),
                alignSelf: 'center',
                marginTop: hp(0.5),
                width: widthPercentageToDP(50),
              }}>
              <Text style={[styles.jobTitle]}>{item.title}</Text>

              <Text style={styles.jobSubTitle}>{item.companyName}</Text>
            </View>
          </View>

          <View
            style={{
              height: hp(6.43),
              width: '25%',
              paddingBottom: hp(2),
              position: 'absolute',
              paddingHorizontal: hp(1.5),
              right: hp(3.5),
              borderBottomLeftRadius: hp(2),
              justifyContent: 'center',
            }}>
            <View style={{}}>
              <TouchableOpacity
                onPress={() => props.onViewJob(item)}
                style={{
                  paddingHorizontal: hp(1),
                  width: hp(10.4),
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  backgroundColor: Colors.blue,
                  height: 40,
                  borderRadius: 20,
                }}>
                <Text
                  style={[
                    styles.jobTitle,
                    {
                      color: 'white',
                      fontSize: hp(1.5),
                    },
                  ]}>
                  View
                </Text>
                <ViewSVG />
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginTop: hp(1),
            }}>
            <View style={styles.locationYearTimeSubContainer}>
              <LocationSVG />
              <Text style={styles.locYearTimeText}>{item.city}</Text>
            </View>

            {/* <View style={styles.locationYearTimeSubContainer}>
      <ExperienceSVG />
      <Text style={styles.locYearTimeText}>{item.experience}</Text>
    </View> */}

            <View style={styles.locationYearTimeSubContainer}>
              <TimeDurationSVG />
              <Text style={styles.locYearTimeText}>{item.type}</Text>
            </View>
          </View>

          <Text
            numberOfLines={2}
            ellipsizeMode="tail"
            style={[styles.cardTextDes]}>
            {item.description.length > 120 ? (
              <>
                {item.description.slice(0, 120) + ' ... '}
                <Text
                  style={{textDecorationLine: 'underline'}}
                  onPress={() => props.onViewJob(item)}>
                  Read More
                </Text>
              </>
            ) : (
              item.description
            )}
          </Text>

          <View
            style={[
              styles.postedSalaryRange,
              {
                width: '95%',
                borderBottomEndRadius: hp(2),
                borderBottomLeftRadius: hp(2),
                elevation: 1,
              },
            ]}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <PostedSVG />
              <Text style={styles.postedText}>
                {/* {'Posted ' + item.postedDays + ' days ago'} */}
                {item.postedDays === 0
                  ? 'Posted today'
                  : 'Posted ' + item.postedDays + ' day(s) ago'}
              </Text>
            </View>

            <Text style={styles.salaryRangeText}>
              {'PKR ' +
                formatSalary(item.minSalary) +
                ' - ' +
                formatSalary(item.maxSalary)}
            </Text>
          </View>
        </ImageBackground>
      </View>
    </>
  );
};

const FiltersComponent = (props: FiltersComponentProps) => {
  return (
    <>
      {props.isSearchOn === false ? (
        <View style={styles.container}>
          <Text style={styles.title}>Job Type </Text>

          <View style={styles.interestContainer}>
            {props.jobTypesList?.map((item, index) => (
              <TouchableOpacity onPress={() => props.onJobType(index, 'type')}>
                <View
                  style={[
                    styles.interestItem,
                    {
                      backgroundColor:
                        item.isChecked === true
                          ? Colors.blue
                          : Colors.background,
                    },
                  ]}>
                  {/* {item.isChecked === false ? <CheckedSVG /> : <UnCheckedSVG/>} */}
                  <Text
                    style={[
                      styles.interestTitle,
                      {
                        color: item.isChecked === true ? 'white' : 'black',
                      },
                    ]}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.title}>Experience</Text>

          {/* <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                justifyContent: 'space-between',
                flexDirection: 'row',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                  width: '100%',
                },
              ]}
              onChangeText={props.handleTextInputExperience}
              inputMode="numeric"
              value={props.inputTextExperience}
              maxLength={2}
              placeholderTextColor={'black'}
              placeholder={'Select Experience years'}
            />
          </View> */}

          <DropDownPicker
            open={props.openDropExp}
            value={props.valueDropExp}
            items={props.itemsDropExp}
            // disabled={props.isEditing === true ? false : true}
            onPress={props.onExpDropPress}
            setOpen={props.setOpenDropExp}
            textStyle={{
              color: Colors.textBlack,
              fontFamily: 'Satoshi-Regular',
              fontSize: hp(1.5),
            }}
            setValue={props.setValueDropExp}
            dropDownContainerStyle={{
              width: '90%',
              alignSelf: 'center',
              marginTop: hp(1.71),
              borderWidth: 0.2,
              borderColor: Colors.blue,
              zIndex: 99999,
              marginBottom: hp(1.71),
            }}
            placeholder="Select Experience Years"
            setItems={props.setItemsDropExp}
            searchPlaceholder="Search..."
            style={[
              styles.textInputContainer,
              {
                alignSelf: 'center',
                zIndex: 9999,
                width: '90%',

                backgroundColor: 'white',
                marginBottom: hp(2),
                borderWidth: 0.2,
                borderColor: Colors.blue,
              },
            ]}
          />

          <Text style={styles.title}>Select Country</Text>

          <View
            style={[
              styles.interestContainer,
              {
                justifyContent: 'space-between',
                marginLeft: 0,
              },
            ]}>
            {props.country?.map((item: any, index: number) => (
              <TouchableOpacity
                onPress={() => props.onJobType(index, 'country')}>
                <View
                  style={[
                    styles.interestItem,
                    {justifyContent: 'space-between'},
                  ]}>
                  {item.isChecked === true ? (
                    <CountryChecked />
                  ) : (
                    <CountryUnchecked />
                  )}
                  <Text
                    style={[
                      styles.interestTitle,
                      {
                        color: 'black',
                        marginLeft: hp(1.5),
                      },
                    ]}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {props.country[0].isChecked && (
            <>
              <Text style={styles.title}>Select City</Text>
              <DropDownPicker
                open={props.openDropSalary}
                value={props.valueDropSalary}
                items={props.itemsDropSalary}
                // disabled={props.isEditing === true ? false : true}
                setOpen={props.setOpenDropSalary}
                onPress={props.onSalaryDropPress}
                textStyle={{
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                }}
                setValue={props.setValueDropSalary}
                dropDownContainerStyle={{
                  width: '90%',
                  alignSelf: 'center',
                  marginTop: hp(1.71),
                  borderWidth: 0.2,
                  borderColor: Colors.blue,
                  zIndex: 99999,
                  marginBottom: hp(2.71),
                }}
                placeholder="Select City"
                setItems={props.setItemsDropSalary}
                searchPlaceholder="Search..."
                style={[
                  styles.textInputContainer,
                  {
                    alignSelf: 'center',
                    zIndex: 1111,
                    width: '90%',

                    backgroundColor: 'white',
                    marginBottom: hp(1),
                    borderWidth: 0.2,
                    borderColor: Colors.blue,
                  },
                ]}
              />
            </>
          )}

          <Text style={styles.title}>Salary Range (Min-Max)</Text>

          <MultiSlider
            // key={props.isAdvancedEnabled}
            min={5000}
            max={3000000}
            step={1000}
            values={[props.salaryRange.low, props.salaryRange.high]}
            onValuesChange={props.onSliderValueChange}
            customMarker={() => (
              <View
                style={{
                  height: 22,
                  width: 22,
                  backgroundColor: 'white',
                  borderRadius: 11,
                  borderWidth: 2,
                  borderColor: Colors.blue,
                  top: 3,
                }}
              />
            )}
            selectedStyle={{
              height: 8,
              borderRadius: 2,
              backgroundColor: Colors.blue,
            }}
            containerStyle={{
              marginHorizontal: widthPercentageToDP(3),
              justifyContent: 'center',
              width: widthPercentageToDP(90),
              marginLeft: hp(3.48),
              // alignSelf: 'center',
            }}
            sliderLength={widthPercentageToDP(86)}
            trackStyle={{
              height: 8,
              borderRadius: 2,
              backgroundColor: '#BAC6FF',
            }}
          />

          <Text
            style={[
              styles.cardDes,
              {
                fontSize: hp(1.5),
                fontFamily: 'Satoshi-SemiBold',
                marginTop: hp(-1.5),
                textAlign: 'right',
                width: '90%',
                color: 'black',
              },
            ]}>
            PKR {props.salaryRange.low.toLocaleString()} - PKR{' '}
            {props.salaryRange.high.toLocaleString()}`
          </Text>

          <View style={styles.saveOrApplyBtn}>
            <TouchableOpacity
              onPress={() => props.onReset()}
              // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
              style={[
                styles.btnSave,
                {
                  backgroundColor: '#FFFFFF',
                },
              ]}>
              <Text
                style={[
                  styles.buttonText,
                  {color: 'black', textAlignVertical: 'center'},
                ]}>
                Reset
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.btnApplyJob,
                {
                  backgroundColor: Colors.blue,
                  flexDirection: 'row',
                  justifyContent: 'center',
                },
              ]}
              onPress={() => props.onJobApply()}

              // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
            >
              <Text
                style={[
                  styles.buttonText,
                  {color: 'white', marginRight: hp(1)},
                ]}>
                Apply
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.container}>
          <FlatList
            data={props.jobItemList}
            renderItem={({item, index}) => (
              <RenderJobItem item={item} onViewJob={props.onViewJob} />
            )}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  interestTitle: {
    fontSize: hp(1.5),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    marginLeft: hp(1),
  },

  interestContainer: {
    width: '90%',
    flexDirection: 'row',
    marginLeft: hp(2.48),
    marginTop: hp(1),
    flexWrap: 'wrap',
  },

  locationYearTimeContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    width: '90%',
    marginLeft: hp(2.48),
    borderTopRightRadius: 20,
  },

  btnApplyJob: {
    backgroundColor: 'white',
    borderRadius: 25,
    flex: 4,
    paddingHorizontal: hp(4.9),
    alignItems: 'center',
    marginRight: hp(2),
    marginTop: hp(9),
    marginLeft: hp(1),
    marginBottom: hp(4.93),
    elevation: 3,
  },

  btnSave: {
    borderRadius: 25,
    paddingHorizontal: hp(4),
    paddingVertical: hp(1.5),

    flex: 4,
    marginTop: hp(9),
    marginLeft: hp(2.48),
    marginBottom: hp(4.93),
    elevation: 3,
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
  },

  saveOrApplyBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: 0,
  },

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  title: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
    width: '70%',
    marginLeft: hp(2.48),
    marginTop: hp(1),
  },

  textInputContainer: {
    flexDirection: 'row',
    width: '88%',
    height: hp(5.1),
    paddingHorizontal: 20,
    backgroundColor: Colors.background,
    borderRadius: 5,
    marginTop: hp(1.71),
  },

  searchView: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: Colors.searchViewColor,
    width: '90%',
    alignSelf: 'center',
  },
  trainingContainer: {
    width: '90%',
    alignSelf: 'center',
    marginTop: hp(2.57),
  },

  trainingTitle: {
    fontSize: hp(2.14),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
  },

  walkImage: {
    height: hp(23.06),
    width: '90%',
    alignSelf: 'center',
    marginTop: hp(2),
  },

  interestItem: {
    flexDirection: 'row',
    height: hp(4.72),
    alignItems: 'center',
    borderRadius: hp(2.3),
    paddingHorizontal: hp(1.6),
    marginHorizontal: hp(0.75),
    marginBottom: hp(1),
  },

  categoryTitle: {
    fontSize: hp(1.5),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Bold',
    color: 'white',
  },

  jobTitle: {
    fontSize: hp(1.93),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
  },

  jobSubTitle: {
    fontSize: hp(1.28),
    marginRight: hp(0.5),
    marginTop: hp(0.3),
    fontFamily: 'Satoshi-Medium',
    color: 'black',
  },

  locationYearTimeSubContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.locExpTimeBack,
    paddingHorizontal: hp(1),
    borderRadius: 10,
    paddingVertical: hp(0.7),
    marginLeft: hp(1.5),
    marginTop: hp(1),

    alignItems: 'center',
  },

  locYearTimeText: {
    fontSize: hp(1.39),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Medium',
    color: 'black',
    marginLeft: hp(0.5),
  },
  cardTextDes: {
    fontSize: hp(1.28),
    fontFamily: 'Satoshi-Medium',
    color: Colors.textBlack,
    width: '90%',
    marginLeft: hp(2),
    marginTop: hp(1.5),
  },

  postedSalaryRange: {
    flexDirection: 'row',

    justifyContent: 'space-between',
    backgroundColor: Colors.postedSalaryRange,
    paddingVertical: hp(1.5),
    paddingHorizontal: hp(1),
    marginTop: hp(1.5),
  },

  postedText: {
    marginLeft: hp(1),
    fontSize: hp(1.28),
    fontFamily: 'Satoshi-Medium',
    color: 'black',
  },

  salaryRangeText: {
    fontSize: hp(1.93),
    marginRight: hp(0.5),
    marginTop: hp(0.3),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
  },

  profileCard: {
    alignItems: 'center',
    marginBottom: hp(2.46),
    position: 'relative',
  },

  gradient: {
    width: '90%',
    marginLeft: hp(1.5),
    ...StyleSheet.absoluteFillObject, // Cover the entire profile card
    borderRadius: 10,
  },

  textContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    marginLeft: hp(4.5),
    borderRadius: 10,
    width: '100%',
  },
  cardTitle: {
    fontSize: hp(2.4),
    color: 'white',
    fontFamily: 'Satoshi-Bold',
    marginRight: hp(1),
  },
  cardSubtitle: {
    fontSize: hp(2.4),
    color: 'white',
    fontFamily: 'Satoshi-Bold',

    fontWeight: 'bold',
  },

  cardDes: {
    fontSize: hp(1.7),
    marginTop: hp(0.5),
    color: 'white',
    fontFamily: 'Satoshi-Regular',
  },

  // countryText: {
  //   fontSize: hp(1.23),

  //   color: 'white',
  //   fontFamily: 'Satoshi-Regular',

  // },

  likeView: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    alignItems: 'center',
    paddingHorizontal: hp(3),
    paddingVertical: hp(0.9),
    alignSelf: 'flex-start',
    marginTop: hp(2),
    flexDirection: 'row',
  },
  likeText: {
    fontSize: hp(1.47),
    color: 'black',
    fontFamily: 'Satoshi-Medium',
  },
});

export default FiltersComponent;
