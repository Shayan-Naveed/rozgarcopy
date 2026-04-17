import React from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import MainHeader from '../../header/MainHeader';
import {TrainingAndCoursesItems} from '../../../screens/bottomscreens/HomeScreen';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ThreeDotsSVG from '../../../assets/svg/main/threedotssvg.svg';
import PlaySVG from '../../../assets/svg/main/playsvg.svg';
import FastImage from 'react-native-fast-image';
import {Colors} from '../../../utils/Colors';
interface RenderTrainingAndCoursesVideosProps {
  renderItem: TrainingAndCoursesItems;
  onPlayClick: () => void;
}
interface TrainingAndCoursesVideoComponentProps {
  trainingAndCoursesList: TrainingAndCoursesItems[];
  onPlayClick: () => void;
}

const RenderTrainingAndCoursesItem = (
  props: RenderTrainingAndCoursesVideosProps,
) => {
  console.log('TrainingItem: ' + props.renderItem.name);
  let item = props.renderItem;
  return (
    <>
      <View style={styles.container}>
        <View style={styles.cardContainer}>
          <FastImage
            source={item.imageUrl}
            resizeMode="contain"
            style={styles.cardImage}
          />

          <View style={styles.cardSubContainer}>
            {/* <Text style={[styles.cardTitle, {}]}>
                    {item.title}
                </Text> */}
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>

            <View style={{flexDirection: 'row', marginTop: hp(0.85)}}>
              <Text style={[styles.cardName, {}]}>{item.name + '  |  '}</Text>
              <Text style={styles.cardDes}>53: 39 mins</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: hp(0.85),

                alignItems: 'center',
                width: '99%',
              }}>
              <TouchableOpacity
                style={[styles.btnPlay, {}]}
                onPress={() => props.onPlayClick()}

                // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
              >
                <PlaySVG />
                <Text
                  style={[
                    styles.buttonText,
                    {color: 'white', marginLeft: hp(0.3)},
                  ]}>
                  Play
                </Text>
              </TouchableOpacity>
              <ThreeDotsSVG />
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

const TrainingAndCoursesVideoComponent = (
  props: TrainingAndCoursesVideoComponentProps,
) => {
  return (
    <View style={styles.container}>
      <Text style={styles.courseTitle}>UIUX BootCamp Training</Text>
      <Text style={styles.courseSubTitle}>50+ videos</Text>
      <FlatList
        style={{marginTop: hp(3.43)}}
        showsVerticalScrollIndicator={false}
        data={props.trainingAndCoursesList}
        renderItem={({item, index}) => (
          <RenderTrainingAndCoursesItem
            renderItem={item}
            onPlayClick={props.onPlayClick}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  cardContainer: {
    flexDirection: 'row',
    marginHorizontal: hp(2.48),
    marginBottom: hp(2),
  },

  cardSubContainer: {
    marginLeft: hp(1.71),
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

  courseTitle: {
    fontSize: hp(1.93),
    marginTop: hp(2.57),
    color: 'black',
    width: '60%',
    fontFamily: 'Satoshi-Bold',
    marginLeft: hp(2.48),
  },

  courseSubTitle: {
    fontSize: hp(1.71),
    marginTop: hp(0.5),
    color: 'black',
    width: '60%',
    fontFamily: 'Satoshi-Medium',
    marginLeft: hp(2.48),
  },

  cardImage: {
    height: hp(12.44),
    width: hp(12.44),
    borderRadius: 20,
  },

  cardName: {
    fontSize: hp(1.5),
    color: 'black',
    fontFamily: 'Satoshi-Medium',
  },
  cardSubtitle: {
    fontSize: hp(1.93),
    color: 'black',
    width: '60%',
    fontFamily: 'Satoshi-Bold',

    fontWeight: 'bold',
  },

  cardDes: {
    fontSize: hp(1.5),
    color: 'black',
    fontFamily: 'Satoshi-Regular',
  },

  btnPlay: {
    borderRadius: 25,
    marginTop: hp(0.85),
    paddingHorizontal: hp(6.2),
    paddingVertical: hp(0.7),
    backgroundColor: Colors.blue,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: hp(1.28),
    fontFamily: 'Satoshi-Bold',
  },
});

export default TrainingAndCoursesVideoComponent;
