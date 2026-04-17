// Modal.tsx

import React from 'react';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

import {
  View,
  Text,
  // Image,
  // Button,
  Modal,
  StyleSheet,
  // StatusBar,
  TouchableOpacity,
} from 'react-native';
import {Colors} from '../utils/Colors.tsx';
// import {AppImages} from '../utils/AppImages';
// import FastImage, {Source} from 'react-native-fast-image';
import UncheckedSVG from '../assets/svg/unchecked_svg.svg';
// import CheckedSVG from '../assets/svg/checked_svg.svg';
import {OptionList} from '../@types/CommonTypes';

interface ModalProps {
  isVisible: boolean;
  onClose?: () => void;
  title: string;
  isYesOrNo?: boolean;
  isOption: boolean;
  optionList: OptionList[] | undefined;
  onOption: (index: number, name: string) => void;
}

const CustomModal: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  isOption,
  optionList,
  onOption,
}) => {
  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={isVisible}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View>
            {optionList?.map((item, index) => (
              <TouchableOpacity onPress={() => onOption(index, item.name)}>
                <View style={[styles.interestItem, {}]}>
                  <UncheckedSVG />
                  <Text style={[styles.interestTitle, {}]}>{item.name}</Text>
                </View>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
            // onPress={() => props.onNewResume()}
            ></TouchableOpacity>
          </View>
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
    width: '80%',
    borderRadius: hp(1),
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
    width: '95%',
    marginLeft: hp(2.48),
    paddingVertical: hp(1.3),
    backgroundColor: 'white',
    borderRadius: 25,
    alignItems: 'center',
    elevation: 1,
    marginTop: hp(2.57),
  },

  interestItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    paddingHorizontal: hp(1.6),
    paddingVertical: hp(1),
  },

  interestTitle: {
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    marginLeft: hp(1),
  },
});

export default CustomModal;
