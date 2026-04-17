import React, {FC} from 'react';
import {
  View,
  Modal,
  Text,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
// import da from ''
import Lottie from 'lottie-react-native';
import Colors from '../constants/Colors';
import FontFamily from '../constants/FontFamily';
interface LoadingProps {
  isLoading: boolean;
  background?: string;
}
const Loading: FC<LoadingProps> = props => {
  return (
    <Modal transparent={true} visible={props.isLoading}>
      <View
        style={{
          ...styles.mainContainer,
          backgroundColor:
            props.background === 'white' ? 'white' : 'rgba(0, 0, 0, 0.7)',
        }}>
        <View style={styles.loadingContainer}>
          <Lottie
            source={require('../assets/animation/loader1.json')}
            autoPlay
            style={{height: wp(20), width: wp(20)}}
          />
          {/* <ActivityIndicator size={wp(8)} color={'white'} />
                    <Text style={styles.loadingText}>Loading...</Text> */}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  textContainer: {
    flexDirection: 'row',
  },
  loadingText: {
    alignSelf: 'center',
    marginTop: 10,
    fontSize: wp(3.5),
    color: Colors.black,
    fontFamily: FontFamily.regular,
  },
});
export default Loading;
