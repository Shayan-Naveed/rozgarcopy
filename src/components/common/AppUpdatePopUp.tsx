import React, {memo} from 'react';
import {Modal, StyleSheet, View, Text, TouchableOpacity} from 'react-native';
import {Colors} from '../../utils/Colors';

interface IProps {
  show: boolean;
  forceUpdate: boolean;
  onAppUpdate: () => void;
  onHideAppUpdatePopup: () => void;
}
const AppUpdatePopUp = (props: IProps) => {
  return (
    <Modal visible={props.show} transparent={true}>
      <View style={styles.mainContainer}>
        <View style={styles.modalContainer}>
          <View style={styles.popupContainer}>
            <View>
              <Text style={styles.titleText}>New Version Available</Text>
            </View>
            <View>
              <Text style={styles.detailText}>
                A new version of JobUp is available, update the app to the
                latest version now to get the latest features.
              </Text>
            </View>
            {props.forceUpdate ? (
              <View style={styles.buttonContainer}>
                <View />
                <TouchableOpacity
                  onPress={props.onAppUpdate}
                  style={{padding: 10}}>
                  <Text style={[styles.buttonText, {color: 'green'}]}>
                    Update
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  onPress={props.onHideAppUpdatePopup}
                  style={{padding: 10}}>
                  <Text style={styles.buttonText}>No, Thanks</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={props.onAppUpdate}
                  style={{padding: 10}}>
                  <Text style={[styles.buttonText, {color: Colors.blue}]}>
                    Update
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  popupContainer: {
    width: '90%',
    height: 200,
    backgroundColor: 'white',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  titleText: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
  },
  detailText: {
    fontSize: 14,
    color: 'black',
    fontFamily: 'Poppins-Regular',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  buttonText: {
    color: '#686868',
    textShadowColor: 'black',
    textShadowRadius: 0.2,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
});

export default memo(AppUpdatePopUp);
