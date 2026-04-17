// Modal.tsx

import React from 'react';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

import {
  View,
  Text,
  Image,
  Button,
  Modal,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import {Colors} from '../utils/Colors';
import {AppImages} from '../utils/AppImages';
import FastImage, {Source} from 'react-native-fast-image';

interface ModalProps {
  isVisible: boolean;
  onClose?: () => void;
  imageUrl?: Source;
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonText2?: string;
  isYesOrNo?: boolean;
  onYes?: () => void;
}

const CustomModal: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  imageUrl,
  title,
  subtitle,
  buttonText,
  buttonText2,
  isYesOrNo = false,
  onYes,
}) => {
  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={isVisible}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <FastImage source={imageUrl} style={styles.modalImage} />
          <View style={{width: '70%'}}>
            <Text style={[styles.modalTitle, {marginTop: hp(2)}]}>{title}</Text>
            <Text style={[styles.modalSubtitle, {}]}>{subtitle}</Text>
          </View>
          {isYesOrNo === false ? (
            <View
              style={[
                styles.modalContent,
                {width: '100%', alignItems: 'center'},
              ]}>
              <TouchableOpacity
                style={[
                  styles.btnSubmit,
                  {
                    backgroundColor: Colors.blue,
                    justifyContent: 'center',
                    marginTop: hp(1),
                  },
                ]}
                onPress={onClose}>
                <Text
                  style={[
                    styles.buttonText,
                    {color: 'white', marginRight: hp(1)},
                  ]}>
                  {buttonText}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View
              style={[
                styles.modalContent,
                {
                  width: '90%',
                  paddingHorizontal: 0,
                },
              ]}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <TouchableOpacity
                  style={[
                    styles.btnSubmit,
                    {
                      alignItems: 'center',
                      width: '50%',
                      marginLeft: 0,
                    },
                  ]}
                  onPress={onClose}>
                  <Text
                    style={[
                      styles.buttonText,
                      {color: 'black', marginRight: hp(1)},
                    ]}>
                    {buttonText}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.btnSubmit,
                    {
                      backgroundColor: Colors.blue,
                      justifyContent: 'center',
                      width: '50%',
                      marginLeft: hp(1),
                    },
                  ]}
                  onPress={onYes}>
                  <Text
                    style={[
                      styles.buttonText,
                      {color: 'white', marginRight: hp(1)},
                    ]}>
                    {buttonText2}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: hp(2),
    width: '90%',

    borderRadius: hp(4),
    alignItems: 'center',
  },
  modalImage: {
    width: hp(6.43),
    height: hp(6.43),
    resizeMode: 'cover',
  },
  modalTitle: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    textAlign: 'center',
    color: Colors.textBlack,
    marginTop: hp(1),
  },
  modalSubtitle: {
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Regular',
    textAlign: 'center',
    color: Colors.searchViewColor,
    marginTop: hp(1),
  },

  btnSubmit: {
    width: '100%',
    marginLeft: hp(2.48),
    paddingVertical: hp(1.3),
    backgroundColor: 'white',
    borderRadius: 25,
    alignItems: 'center',
    elevation: 1,
    marginTop: hp(2.57),
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
  },
});

export default CustomModal;
