import { View, Text } from 'react-native';
import React from 'react';
import WebView from 'react-native-webview';
import { baseUrl_Production } from '../utils/Config';

interface IJazzCashPaymentProps {
  msisdn: string;
}

const JazzCashPayment = (props: IJazzCashPaymentProps) => {
  console.log(
    `https://jobup.mobi/jcms/link-wallet?msisdn=${
      props.msisdn
    }&plan_id=${1}&source=APP`,
  );
  return (
    <WebView
      source={{
        uri: `https://jobup.mobi/jcms/link-wallet?msisdn=${
          props.msisdn
        }&plan_id=${1}&source=APP`,
      }}
      style={{ flex: 1 }}
    >
      <View>
        <Text>JazzCashPayment</Text>
      </View>
    </WebView>
  );
};

export default JazzCashPayment;
