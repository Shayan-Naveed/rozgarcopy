import React, {useCallback, useEffect, useRef, useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {ProfileGenericScreenProps} from '../@types/NavigationTypes';
import ProfileGenericComponent from '../components/main/other/profile/ProfileGenericComponent';
import MainHeader from '../components/header/MainHeader';
import BottomSheet, {BottomSheetRefProps} from '../dialognsheet/BottomSheet';
import BottomSheetContent from '../dialognsheet/BottomSheetContent';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import CustomActionSheet from '../dialognsheet/CustomActionSheet';
import CustomBottomSheet from '../dialognsheet/CustomBottomSheet';

const ProfileGenericScreen = (props: ProfileGenericScreenProps) => {
  const title = props.route.params.from;
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);

  const [isModalVisible, setIsModalVisible] = useState(false);

  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);
  };
  const ref = useRef<BottomSheetRefProps>(null);

  const onPress = useCallback(() => {
    // console.warn("onPress: called")
    setIsBottomSheetVisible(!isBottomSheetVisible);
    const isActive = ref?.current?.isActive();
    if (isActive) {
      ref?.current?.scrollTo(0);
    } else {
      ref?.current?.scrollTo(-450);
    }
  }, []);

  const onClose = () => {
    setIsBottomSheetVisible(false);
  };

  useEffect(() => {
    onPress();

    //   <GestureHandlerRootView style={{ flex: 1 }}>
    //   <View style={styles.bottomSheetContainer}>
    //     {/* <TouchableOpacity style={styles.bottomSheetBtn} onPress={onPress} /> */}

    //     <BottomSheet ref={ref}>
    //       {/* <BottomSheetContent
    //     onClose={onClose}
    //     isBottomSheetVisible={isBottomSheetVisible}
    //   /> */}
    //     </BottomSheet>

    //   </View>
    // </GestureHandlerRootView>
  }, [isBottomSheetVisible]);

  const onAddItem = () => {
    if (title === 'Personal Detail') {
      props.navigation.navigate('PersonalDetailsScreen');
    }
    if (title === 'Job Preference') {
      props.navigation.navigate('JobPreferenceScreen');
    }
    if (title === 'Work Experience') {
      props.navigation.navigate('WorkExperienceScreen');
    }
    if (title === 'Skills & Expertise') {
      props.navigation.navigate('SkillsExpertiseScreen');
    }
    if (title === 'Education') {
      props.navigation.navigate('EducationScreen');
    }
    if (title === 'Project') {
      props.navigation.navigate('ProjectScreen');
    }
    if (title === 'Certification') {
      props.navigation.navigate('CertificationScreen');
    }
  };
  let actionSheetRef: any = useRef();

  const onThreeDotsClick = (index: number) => {
    // actionSheetRef.current?.setModalVisible(true)
    toggleModal();
  };

  const goBack = () => {
    props.navigation.goBack();
  };

  return (
    <>
      <MainHeader
        title={title}
        fromScreen="job_preference"
        handHeaderIconClick={goBack}
        onAddItem={onAddItem}
      />

      {/* <CustomActionSheet
        actionSheetRef={actionSheetRef}
      
      /> */}
      <ProfileGenericComponent
        onThreeDotsClick={onThreeDotsClick}
        personalDataList={props.route.params.personalData}
        btnText={
          props.route.params.from === 'job_preference'
            ? 'Add Certificate'
            : 'Add Certificate'
        }
      />

      <CustomBottomSheet
        isVisible={isModalVisible}
        toggleModal={toggleModal}
        message="Delete Job Preference"
      />
    </>
  );
};

const styles = StyleSheet.create({
  bottomSheetContainer: {
    flex: 1,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ProfileGenericScreen;
