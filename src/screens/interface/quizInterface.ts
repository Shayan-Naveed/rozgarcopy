export interface quizInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: ResultsQuiz;
}
export interface ResultsQuiz {
  expiryDate: string;
  quizExpired: boolean;
  alreadyAttempted: boolean;
  question: IquizQuestion[];
}

export interface IquizQuestion {
  id: number;
  title: string;
  choices: {
    id: number;
    choice: string;
    isCorrect: boolean;
  }[];
}
export interface GenericMessageResponseQui {
  status: number;
  msg: string;
  results: ResultsQuiz;
  code: number;
}

export interface ImageUploadResponseQuiz {
  status: number;
  msg: string;
}
