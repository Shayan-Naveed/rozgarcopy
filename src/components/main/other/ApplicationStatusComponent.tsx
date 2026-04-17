import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import MainHeader from '../../header/MainHeader';
import FastImage from 'react-native-fast-image';
import LocationSVG_W from '../../../assets/svg/main/location_white.svg';
import ExperienceSVG_W from '../../../assets/svg/main/experience_white.svg';
import TimeDurationSVG_W from '../../../assets/svg/main/timeduration_whtie.svg';
import PostedSVG from '../../../assets/svg/main/posted_ago_svg.svg';
import StatusChecked from '../../../assets/svg/status_checked.svg';
import StatusUnchecked from '../../../assets/svg/status_unchecked.svg';
import StatusCheckedLineSVG from '../../../assets/svg/main/status_checked_linesvg.svg';
import StatusUncheckedLineSVG from '../../../assets/svg/main/statu_unchecked_linesvg.svg';

import ViewSVG from '../../../assets/svg/main/view_svg.svg';
import {Colors} from '../../../utils/Colors';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {JobItemList} from '../../../screens/bottomscreens/HomeScreen';
import {Result} from '../../../screens/interface/JobInterface';
import {
  formatAppliedDate,
  formatSalary,
  formatAppliedDays,
} from '../../../utils/UtilityFunctions';

interface ApplicationStatusComponentProps {
  jobItem: Result | null;
}

