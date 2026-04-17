import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import FastImage from 'react-native-fast-image';
import {FlatList} from 'react-native-gesture-handler';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {heightPercentageToDP as wp} from 'react-native-responsive-screen';

interface AssessmentInstructionProps {
  instructions: string[];
}
const AssessmentInstruction = (props: AssessmentInstructionProps) => {
  return (
    <>
      <View style={{backgroundColor: 'white', flex: 1}}>
        <View style={styles.instsructionsview}>
          <Text style={styles.instructiontext}>Instructions</Text>
        </View>
        <View style={styles.instructionsContainer}>
          <FlatList
            data={props.instructions}
            renderItem={({item}) => (
              <>
                <View
                  style={{
                    flexDirection: 'row',
                    marginBottom: 10,
                   
                  }}>
                  <View style={styles.dotView}></View>
                  <Text style={styles.instructionstext}>{item}</Text>
                </View>
              </>
            )}
          />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  instsructionsview: {
    marginTop: '6%',
    width: '90%',
    alignSelf: 'center',
  },
  instructiontext: {
    color: '#2D2D2D',
    fontSize: 18,
    fontWeight: 'bold',
  },
  instructionsContainer: {
 
    marginTop: '4%',
    width: '90%',
    alignSelf: 'center',
  },
  instructionstext: {
    color: 'black',
    fontWeight: '500',
    fontFamily: 'satoshi',
    width: '95%',
    paddingLeft: '2%',

  },
  dotView: {
    backgroundColor: 'black',
    height: hp(0.7),
    width: wp(0.7),
    borderRadius: 10,
    marginTop: 9,
  },
});
export default AssessmentInstruction;
