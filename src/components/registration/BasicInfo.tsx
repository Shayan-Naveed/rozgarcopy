import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import MainHeader from '../header/MainHeader';
import { Colors } from '../../utils/Colors';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import DatePicker from 'react-native-date-picker';
import CalenderSVG from '../../assets/svg/calender_svg.svg';
// import DropdownSVG from '../../assets/svg/main/dropdownsvg.svg';
import DropDownPicker from 'react-native-dropdown-picker';

interface BasicInfoProps {
  // Define your props here
  handleTextInput: (text: string) => void;
  inputTextName: string;
  inputTextNumber: string;
  inputTextEmail: string;
  inputTextGender: string;
  onInputTextName: (input: string) => void;
  onInputTextNumber: (input: string) => void;
  onInputTextEmail: (input: string) => void;
  onInputTextGender: (input: string) => void;
  handleOnNav: () => void;
  onShowDataPicker: () => void;
  dob: string;
  onDateSelected: (date: Date) => void;
  onCloseDatePicker: () => void;
  isDatePickerVisible: boolean;
  selectedDate: Date;
  onPressGender: () => void;
  open: boolean;
  value: string;
  items: any;
  setOpen: any;
  setValue: any;
  setItems: any;
  onSelectItem: (item: any) => void;
  isLoading?: boolean;
}

const BasicInfo = (props: BasicInfoProps) => {
  return (
    <View>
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
      {props.isLoading ? null : (
        <View style={styles.container}>
          <Text style={styles.title}>Name *</Text>

          <View
            style={[
              styles.textInputContainer,
              { alignItems: 'center', alignContent: 'center' },
            ]}
          >
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                  width: '100%',
                },
              ]}
              onChangeText={props.onInputTextName}
              inputMode="text"
              placeholderTextColor={'black'}
              value={props.inputTextName}
              maxLength={50}
              placeholder={'Enter Full Name'}
            />
          </View>

          <Text style={styles.title}>Email *</Text>

          <View
            style={[
              styles.textInputContainer,
              { alignItems: 'center', alignContent: 'center' },
            ]}
          >
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                  width: '100%',
                },
              ]}
              onChangeText={props.onInputTextEmail}
              inputMode="text"
              placeholderTextColor={'black'}
              value={props.inputTextEmail}
              placeholder={'Enter email'}
            />
          </View>

          <Text style={styles.title}>Phone Number *</Text>

          <View style={[styles.textInputContainer, { alignItems: 'center' }]}>
            <Text
              style={{
                fontFamily: 'Satoshi-Regular',
                color: Colors.textBlack,
                fontSize: hp(1.5),
              }}
            >
              +92
            </Text>
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                  marginTop: hp(0.3),
                  width: '100%',
                },
              ]}
              editable={false}
              onChangeText={props.onInputTextNumber}
              inputMode="numeric"
              placeholderTextColor={'black'}
              value={props.inputTextNumber}
              maxLength={10}
              placeholder={'3XX XXXXXXX'}
            />
          </View>

          <Text style={styles.title}>Date of Birth *</Text>

          <Pressable
            style={[
              styles.textInputContainer,
              {
                alignItems: 'center',
                justifyContent: 'space-between',
                flexDirection: 'row',
              },
            ]}
          >
            {/* <Text style={{ fontFamily: 'Satoshi-Regular', color: Colors.textBlack, fontSize: hp(1.72) }}>+92</Text> */}
            <TextInput
              style={[
                {
                  color: Colors.textBlack,
                  fontFamily: 'Satoshi-Regular',
                  fontSize: hp(1.5),
                },
              ]}
              onChangeText={props.handleTextInput}
              editable={false}
              inputMode="text"
              placeholderTextColor={'black'}
              value={props.dob}
              placeholder={'DD - MM - YYYY'}
            />
            <TouchableOpacity onPress={() => props.onShowDataPicker()}>
              <CalenderSVG />
            </TouchableOpacity>
          </Pressable>

          <Text style={styles.title}>Gender *</Text>

          <DropDownPicker
            open={props.open}
            items={props.items}
            value={props.value}
            setOpen={props.setOpen}
            setValue={props.setValue}
            dropDownContainerStyle={{
              width: '90%',
              alignSelf: 'center',
              marginTop: hp(1.71),
              borderWidth: 0.2,
              borderColor: Colors.blue,
            }}
            placeholder="Select gender"
            setItems={props.setItems}
            searchPlaceholder="Search..."
            style={[styles.textInputContainer, { alignSelf: 'center' }]}
            textStyle={{
              color: Colors.textBlack,
              fontFamily: 'Satoshi-Regular',
              fontSize: hp(1.5),
            }}
          />
          <TouchableOpacity
            onPress={() => props.handleOnNav()}
            // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
            style={[
              styles.button,
              {
                backgroundColor: Colors.blue,
              },
            ]}
          >
            <Text style={[styles.buttonText]}>Continue</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingBottom: hp(10),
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
    width: '90%',
    height: hp(5.1),
    borderWidth: 0.2,
    paddingHorizontal: hp(1.3),
    borderColor: Colors.blue,
    borderRadius: 5,
    marginTop: hp(1.71),
    marginBottom: hp(2.71),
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
});

export default BasicInfo;
