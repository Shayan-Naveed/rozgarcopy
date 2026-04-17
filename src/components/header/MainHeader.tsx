import React, {ReactNode} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
// import SettingsSVG_White from '../../assets/svg/white_settingsvg.svg';
import SettingsSVG_Black from '../../assets/svg/back_arrow.svg';
import BackArrowSVG from '../../assets/svg/back_arrow.svg';
import MenuHamburgerSVG from '../../assets/svg/main/menu_hamburger.svg';
import NotificationSVG from '../../assets/svg/main/notification_active.svg';
import JobPreferPlusSVG from '../../assets/svg/main/job_prefer_plus.svg';
import EditWithSVG from '../../assets/svg/editwithforwardsvg.svg';
import BackArrowWhiteSVG from '../../assets/svg/backarrow_whitesvg.svg';
import VideoPlaySVG from '../../assets/svg/main/videoplaysvg.svg';
import HelloSVG from '../../assets/svg/hellosvg.svg';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

import {Colors} from '../../utils/Colors';
import FastImage from 'react-native-fast-image';
import {AppImages} from '../../utils/AppImages';
import {IuserInfo} from '../../@types/CommonTypes';
import LinearGradient from 'react-native-linear-gradient';
import InboxComponent from '../main/bottom/InboxComponent';
import EntypoIcon from 'react-native-vector-icons/Entypo';

export interface SidebarProps {
  imgUrl: string;
  name: string;
  email: string;
}
interface HeaderProps {
  title?: string;
  color?: string;
  iconColor?: string;
  statusBarColor?: string;
  fromScreen?: string;
  hideEndText?: boolean;
  onSkip?: () => void;
  handHeaderIconClick?: () => void;
  onAddItem?: () => void;
  onEditProfile?: () => void;
  isEditing?: () => void;
  sideBarProps?: SidebarProps;
  useProfile?: IuserInfo;
  profileImage?: string;
  hideBackArrow?: boolean;
  isSearchOn?: boolean;
}

const MainHeader: React.FC<HeaderProps> = ({
  title,
  color,
  statusBarColor,
  iconColor,
  fromScreen = '',
  handHeaderIconClick,
  hideEndText,
  onSkip,
  onAddItem,
  onEditProfile,
  sideBarProps,
  useProfile,
  isEditing,
  profileImage,
  hideBackArrow,
  isSearchOn,
}) => {
  // console.warn('from' + useProfile);
  let iconComponent = <BackArrowSVG />;

  //   if (fromScreen !== 'edit_profile') {
  //     iconComponent =
  //       iconColor === 'white' ? <SettingsSVG_Black /> : <SettingsSVG_Black />;
  //   } else {
  //     iconComponent =
  //       fromScreen === 'edit_profile' ? <BackArrowSVG /> : <SettingsSVG_Black />;
  //   }

  // console.warn(fromScreen)
  if (fromScreen === 'main') {
    iconComponent = <MenuHamburgerSVG />;
  } else if (fromScreen === 'sidebar') {
    iconComponent = <BackArrowWhiteSVG />;
  } else if (fromScreen === 'profile') {
    iconComponent = <BackArrowWhiteSVG />;
  } else if (fromScreen === 'LeaderBoard') {
    iconComponent = <EntypoIcon name="cross" size={23} color="black" />;
  } else {
    iconComponent = <BackArrowSVG />;
  }

  return (
    <>
      {/* <StatusBar backgroundColor={statusBarColor} barStyle="light-content" /> */}

<View></View>
     
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: hp(8),
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },

  title: {
    flex: 1,
    fontSize: hp(2.95),

    textAlign: 'center',
    fontFamily: 'Satoshi-Bold',
    color: 'black',
  },

  profileNameText: {
    fontSize: hp(1.97),
    color: Colors.textBlack,
    fontFamily: 'Satoshi-Medium',
    marginRight: hp(0.5),
  },

  endText: {
    fontSize: hp(1.97),
    color: Colors.blue,
    fontFamily: 'Satoshi-Medium',
  },

  cardContainer: {
    flexDirection: 'row',
    paddingTop: hp(1.71),
    paddingBottom: hp(3.43),
    backgroundColor: Colors.viewJobBackground,
  },

  profileImage: {
    // width: hp(11.46),
    backgroundColor: 'white',
    height: hp(7.8) - 2,
    width: hp(7.8),
    borderRadius: 50,
    marginLeft: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
  },

  cardSubContainer: {
    marginLeft: hp(0.5),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 7,
  },
  textContainer: {
    // position: 'absolute',
    // top: 0,
    // left: 0,
    // marginLeft: hp(3.5),
    // borderRadius: 10,
    // width: '100%',
  },

  cardImage: {
    height: hp(10),
    width: hp(10),
    borderRadius: hp(4),
  },

  cardName: {
    fontSize: hp(1.71),
    color: '#7F7F7F',
    fontFamily: 'Satoshi-Regular',
  },
  cardSubtitle: {
    fontSize: hp(1.93),
    marginTop: hp(0.43),
    color: 'black',
    width: '60%',
    fontFamily: 'Satoshi-Bold',
    marginLeft: hp(1.6),
    fontWeight: 'bold',
  },

  cardDes: {
    fontSize: hp(1.5),
    color: 'black',
    fontFamily: 'Satoshi-Bold',
  },

  gradient: {
    ...StyleSheet.absoluteFillObject, // Cover the entire profile card
  },
});

