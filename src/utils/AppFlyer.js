import appsFlyer from 'react-native-appsflyer';

export const initializeAppsflyer = () => {
  try {
    appsFlyer.initSdk(
      {
        devKey: 'FGDPq7rvSkF9TWvokZ65Qn',
        isDebug: false,
        appId: '',
        onInstallConversionDataListener: true,
        onDeepLinkListener: true,
        timeToWaitForATTUserAuthorization: 10, //for iOS 14.5
      },
      result => {
        console.warn('appsflyer result', result);
      },
      error => {
        console.error(error);
      },
    );
  } catch (e) {
    console.log('error-------->', e);
  }
};
