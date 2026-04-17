/**
 * @format
 */
import 'react-native-gesture-handler';
import { AppRegistry } from 'react-native';
import App from './src/navigation/Routes.tsx';

import { name as appName } from './app.json';

// Text.defaultProps = Text.defaultProps || {};
// Text.defaultProps.allowFontScaling = false;

// AppRegistry.registerComponent(appName, () => App);
AppRegistry.registerComponent(appName, () => App);
