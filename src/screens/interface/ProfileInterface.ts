export interface ProfileUpdateInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: UpdateResults;
}

export interface UpdateResults {
  result: number;
  desc: string;
}

export interface ProfileInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: Results;
}

export interface Results {
  id: number;
  msisdn: number;
  name: string;
  email: string;
  gender: string;
  dob: string;
  address: string;
  picture: string;
  martial_status: string;
  channel: null;
}

export interface RemoveImageInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: Results;
}

export interface Results {
  code: number;
  msg: string;
}
