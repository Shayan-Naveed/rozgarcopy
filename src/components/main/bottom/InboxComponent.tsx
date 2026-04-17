import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Pressable,
} from 'react-native';
import {TextInput} from 'react-native-gesture-handler';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import SearchedCrossSvg from '../../../assets/svg/main/searched_cross.svg';
import SearchSVG from '../../../assets/svg/main/search_svg.svg';
import {Colors} from '../../../utils/Colors';
import FilterSVG from '../../../assets/svg/main/filter_svg.svg';
import FastImage from 'react-native-fast-image';
import MainHeader from '../../header/MainHeader';
import {ResultsQuiz} from '../../../screens/interface/quizInterface';
import {ResultsInbox} from '../../../screens/interface/inboxInterface';
import Loading from '../../FullScreenLoader';
import {AppImages} from '../../../utils/AppImages';
import moment from 'moment';
import FontFamily from '../../../constants/FontFamily';
import Config from 'react-native-config';

interface InboxComponentProps {
  onSearchCross: () => void;
  isSearchOn: boolean;
  inboxData: ResultsInbox[];
  quizPress: (item: ResultsInbox) => void;
}
interface rendferNotifications {
  renderquestions: ResultsInbox;
  quizPress: (item: ResultsInbox) => void;
}
const RenderJobItem = (props: rendferNotifications) => {
  let item = props.renderquestions;
  return (
    <>
      <TouchableOpacity
        style={{flexDirection: 'row'}}
        onPress={() => props.quizPress(item)}>
        <View style={styles.mainCountainer}>
          <View style={styles.notificationsview}>
            <View style={styles.logoContainer}>
              <FastImage
                resizeMode="cover"
                style={styles.logoImage}
                source={{uri: item.logo}}
              />
            </View>
            <View style={{width: wp(80)}}>
              <View style={{flexDirection: 'row'}}>
                <Text style={styles.companyName}>{item.title}</Text>
                <Text style={styles.date}>
                  {moment(item.date).format('MMM DD')}
                </Text>
              </View>
              <Text
                style={[
                  styles.quizNotification,
                  {fontWeight: item.is_read === true ? '400' : '700'},
                ]}
                numberOfLines={4}>
                {item?.description}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
};
const InboxComponent = (props: InboxComponentProps) => {
  let item = props.inboxData;
  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <FlatList
        data={props.inboxData}
        renderItem={({item, index}) => (
          <RenderJobItem renderquestions={item} quizPress={props.quizPress} />
        )}
        ListEmptyComponent={() => (
          <View
            style={{
              justifyContent: 'center',
              marginTop: hp(40),
            }}>
            <FastImage
              source={AppImages.no_jobs}
              style={[
                styles.walkImage,
                {
                  height: hp(13.51),
                  width: hp(20.38),
                  marginTop: 0,
                  marginRight: hp(2),
                },
              ]}
            />
            <Text
              style={{
                color: '#7F7F7F',
                alignSelf: 'center',
                fontSize: 14,
                marginTop: hp(1.5),
                fontFamily: FontFamily.medium,
              }}>
              No data found
            </Text>
          </View>
        )}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  walkImage: {
    height: hp(23.06),
    width: '90%',
    alignSelf: 'center',
    marginTop: hp(2),
  },
  searchView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    alignSelf: 'center',
  },

  textInputContainer: {
    flexDirection: 'row',
    width: '98%',
    height: hp(5.1),
    paddingHorizontal: 20,
    backgroundColor: Colors.background,
    borderRadius: 5,
  },
  notificationsview: {
    width: wp(90),
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '2%',
  },
  quizNotification: {
    width: '90%',
    alignItems: 'center',
    color: 'black',
    marginLeft: '5%',
    // backgroundColor: 'blue',
  },
  logoImage: {
    height: hp(5.57),
    borderRadius: hp(2.7),
    // width: '10%',
  },
  logoContainer: {
    height: hp(5.67),
    width: hp(5.67),
    overflow: 'hidden',
  },
  mainCountainer: {
    // backgroundColor: 'white',
    alignSelf: 'center',
    marginLeft: '4%',
  },
  companyName: {
    fontSize: 16,
    color: 'black',
    fontWeight: '700',
    marginTop: '2%',
    width: wp(58),
    marginLeft: '5%',
  },
  date: {
    fontSize: 14,
    color: '#2D2D2D',
    fontWeight: '700',
    marginTop: '3%',
    width: wp(18),
    marginLeft: wp(0.2),
    textAlign: 'center',
  },
});

export default InboxComponent;
