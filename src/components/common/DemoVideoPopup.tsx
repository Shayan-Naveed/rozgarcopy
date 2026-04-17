import React, {useState} from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  Pressable,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import {
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native-gesture-handler';

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Youtube from 'react-native-youtube-iframe';

interface Iprops {
  isWatchNowModalVisible: boolean;
  onClose: () => void;
}

const DemoVideoPopup = (props: Iprops) => {
  const [isLoading, setisLoading] = useState(true);
  const videoId = 'YHKq3h56Bh4';
  const windowWidth = Dimensions.get('window').width * 0.95;
  let aspectRatio = 1.76;
  let overlayHeight = windowWidth / aspectRatio;

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props.isWatchNowModalVisible}
      onRequestClose={() => {
        setisLoading(true);
        props.onClose();
      }}>
      <Pressable
        style={styles.mainmodalview}
        onPress={() => {
          setisLoading(true);
          props.onClose();
        }}>
        <Pressable style={styles.secondmodalview}>
          <Youtube
            videoId={videoId}
            height={overlayHeight}
            play={true}
            onReady={() => {
              setisLoading(false);
            }}
          />
          {isLoading && (
            <ActivityIndicator
              size={'large'}
              color={'white'}
              style={{position: 'absolute', alignSelf: 'center'}}
            />
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
};
const styles = StyleSheet.create({
  mainmodalview: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondmodalview: {
    width: '95%',
    backgroundColor: 'black',
    // height: hp(25.2),
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'center',
  },
});

export default DemoVideoPopup;
