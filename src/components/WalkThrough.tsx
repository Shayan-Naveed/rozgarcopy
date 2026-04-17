import React, { FC } from 'react';
import FullScreenLoader from '../components/FullScreenLoader';
import { View } from 'react-native';
interface WalkThroughProps {
  isLoading: boolean;
}

const WalkThrough: FC<WalkThroughProps> = props => {
  return;
  <View>
    <FullScreenLoader isLoading={props.isLoading} />;
  </View>;
};

export default WalkThrough;
