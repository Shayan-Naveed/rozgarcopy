// import React, {
//   RefObject,
//   createRef,
//   useCallback,
//   useEffect,
//   useState,
// } from 'react';
// import { BackHandler, NativeEventSubscription } from 'react-native';
// import { AssessmentTestScreenProps } from '../../@types/NavigationTypes';
// import MainHeader from '../../components/header/MainHeader';
// import AssessmentTest from '../../components/triviacomponents/AssessmentTest';
// import { Source } from 'react-native-fast-image';
// import { AppImages } from '../../utils/AppImages';
// import CustomModal from '../../dialognsheet/CustomModal';
// import {
//   Camera,
//   CameraProps,
//   CameraType,
//   FaceDetectionResult,
// } from 'expo-camera';
// // import * as FaceDetector from 'expo-face-detector';
// // import { PermissionsAndroid } from 'react-native';
// import moment from 'moment';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import ApiNames from '../../constants/ApiNames';
// import { axiosGet, axiosPost } from '../../utils/FetchApi';
// import { ProfileInterface } from '../interface/ProfileInterface';
// import {
//   GenericMessageResponseQui,
//   ImageUploadResponseQuiz,
//   IquizQuestion,
//   quizInterface,
//   ResultsQuiz,
// } from '../interface/quizInterface';
// import { AxiosError } from 'axios';
// import Toast from 'react-native-simple-toast';
// import { GenericMessageResponse } from '../interface/JobInterface';
// import Loading from '../../components/FullScreenLoader';
// import { useFocusEffect } from '@react-navigation/native';
// import ImageResizer from '@bam.tech/react-native-image-resizer';
// // import { cleanSingle } from 'react-native-image-crop-picker';
// let questonTime = moment();

// let timeTaken = 0;
// let _isSavingResponse = false;
// let currentQuestionIndex = 0;
// let questionTime = 60;
// let shouldQuestionBeChanged = false;
// let cameraRef: RefObject<Camera> = createRef();
// let pictures: { height: number; width: number; uri: string }[] = [];
// let backHandler: NativeEventSubscription | null = null;

// const AssessmentTestScreen = (props: AssessmentTestScreenProps) => {
//   const [timer, setTimer] = useState(questionTime);
//   const { quizData, title } = props.route.params;
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSavingResponse, setIsSavingResponse] = useState(false);
//   const [quizAnswer, setQuizAnswer] = useState<any>();
//   const [photoTaken, setPhotoTaken] = useState(false);
//   const [type, setType] = useState(CameraType.front);
//   const [permission, requestPermission] = Camera.useCameraPermissions();
//   const countdownTimerRef = React.useRef<NodeJS.Timeout | null>(null);

//   ///////////////////custom Modal states/////////////
//   const [dialogTitle, setDialogTitle] = useState('');
//   const [dialogSubTitle, setDialogSubTitle] = useState('');
//   const [dialogbtn1Text, setDialogbtn1Text] = useState('');
//   const [dialogbtn2Text, setDialogbtn2Text] = useState('');
//   const [dialogIsYesOrNo, setDialogIsYesOrNo] = useState(false);
//   const [dialogImageUrl, setDialogImageUrl] = useState<Source>();
//   const [isDialogVisible, setIsDialogVisible] = useState(false);
//   const [currentChoice, setCurrentChoice] = useState<number>(-1);
//   const [submit, setSubmit] = useState(false);

//   useEffect(() => {
//     backHandler = BackHandler.addEventListener(
//       'hardwareBackPress',
//       handleBackButton,
//     );
//     return () => {
//       if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
//       backHandler?.remove();
//     };
//   }, []);

//   useFocusEffect(
//     useCallback(() => {
//       return () => {
//         backHandler?.remove();
//       };
//     }, []),
//   );
//   useEffect(() => {
//     currentQuestionIndex = 0;
//     shouldQuestionBeChanged = false;
//     pictures = [];
//     // getCameraPermission();
//   }, []);

//   useEffect(() => {
//     // openCamera();
//     requestPermissions();
//   }, []);

//   const openCamera = async () => {
//     if (!permission) {
//       await requestPermission();
//     }
//   };

//   const requestPermissions = async () => {
//     try {
//       let response = await Camera.getCameraPermissionsAsync();

