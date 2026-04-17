import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import MainHeader from '../../../header/MainHeader';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {Colors} from '../../../../utils/Colors';
import DropDownSVG from '../../../../assets/svg/main/dropdownsvg.svg';
import CalenderSVG from '../../../../assets/svg/calender_svg.svg';

interface EducationComponentProps {
  // Define your props here
}

const EducationComponent = (props: EducationComponentProps) => {
  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Text style={styles.title}>Degree</Text>
          <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                alignContent: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'Select Degree level'}
            />
            <DropDownSVG />
          </View>

          <Text style={styles.title}>Degree Title</Text>
          <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                alignContent: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'Enter Degree title'}
            />
          </View>

          <Text style={styles.title}>Field of Study</Text>
          <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                alignContent: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              // value={props.inputText}
              placeholder={'Enter your field of Study'}
              placeholderTextColor={'black'}
            />

            <DropDownSVG />
          </View>

          <Text style={styles.title}>Country</Text>
          <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                alignContent: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'Select Country'}
            />
          </View>

          <Text style={styles.title}>City</Text>
          <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                alignContent: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'Select City'}
            />
          </View>

          <Text style={styles.title}>Start Date</Text>
          <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                alignContent: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'MM - YY'}
            />

            <CalenderSVG />
          </View>

          <Text style={styles.title}>End Date</Text>
          <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                alignContent: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'MM - YY'}
            />

            <CalenderSVG />
          </View>

          <Text style={styles.title}>CGPA</Text>
          <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                alignContent: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'Enter your CGPA'}
            />
          </View>
        </View>
      </ScrollView>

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
        <Text style={[styles.buttonText, {color: 'white', marginRight: hp(1)}]}>
          Save
        </Text>
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    marginBottom: hp(10),
  },
  title: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    width: '90%',
    marginLeft: hp(2.48),
  },

  textInputContainer: {
    flexDirection: 'row',
    width: '90%',
    height: hp(5.1),
    borderWidth: 0.2,
    paddingHorizontal: hp(1.3),
    borderColor: Colors.blue,
    borderRadius: 5,
    marginTop: hp(1.71),
    marginBottom: hp(2.56),
    marginLeft: hp(2.48),
  },

  button: {
    backgroundColor: 'blue',
    width: '90%',
    borderRadius: 25,
    alignItems: 'center',
    paddingHorizontal: hp(4.9),
    paddingVertical: hp(1.5),
    marginTop: hp(9),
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

export default EducationComponent;
