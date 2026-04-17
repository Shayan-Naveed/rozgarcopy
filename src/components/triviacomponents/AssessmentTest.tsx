// import React, {
//   RefObject,
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
//   ScrollView,
// } from 'react-native';
// import {FlatList,  TextInput} from 'react-native-gesture-handler';
// import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
// import * as Progress from 'react-native-progress';
// import {Camera, CameraProps, FaceDetectionResult} from 'expo-camera';
// import FaceDetector, {
//   FaceDetectorClassifications,
//   FaceDetectorLandmarks,
//   FaceDetectorMode,
//   FaceFeature,
// } from 'expo-face-detector';
// import {
//   IquizQuestion,
//   ResultsQuiz,
// } from '../../screens/interface/quizInterface';

// interface AssessmentTestScreenProps {
//   onskipbuttonpress: () => void;
//   onSubmitbuttonpress: () => void;
//   formatTimer: (value: number) => string;
//   timer: number;
//   type: any;
//   // questionsAndAnswers: string[];
//   quiz: IquizQuestion[];
//   currentQuestionIndex: number;
//   hanldeChoice: (id: number) => void;
//   submit: boolean;
//   isSavingResponse: boolean;
//   questionTime: number;
//   cameraRef: RefObject<Camera>;
//   currentChoice:number
// }

// const AssessmentTest = (props: AssessmentTestScreenProps) => {
//   // const [selectedChoiceId, setSelectedChoiceId] = useState();
//   let item = props.quiz!!;
//   // result.results.question[0].choices[0].choice,
//   const [propsFace, setPropsFace] = useState<CameraProps>({});
//   const [detectedFaces, setDetectedFaces] = useState<FaceFeature | null>(null);
//   const handleFacesDetected = (resul: FaceDetectionResult) => {
//     if (resul.faces?.length !== 1) {
//       return;
//     }
//     //@ts-ignore
//     let face: FaceFeature = resul.faces[0];
//     setDetectedFaces(face);
//   };
//   const renderFaceSquare = (face: FaceFeature) => {
//     return (
//       <View
//         style={[
//           styles.faceSquare,
//           {
//             left: face.bounds.origin.x,
//             top: face.bounds.origin.y,
//             width: face.bounds.size.width,
//             height: face.bounds.size.height,
//           },
//         ]}
//       />
//     );
//   };

//   return (
//     <View style={{backgroundColor:'white',flex:1}}>
//       {props.quiz?.length > 0 && (
//         <>
//           <View style={styles.cameraView}>
//             <Camera
//               style={[StyleSheet.absoluteFill, styles.camerastyles]}
//               type={props.type}
//               ratio="1:1"
//               onMountError={e => console.log(e)}
//               {...propsFace}
//               onCameraReady={() => {
//                 setPropsFace({
//                   ref: props.cameraRef,
//                   onFacesDetected: handleFacesDetected,
//                   faceDetectorSettings: {
//                     mode: FaceDetectorMode.accurate,
//                     detectLandmarks: FaceDetectorLandmarks.none,
//                     runClassifications: FaceDetectorClassifications.none,
//                     minDetectionInterval: 300,
//                     tracking: true,
//                   },
//                 });
//               }}
//             />
//             {detectedFaces ? renderFaceSquare(detectedFaces) : null}
//           </View>
//           <ScrollView style={{}}>
//           <View
//             style={{
//               flexDirection: 'row',
//               justifyContent: 'center',
//               marginTop: 22,
//               width: '90%',
//               alignSelf: 'center',
//               alignContent: 'center',
//               alignItems: 'center',

//             }}>

//             <Text
//               style={{
//                 textAlign: 'center',
//                 fontSize: 20,
//                 color: '#7F7F7F',
//                 fontWeight: 'bold',
//                 //
//               }}>
//               Question # 0{props.currentQuestionIndex + 1}
//             </Text>
//             <Progress.Circle
//               style={styles.circlesvg}
//               size={30}
//               animated={true}
//               indeterminate={false}
//               progress={
//                 props.questionTime > 0
//                   ? 1 - (props.questionTime - props.timer) / props.questionTime
//                   : 1
//               }

