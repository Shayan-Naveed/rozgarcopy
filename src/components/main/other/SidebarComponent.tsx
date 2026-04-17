import React, {useEffect} from 'react';
import {View, Text, StyleSheet, Modal} from 'react-native';
import {Colors} from '../../../utils/Colors';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ArrowForwardSVG from '../../../assets/svg/arrow-right.svg';
import MobileTickSVG from '../../../assets/svg/mobile_tick.svg';
import ShareSVG from '../../../assets/svg/Share.svg';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {IuserInfo} from '../../../@types/CommonTypes';
import DeviceInfo from 'react-native-device-info';
import FastImage from 'react-native-fast-image';
import {AppImages} from '../../../utils/AppImages';
import UserContext from '../../../utils/UserContext';

interface SidebarComponentProps {
  // Define your props here
  onSetting: () => void;
  onLogout: () => void;
  onInterest: () => void;
  useProfile: IuserInfo;
  onShareApp: () => void;
  onVerifyEmail: () => void;
  onTermsAndConditions: () => void;
  onPrivacyPolicy: () => void;
  onHowitWorksPressed: () => void;
  onAddEmail: () => void;
  modalVisible: boolean;
}

const SidebarComponent = (props: SidebarComponentProps) => {
  useEffect(() => {
    console.log(
      'Check email verfication =>>>>>>>>>>>>>>>>>',
      props.useProfile.email,
    );
  }, [props.useProfile.email]);
  return (
    <View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={props?.modalVisible}>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <View
            style={{
              backgroundColor: 'white',
              height: '8%',
              borderRadius: 10,
              position: 'absolute',
              top: 10,
              width: '90%',
              // justifyContent: 'center',
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <View
              style={{
                height: 30,
                width: 30,
                //backgroundColor: 'red',
                marginLeft: 20,
              }}>
              <FastImage
                source={AppImages.check_mark_true}
                resizeMode="contain"
                style={{height: '100%', width: '100%'}}
              />
            </View>
            <Text
              style={{
                fontSize: 13,
                textAlign: 'center',
                color: '#000000',
                marginLeft: 17,
                fontFamily: 'Satoshi-Bold',
              }}>
              Your email has been sent successfully!
            </Text>
          </View>
        </View>
      </Modal>
      <Text style={styles.title}>User Information</Text>
      <Text style={styles.subTitle}>Mobile Number</Text>
      <View style={[styles.setting, {marginTop: 0}]}>
        <Text style={styles.des}>+92 {props.useProfile.msisdn}</Text>

        <MobileTickSVG />
      </View>

      <Text style={styles.subTitle}>Email</Text>
      <View style={[styles.setting, {marginTop: 0}]}>
        {props.useProfile.email ? (
          <Text style={[styles.des]}>{props.useProfile.email}</Text>
        ) : (
          <Text style={[styles.des]}>
            Enter your email to get job notifications
          </Text>
        )}

        <TouchableOpacity
          disabled={props.useProfile.email_verified}
          onPress={() =>
            props.useProfile.email ? props.onVerifyEmail() : props.onAddEmail()
          }>
          <Text style={[styles.subTitle, {marginTop: 0, color: '#F00001'}]}>
            {!props.useProfile.email ? (
              'ADD'
            ) : props.useProfile.email_verified ? (
              <MobileTickSVG />
            ) : (
              'Verify'
            )}
          </Text>
        </TouchableOpacity>
      </View>

      {/* <View style={styles.setting}>
          <Text style={[styles.subTitle, {
            marginTop: 0,
            fontFamily: 'Satoshi-Bold',

          }]}>Salary Calculator</Text>
          <ArrowForwardSVG />
        </View> */}

      <TouchableOpacity onPress={props.onInterest}>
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
      </TouchableOpacity>

      <TouchableOpacity onPress={props.onSetting}>
        <View style={styles.setting}>
          <Text
            style={[
              styles.subTitle,
              {
                marginTop: 0,
                fontFamily: 'Satoshi-Bold',
              },
            ]}>
            Settings
          </Text>
          <ArrowForwardSVG />
        </View>

        <View
          style={{
            borderWidth: 0.5,
            marginTop: hp(3),
            borderColor: Colors.interestBG,
            width: '90%',
            marginLeft: hp(2.48),
          }}
        />
      </TouchableOpacity>
      <Text style={[styles.title, {marginTop: hp(2.14)}]}>About</Text>
      <Text style={styles.subTitle}>Version</Text>
      <Text style={styles.des}>{DeviceInfo.getVersion()}</Text>
      <TouchableOpacity onPress={props.onTermsAndConditions}>
        <Text style={styles.subTitle}>Terms and Conditions</Text>
        <Text style={styles.des}>All the information you need to know</Text>
      </TouchableOpacity>
      <Text style={styles.subTitle}>How it Works?</Text>
      <Text style={styles.des}>
        Explore App Features with our Video Guide,{' '}
        <Text style={{color: Colors.blue}} onPress={props.onHowitWorksPressed}>
          Watch Now
        </Text>
      </Text>
      <TouchableOpacity onPress={props.onPrivacyPolicy}>
        <Text style={[styles.subTitle, {padding: -5}]}>Privacy Policy</Text>
        <Text style={styles.des}>All the information you need to know</Text>
      </TouchableOpacity>
      <View style={styles.setting}>
        <Text
          style={[
            styles.subTitle,
            {
              marginTop: 0,
              fontFamily: 'Satoshi-Bold',
            },
          ]}>
          Share with friends and family
        </Text>
        <TouchableOpacity onPress={() => props.onShareApp()}>
          <ShareSVG />
        </TouchableOpacity>
      </View>

      <View
        style={{
          width: '40%',
        }}>
        <TouchableOpacity
          onPress={() => props.onLogout()}
          // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
          style={[styles.btnSave, {}]}>
          <Text style={[styles.buttonText, {}]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    marginTop: hp(3),
    marginLeft: hp(2.78),
  },

  subTitle: {
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Medium',
    color: Colors.textBlack,
    marginTop: hp(1.71),
    marginLeft: hp(2.78),
  },

  des: {
    fontSize: hp(1.5),
    fontFamily: 'Satoshi-Medium',
    color: Colors.searchViewColor,
    marginTop: hp(0.85),
    marginLeft: hp(2.78),
  },

  setting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp(2.1),
    width: '95%',
  },

  btnSave: {
    borderRadius: 25,
    paddingVertical: hp(1.5),
    backgroundColor: Colors.blue,
    width: hp(19.31),
    marginTop: hp(2.5),
    marginLeft: hp(2.48),
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
  },
});

export default SidebarComponent;
