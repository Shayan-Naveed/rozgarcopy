import React, {useMemo, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

import {StatusBar, ScrollView} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

import {Colors} from '../utils/Colors';

interface BottomSheetContentProps {
  onClose: () => void;
  isBottomSheetVisible: boolean;
}

const BottomSheetContent: React.FC<BottomSheetContentProps> = ({
  onClose,
  isBottomSheetVisible,
}) => {
  interface Interest {
    id: number;
    name: string;
    svg?: JSX.Element; // Replace 'any' with the appropriate type for your SVG images
  }

  //   const interestSVGMappings: {[key: string]: JSX.Element | undefined} = {
  //     Travelling: <TravellingSVG />,
  //     Music: <MusicSVG />,
  //     Shopping: <ShoppingSVG />,
  //     Sketching: <SketchingSVG />, // Replace with your Sketching SVG component
  //   };

  //   const aboutMeSvgMappings: {[key: string]: JSX.Element | undefined} = {
  //     '166cm (5\'4")': <HeightSVG />,
  //     'Will move abroad': <AbroadSVG />,
  //     "Doesn't have children": <ChildrenSVG />,
  //     'Marriage in 2+years': <MarriageSVG />,
  //   };

  //   const interestsRow1: Interest[] = [
  //     {id: 1, name: 'Travelling'},
  //     {id: 2, name: 'Music'},
  //     {id: 3, name: 'Shopping'},
  //     {id: 4, name: 'Sketching'},
  //   ];

  //   const aboutMeRow: Interest[] = [
  //     {id: 1, name: '166cm (5\'4")'},
  //     {id: 2, name: 'Will move abroad'},
  //     {id: 3, name: "Doesn't have children"},
  //     {id: 4, name: 'Marriage in 2+years'},
  //   ];

  return (
    <>
      <View style={styles.likeBtnViewsContainer}>
        <View
          style={{
            borderRadius: 50,
            backgroundColor: Colors.blue,

            height: hp(7.55),
            width: hp(7.55),
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View>{/* <DislikeSVG /> */}</View>
        </View>
        <View
          style={{
            borderRadius: 50,
            backgroundColor: Colors.background,
            height: hp(8.77),
            width: hp(8.77),
            marginLeft: hp(2.95),
            marginRight: hp(2.95),
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {/* <HeartSVG /> */}
        </View>
        <View
          style={{
            borderRadius: 50,
            backgroundColor: Colors.background,
            height: hp(7.55),
            width: hp(7.55),
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {/* <LikeSVG /> */}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'yellow', // Change to your desired background color
  },

  mainContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Overlay color
    ...StyleSheet.absoluteFillObject,
    padding: 20,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  text: {
    color: 'white',
    fontFamily: 'Hellix-Regular',
    fontSize: hp(1.47),
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    backgroundColor: 'rgba(0, 0, 0, 0.54)', // Change the background color as needed
    borderRadius: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    paddingVertical: 5,
    alignItems: 'center',
    marginRight: 10,
  },
  badgeText: {
    color: 'white',
    fontFamily: 'Hellix-Regular',
    fontSize: hp(1.47),
  },
  flagImage: {
    width: 18,
    height: 18,
    marginRight: hp(1),
  },

  likeBtnContainer: {
    position: 'absolute',
    top: '50%', // Halfway down the screen
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  likeBtnViewsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    zIndex: 1,
    alignItems: 'center',
    marginTop: hp(-3.69),
  },
  likeBtnViews: {
    borderRadius: 40,
  },

  mainProfileDetailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    flexWrap: 'wrap',
    marginTop: hp(0.5),
  },
  mainProfileDetailTitle: {
    fontFamily: 'Hellix-Bold',
    fontSize: hp(2.21),
    color: 'black',
    marginTop: hp(3.69),
  },
  interestAboutMe: {
    flexDirection: 'row',
    marginRight: hp(1),
    marginBottom: hp(1),
    backgroundColor: Colors.background,
    borderRadius: hp(2.46),
    padding: hp(0.5),
    paddingHorizontal: hp(1.43),
    alignItems: 'center',
  },
});

export default BottomSheetContent;