export default MainHeader;










//  <View
//         style={{
//           backgroundColor:
//             fromScreen === 'sidebar' ? Colors.viewJobBackground : '#FFFFFF',
//           width: '100%',
//         }}>
//         {fromScreen === 'sidebar' ? (
//           <>
//             {/* <StatusBar backgroundColor={statusBarColor} barStyle="light-content" /> */}

//             <LinearGradient
//               start={{x: 0, y: 0}} // Horizontal gradient
//               end={{x: 1, y: 0}} // Horizontal gradient
//               // colors={[Colors.gradient1, Colors.gradient2, Colors.gradient3]}
//               colors={['#003A9B', '#CF029F']}
//               style={[
//                 styles.gradient,
//                 {
//                   width: '100%',
//                   marginLeft: 0,
//                 },
//               ]}></LinearGradient>

//             <View
//               style={[
//                 [
//                   styles.container,
//                   {
//                     height: hp(2),
//                     marginTop: hp(3),
//                     backgroundColor: Colors.viewJobBackground,
//                   },
//                 ],
//               ]}>
//               <LinearGradient
//                 start={{x: 0, y: 0}} // Horizontal gradient
//                 end={{x: 1, y: 0}} // Horizontal gradient
//                 // colors={[Colors.gradient1, Colors.gradient2, Colors.gradient3]}
//                 colors={['#003A9B', '#CF029F']}
//                 style={[
//                   styles.gradient,
//                   {
//                     marginLeft: 0,
//                     paddingHorizontal: 0,
//                   },
//                 ]}></LinearGradient>

//               <TouchableOpacity onPress={handHeaderIconClick}>
//                 {iconComponent}
//               </TouchableOpacity>
//             </View>
//             <View style={styles.cardContainer}>
//               <LinearGradient
//                 start={{x: 0, y: 0}} // Horizontal gradient
//                 end={{x: 1, y: 0}} // Horizontal gradient
//                 // colors={[Colors.gradient1, Colors.gradient2, Colors.gradient3]}
//                 colors={['#003A9B', '#CF029F']}
//                 style={[
//                   styles.gradient,
//                   {
//                     width: '100%',
//                     marginLeft: 0,
//                   },
//                 ]}></LinearGradient>

//               <View style={styles.profileImage}>
//                 <FastImage
//                   source={
//                     profileImage === ''
//                       ? AppImages.profile_placeholder
//                       : {uri: profileImage}
//                   }
//                   resizeMode="stretch"
//                   style={{
//                     height: hp(7.29),
//                     width: hp(7.29),
//                     borderRadius: 50,
//                   }}
//                 />
//               </View>

//               <View style={styles.cardSubContainer}>
//                 <View style={{width: '70%'}}>
//                   <Text style={[styles.cardSubtitle, {color: 'white'}]}>
//                     {useProfile?.name}
//                   </Text>

//                   <View
//                     style={{
//                       flexDirection: 'row',
//                       justifyContent: 'space-between',
//                       marginTop: hp(0.6),
//                       marginLeft: hp(1.5),

//                       alignItems: 'center',
//                     }}>
//                     <Text style={[styles.cardName, {color: 'white'}]}>
//                       {useProfile?.email}
//                     </Text>
//                   </View>
//                 </View>

