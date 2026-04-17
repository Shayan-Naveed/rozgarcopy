import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ListRenderItem,
  ScrollView,
  Pressable,
  ImageBackground,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import LocationSVG_W from '../../../../assets/svg/main/location_white.svg';
import ExperienceSVG_W from '../../../../assets/svg/main/experience_white.svg';
import TimeDurationSVG_W from '../../../../assets/svg/main/timeduration_whtie.svg';
import PostedSVG from '../../../../assets/svg/main/posted_ago_svg.svg';
import ViewSVG from '../../../../assets/svg/main/view_svg.svg';
import LocationSVG from '../../../../assets/svg/main/location_svg.svg';
import ExperienceSVG from '../../../../assets/svg/main/experience_svg.svg';
import TimeDurationSVG from '../../../../assets/svg/main/time_duration_svg.svg';

import ApplyjobsArrow from '../../../../assets/svg/main/applyjobarrowsvg.svg';
import JobDesciptionSVG from '../../../../assets/svg/main/jobdesciptionsvg.svg';

import SkillsRequirementSVG from '../../../../assets/svg/main/skillsrequirementsvg.svg';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {CompanyDetail} from '../../../../screens/CompanyDetailScreen';
import {Colors} from '../../../../utils/Colors';
import {
  CategoryList,
  RenderJobItemProps,
} from '../../../../screens/bottomscreens/HomeScreen';
import StarRating from 'react-native-star-rating-widget';
import {
  CompanyDetailsInterface,
  Job,
} from '../../../../screens/interface/CompanyInterface';
import LinearGradient from 'react-native-linear-gradient';
import {AppImages} from '../../../../utils/AppImages';
import {formatSalary} from '../../../../utils/UtilityFunctions';
import {Result} from '../../../../screens/interface/JobInterface';

interface CompanyAboutComponentProps {
  companyDetail: CompanyDetailsInterface | undefined;
  onFollow: () => void;
  categoryList: CategoryList[];
  handlCategoryClick: (category: string, index: number) => void;
  about: boolean;
  jobs: boolean;
  reviews: boolean;
  rating: number;
  companyRating: number;
  setRatingg: (rating: number) => void;
  inputTextReview: string;
  onInputTextReview: (input: string) => void;
  onSubmit: () => void;
  onJobView: (item: Result) => void;
  isRated: boolean;
}

// const RenderJobItem = ({item}: {item: Job}) => {
//   return (
//     <>
//       <View style={styles.container}>
//         <View
//           style={{
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             marginHorizontal: 20,
//             marginTop: hp(2),
//             borderTopEndRadius: 10,
//           }}>
//           <View
//             style={{
//               width: '100%',
//               backgroundColor: Colors.background,
//               borderTopRightRadius: 30,
//               paddingTop: hp(1),
//               paddingLeft: hp(1),
//               borderTopLeftRadius: hp(2),
//             }}>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 marginTop: hp(1),
//                 marginLeft: hp(1),
//               }}>
//               <FastImage
//                 source={{uri: item.logo}}
//                 resizeMode="contain"
//                 style={{height: hp(5.1), width: hp(5.1), borderRadius: 10}}
//               />
//               <View
//                 style={{
//                   marginLeft: hp(1.3),
//                   alignSelf: 'center',
//                   marginTop: hp(0.5),
//                 }}>
//                 <Text style={styles.cardJobTitle}>{item.title}</Text>

//                 <Text style={styles.cardJobSubTitle}>{item.companyName}</Text>
//               </View>
//             </View>
//           </View>

//           <View
//             style={{
//               height: hp(6.43),
//               width: '30%',
//               alignItems: 'center',
//               borderBottomLeftRadius: 20,
//               justifyContent: 'center',
//             }}>
//             <View></View>
//           </View>
//         </View>

//         <View style={styles.cardLocationYearTimeContainer}>
//           <View
//             style={{
//               flexDirection: 'row',
//               marginHorizontal: hp(1),
//               marginTop: hp(1),
//               alignItems: 'center',
//             }}>
//             <View style={styles.cardLocationYearTimeSubContainer}>
//               <LocationSVG />
//               <Text style={styles.cardLocYearTimeText}>{item.city}</Text>
//             </View>

//             {/* <View style={styles.cardLocationYearTimeSubContainer}>
//                             <ExperienceSVG />
//                             <Text style={styles.cardLocYearTimeText}>{item.experience}</Text>
//                         </View> */}

//             <View style={styles.cardLocationYearTimeSubContainer}>
//               <TimeDurationSVG />
//               <Text style={styles.cardLocYearTimeText}>{item.type}</Text>
//             </View>
//           </View>

