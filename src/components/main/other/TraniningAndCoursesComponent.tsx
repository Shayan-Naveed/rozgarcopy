import React from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import MainHeader from '../../header/MainHeader';
import {TrainingAndCoursesItems} from '../../../screens/bottomscreens/HomeScreen';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ThreeDotsSVG from '../../../assets/svg/main/threedotssvg.svg';
import FastImage from 'react-native-fast-image';

interface RenderTrainingAndCoursesProps {
  renderItem: TrainingAndCoursesItems;
  onCardClick: () => void;
}

interface TraniningAndCoursesComponentProps {
  trainingAndCoursesList: TrainingAndCoursesItems[];
  onCardClick: () => void;
}

const RenderTrainingAndCoursesItem = (props: RenderTrainingAndCoursesProps) => {
  console.log('TrainingItem: ' + props.renderItem.name);
  let item = props.renderItem;
  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => props.onCardClick()}>
          <View style={styles.cardContainer}>
            <FastImage
              source={require('../../../assets/images/getting_started1.webp')}
              resizeMode="contain"
              style={styles.cardImage}
            />

            <View style={styles.cardSubContainer}>
              <Text style={[styles.cardName, {}]}>{item.name}</Text>
              {/* <Text style={[styles.cardTitle, {}]}>
                    {item.title}
                </Text> */}
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: hp(0.85),
                }}>
                <Text style={styles.cardDes}>50+ Videos</Text>
                <ThreeDotsSVG />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </>
  );
};

const TraniningAndCoursesComponent = (
  props: TraniningAndCoursesComponentProps,
) => {
  return (
    <>
      <View style={styles.container}>
        <FlatList
          data={props.trainingAndCoursesList}
          renderItem={({item, index}) => (
            <RenderTrainingAndCoursesItem
              renderItem={item}
              onCardClick={props.onCardClick}
            />
          )}
        />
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

  cardImage: {
    height: hp(10.3),
    width: hp(10.3),
    borderRadius: 20,
  },

  cardName: {
    fontSize: hp(1.5),
    color: '#7F7F7F',
    fontFamily: 'Satoshi-Regular',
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
});

export default TraniningAndCoursesComponent;
