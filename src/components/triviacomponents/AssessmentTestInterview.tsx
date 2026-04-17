import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
interface AssessmentTestInterviewProps {
  onskipbuttonpress: () => void;
  onSubmitbuttonpress: () => void;
}

const AssessmentTestInterview = (props: AssessmentTestInterviewProps) => {
  return (
    <SafeAreaView>
      <View style={styles.questionview}>
        {/* {device && (
          <Camera
            style={StyleSheet.absoluteFill}
            device={device}
            isActive={false}
            ref={cameraRef}
            photo={true}
          />
        )} */}
      </View>
      <Text
        style={{
          textAlign: 'center',
          fontSize: 20,
          color: '#7F7F7F',
          fontWeight: 'bold',
          marginTop: 22,
          // backgroundColor: 'green',
        }}>
        Question# 01
      </Text>
      {/* <FastImage style={styles.timeimage} source={AppImages.time_sec} /> */}
      <Text style={styles.UXdesigntext}>Write about yourself.</Text>

      <View style={styles.introview}>
        <TextInput style={styles.intro} placeholder="My name is.."></TextInput>
      </View>
      <TouchableOpacity onPress={props.onSubmitbuttonpress}>
        <View style={styles.submitbtnview}>
          <Text
            style={{
              textAlign: 'center',
              color: '#ffffff',
              fontWeight: 'bold',
            }}>
            Submit
          </Text>
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  questionview: {
    //backgroundColor: 'red',
    flexDirection: 'row',
    height: hp('27.89'),
    width: '90%',
    alignSelf: 'center',
    borderRadius: 20,
    position: 'relative',
  },
  UXdesigntext: {
    color: '#2D2D2D',
    fontWeight: 'bold',
    fontFamily: 'satoshi',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 18,
  },
  introview: {
    height: hp(22.74),
    //backgroundColor: 'green',
    width: '90%',
    alignSelf: 'center',
    marginTop: 32,
  },
  intro: {
    height: hp(22.74),
    backgroundColor: '#d3d3d3',
    borderColor: 'grey',
    borderWidth: 2.5,
    borderRadius: 12,
    textAlign: 'left',
    textAlignVertical: 'top',
    paddingLeft: '5%',
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'satoshi',
  },
  submitbtnview: {
    marginTop: 40,
    backgroundColor: 'blue',
    width: '90%',
    height: hp(4.93),
    alignSelf: 'center',
    borderRadius: 24,
    justifyContent: 'center',
  },
});

export default AssessmentTestInterview;