//                 <TouchableOpacity
//                   onPress={onEditProfile}
//                   style={{marginRight: hp(2.7)}}>
//                   {/* <EditWithSVG /> */}
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </>
//         ) : fromScreen === 'training_and_courses_videos' ? (
//           <>
//             <StatusBar hidden={true} />

//             <View
//               style={[
//                 [
//                   styles.container,
//                   {
//                     backgroundColor: Colors.viewJobBackground,
//                     height: hp(30),

//                     width: '100%',
//                     paddingHorizontal: 0,
//                   },
//                 ],
//               ]}>
//               <FastImage
//                 source={AppImages.training_video}
//                 resizeMode="cover"
//                 style={{
//                   height: hp(30),
//                   width: '100%',
//                 }}
//               />

//               <View
//                 style={{
//                   position: 'absolute',
//                   top: 0,
//                   width: '100%',

//                   marginTop: hp(7.61),
//                 }}>
//                 <TouchableOpacity
//                   style={{marginLeft: hp(2.67)}}
//                   onPress={handHeaderIconClick}>
//                   <BackArrowWhiteSVG />
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   style={{
//                     alignSelf: 'center',
//                     marginTop: hp(2.25),
//                   }}>
//                   <VideoPlaySVG />
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </>
//         ) : fromScreen === 'profile' ? (
//           <>
//             <View
//               style={[
//                 [
//                   styles.container,
//                   {
//                     backgroundColor: 'red',
//                     height: hp(15),
//                     alignItems: 'flex-start',
//                     paddingTop: hp(2),
//                     justifyContent: 'space-between',
//                     width: widthPercentageToDP(100),
//                     flexDirection: 'row',
//                   },
//                 ],
//               ]}>
//               <LinearGradient
//                 start={{x: 0, y: 0}} // Horizontal gradient
//                 end={{x: 1, y: 0}} // Horizontal gradient
//                 colors={['#003A9B', '#CF029F']}
//                 style={[
//                   styles.gradient,
//                   {
//                     marginLeft: 0,
//                     paddingHorizontal: 0,
//                   },
//                 ]}></LinearGradient>

//               {/* <StatusBar backgroundColor={statusBarColor} barStyle="light-content" /> */}

//               {hideBackArrow ? null : (
//                 <TouchableOpacity onPress={handHeaderIconClick}>
//                   {iconComponent}
//                 </TouchableOpacity>
//               )}

//               <Text
//                 style={[
//                   styles.title,
//                   {
//                     fontSize: hp(2.14),
//                     color: 'white',
//                     textAlign: 'right',
//                     marginLeft: hp(5),
//                   },
//                 ]}>
//                 {title}
//               </Text>
//               <TouchableOpacity
//                 onPress={onEditProfile}
//                 style={[styles.title, {}]}>
//                 <Text
//                   style={{
//                     fontSize: hp(2.14),
//                     color: 'white',
//                     position: 'absolute',
//                     end: 0,

//                     textAlign: 'right',
//                   }}>
//                   {isEditing ? '' : ''}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </>
//         ) : (
//           <View style={[styles.container]}>
//             {/* <StatusBar backgroundColor={statusBarColor} barStyle="dark-content" /> */}

//             {hideBackArrow || isSearchOn === true ? null : (
//               <TouchableOpacity onPress={handHeaderIconClick}>
//                 {iconComponent}
//               </TouchableOpacity>
//             )}

//             {isSearchOn ? (
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   marginTop: hp(1),
//                 }}>
//                 <Text style={styles.profileNameText}>
//                   Hello {useProfile?.name}
//                 </Text>
//                 <HelloSVG />
//               </View>
//             ) : null}

//             <Text style={[styles.title, {fontSize: hp(2.14)}]}>{title}</Text>

//             {hideEndText === false ? (
//               <TouchableOpacity onPress={onSkip}>
//                 <Text style={[styles.endText, {}]}>Skip</Text>
//               </TouchableOpacity>
//             ) : null}

//             <View>
//               {fromScreen === 'main' ? (
//                 <TouchableOpacity onPress={handHeaderIconClick}>
//                   {/* <NotificationSVG /> */}
//                 </TouchableOpacity>
//               ) : fromScreen === 'job_preference' ? (
//                 <TouchableOpacity onPress={onAddItem}>
//                   <JobPreferPlusSVG />
//                 </TouchableOpacity>
//               ) : null}
//             </View>
//           </View>
//         )}
//       </View>