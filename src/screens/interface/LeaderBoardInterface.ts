export interface QuizLeaderBoard {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: QuizResult;
}
export interface QuizResult {
  name: string;
  profile_pic: string;
  job_id: number;
  total_questions: number;
  questions_attempted: number;
  correct: number;
  incorrect: number;
  time: number;
}
