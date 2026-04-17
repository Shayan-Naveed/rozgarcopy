import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  JobItemList,
  TrainingAndCoursesItems,
} from '../screens/bottomscreens/HomeScreen';
import { PersonalData } from '../screens/bottomscreens/ProfileScreen';
import { JobInterface, Result } from '../screens/interface/JobInterface';
import {
  IquizQuestion,
  quizInterface,
  ResultsQuiz,
} from '../screens/interface/quizInterface';
import {
  inboxInterface,
  ResultsInbox,
} from '../screens/interface/inboxInterface';
import { IuserInfo } from './CommonTypes';

export type MainNavParams = {
  InboxScreen: undefined;
  HomeScreen: undefined;
  LeaderBoardScreen: { jobId: number; title: string };
  AssessmentTestInterviewScreen: undefined;
  AssessmentTestScreen: {
    quizData: IquizQuestion[];
    jobId: number;
    title: string;
  };
  AssesmentInstructionScreen: undefined;
  StartQuizScreen: { jobId: number; title: string };
  DemoVideoPopup: undefined;
  BottomNav: undefined;
  JobDetailScreen: { jobItem?: Result; isApplied?: boolean };
  JobApplyScreen: {
    jobItem?: Result;
    companyId: number;
    isApplied: boolean;
  };
  TrainingAndCoursesScreen: undefined;
  FiltersScreen: undefined;
  PersonalDetailsScreen: undefined;
  JobPreferenceScreen: undefined;
  WorkExperienceScreen: undefined;
  SkillsExpertiseScreen: undefined;
  EducationScreen: undefined;
  ProjectScreen: undefined;
  CertificationScreen: undefined;
  ResumeBuilderScreen: undefined;
  ProfileGenericScreen: { personalData: PersonalData[]; from: string };
  CompanyDetailScreen: { companyId: number };
  SidebarScreen: undefined;
  TrainingAndCoursesVideoScreen: {
    trainingAndCourses: TrainingAndCoursesItems[];
  };
  SettingScreen: undefined;
  ApplicationStatusScreen: { jobItem: Result };
  InterestScreenSettings: undefined;
  EmailOtpVerifyScreen: undefined;

  //
};
export type AssesmentInstructionScreenProps = NativeStackScreenProps<
  MainNavParams,
  'AssesmentInstructionScreen'
>;

export type AssessmentTestScreenProps = NativeStackScreenProps<
  MainNavParams,
  'AssessmentTestScreen'
>;
export type LeaderBoardScreenProps = NativeStackScreenProps<
  MainNavParams,
  'LeaderBoardScreen'
>;
export type BottomNavProps = NativeStackScreenProps<MainNavParams, 'BottomNav'>;

export type AssessmentTestInterviewScreenProps = NativeStackScreenProps<
  MainNavParams,
  'StartQuizScreen'
>;

export type StartQuizScreenProps = NativeStackScreenProps<
  MainNavParams,
  'StartQuizScreen'
>;

export type EmailOtpVerifyScreenProps = NativeStackScreenProps<
  MainNavParams,
  'EmailOtpVerifyScreen'
>;

export type JobDetailScreenProps = NativeStackScreenProps<
  MainNavParams,
  'JobDetailScreen'
>;

export type JobApplyScreenProps = NativeStackScreenProps<
  MainNavParams,
  'JobApplyScreen'
>;

export type TrainingAndCoursesScreenProps = NativeStackScreenProps<
  MainNavParams,
  'TrainingAndCoursesScreen'
>;
export type FiltersScreenProps = NativeStackScreenProps<
  MainNavParams,
  'FiltersScreen'
>;

export type PersonalDetailsScreenProps = NativeStackScreenProps<
  MainNavParams,
  'PersonalDetailsScreen'
>;

export type JobPreferenceScreenProps = NativeStackScreenProps<
  MainNavParams,
  'JobPreferenceScreen'
>;
export type WorkExperienceScreenProps = NativeStackScreenProps<
  MainNavParams,
  'WorkExperienceScreen'
>;
export type SkillsExpertiseScreenProps = NativeStackScreenProps<
  MainNavParams,
  'SkillsExpertiseScreen'
>;
export type EducationScreenProps = NativeStackScreenProps<
  MainNavParams,
  'EducationScreen'
>;
export type ProjectScreenProps = NativeStackScreenProps<
  MainNavParams,
  'ProjectScreen'
