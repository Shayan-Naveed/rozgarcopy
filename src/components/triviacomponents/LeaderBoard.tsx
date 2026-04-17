import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {QuizResult} from '../../screens/interface/LeaderBoardInterface';

import { baseUrl_Production,password,userName } from '../../utils/Config';
import {AppImages} from '../../utils/AppImages';

interface LeaderBoardScreenProps {
  handleBackIconPress: () => void;
  leaderBoardData: QuizResult | null;
  title: string;
}
const leaderBoard = (props: LeaderBoardScreenProps) => {
  let item = props.leaderBoardData;
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <View style={styles.resultContainer}>
        {item && (
          <ImageBackground
            style={styles.resultBackGround}
            resizeMode="cover"
            source={require('../../assets/images/background_frame.png')}>
            <FastImage
              style={styles.profileImage}
              resizeMode="cover"
              source={
                item.profile_pic
                  ? {uri: baseUrl_Production + item.profile_pic}
                  : AppImages.profile_placeholder
              }
            />
            <View style={styles.userNameContainer}>
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.companyName}>
                {props.title} - Interview Result
              </Text>
            </View>
            <View style={styles.totalQuestionTimeContainer}>
              <View style={styles.totalQuestionscontainer}>
                <View
                  style={{
                    // backgroundColor: 'blue',
                    height: hp(2.8),
                    width: wp(4.8),
                    marginLeft: '5%',
                  }}>
                  <FastImage
                    style={[styles.qaIcon]}
                    resizeMode="contain"
                    source={require('../../assets/images/qa_Icon.png')}
                  />
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '500',
                    color: 'white',
                    marginLeft: '4%',
                    // backgroundColor: 'green',
                    //padding: '5%',
                    // textAlign: 'right',
                  }}>
                  Total Questions : {item.total_questions}
                </Text>
              </View>
              <View style={styles.totalTime}>
                <FastImage
                  resizeMode="contain"
                  style={styles.qaIcon}
                  source={require('../../assets/images/clock_Icon.png')}
                />
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '500',
                    color: 'white',
                    marginLeft: '4%',
                  }}>
                  Time :{' '}
                  {(item.time / 60).toFixed() === '1'
                    ? (item.time / 60).toFixed() + ' Minute'
                    : (item.time / 60).toFixed() + ' Minutes'}
                </Text>
              </View>
            </View>

            <View style={styles.correctWrongContainer}>
              <View style={styles.correctAnswersContainer}>
                <FastImage
                  resizeMode="contain"
                  style={styles.qaIcon}
                  source={require('../../assets/images/check_Mark_Icon.png')}
                />
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '500',
                    color: 'white',
                    marginLeft: '4%',
                  }}>
                  Correct : {item.correct}
                </Text>
              </View>
              <View style={styles.wrongAnswersContainer}>
                <FastImage
                  resizeMode="contain"
                  style={styles.qaIcon}
                  source={require('../../assets/images/check_Mark_Incorrect.png')}
                />
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '500',
                    color: 'white',
                    marginLeft: '4%',
                  }}>
                  Wrong : {item.incorrect}
                </Text>
              </View>
            </View>
          </ImageBackground>
        )}
      </View>
      <TouchableOpacity
        onPress={props.handleBackIconPress}
        style={styles.submitbtnview}>
        <Text
          style={{
            textAlign: 'center',
            color: '#ffffff',
            fontWeight: 'bold',
          }}>
          Close
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  resultContainer: {
    height: hp(35.5),
    width: '90%',
    alignSelf: 'center',
    overflow: 'hidden',
    borderRadius: hp(2.0),
  },
  resultBackGround: {
    height: hp(35.5),
    width: '100%',
    alignItems: 'center',
    borderRadius: hp(2.0),
  },
  profileImage: {
    // height: hp(8.2),
    width: '20%',
    marginTop: '6%',
    height: hp(8.8),
    borderRadius: hp(13.87),
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userNameContainer: {
    marginTop: '3%',
    width: '50%',
    height: hp(7.1),
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    textAlign: 'center',
    fontFamily: 'satoshi',
    fontWeight: 'bold',
    fontSize: 18,
    color: 'white',
  },
  companyName: {
    fontSize: 12,
    fontFamily: 'satoshi',
    fontWeight: '500',
    color: 'white',
    textAlign: 'center',
  },
  totalQuestionTimeContainer: {
    flexDirection: 'row',
    marginTop: '5%',
    height: hp(5),
    width: '100%',
    // backgroundColor: 'red',
    alignContent: 'center',
    alignItems: 'center',
  },
  totalQuestionscontainer: {
    borderColor: '#FFFFFF66',
    borderWidth: 1,
    flexDirection: 'row',
    width: '47%',
    borderRadius: hp(2.4),
    textAlign: 'center',
    alignItems: 'center',
    marginLeft: '2%',
    height: hp(5),
    //backgroundColor: 'green',
  },
  totalTime: {
    borderColor: '#FFFFFF66',
    borderWidth: 1,
    flexDirection: 'row',
    width: '42%',
    borderRadius: hp(2.4),
    textAlign: 'center',
    alignItems: 'center',

    justifyContent: 'center',
    height: hp(5),
    //width: '45%',
    marginLeft: '5%',
  },
  correctWrongContainer: {
    marginTop: '3%',
    flexDirection: 'row',
    height: hp(5),
    width: '80%',
    justifyContent: 'center',
  },
  correctAnswersContainer: {
    borderColor: '#FFFFFF66',
    borderWidth: 1,
    flexDirection: 'row',
    width: '40%',
    borderRadius: hp(2.4),
    textAlign: 'center',
    alignItems: 'center',
    marginLeft: '3%',
    justifyContent: 'center',
  },
  wrongAnswersContainer: {
    borderColor: '#FFFFFF66',
    borderWidth: 1,
    flexDirection: 'row',
    width: '40%',
    borderRadius: hp(2.4),
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '7%',
  },
  submitbtnview: {
    marginTop: '90%',
    backgroundColor: '#5424FD',
    width: '90%',
    height: hp(5.1),
    alignSelf: 'center',
    borderRadius: 24,
    justifyContent: 'center',
    textAlign: 'center',
  },
  qaIcon: {
    height: hp(2.8),
    width: wp(4.8),
  },
});

export default leaderBoard;
