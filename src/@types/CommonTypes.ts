export interface IuserInfoo {
  name: string;
  email: string;
  mobile: string;
  dob: string;
  gender: string;
}

export interface IuserInfo {
  id: number;
  msisdn: number;
  name: string;
  email: string;
  gender: string;
  dob: string;
  address: string;
  martial_status: string;
  channel: null;
  picture: string;
  email_verified: boolean;
}

export interface OptionList {
  id: number;
  name: string;
}

export interface AllCitiesInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: CitiesResult[];
}

export interface CitiesResult {
  cityId: number;
  cityName: string;
}
