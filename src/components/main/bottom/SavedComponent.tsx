import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import MainHeader from '../../header/MainHeader';
import FastImage from 'react-native-fast-image';
import {
  JobItemList,
  RenderJobItemProps,
} from '../../../screens/bottomscreens/HomeScreen';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import SearchSVG from '../../../assets/svg/main/search_svg.svg';
import FilterSVG from '../../../assets/svg/main/filter_svg.svg';
import ViewSVG from '../../../assets/svg/main/view_svg.svg';
import LocationSVG from '../../../assets/svg/main/location_svg.svg';
import ExperienceSVG from '../../../assets/svg/main/experience_svg.svg';
import TimeDurationSVG from '../../../assets/svg/main/time_duration_svg.svg';
import PostedSVG from '../../../assets/svg/main/posted_ago_svg.svg';
import {Colors} from '../../../utils/Colors';
import {Result} from '../../../screens/interface/JobInterface';
import {AppImages} from '../../../utils/AppImages';
import {formatSalary} from '../../../utils/UtilityFunctions';

interface SavedComponentProps {
  jobItemList: Result[] | undefined;
  onViewJob: (item: Result) => void;
}

const RenderJobItem = (props: RenderJobItemProps) => {
  let item = props.item;
  return (
    <>
      <View style={styles.container}>
        <ImageBackground
          source={AppImages.appliedcontainter}
          resizeMode="stretch"
          style={{
            width: '95%',
            marginLeft: hp(2.48),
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
              <Text style={styles.jobTitle}>{item.title}</Text>

              <Text style={styles.jobSubTitle}>{item.companyName}</Text>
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
                  height: hp(5.25),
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

          <View style={styles.locationYearTimeContainer}>
            <View
              style={{
                flexDirection: 'row',
                marginTop: hp(1),
              }}>
              <View style={styles.locationYearTimeSubContainer}>
                <LocationSVG />
                <Text style={styles.locYearTimeText}>{item.city}</Text>
              </View>

              <View style={styles.locationYearTimeSubContainer}>
                <TimeDurationSVG />
                <Text style={styles.locYearTimeText}>{item.type}</Text>
              </View>
            </View>

            <View
              style={[
                styles.postedSalaryRange,
                {
                  width: '95%',
                  borderBottomEndRadius: hp(2),
                  borderBottomLeftRadius: hp(2),
                  elevation: 2,
                },
              ]}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}></View>

              <Text style={styles.salaryRangeText}>
                {'PKR ' +
                  formatSalary(item.minSalary) +
                  ' - ' +
                  formatSalary(item.maxSalary)}
              </Text>
            </View>
          </View>
        </ImageBackground>
      </View>
    </>
  );
};

const SavedComponent = (props: SavedComponentProps) => {
  return (
    <>
      <View style={[styles.container, {marginBottom: 0}]}>
        {props.jobItemList?.length ? (
          <FlatList
            key={props.jobItemList?.length.toString()}
            data={props.jobItemList}
            renderItem={({item, index}) => (
              <RenderJobItem
                item={item}
                onViewJob={() => props.onViewJob(item)}
              />
            )}
          />
        ) : (
          <View
            style={{
              flex: 1,
              alignContent: 'center',
              justifyContent: 'center',
            }}>
            <FastImage
              source={AppImages.no_jobs}
              style={[
                styles.walkImage,
                {
                  height: hp(13.51),
                  width: hp(20.38),
                  marginTop: 0,
                  marginRight: hp(2),
                },
              ]}
            />

            <Text
              style={[
                styles.cardTextDes,
                {
                  textAlign: 'center',
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}>
              No saved data yet!
            </Text>
          </View>
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: hp(1),
    marginBottom: hp(1.2),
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

  locationYearTimeContainer: {
    flex: 1,
  },

  locationYearTimeSubContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.locExpTimeBack,
    paddingHorizontal: hp(1),
    borderRadius: 10,
    paddingVertical: hp(0.7),
    marginLeft: hp(1.5),
    marginTop: hp(1),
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
    marginLeft: hp(2.48),
    marginTop: hp(1.5),
  },

  postedSalaryRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.postedSalaryRange,
    paddingVertical: hp(1.5),
    paddingHorizontal: hp(1),
    marginTop: hp(1.5),
    elevation: 2,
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
});

export default SavedComponent;
