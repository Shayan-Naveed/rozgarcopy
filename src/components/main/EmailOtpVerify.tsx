import React from 'react';
// import {reporter} from '../../../metro.config';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import FastImage from 'react-native-fast-image';
// import {Colors} from 'react-native/Libraries/NewAppScreen';
import Otp from '../registration/Otp';
import { TextInput } from 'react-native';
import { Colors } from '../../utils/Colors';

interface EmailOtpVerifyProps {
  otpValues: string[];
  otpInputs: React.MutableRefObject<TextInput[]>;
  numInputs: number;
  handleOtpChange: (index: number, value: string) => void;
  handleOtpVerification: (otp: string) => void;
  onVerifyOtp: () => void;
  formatedOTPString: string;
  onSubmitPressed: () => void;
  handleResetOTP: () => void;
  onResendPressed: () => void;
}
const EmailOtpVerify = (props: EmailOtpVerifyProps) => {
  return (
    <>
      <View style={styles.container}>
        <FastImage
          source={require('../../assets/images/splash.webp')}
          style={[styles.image, { height: hp(25.24), width: hp(22.15) }]}
          resizeMode="contain"
        />
        <View
          style={{
            width: '90%',
            alignItems: 'center',
          }}
        >
          <Text style={styles.title}>Verification Code</Text>
          <Text style={styles.subtitle}>
            Enter verification code sent to your email address
          </Text>
        </View>

        <View
          style={{
            //alignItems: 'center',
            //backgroundColor: 'green',
            width: '80%',
            height: '10%',
            justifyContent: 'center',
          }}
        >
          <Otp
            handleOtpVerification={props.handleOtpVerification}
            otpValues={props.otpValues}
            // otpInputs={props.otpInputs}
            numInputs={props.numInputs}
            handleOtpChange={props.handleOtpChange}
          />
        </View>
        <View style={styles.submitButtonContainer}>
          <TouchableOpacity
            onPress={props.onSubmitPressed}
            disabled={props.otpValues.join('').length !== 6}
            style={[
              styles.button,
              {
                backgroundColor: Colors.blue,
              },
            ]}
          >
            <Text style={[styles.buttonText]}>Submit</Text>
          </TouchableOpacity>
        </View>
        <View
          style={{
            width: '89%',
            // backgroundColor: 'green',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontSize: hp(1.72),
              fontFamily: 'Satoshi-Bold',
              color: '#2D2D2D',
              alignSelf: 'center',
              marginTop: hp(1.72),
            }}
          >
            {props.formatedOTPString}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: hp(1.72),
            }}
          >
            <Text
              style={{
                fontSize: hp(1.97),
                fontFamily: 'Satoshi-Regular',
                color: '#2D2D2D',
              }}
            >
              Didn't receive OTP?
            </Text>

            <TouchableWithoutFeedback onPress={() => props.onResendPressed()}>
              <Text
                disabled={props.formatedOTPString !== '00:00'}
                style={{
                  fontSize: hp(1.97),
                  fontFamily: 'Satoshi-Bold',

                  color:
                    props.formatedOTPString === '00:00' ? '#5424FD' : '#7F7F7F',
                  marginLeft: hp(0.7),
                }}
              >
                Resend
              </Text>
            </TouchableWithoutFeedback>
          </View>
        </View>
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
    marginTop: hp(3.88),
  },

  title: {
    fontSize: hp(2.95),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
    lineHeight: hp(4.5),
    textAlign: 'center',
    marginTop: hp(3.69),
  },

  subtitle: {
    fontSize: hp(1.72),
    fontFamily: 'Satoshi-Regular',
    color: '#2D2D2DCC',
    textAlign: 'center',
    lineHeight: hp(2.5),
    width: '70%',
    marginTop: hp(1.9),
  },

  button: {
    backgroundColor: 'blue',
    width: '80%',
    borderRadius: 25,
    alignItems: 'center',
    // paddingHorizontal: hp(4.9),
    // paddingVertical: hp(1.7),
    //
    height: hp(5.1),
    justifyContent: 'center',
  },
  submitButtonContainer: {
    // height: '10%',
    width: '70%',
    backgroundColor: 'blue',
    alignItems: 'center',
    borderRadius: 25,
    height: hp(5.1),
    justifyContent: 'center',
    marginTop: hp(3.9),
  },
  buttonText: {
    color: 'white',
    fontSize: hp(1.97),
    fontFamily: 'Satoshi-Bold',
    textAlign: 'center',
    justifyContent: 'center',
  },
});
export default EmailOtpVerify;
