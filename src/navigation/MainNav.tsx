import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { NavigationContainer } from '@react-navigation/native';
import { MainNavParams } from '../@types/NavigationTypes';
import { StatusBar } from 'react-native';
import BottomNav from './BottomNav';
import JobDetailsScreen from '../screens/JobDetailsScreen';
import JobApplyScreen from '../screens/JobApplyScreen';
import TraniningAndCoursesScreen from '../screens/TraniningAndCoursesScreen';
import FiltersScreen from '../screens/FiltersScreen';
import ApplicationStatusScreen from '../screens/ApplicationStatusScreen';
import PersonalDetailsScreen from '../screens/PersonalDetailsScreen';
import JobPreferenceScreen from '../screens/JobPreferenceScreen';
import WorkExperienceScreen from '../screens/WorkExperienceScreen';
import SkillsExpertiseScreen from '../screens/SkillsExpertiseScreen';
import EducationScreen from '../screens/EducationScreen';
import ProjectScreen from '../screens/ProjectScreen';
import CertificationScreen from '../screens/CertificationScreen';
import ResumeBuilderScreen from '../screens/ResumeBuilderScreen';
import ProfileGenericScreen from '../screens/ProfileGenericScreen';
import CompanyDetailScreen from '../screens/CompanyDetailScreen';
import SidebarScreen from '../screens/SidebarScreen';
import TrainingAndCoursesVideoScreen from '../screens/TrainingAndCoursesVideoScreen';
import SettingScreen from '../screens/SettingScreen';
import InterestScreenSettings from '../screens/Registration/InterestScreenSetting';
import DemoVideoPopup from '../components/common/DemoVideoPopup';
import StartQuizScreen from '../screens/triviascreens/StartQuizScreen';
import AssesmentInstructionScreen from '../screens/triviascreens/AssesmentInstructionScreen';
import AssessmentTestScreen from '../screens/triviascreens/AssessmentTestScreen';
import AssessmentTestInterviewScreen from '../screens/triviascreens/AssessmentTestInterviewScreen';
import EmailOtpVerifyScreen from '../screens/EmailOtpVerifyScreen';
// import leaderBoardScreen from '../screens/triviascreens/LeaderBoardScreen';
import LeaderBoardScreen from '../screens/triviascreens/LeaderBoardScreen';

const Stack = createNativeStackNavigator<MainNavParams>();

const MainNav: React.FC = () => {
  console.log('djsvbjkdsbvkjdnsvhdkjvnlj');
  return (
    <>
      {/* <StatusBar backgroundColor='white' barStyle="dark-content"/> */}

      <Stack.Navigator
        initialRouteName="BottomNav"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="BottomNav" component={BottomNav} />
        <Stack.Screen name="JobDetailScreen" component={JobDetailsScreen} />
        <Stack.Screen name="JobApplyScreen" component={JobApplyScreen} />
        <Stack.Screen
          name="TrainingAndCoursesScreen"
          component={TraniningAndCoursesScreen}
        />
        <Stack.Screen name="FiltersScreen" component={FiltersScreen} />
        <Stack.Screen
          name="PersonalDetailsScreen"
          component={PersonalDetailsScreen}
        />
        <Stack.Screen
          name="JobPreferenceScreen"
          component={JobPreferenceScreen}
        />
        <Stack.Screen
          name="WorkExperienceScreen"
          component={WorkExperienceScreen}
        />
        <Stack.Screen
          name="SkillsExpertiseScreen"
          component={SkillsExpertiseScreen}
        />
        <Stack.Screen name="EducationScreen" component={EducationScreen} />
        <Stack.Screen name="ProjectScreen" component={ProjectScreen} />
        <Stack.Screen
          name="CertificationScreen"
          component={CertificationScreen}
        />
        <Stack.Screen
          name="ResumeBuilderScreen"
          component={ResumeBuilderScreen}
        />
        <Stack.Screen
          name="ProfileGenericScreen"
          component={ProfileGenericScreen}
        />
        <Stack.Screen
          name="CompanyDetailScreen"
          component={CompanyDetailScreen}
        />
        <Stack.Screen name="SidebarScreen" component={SidebarScreen} />
        <Stack.Screen
          name="TrainingAndCoursesVideoScreen"
          component={TrainingAndCoursesVideoScreen}
        />
        <Stack.Screen name="SettingScreen" component={SettingScreen} />
        <Stack.Screen
          name="ApplicationStatusScreen"
          component={ApplicationStatusScreen}
        />
        <Stack.Screen
          name="InterestScreenSettings"
          component={InterestScreenSettings}
        />
        <Stack.Screen name="StartQuizScreen" component={StartQuizScreen} />
        <Stack.Screen
          name="AssesmentInstructionScreen"
          component={AssesmentInstructionScreen}
        />
        <Stack.Screen
          name="AssessmentTestScreen"
          component={AssessmentTestScreen}
        />
        <Stack.Screen
          name="AssessmentTestInterviewScreen"
          component={AssessmentTestInterviewScreen}
        />
        <Stack.Screen name="LeaderBoardScreen" component={LeaderBoardScreen} />
        <Stack.Screen
          name="EmailOtpVerifyScreen"
          component={EmailOtpVerifyScreen}
        />
      </Stack.Navigator>
    </>
  );
};

export default MainNav;
