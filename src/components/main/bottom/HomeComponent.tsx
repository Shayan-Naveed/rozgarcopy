import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ListRenderItem,
  ImageBackground,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Pressable,
  TouchableWithoutFeedback,
} from 'react-native';
import MainHeader from '../../header/MainHeader';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Colors } from '../../../utils/Colors';
import SearchSVG from '../../../assets/svg/main/search_svg.svg';
import FilterSVG from '../../../assets/svg/main/filter_svg.svg';
import ViewSVG from '../../../assets/svg/main/view_svg.svg';
import LocationSVG from '../../../assets/svg/main/location_svg.svg';
import ExperienceSVG from '../../../assets/svg/main/experience_svg.svg';
import TimeDurationSVG from '../../../assets/svg/main/time_duration_svg.svg';
import PostedSVG from '../../../assets/svg/main/posted_ago_svg.svg';
import PencilSVG from '../../../assets/svg/main/pencilsvg.svg';
import SearchedCrossSvg from '../../../assets/svg/main/searched_cross.svg';
import FastImage from 'react-native-fast-image';
import {
  CategoryList,
  JobItemList,
  TrainingAndCoursesItems,
} from '../../../screens/bottomscreens/HomeScreen';
import Carousel from 'react-native-reanimated-carousel';
import LinearGradient from 'react-native-linear-gradient';

import { Image } from 'react-native-svg';
import { Result } from '../../../screens/interface/JobInterface';
import { AppImages } from '../../../utils/AppImages';
import { formatSalary } from '../../../utils/UtilityFunctions';
import DemoVideoPopup from '../../common/DemoVideoPopup';
import AppUpdatePopUp from '../../common/AppUpdatePopUp';

interface RenderJobItemProps {
  item: Result;
  onViewJob: (item: Result) => void;
  formatSalary: (salary: number) => void;
}

interface HomeComponentProps {
  isLoading: boolean;
  // Define your props here
  handleTextInput: (text: string) => void;
  inputText: string;
  updateActiveSlide: (id: number) => void;
  showAppUpdatePopup: boolean;
  forceUpdate: boolean;
  trainingAndCoursesItem: TrainingAndCoursesItems[];
  jobItemList: Result[];
  activeSlide: number;
  categoryList: CategoryList[];
  handlCategoryClick: (category: string, index: number) => void;
  category: string;
  onViewJob: (item: Result) => void;
  onSeeAllCoursesAndTraining: () => void;
  onFilters: () => void;
  onSearchCross: () => void;
  isSearchOn: boolean;
  onBanner: () => void;
  onKeyBoardDone: () => void;
  flatListRef: any;
  formatSalary: (salary: number) => void;
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  stickCategoriesUp: boolean;
  onSearch: () => void;
  scrollViewRef: any;
  onGoToInterestsPressed: () => void;
  onHideAppUpdatePopup: () => void;
  onAppUpdate: () => void;
  // onFindJobPress: () => void;
}

