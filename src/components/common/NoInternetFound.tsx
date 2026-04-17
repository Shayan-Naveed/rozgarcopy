import React, {FC} from 'react';
import {
  View,
  Modal,
  Text,
  ActivityIndicator,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Colors from '../../constants/Colors';
import FontFamily from '../../constants/FontFamily';
//import LinearGradient from 'react-native-linear-gradient';

interface NoInternetFoundProps {
  // isLoading: boolean
  height: any;
  width: any;
}
const NoInternetFound: FC<NoInternetFoundProps> = props => {
  return (
    <Modal transparent={true} visible={true}>
      <View style={styles.mainContainer}>
        <View
          style={{
            ...styles.contentContainer,
            height: props.height,
            width: props.width,
          }}>
          {/* <Image
          source={require('../../assets/images/NoInternet.png')}
          resizeMode="contain"
          style={{height: '60%', width: '70%'}}
        /> */}
          <View
            style={{
              height: '30%',
              width: wp(75),
            }}>
            <Text style={{...styles.headingText}}>No Internet Connection!</Text>
            <Text style={styles.detailText}>
              Please check your internet connection!
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  gradientTryAgain: {
    height: wp(14),
    width: wp(70),
    borderRadius: wp(30),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  tryAgainBtn: {
    height: wp(14),
    width: wp(70),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  contentContainer: {
    backgroundColor: Colors.lightBlack,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headingText: {
    color: Colors.black,
    // color: Colors.white,
    fontSize: wp(5),
    textAlign: 'center',
    fontFamily: FontFamily.medium,
  },
  detailText: {
    color: Colors.black,
    // color: Colors.lightColor,
    fontSize: wp(3.8),
    textAlign: 'center',
    fontFamily: FontFamily.regular,
    width: '70%',
    alignSelf: 'center',
  },
});
export default NoInternetFound;
