export interface instructionsInterface {
  status: number;
  returnCode: number;
  message: string;
  error: boolean;
  results: instructionsResult[];
}
export interface instructionsResult {
  name: string;
  value: string;
  enabled: boolean;
}
