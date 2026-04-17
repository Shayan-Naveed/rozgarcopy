export interface JobInterface {
  status: number;
  returnCode: number;
  message: string;
  msg: string;
  error: boolean;
  results: Result[];
}

export interface Result {
  id: number;
  title: string;
  logo: string;
  description: string;
  minSalary: number;
  maxSalary: number;
  city: string;
  isSaved: boolean;
  isApplied: boolean;
  companyName: string;
  companyId: number;
  type: string;
  skill: string;
  role: string;
  experience: number;
  expiryDate: string;
  postedDays: number;
  appliedDays: number;
  // AppliedDate: string;
  savedDays: number;
  image_desc: string;
  image: string;
  //apply_date: string;
  AppliedDate?: {
    is_selected:number;
    apply_date?: string;
    view_date: string;
    shortlisted_date: string;
    assessment_date: string;
    result_date: string;
    status: number;
  };
  //  AppliedDate: string;
  // postedDays:number;
}

export interface JobType {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: ResultTypes[];
}

export interface ResultTypes {
  id: number;
  name: string;
  isChecked?: boolean;
}

export interface GenericMessageResponse {
  status: number;
  msg: string;
  results: Result;
  code: number;
}
