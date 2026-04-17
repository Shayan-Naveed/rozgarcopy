import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {AppImages} from '../../utils/AppImages';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {Colors} from '../../utils/Colors';
import {getHash} from 'react-native-otp-verify';
interface NumberOTPProps {
  // Define your props here

  currComponent: string;
  numberOrOtp: boolean;
  handleTextInput: (text: string) => void;
  inputText: string;
  onSendOtp: () => void;
  onUserAgreement: () => void;
  onPrivacyPolicy: () => void;
}

const NumberOTP = (props: NumberOTPProps) => {
  return (
    <>
      <View style={styles.container}>
        <FastImage
          source={require('../../assets/images/splash.webp')}
          style={[styles.image, {height: hp(25.24), width: hp(22.15)}]}
          resizeMode="contain"
        />

        <Text style={styles.title}>Enter the Mobile Number</Text>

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
            onChangeText={props.handleTextInput}
            inputMode="numeric"
            value={props.inputText}
            placeholderTextColor={Colors.textBlack}
            maxLength={10}
            placeholder={'3XX XXXXXXX'}
          />
        </View>

        <TouchableOpacity
          onPress={props.onSendOtp}
          disabled={!props.inputText || props.inputText.length !== 10}
          style={[
            styles.button,
            {
              backgroundColor: Colors.blue,
            },
          ]}>
          <Text style={[styles.buttonText]}>Send OTP</Text>
        </TouchableOpacity>

        {/* <Text style={[styles.noteText]}>
          *Note: Daily Recurring Charges Rs5+T/D
        </Text> */}

        <Text
          style={[
            styles.noteText,
            {
              flexDirection: 'row',
            },
          ]}>
          By Signing in, I agree to{' '}
          <Text style={{color: Colors.blue}} onPress={props.onUserAgreement}>
            User Agreement{' '}
          </Text>
          and{' '}
          <Text style={{color: Colors.blue}} onPress={props.onPrivacyPolicy}>
            Privacy Policy{' '}
          </Text>
        </Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  image: {
    width: '40%',
    height: hp(14.53),

    resizeMode: 'contain',
    marginTop: hp(7.88),
  },

  title: {
    fontSize: hp(2.95),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    lineHeight: hp(4.5),
    marginTop: hp(3.69),
  },

  textInputContainer: {
    flexDirection: 'row',
    width: '80%',
    borderWidth: 0.3,
    paddingHorizontal: 20,
    borderColor: Colors.blue,
    marginTop: hp(4.8),
    borderRadius: 20,
  },

  textInput: {
    fontFamily: 'Satoshi-Regular',
    color: Colors.textBlack,
  },

  subtitle: {
    fontSize: hp(1.72),
    fontFamily: 'Satoshi-Regular',
    color: Colors.textBlack,
    lineHeight: hp(2.5),
  },

  button: {
    backgroundColor: 'blue',
    width: '80%',
    borderRadius: 25,
    alignItems: 'center',
    paddingHorizontal: hp(4.9),
    paddingVertical: hp(1.7),
    marginTop: hp(3.9),
  },
  buttonText: {
    color: 'white',
    fontSize: hp(1.97),
    fontFamily: 'Satoshi-Bold',
  },

  noteText: {
    color: Colors.textBlack,
    marginTop: hp(3.69),
    width: '85%',
    fontSize: hp(1.97),
    fontFamily: 'Satoshi-Regular',
  },
});

export default NumberOTP;
