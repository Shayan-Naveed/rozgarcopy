import React from 'react';
import {View, Text, StyleSheet, Pressable, SafeAreaView} from 'react-native';
import {StartQuizScreenProps} from '../../@types/NavigationTypes';
import FastImage from 'react-native-fast-image';
import {AppImages} from '../../utils/AppImages';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {ResultsInbox} from '../../screens/interface/inboxInterface';
import moment from 'moment';
import {IquizQuestion} from '../../screens/interface/quizInterface';
interface StartQuizProps {
  onAssessmentInstructionPressed: () => void;
  onStartQuizPressed: () => void;
  expiryDate: string;
  isExpired: boolean;
  isLoading: boolean;
  onCancelPressed: () => void;
  isAttempted: boolean;
  quizData: null | IquizQuestion[];
  //jobItem: ResultsInbox | null;
}
const StartQuiz = (props: StartQuizProps) => {
  return (
    <SafeAreaView style={styles.mainview}>
      {!props.isLoading && props.quizData !== null && (
        <>
          <View style={styles.imagecountainer}>
            <FastImage
              style={styles.quizstartimage}
              source={AppImages.quiz_start}
              resizeMode={'contain'}
            />
          </View>
          <View style={styles.textcountainer}>
            <Text style={styles.assessmenttext}>
              {props.isAttempted
                ? 'You Have Already Attempted Your Assessment'
                : `Your Assessment Test is ${
                    props.isExpired ? 'Expired' : 'Ready'
                  }.`}
            </Text>
            {props.isAttempted || props.isExpired ? null : (
              <Text style={styles.expiredtext}>
                It will expire on{' '}
                {props.expiryDate?.length > 0
                  ? moment(props.expiryDate).format('DD MMMM, YYYY')
                  : ''}
              </Text>
            )}
          </View>
          {props.isAttempted ? (
            <View style={styles.buttonsview}>
              <TouchableOpacity
                style={styles.buttons}
                onPress={() => props.onStartQuizPressed()}>
                <Text style={styles.textinbuttons}>See Results</Text>
              </TouchableOpacity>
            </View>
          ) : props.isExpired ? null : (
            <View style={styles.buttonsview}>
              <TouchableOpacity
                style={styles.buttons}
                onPress={() => props.onStartQuizPressed()}>
                <Text style={styles.textinbuttons}>Start Quiz</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => props.onCancelPressed()}
                style={styles.buttonCancel}>
                <Text style={styles.textInCancelButtons}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}
          {props.isAttempted || props.isExpired ? null : (
            <Pressable onPress={props.onAssessmentInstructionPressed}>
              <Text style={styles.assessmentinstruction}>
                Assessment Instructions
              </Text>
            </Pressable>
          )}
        </>
      )}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  mainview: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  imagecountainer: {
    // backgroundColor: 'red',
    height: hp(45.85),
    width: '90%',
    marginTop: '10%',
    alignItems: 'center',
  },
  quizstartimage: {
    height: '100%',
    width: '100%',
  },
  assessmenttext: {
    color: '#2D2D2D',
    fontSize: hp(2.57),
    fontFamily: 'Satoshi-Bold',
    textAlign: 'center',
  },

  textcountainer: {
    marginTop: '5%',
    width: '100%',
  },
  expiredtext: {
    color: '#2D2D2D',
    fontSize: hp(2.14),
    fontFamily: 'Satoshi',
    textAlign: 'center',
  },
  buttonsview: {
    marginTop: '8%',
    flexDirection: 'column',
    height: '15%',
    width: '80%',
    // backgroundColor: 'red',
  },
  buttons: {
    backgroundColor: '#5424FD',
    width: '100%',
    height: hp(6.0),
    alignSelf: 'center',
    borderRadius: 32,
    justifyContent: 'center',
    // marginBottom: '2%',
    //marginTop: '2%',
  },
  buttonCancel: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    height: hp(6.0),
    alignSelf: 'center',
    borderRadius: 32,
    justifyContent: 'center',
    // marginBottom: '2%',
    marginTop: '4%',
    elevation: 3,
  },

  textinbuttons: {
    color: 'white',
    fontFamily: 'satoshi',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  textInCancelButtons: {
    color: '#5424FD',
    fontFamily: 'satoshi',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  assessmentinstruction: {
    color: '#5424FD',
    fontFamily: 'satoshi',
    fontWeight: 'bold',
    marginTop: '5%',
  },
});

export default StartQuiz;