//               color="#5424FD"
//               unfilledColor="#D3D3D3"
//               thickness={3.5}
//               borderWidth={0}
//               borderColor="blue"
//               direction="clockwise">
//               <Text
//                 style={{
//                   position: 'absolute',
//                   left: 8,
//                   fontWeight: 'bold',
//                   color: 'black',
//                   alignItems: 'center',
//                 }}>
//                 {props.formatTimer(props.timer)}
//               </Text>
//             </Progress.Circle>
//           </View>
//           <Text style={styles.questionTittle}>

//             {props.quiz[props.currentQuestionIndex].title}
//           </Text>
//           <View style={styles.viewForAns}>
//   {props?.quiz[props?.currentQuestionIndex].choices.map((subItem: any, index: number) => {
//     const choiceNumber = index + 1;
//     const isSelected = subItem.id === props.currentChoice;
//     return (
//       <TouchableOpacity
//         onPress={() => {
//           props.hanldeChoice(subItem.id);
//         }}
//         disabled={props.submit || props.isSavingResponse}
//         key={subItem.id}
//       >
//         <View style={[styles.textinputsview]}>
//           <Text
//             style={[
//               styles.questioninput,
//               {
//                 borderColor: isSelected ? '#5424FD' : '#D6D6D6',
//                 color: isSelected ? '#5424FD' : '#2D2D2D',
//               },
//             ]}
//           >
//             {choiceNumber}. {subItem.choice}
//           </Text>
//         </View>
//       </TouchableOpacity>
//     );
//   })}
// </View>
// </ScrollView>
// {props.currentChoice!==-1 && (
//   <TouchableOpacity
//     onPress={props.onSubmitbuttonpress}
//     disabled={props.submit || props.isSavingResponse}
//     style={styles.submitbtnview}
//    >
//       <Text style={{ textAlign: 'center', color: '#ffffff', fontWeight: 'bold' }}>
//         {props.submit ? 'Submitted' : 'Submit'}
//       </Text>
//       {props.isSavingResponse && (
//         <ActivityIndicator
//           size={'small'}
//           color={'white'}
//           style={{ position: 'absolute', right: 15 }}
//         />
//       )}
//   </TouchableOpacity>

//       )}
//         </>
//       )}
//     </View>
//   );
// };
// const styles = StyleSheet.create({
//   cameraView: {
//    // backgroundColor: 'red',
//     flexDirection: 'row',
//     height: '37%',
//     width: '90%',
//     alignSelf: 'center',
//     borderRadius: 20,
//     position: 'relative',
//     overflow: 'hidden',
//     marginBottom:15
//   },
//   timeimage: {
//     width: '20%',
//     height: '20%',
//   },
//   questionTittle: {
//     color: '#2D2D2D',
//     fontWeight: 'bold',
//     fontFamily: 'satoshi',
//     fontSize: hp(2.25),
//     textAlign: 'center',
//     marginTop: 16,
//     width: '90%',
//     alignSelf: 'center',
//     //backgroundColor: 'red',
//   },
//   viewForAns: {
//     marginTop: '4%',
//     width: '90%',
//     height: hp(35),
//     marginBottom:20,
//    // backgroundColor:'blue',

//     alignSelf: 'center',
//   },
//   textinputsview: {
//     marginTop: 12,
//     width: '100%',
//     height: hp(5.57),
//     // backgroundColor: 'blue',
//     alignItems: 'center',
//     justifyContent: 'center',
//     alignSelf: 'center',
//   },
//   questioninput: {
//     //borderColor: '#D6D6D6',
//     width: '100%',
//     height: hp(5.57),
//     borderWidth: 1.5,
//     alignItems: 'center',
//     alignSelf: 'center',
//     borderRadius: 12,
//     textAlign: 'left',
//     textAlignVertical: 'center',
//     fontWeight: 'bold',
//     //color: 'black',
//     paddingLeft: '6%',
//   },
//   submitbtnview: {
//     position:'absolute',
//     backgroundColor: '#5424FD',
//     width: '90%',
//     height: hp(5.1),
//     alignSelf: 'center',
//     borderRadius: 24,
//     justifyContent: 'center',
//     textAlign: 'center',
//     flexDirection: 'row',
//     alignItems: 'center',
//     bottom:15
//     //backgroundColor:'red'

