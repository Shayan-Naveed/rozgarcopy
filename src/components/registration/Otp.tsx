import React, {useRef, useEffect, useCallback} from 'react';
import {View, TextInput, StyleSheet} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {Colors} from '../../utils/Colors';
import {useFocusEffect} from '@react-navigation/native';

interface OtpProps {
  handleOtpVerification: (otp: string) => void;
  otpValues: string[];
  numInputs: number;
  handleOtpChange: (index: number, value: string) => void;
}

const Otp: React.FC<OtpProps> = ({
  handleOtpVerification,
  otpValues,
  numInputs,
  handleOtpChange,
}) => {
  const otpInputs = useRef<TextInput[]>([]);
  if (otpValues.join('').length === 0) {
    otpInputs.current[0]?.focus();
  }
  const focusNextInput = (index: number) => {
    if (index < numInputs - 1) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (index: number) => {
    if (index > 0 && !otpValues[index]) {
      otpInputs.current[index - 1]?.focus();
      handleOtpChange(index - 1, ''); // Clear the previous input
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.otpContainer}>
        {Array.from({length: numInputs}).map((_, index) => (
          <TextInput
            key={index}
            inputMode="numeric"
            ref={ref => {
              if (ref) otpInputs.current[index] = ref; // Store the ref only if it's not null
            }}
            placeholderTextColor={'black'}
            style={styles.otpInput}
            onChangeText={value => {
              const digitPattern = /^[0-9]*$/;
              if (digitPattern.test(value)) {
                handleOtpChange(index, value);
                focusNextInput(index);
              }
            }}
            onKeyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                handleBackspace(index);
              }
            }}
            value={otpValues[index]}
            maxLength={1}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(5.78),
    // backgroundColor: 'yellow',
    alignSelf: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // backgroundColor: 'pink',
  },
  otpInput: {
    height: hp(5.0),
    width: hp(4.91),
    // marginRight: hp(1.95),
    borderColor: Colors.blue,
    borderRadius: 10,
    marginHorizontal: 10,
    fontFamily: 'Hellix-Regular',
    borderWidth: 1,
    textAlign: 'center',
    fontSize: hp(1.97),
    color: 'black',
    // backgroundColor: 'red',
  },
});

export default Otp;