>;
export type CertificationScreenProps = NativeStackScreenProps<
  MainNavParams,
  'CertificationScreen'
>;
export type ResumeBuilderScreenProps = NativeStackScreenProps<
  MainNavParams,
  'ResumeBuilderScreen'
>;
export type ProfileGenericScreenProps = NativeStackScreenProps<
  MainNavParams,
  'ProfileGenericScreen'
>;
export type CompanyDetailScreenProps = NativeStackScreenProps<
  MainNavParams,
  'CompanyDetailScreen'
>;
// export type SidebarScreenProps = NativeStackScreenProps<
// MainNavParams,
// 'SidebarScreen'>
export type TrainingAndCoursesVideoScreenProps = NativeStackScreenProps<
  MainNavParams,
  'TrainingAndCoursesVideoScreen'
>;
// export type SettingScreenProps = NativeStackScreenProps<
// MainNavParams,
// 'SettingScreen'>

export type ApplicationStatusScreenProps = NativeStackScreenProps<
  MainNavParams,
  'ApplicationStatusScreen'
>;

export type InterestScreenSettingsProps = NativeStackScreenProps<
  MainNavParams,
  'InterestScreenSettings'
>;

export type WalkThroughParams = {
  WalkThroughScreen: undefined;
  SplashScreen: undefined;
  GettingStartedScreen: undefined;
};

export type WalkThroughScreenProps = NativeStackScreenProps<
  WalkThroughParams,
  'WalkThroughScreen'
>;

export type SplashScreenProps = NativeStackScreenProps<
  WalkThroughParams,
  'SplashScreen'
>;

export type GettingStartedScreenProps = NativeStackScreenProps<
  WalkThroughParams,
  'GettingStartedScreen'
>;

export type BottomTabParams = {
  HomeScreen: undefined;
  SavedScreen: undefined;
  AppliesScreen: undefined;
  InboxScreen: undefined;
  ProfileScreen: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<
  BottomTabParams,
  'HomeScreen'
>;

export type ApplieScreenProps = NativeStackScreenProps<
  BottomTabParams,
  'AppliesScreen'
>;

export type InboxScreenProps = NativeStackScreenProps<
  BottomTabParams,
  'InboxScreen'
>;

export type ProfileScreenProps = NativeStackScreenProps<
  BottomTabParams,
  'ProfileScreen'
>;

export type RegistrationStackParams = {
  BasicInfoScreen: undefined;
  InterestsScreen: undefined;
  NumberOTPScreen: undefined;
  JazzCashPaymentScreen: { msisdn: string };
  OtpScreen: { subPackage: string; number: string; uuid: string };
  MainNav: undefined;
};

export type BasicInfoScreenProps = NativeStackScreenProps<
  RegistrationStackParams,
  'BasicInfoScreen'
>;

export type InterestsScreenProps = NativeStackScreenProps<
  RegistrationStackParams,
  'InterestsScreen'
>;

export type NumberOTPScreenProps = NativeStackScreenProps<
  RegistrationStackParams,
  'NumberOTPScreen'
>;

export type OtpScreenProps = NativeStackScreenProps<
  RegistrationStackParams,
  'OtpScreen'
>;

export type JazzCashPaymentScreenProps = NativeStackScreenProps<
  RegistrationStackParams,
  'JazzCashPaymentScreen'
>;

export type MainNavProps = NativeStackScreenProps<
  RegistrationStackParams,
  'MainNav'
>;

//below is from logout to numberotp

export type SidebarScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainNavParams, 'SidebarScreen'>,
  NativeStackScreenProps<RegistrationStackParams>
>;

//below is from setting to interest
export type SettingScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainNavParams, 'SettingScreen'>,
  NativeStackScreenProps<RegistrationStackParams>
>;

//below are for from bottom to mainnav

export type HomeeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParams, 'HomeScreen'>,
  NativeStackScreenProps<MainNavParams>
>;

export type SaveddScreenProps = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParams, 'SavedScreen'>,
  NativeStackScreenProps<MainNavParams>
>;

export type AppliessScreenProps = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParams, 'AppliesScreen'>,
  NativeStackScreenProps<MainNavParams>
>;

export type InboxxScreenProps = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParams, 'InboxScreen'>,
  NativeStackScreenProps<MainNavParams>
>;

export type ProfileeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParams, 'ProfileScreen'>,
  NativeStackScreenProps<MainNavParams>
>;
