export interface inboxInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: ResultsInbox[];
}
export interface ResultsInbox {
  id: number;
  title: string;
  description: string;
  logo: string;
  // message: string;
  job_id: number;
  is_read: boolean;
  date: string;
  type: string;
}