//       if (response.granted) {
//         startTimer();
//       } else {
//         const { status } = await Camera.requestCameraPermissionsAsync();
//         if (status === 'granted') {
//           startTimer();
//         } else {
//           Toast.show('Unable to get camera permission', Toast.LONG);
//           props.navigation.goBack();
//         }
//       }
//     } catch (e) {
//       Toast.show('Unable to get camera permission', Toast.LONG);
//       props.navigation.goBack();
//     }
//   };

//   const handleBackButton = () => {
//     handleBackIconPress();
//     return true;
//   };

//   const startTimer = () => {
//     questonTime = moment();
//     countdownTimerRef.current = setInterval(timerFunction, 1000);
//   };

//   const timerFunction = () => {
//     setTimer(timer => {
//       const timeNow = moment();
//       const quizTime = timeNow.diff(questonTime, 'seconds');

//       if (quizTime < 0 || quizTime >= questionTime) {
//         if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
//         if (_isSavingResponse) {
//           shouldQuestionBeChanged = true;
//           return 0;
//         } else {
//           let nextIndex = (currentQuestionIndex + 1) % quizData.length;
//           if (nextIndex === 0) {
//             showSubmitSuccessPopup();
//           } else {
//             currentQuestionIndex = nextIndex;
//             setSubmit(false);
//             setCurrentChoice(-1);
//             startTimer();
//           }
//           return questionTime;
//         }
//       }
//       return questionTime - quizTime;
//     });
//   };
//   const takePicture = async () => {
//     try {
//       let picture = await cameraRef.current?.takePictureAsync();

//       if (picture) {
//         let item = {
//           height: picture.height,
//           width: picture.width,
//           uri: picture.uri,
//         };
//         pictures.push(item);
//       }
//     } catch (e) {}
//   };
//   const uploadImages = async () => {
//     try {
//       const userIdString = await AsyncStorage.getItem('user_id');
//       const userId = parseInt(userIdString || '0', 10);
//       let form = new FormData();
//       form.append('user_id', userId);
//       form.append('job_id', props.route.params.jobId);

//       // Create an array to store promises for each image upload
//       const uploadPromises = pictures.map(async (item, index) => {
//         let resizedImage = await ImageResizer.createResizedImage(
//           item.uri,
//           item.width,
//           item.height,
//           'WEBP',
//           70,
//           0,
//         );

//         form.append(`images[${index}]`, {
//           uri: resizedImage.uri,
//           type: 'image/webp',
//           name: `images[${index}].webp`,
//         });
//       });
//       await Promise.all(uploadPromises);
//       const result = await axiosPost<ImageUploadResponseQuiz>(
//         ApiNames.uploadQuizImages,
//         form,
//       );
//     } catch (e) {}
//   };

//   const formatTimer = (value: number): string => {
//     return value < 10 ? `0${value}` : `${value}`;
//   };
//   const handleBackIconPress = () => {
//     setDialogImageUrl(AppImages.cross_icon);
//     setDialogTitle('Quit');
//     setDialogSubTitle('Are you sure you want to quit the interview?');
//     setDialogIsYesOrNo(true);
//     setDialogbtn1Text('Cancel');
//     setDialogbtn2Text('Quit');
//     setIsDialogVisible(true);
//     // propsnavigation.goBack();
//   };
//   const onClose = () => {
//     setIsDialogVisible(false);
//     if (dialogbtn1Text === 'Continue to Results') {
//       uploadImages();
//       props.navigation.navigate('LeaderBoardScreen', {
//         jobId: props.route.params.jobId,
//         title: title,
//       });
//       setIsDialogVisible(false);
//     }
//   };
//   const onskipbuttonpress = () => {
//     setDialogImageUrl(AppImages.cross_icon);
//     setDialogTitle('No Results');
//     setDialogSubTitle('Are you sure you want to quit the interview?');
//     setDialogIsYesOrNo(true);
//     setDialogbtn1Text('Cancel');
//     setDialogbtn2Text('Quit');
//     setIsDialogVisible(true);
//   };
//   const onSubmitbuttonpress = () => {
//     if (currentChoice === -1) {
//       Toast.show('Please select an option.', Toast.LONG);
//       return;
//     }
//     timeTaken = questionTime - timer;
//     quizResonse();
//     // setIsLoading(false);
//   };

//   const onYes = () => {
//     if (dialogbtn2Text === 'Quit') {
//       uploadImages();
//       props.navigation.navigate('InboxScreen');
//     }
//   };

//   const showSubmitSuccessPopup = () => {
//     setDialogImageUrl(AppImages.dialog_done);
//     setDialogTitle('Submitted');
//     setDialogSubTitle('Your Interview has been successfully submitted');
//     setDialogIsYesOrNo(false);
//     setDialogbtn1Text('Continue to Results');
//     setDialogbtn2Text('Quit');
//     setIsDialogVisible(true);
//   };

