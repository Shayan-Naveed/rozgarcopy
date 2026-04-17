import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ListRenderItem,
  ScrollView,
  ImageBackground,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import LocationSVG_W from '../../../assets/svg/main/location_white.svg';
import ExperienceSVG_W from '../../../assets/svg/main/experience_white.svg';
import TimeDurationSVG_W from '../../../assets/svg/main/timeduration_whtie.svg';
import PostedSVG from '../../../assets/svg/main/posted_ago_svg.svg';
import ViewSVG from '../../../assets/svg/main/view_svg.svg';
import ApplyjobsArrow from '../../../assets/svg/main/applyjobarrowsvg.svg';
import JobDesciptionSVG from '../../../assets/svg/main/jobdesciptionsvg.svg';
import SkillsRequirementSVG from '../../../assets/svg/main/skillsrequirementsvg.svg';
import { Colors } from '../../../utils/Colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { JobDetailScreenProps } from '../../../@types/NavigationTypes';
import { JobItemList } from '../../../screens/bottomscreens/HomeScreen';
import MainHeader from '../../header/MainHeader';
import { Result } from '../../../screens/interface/JobInterface';
import LinearGradient from 'react-native-linear-gradient';
import { AppImages } from '../../../utils/AppImages';
import { formatSalary } from '../../../utils/UtilityFunctions';

interface JobDetailsComponentProps {
  // Define your props here
  jobItem: Result | undefined;
  onChat: (companyId: number) => void;
  onApplyNow: (companyId: number, isApplied: boolean) => void;
  onSave: () => void;
  isSaved: boolean;
  isApplied: boolean;
}

const JobDetailsComponent = (props: JobDetailsComponentProps) => {
  let item = props?.jobItem!!;

  console.log(item, props);
  return (
    <>
      <ScrollView style={{ backgroundColor: '#FFFFFF' }}>
        <ImageBackground
          source={AppImages.jobcontainer2}
          resizeMode="stretch"
          style={{
            width: '95%',
            marginLeft: hp(2.48),
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              marginTop: hp(1.5),
              marginLeft: hp(1.5),
            }}
          >
            {item?.logo && (
              <FastImage
                source={{ uri: item.logo }}
                resizeMode="contain"
                style={{
                  height: hp(5.1),
                  width: hp(5.1),
                  borderRadius: 10,
                }}
              />
            )}
            <View
              style={{
                marginLeft: hp(1.3),
                alignSelf: 'center',
                width: widthPercentageToDP(50),
              }}
            >
              {item?.title && <Text style={styles.jobTitle}>{item.title}</Text>}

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
            }}
          >
            <View style={{}}>
              <TouchableOpacity
                onPress={() => props.onChat(item.companyId)}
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

          <View style={styles.locationYearTimeContainer}>
            <View
              style={{
                flexDirection: 'row',
                marginTop: hp(1),
              }}
            >
              <View style={styles.locationYearTimeSubContainer}>
                <LocationSVG_W />
                <Text style={styles.locYearTimeText}>{item.city}</Text>
              </View>

              <View style={styles.locationYearTimeSubContainer}>
                <TimeDurationSVG_W />
                <Text style={styles.locYearTimeText}>{item.type}</Text>
              </View>
            </View>

            <View
              style={[
                styles.postedSalaryRange,
                {
                  width: '95%',
                  borderBottomEndRadius: hp(1),
                  borderBottomLeftRadius: hp(1),
                  elevation: 2,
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
          </View>
        </ImageBackground>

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
              }}
            >
              <JobDesciptionSVG />
            </View>
            <Text
              style={[
                styles.jobTitle,
                {
                  color: 'black',
                },
              ]}
            >
              Job Description
            </Text>
          </View>

          <Text
            style={[
              styles.jobSubTitle,
              {
                marginTop: hp(1.5),
                color: 'black',
                fontFamily: 'Satoshi-Regular',
                width: '90%',
                lineHeight: hp(2.1),
              },
            ]}
          >
            {item.description}
          </Text>
        </View>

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
              }}
            >
              <SkillsRequirementSVG />
            </View>
            <Text
              style={[
                styles.jobTitle,
                {
                  color: 'black',
                },
              ]}
            >
              Skills & Requirements
            </Text>
          </View>

          <Text
            style={[
              styles.jobSubTitle,
              {
                marginTop: hp(1.5),
                color: 'black',
                fontFamily: 'Satoshi-Regular',
                width: '90%',
                lineHeight: hp(2.1),
              },
            ]}
          >
            {item.skill}
          </Text>
        </View>

        <View style={[styles.jobDesSkillRoleContainer, { marginBottom: 90 }]}>
          <View style={styles.jobDesSkillRoleSubContainer}>
            <View
              style={{
                backgroundColor: 'white',
                height: hp(4.5),
                width: hp(4.5),
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: hp(1),
              }}
            >
              <JobDesciptionSVG />
            </View>
            <Text
              style={[
                styles.jobTitle,
                {
                  color: 'black',
                },
              ]}
            >
              Your Role
            </Text>
          </View>

          <Text
            style={[
              styles.jobSubTitle,
              {
                marginTop: hp(1.5),
                color: 'black',
                fontFamily: 'Satoshi-Regular',
                width: '90%',
                lineHeight: hp(2.1),
              },
            ]}
          >
            {item.role}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.saveOrApplyBtn}>
        <TouchableOpacity
          onPress={() => props.onSave()}
          // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
          style={[
            styles.btnSave,
            {
              backgroundColor: '#FFFFFF',
            },
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              { color: 'black', textAlignVertical: 'center' },
            ]}
          >
            {props.isSaved ? 'Unsave' : 'Save'}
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
          disabled={props.isApplied ? true : false}
          onPress={() => props.onApplyNow(item.companyId, item.isApplied)}

          // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
        >
          <Text
            style={[styles.buttonText, { color: 'white', marginRight: hp(1) }]}
          >
            {props.isApplied ? 'Applied' : 'Apply Now'}
          </Text>
          {props.isApplied ? null : <ApplyjobsArrow />}
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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

  locationYearTimeContainer: {
    borderTopRightRadius: 20,
  },

  locYearTimeText: {
    fontSize: hp(1.39),
    marginRight: hp(0.5),
    fontFamily: 'Satoshi-Medium',
    color: 'white',
    marginLeft: hp(0.5),
  },

  locationYearTimeSubContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.viewJoblocExp,
    paddingHorizontal: hp(1),
    borderRadius: 10,
    paddingVertical: hp(0.7),
    marginLeft: hp(1.5),
    marginTop: hp(1),
    borderWidth: 0.3,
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

  jobDesSkillRoleContainer: {
    backgroundColor: Colors.background,
    marginHorizontal: hp(2.1),
    padding: hp(2),
    borderRadius: hp(2),
    marginTop: hp(2),
  },

  jobDesSkillRoleSubContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  btnSave: {
    borderRadius: 25,
    paddingHorizontal: hp(4),
    paddingVertical: hp(1.5),
    elevation: 3,
    flex: 2,
    marginTop: hp(9),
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
    // backgroundColor:"red"
  },

  gradient: {
    width: '90%',
    borderTopRightRadius: hp(3),
    ...StyleSheet.absoluteFill, // Cover the entire profile card
  },
});

export default JobDetailsComponent;
