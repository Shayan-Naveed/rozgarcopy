import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ListRenderItem,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {AppImages} from '../../utils/AppImages';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {Colors} from '../../utils/Colors';
import image from '../../assets/images/LineWalkthroughs.png';

// import Carousel from 'react-native-snap-carousel';
import {CarouselItem} from '../../screens/Registration/GettingStartedScreen';

let activeeSlide: number;
interface GettingStartedProps {
  updateActiveSlide: (id: number) => void;
  carousalItem: CarouselItem[];
  activeSlide: number;
}

const _renderItem: React.FC<{item: CarouselItem; index: number}> = ({
  item,
  index,
}) => {
  return (
    <View style={{}}>
      <FastImage
        style={styles.walkImage}
        source={
          activeeSlide === 0
            ? require('../../assets/images/getting_started1.webp')
            : require('../../assets/images/getting_started2.webp')
        }
        resizeMode="contain"
      />
    </View>
  );
};

const GettingStarted = (props: GettingStartedProps) => {
  activeeSlide = props.activeSlide;
  const renderItemDot: ListRenderItem<GettingStartedProps> = ({
    item,
    index,
  }) => {
    return (
      <View
        style={{
          width: item?.id == props.activeSlide ? 25 : 15,
          height: hp(0.5),
          borderRadius: 5,
          backgroundColor:
            item?.id == props.activeSlide ? '#7F7F7F' : '#D6D6D6',
          marginHorizontal: wp(1),
        }}
      />
    );
  };
  return (
    <View style={styles.container}>
      {/* <Carousel
        data={props.carousalItem}
        renderItem={_renderItem}
        layout="default"
        sliderWidth={wp(100)}
        //snapToAlignment="center"
        // loop={false}
        itemWidth={wp(100)}
        style={{position: 'relative'}}
        // autoplay={true}
        onSnapToItem={(id: number) => props.updateActiveSlide(id)}
      /> */}

      <FlatList
        scrollEnabled={false}
        data={props.carousalItem}
        renderItem={renderItemDot}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        style={{marginTop: hp(8.74)}}
      />

      <Text style={styles.title}>
        {props.activeSlide === 1
          ? "Find your career successfully with JobUp. Let's begin"
          : 'Your search for the next dream job is over with JobUp'}
      </Text>

      <TouchableOpacity
        onPress={() =>
          props.activeSlide === 0
            ? props.updateActiveSlide(1)
            : props.updateActiveSlide(2)
        }
        style={[
          styles.button,
          {
            backgroundColor: Colors.blue,
          },
        ]}>
        <Text style={[styles.buttonText]}>
          {props.activeSlide === 0 ? 'Next' : 'Get Started'}
          {/* {props.btnText === '' ? 'Continue' : props.btnText} */}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingBottom: hp(10),
  },

  image: {
    width: '40%',
    height: hp(14.53),
    resizeMode: 'contain',
    marginTop: hp(7.88),
  },

  title: {
    fontSize: hp(3.2),
    fontFamily: 'Satoshi-Bold',
    color: Colors.textBlack,
    width: '75%',
    lineHeight: hp(4.5),
    textAlign: 'center',
    marginTop: hp(8),
  },

  button: {
    backgroundColor: 'blue',
    width: '75%',
    borderRadius: 25,
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 12,
    marginTop: hp(4.92),
  },
  buttonText: {
    color: 'white',
    fontSize: hp(1.97),
    fontFamily: 'Satoshi-Bold',
  },

  walkImage: {
    height: hp(37.06),
    width: hp(42.83),
    alignSelf: 'center',
    marginTop: hp(3),
  },
});

export default GettingStarted;