//   const quizResonse = async () => {
//     try {
//       if (
//         currentQuestionIndex === 0 ||
//         currentQuestionIndex === 3 ||
//         currentQuestionIndex === 5 ||
//         currentQuestionIndex === quizData.length - 1
//       ) {
//         takePicture();
//       }
//       setIsSavingResponse(true);
//       _isSavingResponse = true;
//       const userIdString = await AsyncStorage.getItem('user_id');
//       const userId = parseInt(userIdString || '0', 10);
//       let data = {
//         user_id: userId,
//         job_id: props.route.params.jobId,
//         question_id: quizData[currentQuestionIndex].id,
//         choice_id: currentChoice,
//         time: timeTaken,
//       };

//       // formData.append('time');
//       const result = await axiosPost<GenericMessageResponseQui>(
//         ApiNames.quizResponse,
//         data,
//       );
//       const status = result.status;
//       if (status === 200) {
//         if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
//         shouldQuestionBeChanged = false;
//         setTimer(questionTime);
//         let nextIndex = (currentQuestionIndex + 1) % quizData.length;
//         if (nextIndex === 0) {
//           showSubmitSuccessPopup();
//         } else {
//           currentQuestionIndex = nextIndex;
//           setCurrentChoice(-1);
//           setSubmit(false);
//           startTimer();
//         }
//       } else {
//         Toast.show('Something went wrong. Please try again.', Toast.LONG);
//       }
//       setIsSavingResponse(false);
//       _isSavingResponse = false;
//     } catch (error) {
//       setIsSavingResponse(false);
//       _isSavingResponse = false;
//       Toast.show('Something went wrong. Please try again.', Toast.LONG);
//     }
//   };
//   const hanldeChoice = (id: number) => {
//     setCurrentChoice(id);
//   };
//   return (
//     <>
//       <MainHeader
//         title="Assessment Test"
//         handHeaderIconClick={handleBackIconPress}
//         hideEndText={false}
//         onSkip={onskipbuttonpress}
//       />
//       <Loading isLoading={isLoading} />
//       <CustomModal
//         buttonText={dialogbtn1Text}
//         isVisible={isDialogVisible}
//         title={dialogTitle}
//         onClose={onClose}
//         imageUrl={dialogImageUrl}
//         subtitle={dialogSubTitle}
//         buttonText2={dialogbtn2Text}
//         isYesOrNo={dialogIsYesOrNo}
//         onYes={onYes}
//       />
//       <AssessmentTest
//         onSubmitbuttonpress={onSubmitbuttonpress}
//         onskipbuttonpress={onskipbuttonpress}
//         formatTimer={formatTimer}
//         timer={timer}
//         type={type}
//         //questionsAndAnswers={questionsAndAnswers}
//         quiz={quizData}
//         currentQuestionIndex={currentQuestionIndex}
//         hanldeChoice={hanldeChoice}
//         submit={submit}
//         isSavingResponse={isSavingResponse}
//         questionTime={questionTime}
//         cameraRef={cameraRef}
//         currentChoice={currentChoice}
//       />
//     </>
//   );
// };

// export default AssessmentTestScreen;

import React, {
  RefObject,
  createRef,
  useCallback,
  useEffect,
  useState,
  useRef,
} from 'react';
import { BackHandler, NativeEventSubscription } from 'react-native';
import { AssessmentTestScreenProps } from '../../@types/NavigationTypes';
import MainHeader from '../../components/header/MainHeader';
import AssessmentTest from '../../components/triviacomponents/AssessmentTest';
import { Source } from 'react-native-fast-image';
import { AppImages } from '../../utils/AppImages';
import CustomModal from '../../dialognsheet/CustomModal';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  CameraDevice,
} from 'react-native-vision-camera';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiNames from '../../constants/ApiNames';
import { axiosGet, axiosPost } from '../../utils/FetchApi';
import {
  GenericMessageResponseQui,
  ImageUploadResponseQuiz,
  IquizQuestion,
  quizInterface,
  ResultsQuiz,
} from '../interface/quizInterface';
import { AxiosError } from 'axios';
import Toast from 'react-native-simple-toast';
import { GenericMessageResponse } from '../interface/JobInterface';
import Loading from '../../components/FullScreenLoader';
import { useFocusEffect } from '@react-navigation/native';
import ImageResizer from '@bam.tech/react-native-image-resizer';

