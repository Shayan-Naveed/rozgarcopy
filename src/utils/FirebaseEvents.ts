import analytics from '@react-native-firebase/analytics';

const logFirebaseEvent = async (eventName: string) => {
  await analytics().logEvent(eventName);
};
const logFirebaseEventParams = async (eventName: string, eventParams: any) => {
  await analytics().logEvent(eventName, eventParams);
};

export {logFirebaseEvent, logFirebaseEventParams};
