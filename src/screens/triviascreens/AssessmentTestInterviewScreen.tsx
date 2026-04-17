import React from 'react';
import {useState} from 'react';
import {View, Text} from 'react-native';
import MainHeader from '../../components/header/MainHeader';
import {AssessmentTestInterviewScreenProps} from '../../@types/NavigationTypes';
import AssessmentTestInterview from '../../components/triviacomponents/AssessmentTestInterview';
import {Source} from 'react-native-fast-image';
import CustomModal from '../../dialognsheet/CustomModal';
import {AppImages} from '../../utils/AppImages';

const AssessmentTestInterviewScreen = (
  props: AssessmentTestInterviewScreenProps,
) => {
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogSubTitle, setDialogSubTitle] = useState('');
  const [dialogbtn1Text, setDialogbtn1Text] = useState('');
  const [dialogbtn2Text, setDialogbtn2Text] = useState('');
  const [dialogIsYesOrNo, setDialogIsYesOrNo] = useState(false);
  const [dialogImageUrl, setDialogImageUrl] = useState<Source>();
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const handleBackIconPress = () => {
    props.navigation.goBack();
  };
  const onClose = () => {
    console.log('called');
    setIsDialogVisible(false);
  };

  const onskipbuttonpress = () => {
    setDialogImageUrl(AppImages.cross_icon);
    setDialogTitle('No Results');
    setDialogSubTitle('Are you sure you want to quit the interview?');
    setDialogIsYesOrNo(true);
    setDialogbtn1Text('Cancel');
    setDialogbtn2Text('Quit');
    setIsDialogVisible(true);
  };

  const onSubmitbuttonpress = () => {
    setDialogImageUrl(AppImages.dialog_done);
    setDialogTitle('Submitted');
    setDialogSubTitle('Your Interview has been successfully submitted');
    setDialogIsYesOrNo(false);
    setDialogbtn1Text('Continue to Results');
    setDialogbtn2Text('Quit');
    setIsDialogVisible(true);
  };
  return (
    <>
      <MainHeader
        title="Assessment Test"
        handHeaderIconClick={handleBackIconPress}
        hideEndText={false}
        onSkip={onskipbuttonpress}
      />
      <CustomModal
        buttonText={dialogbtn1Text}
        isVisible={isDialogVisible}
        title={dialogTitle}
        onClose={onClose}
        imageUrl={dialogImageUrl}
        subtitle={dialogSubTitle}
        buttonText2={dialogbtn2Text}
        isYesOrNo={dialogIsYesOrNo}
      />
      <AssessmentTestInterview
        onskipbuttonpress={onskipbuttonpress}
        onSubmitbuttonpress={onSubmitbuttonpress}
      />
    </>
  );
};

export default AssessmentTestInterviewScreen;