let questonTime = moment();
let timeTaken = 0;
let _isSavingResponse = false;
let currentQuestionIndex = 0;
let questionTime = 60;
let shouldQuestionBeChanged = false;
let pictures: { height: number; width: number; uri: string }[] = [];
let backHandler: NativeEventSubscription | null = null;

const AssessmentTestScreen = (props: AssessmentTestScreenProps) => {
  const [timer, setTimer] = useState(questionTime);
  const { quizData, title } = props.route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [isSavingResponse, setIsSavingResponse] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<any>();
  const [photoTaken, setPhotoTaken] = useState(false);

  // ── Vision Camera hooks ──────────────────────────────────────────────────
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice('front'); // front camera
  const cameraRef = useRef<Camera>(null); // replaces createRef<Camera>()
  // ─────────────────────────────────────────────────────────────────────────

  const countdownTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  ///////////////////custom Modal states/////////////
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogSubTitle, setDialogSubTitle] = useState('');
  const [dialogbtn1Text, setDialogbtn1Text] = useState('');
  const [dialogbtn2Text, setDialogbtn2Text] = useState('');
  const [dialogIsYesOrNo, setDialogIsYesOrNo] = useState(false);
  const [dialogImageUrl, setDialogImageUrl] = useState<Source>();
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const [currentChoice, setCurrentChoice] = useState<number>(-1);
  const [submit, setSubmit] = useState(false);

  useEffect(() => {
    backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackButton,
    );
    return () => {
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
      backHandler?.remove();
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        backHandler?.remove();
      };
    }, []),
  );

  useEffect(() => {
    currentQuestionIndex = 0;
    shouldQuestionBeChanged = false;
    pictures = [];
  }, []);

  useEffect(() => {
    requestPermissions();
  }, []);

  // ── Permission handler (Vision Camera API) ───────────────────────────────
  const requestPermissions = async () => {
    try {
      if (hasPermission) {
        startTimer();
      } else {
        const granted = await requestPermission();
        if (granted) {
          startTimer();
        } else {
          Toast.show('Unable to get camera permission', Toast.LONG);
          props.navigation.goBack();
        }
      }
    } catch (e) {
      Toast.show('Unable to get camera permission', Toast.LONG);
      props.navigation.goBack();
    }
  };
  // ─────────────────────────────────────────────────────────────────────────

  const handleBackButton = () => {
    handleBackIconPress();
    return true;
  };

  const startTimer = () => {
    questonTime = moment();
    countdownTimerRef.current = setInterval(timerFunction, 1000);
  };

  const timerFunction = () => {
    setTimer(timer => {
      const timeNow = moment();
      const quizTime = timeNow.diff(questonTime, 'seconds');

      if (quizTime < 0 || quizTime >= questionTime) {
        if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
        if (_isSavingResponse) {
          shouldQuestionBeChanged = true;
          return 0;
        } else {
          let nextIndex = (currentQuestionIndex + 1) % quizData.length;
          if (nextIndex === 0) {
            showSubmitSuccessPopup();
          } else {
            currentQuestionIndex = nextIndex;
            setSubmit(false);
            setCurrentChoice(-1);
            startTimer();
          }
          return questionTime;
        }
      }
      return questionTime - quizTime;
    });
  };

  // ── Take picture (Vision Camera API) ────────────────────────────────────
  const takePicture = async () => {
    try {
      const photo = await cameraRef.current?.takePhoto({
        flash: 'off', // no flash for front cam
        enableShutterSound: false,
      });

      if (photo) {
        pictures.push({
          height: photo.height,
          width: photo.width,
          uri: `file://${photo.path}`, // Vision Camera returns a path, not uri
        });
      }
    } catch (e) {
      console.log('takePicture error:', e);
    }
  };
  // ─────────────────────────────────────────────────────────────────────────

  const uploadImages = async () => {
    try {
      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);
      let form = new FormData();
      form.append('user_id', userId);
      form.append('job_id', props.route.params.jobId);

      const uploadPromises = pictures.map(async (item, index) => {
        let resizedImage = await ImageResizer.createResizedImage(
          item.uri,
          item.width,
          item.height,
          'WEBP',
          70,
          0,
        );
        form.append(`images[${index}]`, {
          uri: resizedImage.uri,
          type: 'image/webp',
          name: `images[${index}].webp`,
        });
      });

      await Promise.all(uploadPromises);
      await axiosPost<ImageUploadResponseQuiz>(ApiNames.uploadQuizImages, form);
    } catch (e) {
      console.log('uploadImages error:', e);
    }
  };

  const formatTimer = (value: number): string => {
    return value < 10 ? `0${value}` : `${value}`;
  };

  const handleBackIconPress = () => {
    setDialogImageUrl(AppImages.cross_icon);
    setDialogTitle('Quit');
    setDialogSubTitle('Are you sure you want to quit the interview?');
    setDialogIsYesOrNo(true);
    setDialogbtn1Text('Cancel');
    setDialogbtn2Text('Quit');
    setIsDialogVisible(true);
  };

  const onClose = () => {
    setIsDialogVisible(false);
    if (dialogbtn1Text === 'Continue to Results') {
      uploadImages();
      props.navigation.navigate('LeaderBoardScreen', {
        jobId: props.route.params.jobId,
        title: title,
      });
    }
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
    if (currentChoice === -1) {
      Toast.show('Please select an option.', Toast.LONG);
      return;
    }
    timeTaken = questionTime - timer;
    quizResonse();
  };

  const onYes = () => {
    if (dialogbtn2Text === 'Quit') {
      uploadImages();
      props.navigation.navigate('InboxScreen');
    }
  };

  const showSubmitSuccessPopup = () => {
    setDialogImageUrl(AppImages.dialog_done);
    setDialogTitle('Submitted');
    setDialogSubTitle('Your Interview has been successfully submitted');
    setDialogIsYesOrNo(false);
    setDialogbtn1Text('Continue to Results');
    setDialogbtn2Text('Quit');
    setIsDialogVisible(true);
  };

  const quizResonse = async () => {
    try {
      if (
        currentQuestionIndex === 0 ||
        currentQuestionIndex === 3 ||
        currentQuestionIndex === 5 ||
        currentQuestionIndex === quizData.length - 1
      ) {
        takePicture();
      }

      setIsSavingResponse(true);
      _isSavingResponse = true;

      const userIdString = await AsyncStorage.getItem('user_id');
      const userId = parseInt(userIdString || '0', 10);

      const data = {
        user_id: userId,
        job_id: props.route.params.jobId,
        question_id: quizData[currentQuestionIndex].id,
        choice_id: currentChoice,
        time: timeTaken,
      };

      const result = await axiosPost<GenericMessageResponseQui>(
        ApiNames.quizResponse,
        data,
      );

      if (result.status === 200) {
        if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
        shouldQuestionBeChanged = false;
        setTimer(questionTime);
        let nextIndex = (currentQuestionIndex + 1) % quizData.length;
        if (nextIndex === 0) {
          showSubmitSuccessPopup();
        } else {
          currentQuestionIndex = nextIndex;
          setCurrentChoice(-1);
          setSubmit(false);
          startTimer();
        }
      } else {
        Toast.show('Something went wrong. Please try again.', Toast.LONG);
      }

      setIsSavingResponse(false);
      _isSavingResponse = false;
    } catch (error) {
      setIsSavingResponse(false);
      _isSavingResponse = false;
      Toast.show('Something went wrong. Please try again.', Toast.LONG);
    }
  };

  const hanldeChoice = (id: number) => {
    setCurrentChoice(id);
  };

  return (
    <>
      <MainHeader
        title="Assessment Test"
        handHeaderIconClick={handleBackIconPress}
        hideEndText={false}
        onSkip={onskipbuttonpress}
      />
      <Loading isLoading={isLoading} />
      <CustomModal
        buttonText={dialogbtn1Text}
        isVisible={isDialogVisible}
        title={dialogTitle}
        onClose={onClose}
        imageUrl={dialogImageUrl}
        subtitle={dialogSubTitle}
        buttonText2={dialogbtn2Text}
        isYesOrNo={dialogIsYesOrNo}
        onYes={onYes}
      />
      <AssessmentTest
        onSubmitbuttonpress={onSubmitbuttonpress}
        onskipbuttonpress={onskipbuttonpress}
        formatTimer={formatTimer}
        timer={timer}
        // ── pass device + ref instead of CameraType ──
        device={device}
        cameraRef={cameraRef}
        // ────────────────────────────────────────────
        quiz={quizData}
        currentQuestionIndex={currentQuestionIndex}
        hanldeChoice={hanldeChoice}
        submit={submit}
        isSavingResponse={isSavingResponse}
        questionTime={questionTime}
        currentChoice={currentChoice}
      />
    </>
  );
};

export default AssessmentTestScreen;
