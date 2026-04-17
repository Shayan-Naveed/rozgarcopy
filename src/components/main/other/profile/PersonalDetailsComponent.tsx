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
// import CalenderSVG from '../../../assets/svg/main/calender_svg.svg'
// import DropDownSVG from '../../../assets/svg/main/dropdownsvg.svg'
import {Colors} from '../../../../utils/Colors';

interface PersonalDetailsProps {
  // Define your props here
}

const PersonalDetailsComponent = (props: PersonalDetailsProps) => {
  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Text style={styles.title}>Name</Text>

          <View
            style={[
              styles.textInputContainer,
              {alignItems: 'center', alignContent: 'center'},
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
              placeholder={'Enter Full Name'}
            />
          </View>

          <Text style={styles.title}>Email</Text>

          <View
            style={[
              styles.textInputContainer,
              {alignItems: 'center', alignContent: 'center'},
            ]}>
            <TextInput
              style={[{color: Colors.textBlack, fontFamily: 'Satoshi-Regular'}]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'Enter email'}
            />
          </View>

          <Text style={styles.title}>Phone Number</Text>

          <View
            style={[
              styles.textInputContainer,
              {alignItems: 'center', alignContent: 'center'},
            ]}>
            <Text
              style={{
                fontFamily: 'Satoshi-Regular',
                color: Colors.textBlack,
                fontSize: hp(1.72),
              }}>
              +92
            </Text>

            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  width: '90%',
                  fontFamily: 'Satoshi-Regular',
                  marginTop: hp(0.2),
                  fontSize: hp(1.72),
                },
              ]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              maxLength={10}
              placeholder={'3XX XXXXXXX'}
            />
          </View>

          <Text style={styles.title}>Date of Birth</Text>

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
              style={[{color: Colors.textBlack, fontFamily: 'Satoshi-Regular'}]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'Enter email'}
            />

            {/* <CalenderSVG/> */}
          </View>

          <Text style={styles.title}>Gender</Text>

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
              style={[{color: Colors.textBlack, fontFamily: 'Satoshi-Regular'}]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'Enter email'}
            />

            {/* <DropDownSVG/> */}
          </View>

          <Text style={styles.title}>Maritial Status</Text>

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
              style={[{color: Colors.textBlack, fontFamily: 'Satoshi-Regular'}]}
              // onChangeText={props.handleTextInput}
              inputMode="numeric"
              placeholderTextColor={'black'}
              // value={props.inputText}
              placeholder={'Enter email'}
            />

            {/* <DropDownSVG/> */}
          </View>

          <Text style={styles.title}>Permanent Address</Text>

          <TextInput
            style={[
              styles.textInputContainer,
              {alignItems: 'center', alignContent: 'center', height: hp(15.02)},
            ]}
            // onChangeText={props.handleTextInput}
            inputMode="numeric"
            placeholderTextColor={'black'}
            multiline={true}
            textAlign="left"
            textAlignVertical="top"
            // value={props.inputText}
            placeholder={'Enter your message here'}
          />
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
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    marginBottom: hp(10),
  },
  title: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    width: '90%',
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

export default PersonalDetailsComponent;