const RenderJobItem = (props: RenderJobItemProps) => {
  let item = props.item;
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          marginTop: hp(1),
        }}
      >
        <ImageBackground
          source={AppImages.jobcontainer1}
          resizeMode="stretch"
          style={{
            width: '95%',
            marginLeft: hp(2.48),
            marginBottom: hp(2),
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              marginTop: hp(1),
              marginLeft: hp(1.5),
            }}
          >
            <FastImage
              source={{ uri: item.logo }}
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
              }}
            >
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
            }}
          >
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
                }}
              >
                <Text
                  style={[
                    styles.jobTitle,
                    {
                      color: 'white',
                      fontSize: hp(1.5),
                    },
                  ]}
                >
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
            }}
          >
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
            style={[styles.cardTextDes]}
          >
            {item.description.length > 120 ? (
              <>
                {item.description.slice(0, 120) + ' ... '}
                <Text
                  style={{ textDecorationLine: 'underline' }}
                  onPress={() => props.onViewJob(item)}
                >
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
            ]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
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

const _renderItem: React.FC<{
  item: TrainingAndCoursesItems;
  index: number;
}> = ({ item, index }) => {
  return (
    <View style={{}}>
      {/* <FastImage
        style={styles.walkImage}
        source={require('../../../assets/images/getting_started1.webp')}
        resizeMode="contain"
      /> */}

      <View style={styles.profileCard}>
        <FastImage
          style={styles.walkImage}
          source={require('../../../assets/images/course.webp')}
          resizeMode="stretch"
        />

        {/* <LinearGradient
          colors={['transparent', 'transparent', 'black']}

          style={styles.gradient}>
        </LinearGradient> */}

        <View style={styles.textContainer}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: hp(8),
                  alignItems: 'center',
                }}
              >
                <Text style={[styles.cardTitle, {}]}>{item.title}</Text>
                <PencilSVG />
              </View>

              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              <Text style={styles.cardDes}>{item.description}</Text>
              <View style={styles.likeView}>
                <Text style={styles.likeText}>Start Journey</Text>
              </View>
            </View>
            <FastImage
              style={{
                height: hp(21),
                width: hp(17),
                alignSelf: 'flex-end',
                marginLeft: hp(3),
                marginBottom: hp(-2),
              }}
              source={require('../../../assets/images/guy.webp')}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const HomeComponent = (props: HomeComponentProps) => {
  // console.log('jobitem:: ' + props.jobItemList);

  const _renderItem: React.FC<{
    item: TrainingAndCoursesItems;
    index: number;
  }> = ({ item, index }) => {
    return (
      <View style={{}}>
        {/* <FastImage
        style={styles.walkImage}
        source={require('../../../assets/images/getting_started1.webp')}
        resizeMode="contain"
      /> */}
        <AppUpdatePopUp
          forceUpdate={props.forceUpdate}
          show={props.showAppUpdatePopup}
          onHideAppUpdatePopup={props.onHideAppUpdatePopup}
          onAppUpdate={props.onAppUpdate}
        />

        <View style={styles.profileCard}>
          <FastImage
            style={styles.walkImage}
            source={require('../../../assets/images/home_banner.webp')}
            resizeMode="stretch"
          />

          {/* <LinearGradient
          colors={['transparent', 'transparent', 'black']}

          style={styles.gradient}>
        </LinearGradient> */}

          <View style={styles.textContainer}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: hp(6),
                    alignItems: 'center',
                  }}
                >
                  {/* <Text style={[styles.cardTitle, {}]}>{item.title}</Text> */}
                  <Text style={[styles.cardTitle, {}]}>Interview</Text>
                  {/* <PencilSVG /> */}
                </View>

                {/* <Text style={styles.cardSubtitle}>{item.subtitle}</Text> */}
                <Text style={styles.cardSubtitle}>Tips and Tricks</Text>
                <Text style={styles.cardDes}>{item.description}</Text>
                <View style={styles.likeView}>
                  <Text style={styles.likeText}>Coming Soon</Text>
                </View>
              </View>
              {/* <FastImage
                style={{
                  height: hp(21),
                  width: hp(17),
                  alignSelf: 'flex-end',
                  marginLeft: hp(3),
                  marginBottom: hp(-2),
                }}
                source={require('../../../assets/images/guy.webp')}
                resizeMode="contain"
              /> */}
            </View>
          </View>
        </View>
      </View>
    );
  };
  const renderItemDot: ListRenderItem<HomeComponentProps> = ({
    item,
    index,
  }) => {
    return (
      <View
        style={{
          width: index == props?.activeSlide ? 16 : 8,
          height: hp(0.5),
          borderRadius: 5,
          // backgroundColor: 'black',
          backgroundColor: index == props?.activeSlide ? '#7F7F7F' : '#D6D6D6',
          marginHorizontal: 2,
        }}
      />
    );
  };

  return (
    <>
      <View style={styles.container}>
        <Pressable>
          <Text style={styles.title}>Find Jobs</Text>
        </Pressable>
        <View style={styles.searchView}>
          <View
            style={[
              styles.textInputContainer,
              {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              },
            ]}
          >
            <TextInput
              style={[
                {
                  color: 'black',
                  fontFamily: 'Satoshi-Regular',
                  paddingHorizontal: hp(1.2),
                  width: props.isSearchOn ? '85%' : '94%',
                },
              ]}
              onChangeText={props.handleTextInput}
              inputMode="text"
              maxLength={50}
              value={props.inputText}
              onSubmitEditing={props.onKeyBoardDone}
              placeholderTextColor={'black'}
              placeholder={'Search for company or roles...'}
            />

            {props.isSearchOn === true ? (
              <>
                <TouchableOpacity
                  onPress={props.onSearchCross}
                  style={{ marginRight: hp(0.5) }}
                >
                  <SearchedCrossSvg />
                </TouchableOpacity>

                <TouchableWithoutFeedback
                  onPress={props.onSearch}
                  style={{ marginRight: hp(2) }}
                >
                  <SearchSVG />
                </TouchableWithoutFeedback>
              </>
            ) : (
              <TouchableWithoutFeedback onPress={props.onSearch}>
                <SearchSVG />
              </TouchableWithoutFeedback>
            )}
          </View>
          <TouchableOpacity
            onPress={() => props.onFilters()}
            style={{
              height: hp(5.1),
              backgroundColor: Colors.background,
              width: '10%',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: hp(1.71),
              marginLeft: hp(1),
              borderRadius: hp(0.5),
            }}
          >
            <FilterSVG />
          </TouchableOpacity>
        </View>

        {props.isSearchOn ? (
          <Text style={styles.searchedResultTotal}>
            {props.jobItemList.length} Jobs Available
          </Text>
        ) : null}

        {props.stickCategoriesUp && (
          <>
            {props.isSearchOn === false ? (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  width: '90%',
                  alignSelf: 'center',
                }}
              >
                {props.categoryList.map((item, index) => (
                  <TouchableOpacity
                    onPress={() => props.handlCategoryClick(item.name, index)}
                  >
                    <View
                      style={[
                        styles.interestItem,
                        {
                          backgroundColor:
                            item.isChecked === true
                              ? Colors.blue
                              : Colors.background,
                        },
                      ]}
                    >
                      {/* {item.isChecked === false ? <CheckedSVG /> : <UnCheckedSVG/>} */}
                      <Text
                        style={[
                          styles.categoryTitle,
                          {
                            color: item.isChecked === true ? 'white' : 'black',
                          },
                        ]}
                      >
                        {item.name}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            ) : null}
          </>
        )}
        <ScrollView onScroll={props.onScroll} ref={props.scrollViewRef}>
          {props.isSearchOn === false ? (
            <>
              <View style={styles.trainingContainer}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text style={styles.trainingTitle}>Training & Courses</Text>
                  {/* <TouchableOpacity
                  onPress={() => props.onSeeAllCoursesAndTraining()}>
                  <Text
                    style={[
                      styles.trainingTitle,
                      {color: Colors.blue, fontSize: hp(1.71)},
                    ]}>
                    See all
                  </Text>
                </TouchableOpacity> */}
                </View>
              </View>
              <View>
                <TouchableWithoutFeedback onPress={props.onBanner}>
                  <Carousel
                    width={wp(100)}
                    data={props.trainingAndCoursesItem}
                    renderItem={_renderItem}
                    layout="default"
                    sliderWidth={wp(100)}
                    //snapToAlignment="center"
                    loop={false}
                    itemWidth={wp(100)}
                    style={{ position: 'relative' }}
                    // autoplay={true}
                    onSnapToItem={(id: number) => props.updateActiveSlide(id)}
                  />
                </TouchableWithoutFeedback>

                {/* <FlatList
                scrollEnabled={false}
                data={props.trainingAndCoursesItem}
                renderItem={renderItemDot}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                style={{alignSelf: 'center', marginTop: -7}}
              /> */}
              </View>

              {props.stickCategoriesUp === false && (
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    width: '90%',
                    alignSelf: 'center',
                  }}
                >
                  {props.categoryList.map((item, index) => (
                    <TouchableOpacity
                      onPress={() => props.handlCategoryClick(item.name, index)}
                    >
                      <View
                        style={[
                          styles.interestItem,
                          {
                            backgroundColor:
                              item.isChecked === true
                                ? Colors.blue
                                : Colors.background,
                          },
                        ]}
                      >
                        {/* {item.isChecked === false ? <CheckedSVG /> : <UnCheckedSVG/>} */}
                        <Text
                          style={[
                            styles.categoryTitle,
                            {
                              color:
                                item.isChecked === true ? 'white' : 'black',
                            },
                          ]}
                        >
                          {item.name}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </>
          ) : null}

          <FlatList
            key={props.jobItemList.length.toString()}
            ref={props.flatListRef}
            data={props.jobItemList}
            ListEmptyComponent={() => (
              <>
                {props.isLoading ? null : (
                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginTop: '20%',
                    }}
                  >
                    {props.category === 'Recommendations' ? (
                      <Text
                        style={{
                          color: 'black',
                          textAlign: 'center',
                          width: '90%',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        Currently there is no relevant job for the selected
                        interest, Please choose another{' '}
                        <TouchableOpacity
                          style={{ height: 15 }}
                          onPress={props.onGoToInterestsPressed}
                        >
                          <Text style={{ color: Colors.blue }}>interest</Text>
                        </TouchableOpacity>
                      </Text>
                    ) : (
                      <Text
                        style={{
                          color: 'black',
                          textAlign: 'center',
                          width: '90%',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        Currently there is no relevant job available for the
                        selected category
                      </Text>
                    )}
                  </View>
                )}
              </>
            )}
            renderItem={({ item, index }) => (
              <RenderJobItem
                item={item}
                onViewJob={props.onViewJob}
                formatSalary={props.formatSalary}
              />
            )}
          />
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  title: {
    fontSize: hp(3.43),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
    width: '70%',
    marginLeft: hp(2.48),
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
    justifyContent: 'space-between',
    // backgroundColor: Colors.searchViewColor,
    width: '90%',
    alignSelf: 'center',
  },

  searchedResultTotal: {
    fontSize: hp(1.7),
    marginTop: hp(2.5),
    marginBottom: hp(0.5),
    width: '90%',
    marginLeft: hp(2.7),
    fontFamily: 'Satoshi-Regular',
    color: Colors.searchViewColor,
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
    backgroundColor: Colors.searchViewColor,
    borderRadius: hp(2.3),
    paddingHorizontal: hp(1.6),
    marginHorizontal: hp(0.75),
    marginTop: hp(2),
    marginBottom: hp(2),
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
    ...StyleSheet.absoluteFill, // Cover the entire profile card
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
    fontSize: hp(2),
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

export default HomeComponent;
