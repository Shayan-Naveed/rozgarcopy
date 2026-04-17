import React from 'react';
import JazzCashPayment from '../components/JazzCashPayment';
import { JazzCashPaymentScreenProps } from '../@types/NavigationTypes';

const JazzCashPaymentScreen = ({
  route,
  navigation,
}: JazzCashPaymentScreenProps) => {
  const msisdn = route.params.msisdn;

  return <JazzCashPayment msisdn={msisdn} />;
};

export default JazzCashPaymentScreen;