//   },
//   circlesvg: {
//     position: 'absolute',
//     left: '90%',
//     alignItems: 'center',
//     justifyContent: 'center',
//     //backgroundColor: 'green',
//   },
//   camerastyles: {
//     height: '100%',
//     width: '100%',
//     // flex: 1,
//   },
//   faceSquare: {
//     position: 'absolute',
//     borderWidth: 2,
//     borderColor: '#ffd700',
//     borderRadius: 4,
//   },
//   btnview:{
// position:'absolute',
//     backgroundColor:'blue',
//     height:'5%',width:'100%'
//     ,justifyContent:"center",
//     alignItems:'center',
//   bottom:10}

// });

// export default AssessmentTest;

import React, {
  RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { FlatList, TextInput } from 'react-native-gesture-handler';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import * as Progress from 'react-native-progress';
import {
  Camera,
  CameraDevice,
  useFrameProcessor,
} from 'react-native-vision-camera';
import {
  useFaceDetector,
  Face,
} from 'react-native-vision-camera-face-detector';
import { runOnJS } from 'react-native-reanimated';
import { IquizQuestion } from '../../screens/interface/quizInterface';

interface AssessmentTestScreenProps {
  onskipbuttonpress: () => void;
  onSubmitbuttonpress: () => void;
  formatTimer: (value: number) => string;
  timer: number;
  device: CameraDevice | undefined; // replaces "type"
  quiz: IquizQuestion[];
  currentQuestionIndex: number;
  hanldeChoice: (id: number) => void;
  submit: boolean;
  isSavingResponse: boolean;
  questionTime: number;
  cameraRef: RefObject<Camera | null>; // Vision Camera ref
  currentChoice: number;
}

const AssessmentTest = (props: AssessmentTestScreenProps) => {
  const [detectedFace, setDetectedFace] = useState<Face | null>(null);

  // ── Face detection (Vision Camera) ──────────────────────────────────────
  const { detectFaces } = useFaceDetector({
    performanceMode: 'accurate',
    landmarkMode: 'none',
    contourMode: 'none',
    classificationMode: 'none',
    trackingEnabled: true,
    minFaceSize: 0.15,
  });

  // const handleFrame = useCallback(
  //   (frame: any) => {
  //     'worklet';
  //     try {
  //       const faces = detectFaces(frame);
  //       if (faces.length === 1) {
  //         // run on JS thread to update state
  //         runOnJS(setDetectedFace)(faces[0]);
  //       } else {
  //         runOnJS(setDetectedFace)(null);
  //       }
  //     } catch (e) {}
  //   },
  //   [detectFaces],
  // );

  const frameProcessor = useFrameProcessor(
    frame => {
      'worklet';
      try {
        const faces = detectFaces(frame);
        if (faces.length === 1) {
          runOnJS(setDetectedFace)(faces[0]);
        } else {
          runOnJS(setDetectedFace)(null);
        }
      } catch (e) {}
    },
    [detectFaces],
  );
  // ─────────────────────────────────────────────────────────────────────────

  const renderFaceSquare = (face: Face) => {
    return (
      <View
        style={[
          styles.faceSquare,
          {
            left: face.bounds.x,
            top: face.bounds.y,
            width: face.bounds.width,
            height: face.bounds.height,
          },
        ]}
      />
    );
  };

  // Guard: if no device found yet
  if (!props.device) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#5424FD" />
      </View>
    );
  }

  return (
    <View style={{ backgroundColor: 'white', flex: 1 }}>
      {props.quiz?.length > 0 && (
        <>
          {/* ── Camera View ─────────────────────────────────────────────── */}
          <View style={styles.cameraView}>
            <Camera
              ref={props.cameraRef}
              style={[StyleSheet.absoluteFill, styles.camerastyles]}
              device={props.device}
              isActive={true}
              photo={true} // enable photo capture
              frameProcessor={frameProcessor}
              onError={e => console.log('Camera error:', e)}
            />
            {detectedFace ? renderFaceSquare(detectedFace) : null}
          </View>
          {/* ──────────────────────────────────────────────────────────── */}

          <ScrollView>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: 22,
                width: '90%',
                alignSelf: 'center',
                alignContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  textAlign: 'center',
                  fontSize: 20,
                  color: '#7F7F7F',
                  fontWeight: 'bold',
                }}
              >
                Question # 0{props.currentQuestionIndex + 1}
              </Text>

              <Progress.Circle
                style={styles.circlesvg}
                size={30}
                animated={true}
                indeterminate={false}
                progress={
                  props.questionTime > 0
                    ? 1 -
                      (props.questionTime - props.timer) / props.questionTime
                    : 1
                }
                color="#5424FD"
                unfilledColor="#D3D3D3"
                thickness={3.5}
                borderWidth={0}
                borderColor="blue"
                direction="clockwise"
              >
                <Text
                  style={{
                    position: 'absolute',
                    left: 8,
                    fontWeight: 'bold',
                    color: 'black',
                    alignItems: 'center',
                  }}
                >
                  {props.formatTimer(props.timer)}
                </Text>
              </Progress.Circle>
            </View>

            <Text style={styles.questionTittle}>
              {props.quiz[props.currentQuestionIndex].title}
            </Text>

            <View style={styles.viewForAns}>
              {props?.quiz[props?.currentQuestionIndex].choices.map(
                (subItem: any, index: number) => {
                  const choiceNumber = index + 1;
                  const isSelected = subItem.id === props.currentChoice;
                  return (
                    <TouchableOpacity
                      onPress={() => props.hanldeChoice(subItem.id)}
                      disabled={props.submit || props.isSavingResponse}
                      key={subItem.id}
                    >
                      <View style={[styles.textinputsview]}>
                        <Text
                          style={[
                            styles.questioninput,
                            {
                              borderColor: isSelected ? '#5424FD' : '#D6D6D6',
                              color: isSelected ? '#5424FD' : '#2D2D2D',
                            },
                          ]}
                        >
                          {choiceNumber}. {subItem.choice}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                },
              )}
            </View>
          </ScrollView>

          {props.currentChoice !== -1 && (
            <TouchableOpacity
              onPress={props.onSubmitbuttonpress}
              disabled={props.submit || props.isSavingResponse}
              style={styles.submitbtnview}
            >
              <Text
                style={{
                  textAlign: 'center',
                  color: '#ffffff',
                  fontWeight: 'bold',
                }}
              >
                {props.submit ? 'Submitted' : 'Submit'}
              </Text>
              {props.isSavingResponse && (
                <ActivityIndicator
                  size={'small'}
                  color={'white'}
                  style={{ position: 'absolute', right: 15 }}
                />
              )}
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cameraView: {
    flexDirection: 'row',
    height: '37%',
    width: '90%',
    alignSelf: 'center',
    borderRadius: 20,
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 15,
  },
  timeimage: {
    width: '20%',
    height: '20%',
  },
  questionTittle: {
    color: '#2D2D2D',
    fontWeight: 'bold',
    fontFamily: 'satoshi',
    fontSize: hp(2.25),
    textAlign: 'center',
    marginTop: 16,
    width: '90%',
    alignSelf: 'center',
  },
  viewForAns: {
    marginTop: '4%',
    width: '90%',
    height: hp(35),
    marginBottom: 20,
    alignSelf: 'center',
  },
  textinputsview: {
    marginTop: 12,
    width: '100%',
    height: hp(5.57),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  questioninput: {
    width: '100%',
    height: hp(5.57),
    borderWidth: 1.5,
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 12,
    textAlign: 'left',
    textAlignVertical: 'center',
    fontWeight: 'bold',
    paddingLeft: '6%',
  },
  submitbtnview: {
    position: 'absolute',
    backgroundColor: '#5424FD',
    width: '90%',
    height: hp(5.1),
    alignSelf: 'center',
    borderRadius: 24,
    justifyContent: 'center',
    textAlign: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    bottom: 15,
  },
  circlesvg: {
    position: 'absolute',
    left: '90%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  camerastyles: {
    height: '100%',
    width: '100%',
  },
  faceSquare: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#ffd700',
    borderRadius: 4,
  },
  btnview: {
    position: 'absolute',
    backgroundColor: 'blue',
    height: '5%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 10,
  },
});

export default AssessmentTest;
