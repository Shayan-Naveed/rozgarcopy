import React from 'react';
import {userContextType} from '../@types/ContextTypes';
import {Result} from '../screens/interface/JobInterface';

const UserContext = React.createContext<userContextType>({
  screenState: 0,

  isInternetConnected: true,

  savedJobs: [],
  appliedJob: [],

  //  isSignedIn: false,
  userInfo: {
    name: '',
    email: '',
    msisdn: 0,
    picture: '',
    address: '',
    channel: null,
    id: 0,
    martial_status: '',
    dob: '',
    gender: '',
    email_verified: false,
  },
  isEnabledNotification: false,
  jobInterest: null,
  isIntereestChange: false,
  updateAppliedJobs: (value: Result[]) => {},
  updateScreenState: () => void {},
  updateJobInterests: jobinterest => {},
  updateIsInternetConnected: () => {},
  //updateIsSignedIn: () => {},
  updateSavedJobs: (value: Result[]) => {},
  updateUserInfo: () => {},
  updateIsEnabledNotification: isEnabled => {},
  updateIsInterestChanged: isChanged => {},
});

export default UserContext;
