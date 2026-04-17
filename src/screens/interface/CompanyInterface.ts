export interface CompanyDetailsInterface {
  status: number;
  returnCode: number;
  message: string;
  msg: string;
  error: boolean;
  results: Results;
}

export interface Results {
  id: number;
  name: string;
  info: string;
  location: string;
  about: string;
  rating: number;
  jobs: Job[];
}

export interface Job {
  id: number;
  title: string;
  logo: string;
  minSalary: number;
  maxSalary: number;
  city: string;
  companyName: string;
  type: string;
  postedDays: number;
}