//           <View style={styles.cardPostedSalaryRange}>
//             <View style={{flexDirection: 'row', alignItems: 'center'}}>
//               <PostedSVG />
//               <Text
//                 style={[
//                   styles.cardPostedText,
//                   {
//                     marginLeft: hp(1),
//                   },
//                 ]}>
//                 {'Posted ' + item.postedDays + ' day(s) ago'}
//               </Text>
//             </View>

//             <Text style={styles.cardSalaryRangeText}>
//               {'PKR ' +
//                 formatSalary(item.minSalary) +
//                 ' - ' +
//                 formatSalary(item.maxSalary)}
//             </Text>
//           </View>
//         </View>
//       </View>
//     </>
//   );
// };

const CompanyAboutComponent = (props: CompanyAboutComponentProps) => {
  let item = props.companyDetail?.results;

  const RenderJobItem = (props: RenderJobItemProps) => {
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
                  width: wp(50),
                }}>
                <Text
                  style={[
                    styles.jobTitle,
                    {
                      color: 'black',
                    },
                  ]}>
                  {item.title}
                </Text>

                <Text
                  style={[
                    styles.jobSubTitle,
                    {
                      color: 'black',
                    },
                  ]}>
                  {item.companyName}
                </Text>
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
              <View
                style={[
                  styles.locationYearTimeSubContainer,
                  {
                    backgroundColor: Colors.background,
                    borderWidth: 0.5,
                    borderColor: 'black',
                  },
                ]}>
                <LocationSVG />
                <Text
                  style={[
                    styles.locYearTimeText,
                    {
                      color: 'black',
                    },
                  ]}>
                  {item.city}
                </Text>
              </View>

              {/* <View style={styles.locationYearTimeSubContainer}>
      <ExperienceSVG />
      <Text style={styles.locYearTimeText}>{item.experience}</Text>
    </View> */}

              <View
                style={[
                  styles.locationYearTimeSubContainer,
                  {
                    backgroundColor: Colors.background,
                    borderWidth: 0.5,
                    borderColor: 'black',
                  },
                ]}>
                <TimeDurationSVG />
                <Text
                  style={[
                    styles.locYearTimeText,
                    {
                      color: 'black',
                    },
                  ]}>
                  {item.type}
                </Text>
              </View>
            </View>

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

  return (
    <>
      <ScrollView style={styles.container}>
        <ImageBackground
          source={AppImages.containerr}
          resizeMode="stretch"
          style={{
            width: '95%',
            marginLeft: hp(2.48),
          }}>
          <View
            style={{
              flexDirection: 'row',
              marginTop: hp(1.5),
              marginLeft: hp(1.5),
            }}>
            <FastImage
              source={{uri: item?.jobs[0]?.logo}}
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
                width: wp(50),
              }}>
              <Text style={styles.jobTitle}>{item?.name}</Text>

              <Text style={styles.jobSubTitle}>
                {item?.info === undefined
                  ? 'Information Tech Company'
                  : item?.info}
              </Text>
            </View>
          </View>

          <View
            style={{
              height: hp(6.43),
              width: '25%',
              paddingBottom: hp(0.5),
              position: 'absolute',
              paddingHorizontal: hp(1.5),
              right: hp(3.5),
              borderBottomLeftRadius: hp(2),
              justifyContent: 'center',
            }}>
            {/* <View style={{}}>
              <TouchableOpacity
                onPress={() => props.onFollow()}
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
                  Follow
                </Text>
                <ViewSVG />
              </TouchableOpacity>
            </View> */}
          </View>

          <View style={styles.locationYearTimeContainer}>
            <View
              style={{
                flexDirection: 'row',
                marginTop: hp(1),
              }}>
              <View style={styles.locationYearTimeSubContainer}>
                <LocationSVG_W />
                <Text style={styles.locYearTimeText}>
                  {' '}
                  {'Headquarter :  ' + item?.location}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.postedSalaryRange,
                {
                  borderBottomRightRadius: hp(1),
                  borderBottomLeftRadius: hp(1),
                  elevation: 5,
                },
              ]}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text style={styles.cardPostedText}>Company Rating</Text>
              </View>
              <Pressable disabled={true} pointerEvents="none">
                <StarRating
                  rating={props.companyRating}
                  onChange={props.setRatingg}
                  color={Colors.blue}
                  enableHalfStar={false}
                  starSize={hp(3)}
                  starStyle={{width: hp(1.5)}}
                />
              </Pressable>
              {/* <Text style={styles.salaryRangeText}>{item.salaryRange}</Text> */}
            </View>
          </View>
        </ImageBackground>

        <View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignSelf: 'center',
              marginBottom: hp(1),
            }}>
            {props.categoryList.map((item, index) => (
              <TouchableOpacity
                onPress={() => props.handlCategoryClick(item.name, index)}>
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
                      styles.categoryTitle,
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
          {props.about && (
            <>
              <View style={styles.jobDesSkillRoleContainer}>
                <View style={styles.jobDesSkillRoleSubContainer}>
                  <View
                    style={{
                      backgroundColor: 'white',
                      height: hp(4.5),
                      width: hp(4.5),
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: hp(1),
                    }}>
                    <JobDesciptionSVG />
                  </View>
                  <Text
                    style={[
                      styles.jobTitle,
                      {
                        color: 'black',
                      },
                    ]}>
                    About Company
                  </Text>
                </View>

                <Text
                  style={[
                    styles.jobSubTitle,
                    {
                      fontSize: hp(1.5),
                      marginTop: hp(1.5),
                      color: 'black',
                      fontFamily: 'Satoshi-Regular',
                      lineHeight: hp(2.7),
                      paddingBottom: hp(2),
                    },
                  ]}>
                  {item?.about}
                </Text>
              </View>
            </>
          )}

          {props.jobs && (
            <FlatList
              data={props.companyDetail?.results.jobs}
              renderItem={({item, index}) => (
                <RenderJobItem item={item} onViewJob={props.onJobView} />
              )}
            />
          )}

          {props.reviews && (
            <View style={{marginTop: hp(2.7)}}>
              <>
                <Text style={styles.title}>Rate Us</Text>
                <View
                  style={[
                    styles.textInputContainer,
                    {
                      alignItems: 'center',
                      alignContent: 'center',
                      justifyContent: 'space-between',
                      borderWidth: 0.0,
                      marginBottom: 0.0,
                      marginLeft: 0.0,
                    },
                  ]}>
                  {/* <TextInput
                                    style={[{ color: Colors.textBlack, fontFamily: 'Satoshi-Regular', fontSize: hp(1.50) }]}
                                    // onChangeText={props.handleTextInput}
                                    inputMode="numeric"
                                    // value={props.inputText}
                                    placeholder={
                                        "I currently work here"
                                    } /> */}

                  <StarRating
                    rating={props.rating}
                    onChange={props.setRatingg}
                    emptyColor={Colors.searchViewColor}
                    color={Colors.searchViewColor}
                    enableHalfStar={false}
                    starSize={hp(5.1)}
                  />
                </View>

                <Text style={[styles.title, {marginTop: hp(2.7)}]}>
                  Write Review
                </Text>
                <TextInput
                  style={[
                    styles.textInputContainer,
                    {
                      color: Colors.textBlack,
                      fontFamily: 'Satoshi-Regular',
                      fontSize: hp(1.5),
                      alignItems: 'center',
                      alignContent: 'center',
                      height: hp(15.02),
                    },
                  ]}
                  onChangeText={props.onInputTextReview}
                  inputMode="text"
                  multiline={true}
                  placeholderTextColor={'black'}
                  textAlign="left"
                  textAlignVertical="top"
                  value={props.inputTextReview}
                  placeholder={'Enter your review here'}
                />

                <TouchableOpacity
                  style={[
                    styles.btnSave,
                    {
                      backgroundColor: props.isRated
                        ? Colors.background
                        : Colors.blue,
                      justifyContent: 'center',
                    },
                  ]}
                  onPress={() => props.onSubmit()}
                  disabled={props.isRated ? true : false}>
                  <Text
                    style={[
                      styles.buttonText,
                      {
                        color: props.isRated ? 'black' : 'white',
                        marginRight: hp(1),
                      },
                    ]}>
                    Submit
                  </Text>
                </TouchableOpacity>
              </>
            </View>
          )}
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginBottom: hp(1),
  },

  // this container is not used
  jobCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: hp(2.1),
    borderRadius: 10,
    height: hp(6.43),
  },

  jobCardSubContainer: {
    width: '74%',
    backgroundColor: Colors.viewJobBackground,
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
  },

  jobCardImage: {
    flexDirection: 'row',
    marginTop: hp(1),
    marginLeft: hp(1),
    paddingLeft: hp(1),
    paddingTop: hp(1),
  },

  cardTextDes: {
    fontSize: hp(1.28),
    fontFamily: 'Satoshi-Medium',
    color: Colors.textBlack,
    width: '90%',
    marginLeft: hp(2),
    marginTop: hp(1.5),
  },

  salaryRangeText: {
    fontSize: hp(1.93),
    marginRight: hp(0.5),
    marginTop: hp(0.3),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
  },

  jobCardTitleSubContainer: {
    marginLeft: hp(1.3),
    alignSelf: 'center',
    marginTop: hp(0.5),
  },

  jobTitle: {
    fontSize: hp(1.93),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Bold',
    color: 'white',
  },

  cardJobTitle: {
    fontSize: hp(1.93),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
  },
  postedText: {
    marginLeft: hp(1),
    fontSize: hp(1.28),
    fontFamily: 'Satoshi-Medium',
    color: 'black',
  },

  jobSubTitle: {
    fontSize: hp(1.28),
    marginRight: hp(0.5),
    marginTop: hp(0.3),
    fontFamily: 'Satoshi-Regular',
    color: 'white',
  },

  cardJobSubTitle: {
    fontSize: hp(1.28),
    marginRight: hp(0.5),
    marginTop: hp(0.3),
    fontFamily: 'Satoshi-Regular',
    color: 'black',
  },

  interestItem: {
    flexDirection: 'row',
    height: hp(4.72),
    alignItems: 'center',
    backgroundColor: Colors.searchViewColor,
    borderRadius: hp(2.3),
    paddingHorizontal: hp(4.5),
    marginHorizontal: hp(0.75),
    marginTop: hp(2.5),
  },

  categoryTitle: {
    fontSize: hp(1.5),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Bold',
    color: 'white',
  },

  locationYearTimeContainer: {},

  cardLocationYearTimeContainer: {
    backgroundColor: Colors.background,
    width: '90%',
    marginLeft: hp(2.48),
    borderBottomEndRadius: hp(2),
    borderBottomLeftRadius: hp(2),
  },

  locYearTimeText: {
    fontSize: hp(1.39),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Medium',
    color: 'white',
    marginLeft: hp(0.5),
  },

  cardLocYearTimeText: {
    fontSize: hp(1.39),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Medium',
    color: 'black',
    marginLeft: hp(0.5),
  },

  locationYearTimeSubContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.viewJoblocExp,
    paddingHorizontal: hp(1),
    borderRadius: 10,
    paddingVertical: hp(0.5),
    marginLeft: hp(1.5),
    marginTop: hp(1),
    borderWidth: 0.5,
    borderColor: 'white',
    alignItems: 'center',
  },

  cardLocationYearTimeSubContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.locExpTimeBack,
    paddingHorizontal: hp(1),
    borderRadius: 10,
    paddingVertical: hp(0.5),
    marginLeft: hp(0.8),
    marginTop: hp(1),
    alignItems: 'center',
  },

  companyTextDes: {
    fontSize: hp(1.28),
    fontFamily: 'Satoshi-Medium',
    color: Colors.textBlack,
    width: '90%',
    marginLeft: hp(2.48),
    marginTop: hp(1.5),
  },

  cardCardTextDes: {
    fontSize: hp(1.28),
    fontFamily: 'Satoshi-Medium',
    color: Colors.textBlack,
    width: '90%',
    marginLeft: hp(2.48),
    marginTop: hp(1.5),
  },

  postedSalaryRange: {
    width: '95%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.postedSalaryRange,
    paddingVertical: hp(2),
    paddingHorizontal: hp(2),
    marginTop: hp(1.5),
  },

  cardPostedSalaryRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.postedSalaryRange,
    paddingVertical: hp(1.5),
    paddingHorizontal: hp(1),
    marginTop: hp(1.5),
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    elevation: 5,
  },

  cardPostedText: {
    fontSize: hp(1.6),
    fontFamily: 'Satoshi-Regular',
    color: 'black',
  },

  cardSalaryRangeText: {
    fontSize: hp(1.93),
    marginRight: hp(0.5),
    marginTop: hp(0.3),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
  },

  jobDesSkillRoleContainer: {
    backgroundColor: Colors.background,
    marginHorizontal: hp(2.1),
    padding: hp(2),
    borderRadius: hp(2),
    marginTop: hp(2.5),
    marginBottom: hp(4),
  },

  jobDesSkillRoleSubContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  btnSave: {
    width: '90%',
    borderRadius: 25,
    paddingHorizontal: hp(4),
    paddingVertical: hp(1.5),

    marginLeft: hp(2.48),
    marginBottom: hp(4.93),
  },

  btnApplyJob: {
    backgroundColor: 'white',
    borderRadius: 25,
    flex: 6,
    paddingHorizontal: hp(4.9),
    alignItems: 'center',
    marginRight: hp(2),
    marginTop: hp(9),
    marginLeft: hp(1),
    marginBottom: hp(4.93),
  },

  textInputContainer: {
    flexDirection: 'row',
    width: '90%',
    height: hp(5.1),
    borderWidth: 0.2,
    paddingHorizontal: hp(1.3),
    borderColor: Colors.blue,
    borderRadius: 5,
    marginTop: hp(1.71),
    marginLeft: hp(2.48),
    marginBottom: hp(2.7),
  },

  title: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    width: '90%',
    marginLeft: hp(2.48),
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

  gradient: {
    width: '90%',
    borderTopRightRadius: hp(3),
    ...StyleSheet.absoluteFillObject, // Cover the entire profile card
  },
});

export default CompanyAboutComponent;
