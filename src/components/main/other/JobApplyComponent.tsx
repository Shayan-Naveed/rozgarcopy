import React, {useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import PdfSVG from '../../../assets/svg/main/pdfsvg.svg';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import UncheckedSVG from '../../../assets/svg/unchecked_svg.svg';
import UploadResumeSVG from '../../../assets/svg/main/upload_resumesvg.svg';
import UploadedResumeSVG from '../../../assets/svg/main/uploaded_resumesvg.svg';
import CheckedResumeSVG from '../../../assets/svg/main/checkedresumesvg.svg';
import {Colors} from '../../../utils/Colors';
import {IuserInfo} from '../../../@types/CommonTypes';

interface JobApplyComponentProps {
  // Define your props here
  onSubmit: () => void;
  onNewResume: () => void;
  isPickedResume: boolean;
  fileName: string | null;
  size: number | null;
  userProfile: IuserInfo;
  handleTextInput: (arg: string) => void;
}

const JobApplyComponent = (props: JobApplyComponentProps) => {
  console.warn(props.userProfile);
  useEffect(() => {
    console.log('Check if user has provided mail', props.userProfile.email);
  }, [props.userProfile.email]);
  return (
    <>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Name *</Text>

        <View
          style={[
            styles.textInputContainer,
            {
              alignItems: 'center',
              justifyContent: 'space-between',
              flexDirection: 'row',
            },
          ]}>
          <TextInput
            style={[{color: Colors.textBlack, fontFamily: 'Satoshi-Regular'}]}
            // onChangeText={props.handleTextInput}
            inputMode="text"
            value={props.userProfile.name}
            editable={false}
            placeholderTextColor={Colors.searchViewColor}
            placeholder={'Enter full name'}
          />
        </View>

        <Text style={styles.title}>Email (Optional)</Text>
        <View
          style={[
            styles.textInputContainer,
            {
              alignItems: 'center',
              justifyContent: 'space-between',
              flexDirection: 'row',
            },
          ]}>
          <TextInput
            style={[
              {
                color: Colors.textBlack,
                fontFamily: 'Satoshi-Regular',
                width: '100%',
              },
            ]}
            onChangeText={props.handleTextInput}
            inputMode="text"
            value={props.userProfile.email}
            editable={
              props.userProfile.email === null || props.userProfile.email === ''
            }
            placeholderTextColor={Colors.searchViewColor}
            placeholder={'Enter email'}
          />
        </View>

        <Text style={styles.title}>Phone Number *</Text>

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
                borderRadius: hp(3),
              },
            ]}
            // onChangeText={props.handleTextInput}
            inputMode="numeric"
            value={
              props.userProfile.msisdn !== 0
                ? props.userProfile.msisdn.toString()
                : '3XX XXXXXXX'
            }
            editable={false}
            placeholderTextColor={Colors.searchViewColor}
            maxLength={10}
            placeholder={'3XX XXXXXXX'}
          />
        </View>

        <Text style={styles.title}>Upload Resume/CV *</Text>

        {props.isPickedResume === false ? (
          <>
            <TouchableOpacity onPress={() => props.onNewResume()}>
              {/* <View style={[styles.interestItem, {}]}>
                    <UncheckedSVG />
                    <Text style={[styles.interestTitle, {}]}>
                      Upload New Resume
                    </Text>

                    <View
                      style={{
                        position: 'absolute',
                        right: 0,
                        marginRight: hp(1),
                      }}>
                      <UploadResumeSVG />
                    </View>
                  </View> */}

              <View
                style={[
                  styles.textInputContainer,
                  {
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    width: '90%',
                  },
                ]}>
                <TextInput
                  style={[
                    {
                      color: Colors.textBlack,
                      fontFamily: 'Satoshi-Regular',
                    },
                  ]}
                  // onChangeText={props.handleTextInput}
                  inputMode="text"
                  // value={props.userProfile.email}
                  editable={false}
                  placeholderTextColor={Colors.searchViewColor}
                  placeholder={'Upload Resume'}
                />

                <UploadResumeSVG />
              </View>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={[styles.resumeContainer, {}]}>
              <View
                style={{
                  paddingVertical: hp(1.5),
                  backgroundColor: Colors.background,
                  borderRadius: hp(1),
                  borderWidth: 0.4,
                  borderColor: Colors.background,
                }}>
                <TouchableOpacity onPress={() => props.onNewResume()}>
                  <View
                    style={[
                      styles.interestItem,
                      {
                        alignItems: 'flex-start',
                      },
                    ]}>
                    <PdfSVG />
                    <View style={{width: '78%'}}>
                      <Text
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        style={[
                          styles.interestTitle,
                          {
                            fontFamily: 'Satoshi-Bold',
                            color: 'black',
                            fontSize: hp(1.71),
                            marginTop: hp(0.5),
                            width: '78%',
                          },
                        ]}>
                        {props.fileName}
                      </Text>
                      <Text
                        style={[
                          styles.interestTitle,
                          {
                            fontFamily: 'Satoshi-Medium',
                            color: 'black',
                            fontSize: hp(1.21),
                            marginTop: hp(0.8),
                          },
                        ]}>
                        {props.size + ' MB'}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}

        <Text style={styles.title}>Message</Text>

        <TextInput
          style={[
            styles.textInputContainer,
            {
              alignItems: 'center',
              alignContent: 'center',
              height: hp(15.02),
              borderRadius: 1,
              color: Colors.textBlack,
            },
          ]}
          // onChangeText={props.handleTextInput}
          inputMode="text"
          multiline={true}
          textAlign="left"
          textAlignVertical="top"
          placeholderTextColor={Colors.searchViewColor}
          // value={props.inputText}
          placeholder={'Enter your message here'}
        />

        <TouchableOpacity
          style={[
            styles.btnSubmit,
            {
              backgroundColor: Colors.blue,
              justifyContent: 'center',
              marginTop: props.isPickedResume ? hp(1.2) : hp(8.38),
            },
          ]}
          onPress={() => props.onSubmit()}

          // disabled={props.numberOrOtp === true ? props.otpValues.join('').length !== 4 : !props.inputText || props.inputText.length !== 10}
        >
          <Text
            style={[styles.buttonText, {color: 'white', marginRight: hp(1)}]}>
            Submit
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  title: {
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    width: '70%',
    marginLeft: hp(2.48),
    marginTop: hp(2.57),
  },

  textInputContainer: {
    flexDirection: 'row',
    width: '90%',
    height: hp(5.1),
    borderWidth: 0.3,
    paddingHorizontal: hp(1.3),
    marginTop: hp(1.71),
    marginLeft: hp(2.48),
    borderRadius: 5,
  },

  interestItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    paddingHorizontal: hp(1.6),
    paddingVertical: hp(1.5),
    margin: hp(0.5),
  },

  interestTitle: {
    fontSize: hp(1.5),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    marginLeft: hp(1),
  },

  interestContainer: {
    width: '90%',
    flexDirection: 'row',
    marginLeft: hp(2.48),
    marginTop: hp(1),
  },

  resumeContainer: {
    width: '90%',
    marginLeft: hp(2.48),
    // height: hp(12.87),

    marginTop: hp(2.71),
  },

  btnSubmit: {
    width: '90%',
    marginLeft: hp(2.48),
    paddingVertical: hp(1.3),
    backgroundColor: 'white',
    borderRadius: 25,
    alignItems: 'center',
    elevation: 3,
    marginTop: hp(1.2),
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
  },
});

export default JobApplyComponent;
