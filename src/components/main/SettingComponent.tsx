import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Switch} from 'react-native';
import {Colors} from '../../utils/Colors';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ArrowForwardSVG from '../../assets/svg/arrow-right.svg';
import {TextInput} from 'react-native-gesture-handler';

interface SettingComponentProps {
  onInterest: () => void;
  isUnsub: boolean;
  onUnsub: () => void;
  handleTextInputUnsub: (input: string) => void;
  inputTextUnsub: string;
  onUnsubBtn: () => void;
  setIsEnabled: (preNotfication: boolean) => void;
  isEnabled: boolean;
}

const SettingComponent = (props: SettingComponentProps) => {
  return (
    <>
      {props.isUnsub === false ? (
        <View style={styles.container}>
          {/* <TouchableOpacity onPress={props.onInterest}>
            <View style={styles.setting}>
              <Text
                style={[
                  styles.subTitle,
                  {
                    marginTop: 0,
                    fontFamily: 'Satoshi-Bold',
                  },
                ]}>
                Choose Your Interest
              </Text>
              <ArrowForwardSVG />
            </View>
          </TouchableOpacity> */}

          <TouchableOpacity onPress={props.onUnsub}>
            <View style={styles.setting}>
              <Text
                style={[
                  styles.subTitle,
                  {
                    marginTop: 0,
                    fontFamily: 'Satoshi-Bold',
                  },
                ]}>
                Delete My Account
              </Text>
              <ArrowForwardSVG />
            </View>
          </TouchableOpacity>

          {/* <TouchableOpacity>
            <View
              style={[
                styles.setting,
                {
                  width: '96%',
                },
              ]}>
              <Text
                style={[
                  styles.subTitle,
                  {
                    marginTop: 0,
                    fontFamily: 'Satoshi-Bold',
                  },
                ]}>
                Notifications
              </Text>
              <Switch
                trackColor={{false: Colors.interestBG, true: '#C1D2FE'}}
                thumbColor={
                  props.isEnabled ? Colors.blue : Colors.searchViewColor
                }
                ios_backgroundColor="#3e3e3e"
                onValueChange={props.setIsEnabled}
                value={props.isEnabled}
              />
            </View>
          </TouchableOpacity> */}
        </View>
      ) : (
        <View style={styles.container}>
          <Text style={styles.title}>
            If you Unsubscribe, you'll lose access to our exciting offers.
          </Text>

          <Text
            style={[
              styles.title,
              {
                fontFamily: 'Satoshi-Bold',
                marginTop: hp(2.21),
              },
            ]}>
            Phone Number
          </Text>

          <View
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                alignContent: 'center',
              },
            ]}>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  width: '90%',
                  fontFamily: 'Satoshi-Regular',
                  marginTop: hp(0.2),
                  fontSize: hp(1.3),
                },
              ]}
              onChangeText={props.handleTextInputUnsub}
              inputMode="numeric"
              placeholderTextColor={'black'}
              value={props.inputTextUnsub}
              maxLength={10}
              placeholder={'Enter Your Phone Number'}
            />
          </View>

          <TouchableOpacity
            onPress={() => props.onUnsubBtn()}
            // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
            style={[
              styles.button,
              {
                backgroundColor: Colors.blue,
              },
            ]}>
            <Text style={[styles.buttonText]}>Unsubscibe</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  setting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp(2.1),
    width: '95%',
  },

  subTitle: {
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Medium',
    color: Colors.textBlack,
    marginTop: hp(1.71),
    marginLeft: hp(2.78),
  },

  title: {
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Medium',
    color: Colors.textBlack,
    width: '65%',
    marginLeft: hp(2.48),
    marginTop: hp(1),
  },

  textInputContainer: {
    flexDirection: 'row',
    width: '90%',
    height: hp(5.1),
    borderWidth: 0.1,
    paddingHorizontal: hp(1.3),
    borderRadius: 2,
    marginTop: hp(1.71),
    marginLeft: hp(2.48),
  },

  button: {
    backgroundColor: 'blue',
    width: '90%',
    borderRadius: 25,
    alignItems: 'center',
    paddingHorizontal: hp(4.9),
    paddingVertical: hp(1.5),
    position: 'absolute',
    bottom: 0,
    marginLeft: hp(2.48),
    marginBottom: hp(4.93),
  },
  buttonText: {
    color: 'white',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
  },
});

export default SettingComponent;