const ApplicationStatusComponent = (props: ApplicationStatusComponentProps) => {
  let item = props.jobItem;
  console.log(props.jobItem);

  return (
    <>
      {item && (
        <>
          <View style={styles.jobCardContainer}>
            <View style={styles.jobCardSubContainer}>
              <View style={styles.jobCardImage}>
                <FastImage
                  source={{uri: item.logo}}
                  resizeMode="contain"
                  style={{height: hp(5.15), width: hp(5.15), borderRadius: 10}}
                />
                <View style={styles.jobCardTitleSubContainer}>
                  <Text style={styles.jobTitle}>{item.title}</Text>

                  <Text style={styles.jobSubTitle}>{item.companyName}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.locationYearTimeContainer}>
            <View
              style={{
                flexDirection: 'row',
                marginHorizontal: hp(1),
                marginTop: hp(1),
              }}>
              <View style={styles.locationYearTimeSubContainer}>
                <LocationSVG_W />
                <Text style={styles.locYearTimeText}>{item.city}</Text>
              </View>

              {/* <View style={styles.locationYearTimeSubContainer}>
            <ExperienceSVG_W />
            <Text style={styles.locYearTimeText}>{item.experience}</Text>
          </View> */}

              <View style={styles.locationYearTimeSubContainer}>
                <TimeDurationSVG_W />
                <Text style={styles.locYearTimeText}>{item.type}</Text>
              </View>
            </View>

            <View style={styles.postedSalaryRange}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <PostedSVG />
                <Text style={styles.postedText}>
                  {/* {'Applied ' + item.appliedDays + ' days ago'} */}
                  {/* {item.postedDays === null
                    ? 'Applied today'
                    : 'Applied ' + item.postedDays + ' day(s) ago'} 
                    */}
                  {item.AppliedDate && item.AppliedDate.apply_date
                    ? formatAppliedDays(item.AppliedDate.apply_date)
                    : ''}
                </Text>
              </View>

              <Text style={styles.salaryRangeText}>
                {'PKR ' +
                  formatSalary(item.minSalary) +
                  ' - ' +
                  formatSalary(item.maxSalary)}
              </Text>
            </View>
          </View>

          <Text style={[styles.title, {marginTop: hp(3.43)}]}>Status</Text>

          <View style={styles.statusStepsParent}>
            <View style={styles.statusStepsContainer}>
              <View style={styles.statusStepsSubContainer}>
                {item.AppliedDate && item.AppliedDate.status >= 0 ? (
                  <StatusChecked />
                ) : (
                  <StatusUnchecked />
                )}
                {item.AppliedDate && item.AppliedDate.status >= 0 ? (
                  <StatusCheckedLineSVG />
                ) : (
                  <StatusUncheckedLineSVG />
                )}
              </View>
              <View style={styles.statusStepsSubContainer}>
                <Text style={styles.statusTitle}>Applied Successfully</Text>
                <Text style={styles.statusSubTitle}>
                  {item.AppliedDate && item.AppliedDate.apply_date
                    ? formatAppliedDate(item.AppliedDate.apply_date)
                    : ''}
                </Text>
              </View>
            </View>
            <View style={styles.statusStepsContainer}>
              <View style={styles.statusStepsSubContainer}>
                {item.AppliedDate && item.AppliedDate.status >= 1 ? (
                  <StatusChecked />
                ) : (
                  <StatusUnchecked />
                )}
                {item.AppliedDate && item.AppliedDate.status >= 1 ? (
                  <StatusCheckedLineSVG />
                ) : (
                  <StatusUncheckedLineSVG />
                )}
              </View>
              <View style={styles.statusStepsSubContainer}>
                <Text style={styles.statusTitle}>Application Viewed</Text>
                <Text style={styles.statusSubTitle}>
                  {item.AppliedDate && item.AppliedDate.view_date
                    ? formatAppliedDate(item.AppliedDate.view_date)
                    : ''}
                </Text>
              </View>
            </View>

            <View style={styles.statusStepsContainer}>
              <View style={styles.statusStepsSubContainer}>
                {item.AppliedDate && item.AppliedDate.status >= 2 ? (
                  <StatusChecked />
                ) : (
                  <StatusUnchecked />
                )}
                {item.AppliedDate && item.AppliedDate.status >= 2 ? (
                  <StatusCheckedLineSVG />
                ) : (
                  <StatusUncheckedLineSVG />
                )}
              </View>
              <View style={styles.statusStepsSubContainer}>
                <Text style={styles.statusTitle}>Application Shortlisted</Text>
                <Text style={styles.statusSubTitle}>
                  {item.AppliedDate && item.AppliedDate.shortlisted_date
                    ? formatAppliedDate(item.AppliedDate.shortlisted_date)
                    : ''}
                </Text>

                {/* <TouchableOpacity style={styles.btnChat}>
              <Text style={styles.buttonText}>Chat </Text>
            </TouchableOpacity> */}
              </View>
            </View>

            <View style={styles.statusStepsContainer}>
              <View style={styles.statusStepsSubContainer}>
                {item.AppliedDate && item.AppliedDate.status >= 3 ? (
                  <StatusChecked />
                ) : (
                  <StatusUnchecked />
                )}
                {item.AppliedDate && item.AppliedDate.status >= 3 ? (
                  <StatusCheckedLineSVG />
                ) : (
                  <StatusUncheckedLineSVG />
                )}
              </View>
              <View style={styles.statusStepsSubContainer}>
                <Text style={styles.statusTitle}>Assessment Interview</Text>
                <Text style={styles.statusSubTitle}>
                  {item.AppliedDate && item.AppliedDate.assessment_date
                    ? formatAppliedDate(item.AppliedDate.assessment_date)
                    : ''}
                </Text>
              </View>
            </View>

            <View style={styles.statusStepsContainer}>
              <View style={styles.statusStepsSubContainer}>
                {item.AppliedDate && item.AppliedDate.status >= 4 ? (
                  <StatusChecked />
                ) : (
                  <StatusUnchecked />
                )}
                {/* {item.status >= 4 ? (
              <StatusCheckedLineSVG />
            ) : (
              <StatusUncheckedLineSVG />
            )} */}
              </View>

              <View style={styles.statusStepsSubContainer}>
                <Text style={styles.statusTitle}>Application Result</Text>
                <Text style={styles.statusSubTitle}>
                  {item.AppliedDate && item.AppliedDate.is_selected === 1
                    ? 'Selected'
                    : item.AppliedDate && item.AppliedDate.is_selected === 2
                    ? 'Not Selected'
                    : item.AppliedDate && item.AppliedDate.is_selected === null
                    ? ''
                    : ''}
                </Text>
              </View>
            </View>
          </View>
        </>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  // this container is not used
  jobCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: hp(2.1),
    borderRadius: 10,
  },
  locationYearTimeSubContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.viewJoblocExp,
    paddingHorizontal: hp(1),
    borderRadius: 10,
    paddingVertical: hp(0.5),
    marginLeft: hp(0.8),
    marginTop: hp(1),
    borderWidth: 0.2,
    borderColor: 'white',
    alignItems: 'center',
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
    borderBottomRightRadius: hp(2),
    borderBottomLeftRadius: hp(2),
    elevation: 5,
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

  jobCardSubContainer: {
    width: '100%',
    backgroundColor: Colors.viewJobBackground,
    borderTopRightRadius: hp(2),
    borderTopLeftRadius: hp(2),
    paddingTop: hp(1),
    paddingLeft: hp(1),
  },

  jobTitle: {
    fontSize: hp(1.93),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Bold',
    color: 'white',
    // backgroundColor:'blue',
    width: hp(35),
  },

  jobCardImage: {
    flexDirection: 'row',
    marginTop: hp(1),
    marginLeft: hp(1),
  },

  jobCardTitleSubContainer: {
    marginLeft: hp(1.3),
    alignSelf: 'center',
  },

  jobSubTitle: {
    fontSize: hp(1.28),
    marginRight: hp(0.5),
    marginTop: hp(0.3),
    fontFamily: 'Satoshi-Medium',
    color: 'white',
  },

  locationYearTimeContainer: {
    backgroundColor: Colors.viewJobBackground,
    marginHorizontal: hp(2.1),
    borderBottomLeftRadius: hp(2),
    borderBottomRightRadius: hp(2),
  },

  locYearTimeText: {
    fontSize: hp(1.39),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Medium',
    color: 'white',
    marginLeft: hp(0.5),
  },

  title: {
    fontSize: hp(2.7),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
    width: '70%',
    marginLeft: hp(2.48),
  },

  statusTitle: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
    marginLeft: hp(2.48),
  },

  statusSubTitle: {
    fontSize: hp(1.5),
    fontFamily: 'Satoshi-Medium',
    color: 'black',
    marginLeft: hp(2.48),
    alignSelf: 'flex-start',
    marginTop: hp(0.5),
  },

  statusStepsContainer: {
    flexDirection: 'row',
    marginLeft: hp(2.48),
    // backgroundColor:"red"
  },
  statusStepsParent: {
    marginTop: hp(2.62),
  },
  statusStepsSubContainer: {
    alignItems: 'center',
  },

  btnChat: {
    borderRadius: 25,
    paddingHorizontal: hp(4),
    paddingVertical: hp(1),
    width: '95%',
    marginLeft: hp(2.48),
    marginTop: hp(2),
    backgroundColor: Colors.blue,
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Medium',
  },
});

export default ApplicationStatusComponent;
