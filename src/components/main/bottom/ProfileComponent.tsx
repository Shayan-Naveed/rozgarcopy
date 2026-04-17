import React, {useState} from 'react';
import {
  View,
  Text,
  Button,
  Image,
  StyleSheet,
  Settings,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

import CalenderSVG from '../../../assets/svg/calender_svg.svg';
import DropdownSVG from '../../../assets/svg/main/dropdownsvg.svg';
import DatePicker from 'react-native-date-picker';

import FastImage from 'react-native-fast-image';
import {AppImages} from '../../../utils/AppImages';
import {Colors} from '../../../utils/Colors';
import MainHeader from '../../header/MainHeader';
import {TextInput} from 'react-native-gesture-handler';
import CustomDropdown from '../../../dialognsheet/CustomDropdown';
import DropDownPicker from 'react-native-dropdown-picker';

interface ProfileProps {
  name: string;
  title: string;
  onSelection: (name: string) => void;
  handleTextInput: (text: string) => void;
  inputTextName: string;
  inputTextNumber: string;
  inputTextEmail: string;
  inputTextGender: string;
  inputTextPermanentAddress: string;
  onInputTextName: (input: string) => void;
  onInputTextNumber: (input: string) => void;
  onInputTextEmail: (input: string) => void;
  onInputTextGender: (input: string) => void;
  onInputTextPermanentAddress: (input: string) => void;
  onShowDataPicker: () => void;

  dob: string;
  onDateSelected: (date: Date) => void;
  onCloseDatePicker: () => void;
  isDatePickerVisible: boolean;
  selectedDate: Date;
  onEditOrSave: () => void;
  onGenderOptions: () => void;
  onMaritalOptions: () => void;
  inputMaritalStatus: string;
  open: boolean;
  value: string;
  items: any;
  setOpen: any;
  setValue: any;
  setItems: any;
  openMartial: boolean;
  valueMartial: string;
  itemsMartial: any;
  setOpenMartial: any;
  setValueMartial: any;
  setItemsMartial: any;
  onPressImage: () => void;
  profileImage: string;
  onGenderValueChange: (value: string | null) => void;
  onMaritalValueChange: (value: string | null) => void;
  saveEditAllow: boolean;
}
const Profile: React.FC<ProfileProps> = props => {
  console.log('image from screen to component ' + props.profileImage);
  return (
    <>
      <DatePicker
        modal
        open={props.isDatePickerVisible}
        mode={'date'}
        theme={'light'}
        maximumDate={new Date()}
        // date={new Date()}
        date={props.selectedDate}
        androidVariant="iosClone"
        onConfirm={val => props.onDateSelected(val)}
        onCancel={() => {
          props.onCloseDatePicker();
        }}
      />
      <View
        style={[
          styles.container,
          {
            width: '100%',
            marginLeft: 0,
          },
        ]}>
        <View
          style={{
            width: hp(12.46),
            height: hp(8.7),
            marginTop: hp(1.5),
            alignSelf: 'center',
            marginBottom: hp(1),
            borderWidth: 1,
            justifyContent: 'center',
            alignItems: 'center',
            borderColor: '#FFFFFF',
          }}>
          <View style={styles.profileImage}>
            <View
              style={{
                height: hp(13.87),
                width: hp(14.3),
                borderRadius: hp(13.87) - 2,
                marginTop: hp(-8),
                alignSelf: 'center',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                //backgroundColor: 'red',
              }}>
              <FastImage
                source={
                  props.profileImage
                    ? {uri: `${props.profileImage}}`}
                    : AppImages.profile_placeholder
                }
                resizeMode="cover"
                style={{
                  height: hp(12.75),
                  width: hp(13.2),
                  borderRadius: 53,
                  alignSelf: 'center',
                }}
              />
            </View>
            <Pressable onPress={props.onPressImage} style={styles.pickImage}>
              <FastImage
                source={AppImages.camera_profile}
                style={[
                  styles.pickImage,
                  {
                    borderRadius: 0,
                    position: 'absolute',
                    top: -8,
                    right: -8,
                  },
                ]}
              />
            </Pressable>
            <Text style={styles.profileName}>
              {props.name === '' ? '' : props.name}
            </Text>
          </View>
        </View>
      </View>
      <View style={[styles.profileContainer, {}]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <Text style={styles.title}>Name</Text>

            <View
              style={[
                styles.textInputContainer,
                {
                  alignItems: 'center',
                  backgroundColor: 'white',
                  alignContent: 'center',
                },
              ]}>
              <TextInput
                style={[
                  {
                    width: '90%',
                    color: Colors.textBlack,
                    fontFamily: 'Satoshi-Regular',
                    fontSize: hp(1.5),
                  },
                ]}
                onChangeText={props.onInputTextName}
                inputMode="text"
                placeholderTextColor={'gray'}
                value={props.inputTextName}
                maxLength={40}
                placeholder={'Enter Full Name'}
              />
            </View>

            <Text style={styles.title}>Email</Text>

            <View
              style={[
                styles.textInputContainer,
                {
                  alignItems: 'center',
                  backgroundColor: 'white',
                  alignContent: 'center',
                },
              ]}>
              <TextInput
                style={[
                  {
                    width: '90%',
                    color: Colors.textBlack,
                    fontFamily: 'Satoshi-Regular',
                    fontSize: hp(1.5),
                  },
                ]}
                onChangeText={props.onInputTextEmail}
                inputMode="text"
                value={
                  props.inputTextEmail === 'null' ? '' : props.inputTextEmail
                }
                placeholderTextColor={'gray'}
                placeholder={'Enter email'}
                maxLength={50}
              />
            </View>

            <Text style={styles.title}>Phone Number</Text>

            <View
              style={[
                styles.textInputContainer,
                {
                  alignItems: 'center',
                  backgroundColor: 'white',
                },
              ]}>
              <Text
                style={{
                  fontFamily: 'Satoshi-Regular',
                  color: Colors.textBlack,
                  fontSize: hp(1.5),
                }}>
                +92
              </Text>
              <TextInput
                editable={false}
                style={[
                  {
                    width: '90%',
                    color: Colors.textBlack,
                    fontFamily: 'Satoshi-Regular',
                    fontSize: hp(1.5),
                    marginTop: hp(0.3),
                  },
                ]}
                onChangeText={props.onInputTextNumber}
                inputMode="numeric"
                placeholderTextColor={'gray'}
                value={props.inputTextNumber}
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
                  backgroundColor: 'white',
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                },
              ]}>
              {/* <Text style={{ fontFamily: 'Satoshi-Regular', color: Colors.textBlack, fontSize: hp(1.72) }}>+92</Text> */}
              <TextInput
                editable={false}
                style={[
                  {
                    width: '90%',
                    color: Colors.textBlack,
                    fontFamily: 'Satoshi-Regular',
                    fontSize: hp(1.5),
                  },
                ]}
                onChangeText={props.handleTextInput}
                inputMode="text"
                value={props.dob}
                placeholderTextColor={'gray'}
                placeholder={'DD - MM - YYYY'}
              />
              <TouchableOpacity onPress={() => props.onShowDataPicker()}>
                <CalenderSVG />
              </TouchableOpacity>
            </View>

            <Text style={styles.title}>Gender</Text>

            <DropDownPicker
              open={props.open}
              value={props.value}
              // onChangeValue={props.onGenderValueChange}
              // onPress={props.onGenderValueChange}
              items={props.items}
              setOpen={props.setOpen}
              onChangeValue={value => props.onGenderValueChange(value)}
              textStyle={{
                color: Colors.textBlack,
                fontFamily: 'Satoshi-Regular',
                fontSize: hp(1.5),
              }}
              setValue={props.setValue}
              dropDownContainerStyle={{
                width: '100%',
                alignSelf: 'center',
                marginTop: hp(1.71),
                borderWidth: 0.2,
                borderColor: Colors.blue,
                zIndex: 99999,
                marginBottom: hp(1.71),
              }}
              placeholder="Select gender"
              setItems={props.setItems}
              searchPlaceholder="Search..."
              style={[
                styles.textInputContainer,
                {
                  alignSelf: 'center',
                  zIndex: 9999,
                  backgroundColor: 'white',
                },
              ]}
            />

            <Text style={styles.title}>Marital Status</Text>
            <DropDownPicker
              open={props.openMartial}
              value={props.valueMartial}
              items={props.itemsMartial}
              onChangeValue={value => props.onMaritalValueChange(value)}
              setOpen={props.setOpenMartial}
              textStyle={{
                color: Colors.textBlack,
                fontFamily: 'Satoshi-Regular',
                fontSize: hp(1.5),
              }}
              setValue={props.setValueMartial}
              dropDownContainerStyle={{
                width: '100%',
                alignSelf: 'center',
                marginTop: hp(1.71),
                borderWidth: 0.2,
                borderColor: Colors.blue,
                zIndex: 1,
              }}
              placeholder="Marital status"
              setItems={props.setItemsMartial}
              searchPlaceholder="Search..."
              style={[
                styles.textInputContainer,
                {
                  alignSelf: 'center',
                  backgroundColor: 'white',
                },
              ]}
            />

            <Text style={styles.title}>Permanent Address</Text>

            <View style={{}}>
              <TextInput
                style={[
                  styles.textInputContainer,
                  {
                    alignItems: 'center',
                    alignContent: 'center',
                    height: hp(15.02),
                    borderRadius: 5,
                    backgroundColor: 'white',
                  },
                ]}
                maxLength={500}
                onChangeText={props.onInputTextPermanentAddress}
                inputMode="text"
                placeholderTextColor={'gray'}
                multiline={true}
                textAlign="left"
                textAlignVertical="top"
                value={
                  props.inputTextPermanentAddress === 'null'
                    ? ''
                    : props.inputTextPermanentAddress
                }
                placeholder={'Enter your address here'}
              />
            </View>

            <TouchableOpacity
              onPress={() => props.onEditOrSave()}
              disabled={props.saveEditAllow ? false : true}
              style={[
                styles.button,
                {
                  backgroundColor: props.saveEditAllow
                    ? Colors.blue
                    : Colors.background,
                },
              ]}>
              <Text
                style={[
                  styles.buttonText,
                  {
                    color: props.saveEditAllow ? 'white' : 'black',
                  },
                ]}>
                Save
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  profileImage: {
    width: hp(11.46),
    height: hp(7.7),
    marginTop: hp(1.5),
    alignSelf: 'center',
    marginBottom: hp(1),
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#FFFFFF', // Replace with desired color
  },
  profileName: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: 'black',
    alignSelf: 'center',
    marginTop: hp(1),
    textAlign: 'center',
    width: '200%',
    marginBottom: hp(0.2),
  },
  pickImage: {
    width: hp(5.5),
    height: hp(5.5),
    borderRadius: 50,
    position: 'absolute',
    top: -hp(7),
    right: hp(-1.7),
  },

  profileTitle: {
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Medium',
    color: Colors.searchViewColor,
    marginTop: hp(0.5),
  },
  container: {
    width: '90%',
    marginLeft: hp(2.48),
    backgroundColor: '#FFFFFF',
  },

  title: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    width: '90%',
    lineHeight: hp(4.5),
  },

  textInputContainer: {
    flexDirection: 'row',
    height: hp(5.1),
    borderWidth: 0.2,
    paddingHorizontal: hp(1.3),
    borderColor: Colors.blue,
    borderRadius: 5,
    marginTop: hp(1.71),
    marginBottom: hp(1.71),
    color: Colors.textBlack,
    backgroundColor: 'red',
  },

  button: {
    backgroundColor: 'blue',
    width: '100%',
    borderRadius: 25,
    alignItems: 'center',
    paddingHorizontal: hp(4.9),
    paddingVertical: hp(1.5),
    marginTop: hp(2),
    marginBottom: hp(3),
  },
  buttonText: {
    color: 'white',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
  },
});

export default Profile;
