// Modal.tsx

import React from 'react';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import DeleteSVG from '../assets/svg/main/deleteboxsvg.svg';

import {
  View,
  Text,
  Image,
  Button,
  Modal,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Pressable,
  TouchableWithoutFeedback,
} from 'react-native';
import {Colors} from '../utils/Colors';
import {AppImages} from '../utils/AppImages';
import {BottomSheetItem} from './DialogNSheetInterface';

interface CustomBottomSheetProps {
  isVisible: boolean;
  toggleModal: () => void;
  imageUrl?: string;
  title?: string;
  message?: string;
  bottomSheetItems: BottomSheetItem[];
  buttonText?: string;
  svg?: React.ReactNode;
  onItemClick: (item: BottomSheetItem) => void;
  onMainPress: () => void;
}

const CustomBottomSheet = (props: CustomBottomSheetProps) => {
  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={props.isVisible}
      onRequestClose={props.toggleModal}>
           <TouchableWithoutFeedback onPress={props.toggleModal}>
      <View style={styles.modalContainer}>
     
        <View style={styles.modalContent} >
          {props.bottomSheetItems.map((item: BottomSheetItem) => (
            <Pressable onPress={() => props.onItemClick(item)}>
              <View
                style={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  marginTop: hp(0.5),
                  marginBottom: hp(1),
                 // backgroundColor:"red"
                }}>
                {item.svg}
                {/* <Text style={styles.modalTitle}>{props.title}</Text> */}
                <Text style={styles.modalSubtitle}>{item.text}</Text>
              </View>
            </Pressable>
          ))}
        </View>
        
      </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
   backgroundColor: 'rgba(0, 0, 0, 0.5)',
   //backgroundColor:"red"
  },
  modalContent: {
   backgroundColor: 'white',
    paddingVertical: hp(2),
    paddingHorizontal: hp(3),
    position: 'absolute',
    bottom: 0,
    width: '100%',

    borderTopRightRadius: hp(2),
    borderTopLeftRadius: hp(2),
  },

  modalTitle: {
    fontSize: hp(1.93),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    marginTop: hp(1),
  },
  modalSubtitle: {
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
    color: Colors.searchViewColor,
    marginLeft: hp(1.71),
  },

  btnSubmit: {
    width: '95%',
    marginLeft: hp(2.48),
    paddingVertical: hp(1.3),
    backgroundColor: 'white',
    borderRadius: 25,
    alignItems: 'center',
    elevation: 3,
    marginTop: hp(2.57),
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: hp(1.71),
    fontFamily: 'Satoshi-Bold',
  },
});

export default CustomBottomSheet;
