export interface JobInterestInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: Results;
}

export interface Results {
  whiteCollarJob: ECollarJob[];
  blueCollarJob: ECollarJob[];
}

export interface ECollarJob {
  id: number;
  name: string;
  user_has_interest: boolean;
}

/// save interest ?

export interface SaveStatus {
  status: number;
  msg: string;
}

//check operator

export interface CheckOperatorInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: CheckOperatorResults;
}

export interface CheckOperatorResults {
  operator: string;
  package: string;
}

export interface CheckUserInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: CheckUserInterface;
}

export interface CheckUserInterface {
  code: string;
  desc: string;
  user_id: number;
  session_id: string;
  uuid: string;
  result: string;
}

export interface HeaderEnrichmentInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: HeaderEnrichment;
}

export interface HeaderEnrichment {
  msisdn: number;
}
export interface CheckUserEmail {
  status: number;
  msg: string;
}

export interface IAppUpdateResponse {
  error: boolean;
  message: string;
  returnCode: number;
  status: number;
  results: {
    id: number;
    version: string;
    force_version: string;
    type: string;
    created_at: Date;
    updated_at: Date;
  };
}
