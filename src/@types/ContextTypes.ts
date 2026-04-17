import {JobInterestInterface} from '../screens/Registration/RegistrationInterface';
import {Result} from '../screens/interface/JobInterface';
import {IuserInfo} from './CommonTypes';

export type userContextType = {
  screenState: number;
  isInternetConnected: boolean | null;
  // isSignedIn: boolean;
  userInfo: IuserInfo;
  savedJobs: Result[];
  appliedJob: Result[];
  jobInterest: JobInterestInterface | null;
  isEnabledNotification: boolean;
  isIntereestChange: boolean | null;

  //Updaters
  updateScreenState: (val: number) => void;
  updateIsInternetConnected: (value: boolean | null) => void;
  updateJobInterests: (jobinterest: JobInterestInterface) => void;
  // updateIsSignedIn: (val: boolean) => void;
  updateUserInfo: (value: IuserInfo) => void;
  updateSavedJobs: (value: Result[]) => void;
  updateAppliedJobs: (value: Result[]) => void;
  updateIsEnabledNotification: (isEnabled: boolean) => void;
  updateIsInterestChanged: (isChanged: boolean) => void;
};
