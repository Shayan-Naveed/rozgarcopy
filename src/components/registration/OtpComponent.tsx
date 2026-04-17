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
import Otp from './Otp';
import MainHeader from '../header/MainHeader';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';
interface OtpComponentProps {
  // Define your props here
  otpValues: string[];
  otpInputs: React.MutableRefObject<TextInput[]>;
  numInputs: number;
  handleOtpChange: (index: number, value: string) => void;
  handleOtpVerification: (otp: string) => void;
  onVerifyOtp: () => void;
  formatedOTPString: string;
  handleResetOTP: () => void;
  onUserAgreement: () => void;
  onPrivacyPolicy: () => void;
}

const OtpComponent = (props: OtpComponentProps) => {
  return (
    <>
      <View style={styles.container}>
        <FastImage
          source={require('../../assets/images/splash.webp')}
          style={[styles.image, {height: hp(25.24), width: hp(22.15)}]}
          resizeMode="contain"
        />

        <Text style={styles.title}>OTP Verification</Text>

        <View
          style={{
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            width: '80%',
          }}>
          <Otp
            handleOtpVerification={props.handleOtpVerification}
            otpValues={props.otpValues}
            // otpInputs={props.otpInputs}
            numInputs={props.numInputs}
            handleOtpChange={props.handleOtpChange}
          />
        </View>

        <TouchableOpacity
          onPress={props.onVerifyOtp}
          disabled={props.otpValues.join('').length !== 4}
          style={[
            styles.button,
            {
              backgroundColor: Colors.blue,
            },
          ]}>
          <Text style={[styles.buttonText]}>Submit</Text>
        </TouchableOpacity>

        <View>
          <Text
            style={{
              fontSize: hp(1.72),
              fontFamily: 'Satoshi-Bold',
              color: Colors.textBlack,
              alignSelf: 'center',
              marginTop: hp(1.72),
            }}>
            {props.formatedOTPString}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: hp(1.72),
            }}>
            <Text
              style={{
                fontSize: hp(1.97),
                fontFamily: 'Satoshi-Regular',
                color: Colors.textBlack,
              }}>
              Didn't receive OTP?
            </Text>

            <TouchableWithoutFeedback onPress={() => props.handleResetOTP()}>
              <Text
                disabled={props.formatedOTPString !== '00:00'}
                style={{
                  fontSize: hp(1.97),
                  fontFamily: 'Satoshi-Bold',

                  color:
                    props.formatedOTPString === '00:00'
                      ? Colors.blue
                      : Colors.resendOtp,
                  marginLeft: hp(0.7),
                }}>
                Resend
              </Text>
            </TouchableWithoutFeedback>
          </View>
        </View>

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

export default OtpComponent;
