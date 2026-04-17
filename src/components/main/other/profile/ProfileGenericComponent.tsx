import React from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ThreeDotsSVG from '../../../../assets/svg/main/threedotssvg.svg';
import FastImage from 'react-native-fast-image';
import MainHeader from '../../../header/MainHeader';
import {PersonalData} from '../../../../screens/bottomscreens/ProfileScreen';
import {Colors} from '../../../../utils/Colors';

interface ProfileGenericProps {
  // Define your props here
  personalDataList: PersonalData[];
  onThreeDotsClick: (index: number) => void;
  btnText: string;
}

interface PersonalDataProps {
  personalDataList: PersonalData;
  onThreeDotsClick: (index: number) => void;
  index: number;
}

const RenderTrainingAndCoursesItem = (
  props: PersonalDataProps,
  index: number,
) => {
  console.log('TrainingItem: ' + props.personalDataList);

  let item = props.personalDataList;
  return (
    <>
      <View style={styles.cardContainer}>
        <FastImage
          source={require('../../../../assets/images/detail_icon.webp')}
          resizeMode="contain"
          style={styles.cardImage}
        />

        <View style={styles.cardSubContainer}>
          <Text style={[styles.cardSubtitle, {}]}>{item.title}</Text>
          {/* <Text style={[styles.cardTitle, {}]}>
                    {item.title}
                </Text> */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',

              marginTop: hp(0.6),
              alignItems: 'center',
            }}>
            <Text style={styles.cardName}>
              {item.leftString + ' |' + ' ' + item.rightString}
            </Text>
            <TouchableOpacity
              style={{
                width: '10%',
                alignItems: 'flex-end',
                paddingRight: hp(1),
              }}
              onPress={() => props.onThreeDotsClick(index)}>
              <ThreeDotsSVG />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
};

const ProfileGenericComponent = (props: ProfileGenericProps) => {
  return (
    <>
      <View style={styles.container}>
        <FlatList
          data={props.personalDataList}
          renderItem={({item, index}) => (
            <RenderTrainingAndCoursesItem
              personalDataList={item}
              onThreeDotsClick={props.onThreeDotsClick}
              index={index}
            />
          )}
        />

        <TouchableOpacity
          style={[
            styles.btnSubmit,
            {
              backgroundColor: Colors.blue,
              justifyContent: 'center',
            },
          ]}
          // onPress={() =>
          //  props.onJobApply()
          // }

          // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
        >
          <Text
            style={[styles.buttonText, {color: 'white', marginRight: hp(1)}]}>
            {props.btnText}
          </Text>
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

  cardContainer: {
    flexDirection: 'row',
    marginHorizontal: hp(2),
    marginTop: hp(1),
    width: '90%',
  },

  cardSubContainer: {
    marginLeft: hp(0.5),
    flex: 7,
  },
  textContainer: {
    // position: 'absolute',
    // top: 0,
    // left: 0,
    // marginLeft: hp(3.5),
    // borderRadius: 10,
    // width: '100%',
  },

  cardImage: {
    height: hp(10),
    width: hp(10),
    borderRadius: hp(4),
  },

  cardName: {
    fontSize: hp(1.5),
    color: '#7F7F7F',
    fontFamily: 'Satoshi-Medium',
  },
  cardSubtitle: {
    fontSize: hp(1.93),
    marginTop: hp(0.43),
    color: 'black',
    width: '60%',
    fontFamily: 'Satoshi-Bold',

    fontWeight: 'bold',
  },

  cardDes: {
    fontSize: hp(1.5),
    color: 'black',
    fontFamily: 'Satoshi-Bold',
  },

  buttonText: {
    color: 'white',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
  },

  btnSubmit: {
    width: '90%',
    marginLeft: hp(2.48),
    position: 'absolute',
    bottom: 0,
    marginBottom: hp(5),
    paddingVertical: hp(1.3),
    backgroundColor: 'white',
    borderRadius: 25,
    alignItems: 'center',
  },
});

export default ProfileGenericComponent;
