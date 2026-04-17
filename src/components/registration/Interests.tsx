import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ListRenderItem,
} from 'react-native';
import MainHeader from '../header/MainHeader';
import {Colors} from '../../utils/Colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import CalenderSVG from '../../assets/svg/calender_svg.svg';
import {InterestList} from '../../screens/Registration/InterestsScreen';
import ReactSVG from 'react-native-svg'; // Make sure to install this package
import CheckedSVG from '../../assets/svg/checked_svg.svg';
import UnCheckedSVG from '../../assets/svg/unchecked_svg.svg';
import {
  ECollarJob,
  JobInterestInterface,
} from '../../screens/Registration/RegistrationInterface';
interface InterestsProps {
  interestsList: ECollarJob[] | undefined;
  handleIsChecked: (index: number) => void;
  handleOnNav: () => void;
  onWhiteOrBlueCollar: (num: number) => void;
  whiteOrBlueCollar: number;
  isLoading?: boolean;
}

const _interestsItem: ListRenderItem<InterestList> = ({item}) => (
  <View style={styles.interestItem}>
    <CheckedSVG />
    <Text style={styles.interestTitle}>{item.title}</Text>
  </View>
);

const Interests = (props: InterestsProps) => {
  return (
    <View style={styles.container}>
      {props.isLoading ? null : (
        <View style={styles.container}>
          <Text style={styles.title}>
            Please select what kinds of job you are looking for
          </Text>

          <Text style={[styles.catCollarTitle]}>Category</Text>

          <View style={styles.interestCategoryContainer}>
            <TouchableOpacity onPress={() => props.onWhiteOrBlueCollar(1)}>
              <View
                style={[
                  styles.interestItem,
                  {
                    backgroundColor:
                      props.whiteOrBlueCollar === 0
                        ? Colors.blue
                        : Colors.background,
                    width: hp(20.06),
                    justifyContent: 'center',
                    borderRadius: hp(3),
                  },
                ]}>
                <Text
                  style={[
                    styles.interestTitle,
                    {
                      color: props.whiteOrBlueCollar === 0 ? 'white' : 'black',
                      textAlign: 'center',
                      fontFamily: 'Satoshi-Bold',
                    },
                  ]}>
                  White Collar
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => props.onWhiteOrBlueCollar(0)}>
              <View
                style={[
                  styles.interestItem,
                  {
                    backgroundColor:
                      props.whiteOrBlueCollar === 1
                        ? Colors.blue
                        : Colors.background,
                    width: hp(20.06),
                    justifyContent: 'center',
                    borderRadius: hp(3),
                  },
                ]}>
                <Text
                  style={[
                    styles.interestTitle,
                    {
                      color: props.whiteOrBlueCollar === 1 ? 'white' : 'black',
                      textAlign: 'center',
                      fontFamily: 'Satoshi-Bold',
                    },
                  ]}>
                  Blue Collar
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.catCollarTitle}>
            {props.whiteOrBlueCollar === 0
              ? 'White Collar Jobs'
              : 'Blue Collar Jobs'}
          </Text>

          <View style={styles.subContainer}>
            <View style={styles.interestContainer}>
              {props.interestsList?.map((item, index) => (
                <TouchableOpacity onPress={() => props.handleIsChecked(index)}>
                  <View style={styles.interestItem}>
                    {item.user_has_interest === true ? (
                      <CheckedSVG />
                    ) : (
                      <UnCheckedSVG />
                    )}
                    <Text style={styles.interestTitle}>{item.name}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              onPress={() => props.handleOnNav()}
              // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
              style={[
                styles.button,
                {
                  backgroundColor: Colors.blue,
                },
              ]}>
              <Text style={[styles.buttonText]}>Find Jobs</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  subContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
  },

  title: {
    fontSize: hp(1.77),
    fontFamily: 'Satoshi-Medium',
    color: Colors.textBlack,
    width: '70%',
    marginLeft: hp(2.48),
  },

  catCollarTitle: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
    width: '70%',
    marginLeft: hp(2.48),
    marginTop: hp(2),
  },

  interestTitle: {
    fontSize: hp(1.5),
    fontFamily: 'Satoshi-Medium',
    color: Colors.textBlack,
    marginLeft: hp(1),
  },

  interestContainer: {
    width: '90%',
    flexDirection: 'row',
    marginLeft: hp(2.48),
    flexWrap: 'wrap',
    marginTop: hp(1.5),
  },

  interestCategoryContainer: {
    width: '90%',
    flexDirection: 'row',
    marginLeft: hp(2.48),
    marginTop: hp(1.5),
    justifyContent: 'center',
  },

  interestItem: {
    flexDirection: 'row',
    height: hp(4.72),
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 14,
    paddingHorizontal: hp(1.6),
    paddingVertical: 10,
    margin: hp(0.5),
  },

  button: {
    backgroundColor: 'blue',
    width: '90%',
    borderRadius: 25,
    alignItems: 'center',
    paddingHorizontal: hp(4.9),
    paddingVertical: hp(1.5),
    marginTop: hp(9),
    marginLeft: hp(2.48),
    marginBottom: hp(4.93),
  },
  buttonText: {
    color: 'white',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
  },
});

export default Interests;
